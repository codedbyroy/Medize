/**
 * AI assist for the Medize API: grounds a visitor's question in D1 catalog rows,
 * asks an LLM provider (Groq → Gemini → OpenRouter, with failover), and falls
 * back to a deterministic, grounded answer when no provider is configured or
 * reachable. Provider keys come from Worker secrets only.
 */
import type { Env } from './env';
import type { FacilityRow, SchemeRow } from '../../shared/types';

type Lang = 'en' | 'hi';
type Provider = 'groq' | 'gemini' | 'openrouter';
export type AssistInput = {
  query: string; state?: string; type?: string; schemeCode?: string; lang?: Lang;
  /**
   * The visitor picked the "State Schemes" filter. The UI sends the active state
   * alongside it, so the Worker resolves the scope to that state's own scheme(s)
   * instead of guessing a central scheme.
   */
  schemeScope?: 'state';
  allowExternal?: boolean;
};
type ProviderConfig = { name: Provider; key: string; model: string };
type Grounding = { schemes: SchemeRow[]; facilities: FacilityRow[] };

const PRIORITY: Provider[] = ['groq', 'gemini', 'openrouter'];
const activeCalls: Record<Provider, number> = { groq: 0, gemini: 0, openrouter: 0 };
const TIMEOUT_MS = 8_000;
const FACILITY_TYPES = ['hospital', 'jan_aushadhi', 'blood_bank', 'helpline'];
const MAX_TERMS = 6;
const SCHEME_LIMIT = 6;
const FACILITY_LIMIT = 5;
const SCHEME_TEXT_COLUMNS = ['name_en', 'name_hi', 'code', 'description_en', 'description_hi', 'eligibility_en', 'eligibility_hi'];
const FACILITY_TEXT_COLUMNS = ['name_en', 'name_hi', 'city', 'district'];
// Filler words that would match nearly every catalog row if used as search terms.
const STOP_WORDS = new Set([
  'the', 'and', 'for', 'with', 'what', 'which', 'who', 'how', 'can', 'are', 'does', 'is', 'need',
  'needed', 'this', 'that', 'from', 'about', 'please', 'help', 'want', 'get', 'you', 'your', 'my',
]);

/** Lower-case phrases visitors type that identify one catalog scheme. */
const SCHEME_QUERY_TOKENS: Record<string, string> = {
  aarogyasri: 'AAROGYASRI_TS',
  'aarogyasri (ts)': 'AAROGYASRI_TS',
  'aarogyasri ts': 'AAROGYASRI_TS',
  arogyasri: 'AAROGYASRI_TS',
  'arogya karnataka': 'ARK_KA',
  'aarogya karnataka': 'ARK_KA',
  'ab-ark': 'ARK_KA',
  'ark_ka': 'ARK_KA',
  'karunya': 'KASP_KL',
  'kasp': 'KASP_KL',
  'cmchis': 'CMCHIS_TN',
  'tamil nadu chief minister': 'CMCHIS_TN',
  'mj pjay': 'MJPJAY_MH',
  'mjpjay': 'MJPJAY_MH',
  'maharashtra jan arogya': 'MJPJAY_MH',
  'bsky': 'BSKY_OD',
  'swasthya sathi': 'SWASTHYA_SATHI_WB',
  'chiranjeevi': 'CHIRANJEEVI_RJ',
  'himcare': 'HIMCARE_HP',
  'him care': 'HIMCARE_HP',
  'sarbat sehat': 'SARBAT_PB',
  'mukhyamantri amrutum': 'MMJAY_GJ',
  'mmjay': 'MMJAY_GJ',
  'chirayu': 'CHIRAYU_HR',
  'ujjwala': 'UJJWALA_UP',
  'atal amrit': 'ATAL_AMRIT_AS',
  'farishte': 'FARISHTE_DL',
  'sehat': 'SEHAT_JK',
  'ddssy': 'DDSSY_GA',
  'deendayal swasthya': 'DDSSY_GA',
  'pm-jay': 'PMJAY',
  'pmjay': 'PMJAY',
  'ayushman bharat': 'PMJAY',
  'ayushman': 'PMJAY',
  cghs: 'CGHS',
  echs: 'ECHS',
  esic: 'ESIC',
};

function configs(env: Env): ProviderConfig[] {
  const result: ProviderConfig[] = [];
  if (env.GROQ_API_KEY) result.push({ name: 'groq', key: env.GROQ_API_KEY, model: 'llama-3.3-70b-versatile' });
  if (env.GEMINI_API_KEY) result.push({ name: 'gemini', key: env.GEMINI_API_KEY, model: 'gemini-2.0-flash' });
  if (env.OPENROUTER_API_KEY) result.push({ name: 'openrouter', key: env.OPENROUTER_API_KEY, model: 'meta-llama/llama-3.3-70b-instruct' });
  return result;
}

function primaryAndFailover(available: ProviderConfig[]): ProviderConfig[] {
  // Spread concurrent requests to the least-busy configured provider. Equal
  // load is broken by the fixed priority chain; retries always visit the other
  // configured providers in that same priority order.
  const ranked = [...available].sort((a, b) => activeCalls[a.name] - activeCalls[b.name] || PRIORITY.indexOf(a.name) - PRIORITY.indexOf(b.name));
  const primary = ranked[0];
  return primary ? [primary, ...available.filter((item) => item.name !== primary.name).sort((a, b) => PRIORITY.indexOf(a.name) - PRIORITY.indexOf(b.name))] : [];
}

function safeJsonArray(value: string): unknown[] {
  try { const parsed: unknown = JSON.parse(value); return Array.isArray(parsed) ? parsed : []; } catch { return []; }
}

/** Keyword terms from a free-text question (Latin or Devanagari), minus filler words. */
export function searchTerms(query: string): string[] {
  const words = query.toLowerCase().match(/[\p{L}\p{M}\p{N}]+/gu) ?? [];
  return [...new Set(words.filter((word) => word.length >= 3 && !STOP_WORDS.has(word)))].slice(0, MAX_TERMS);
}

/** `(col LIKE %t% OR …) OR (…)` for every term; returns the SQL and its binds. */
function termClause(columns: string[], terms: string[]) {
  const sql = terms.map(() => `(${columns.map((column) => `${column} LIKE ?`).join(' OR ')})`).join(' OR ');
  const binds = terms.flatMap((term) => columns.map(() => `%${term}%`));
  return { sql: `(${sql})`, binds };
}

const SCHEME_SELECT = `SELECT id, code, name_en, name_hi, level, state_code, description_en, description_hi,
  eligibility_en, eligibility_hi, coverage_en, coverage_hi, documents_json, helpline, official_url, source_url FROM schemes`;
const FACILITY_SELECT = `SELECT id, name_en, name_hi, facility_type, state_code, state_name_en, state_name_hi,
  district, city, address_en, address_hi, phone, helpline, latitude, longitude, scheme_codes_json, documents_json,
  is_24x7, cashless, official_url, source_url FROM facilities`;

/**
 * Schemes matching the structured context (scheme code, or state + central) and,
 * when `terms` is non-empty, any keyword term.
 */
async function querySchemes(env: Env, input: AssistInput, terms: string[], options: { stateOnly?: boolean; includeCentral?: boolean } = {}): Promise<SchemeRow[]> {
  const clauses: string[] = [];
  const binds: string[] = [];
  if (input.schemeCode) { clauses.push('code = ?'); binds.push(input.schemeCode); }
  else if (input.state) {
    const includeCentral = options.includeCentral ?? true;
    if (options.stateOnly) { clauses.push('state_code = ?'); binds.push(input.state); }
    else if (includeCentral) { clauses.push('(state_code = ? OR state_code IS NULL)'); binds.push(input.state); }
    else { clauses.push('state_code = ?'); binds.push(input.state); }
  }
  if (terms.length) {
    const text = termClause(SCHEME_TEXT_COLUMNS, terms);
    clauses.push(text.sql); binds.push(...text.binds);
  }
  const where = clauses.length ? `WHERE ${clauses.join(' AND ')}` : '';
  const result = await env.DB.prepare(`${SCHEME_SELECT} ${where} ORDER BY level, code LIMIT ${SCHEME_LIMIT}`).bind(...binds).all<SchemeRow>();
  return result.results;
}

/** Scheme tokens from a free-text question that name a catalog scheme ("Aarogyasri", "PM-JAY"). */
export function schemeTokens(query: string): string[] {
  const lower = query.toLowerCase();
  const tokens: string[] = [];
  for (const [needle, code] of Object.entries(SCHEME_QUERY_TOKENS)) {
    if (lower.includes(needle)) tokens.push(code);
  }
  return [...new Set(tokens)];
}

/** Ranks rows: explicit scheme code first, then a scheme named in the question. */
function rankSchemes(rows: SchemeRow[], input: AssistInput, requested: string[]): SchemeRow[] {
  const score = (row: SchemeRow) => {
    let value = 0;
    if (input.schemeCode && row.code === input.schemeCode) value += 16;
    if (requested.includes(row.code)) value += 4;
    return value;
  };
  // Stable sort: rows with equal relevance keep the catalog's level/code order.
  return [...rows].sort((a, b) => score(b) - score(a));
}

/**
 * Facilities matching state / type / scheme and, when `terms` is non-empty, any
 * keyword term. A facility is never taken from another state when the visitor
 * asked for a specific one — an answer naming a hospital 2,000 km away is worse
 * than saying "nothing in your state".
 */
async function queryFacilities(env: Env, input: AssistInput, terms: string[], schemeCode?: string): Promise<FacilityRow[]> {
  const clauses: string[] = [];
  const binds: string[] = [];
  if (input.state) { clauses.push('state_code = ?'); binds.push(input.state); }
  if (input.type) {
    const type = input.type === 'empanelled_hospital' ? 'hospital' : input.type;
    if (FACILITY_TYPES.includes(type)) { clauses.push('facility_type = ?'); binds.push(type); }
  }
  const scheme = schemeCode ?? input.schemeCode;
  if (scheme) {
    clauses.push('EXISTS (SELECT 1 FROM json_each(facilities.scheme_codes_json) AS sc WHERE sc.value = ?)');
    binds.push(scheme);
  }
  if (terms.length) {
    const text = termClause(FACILITY_TEXT_COLUMNS, terms);
    clauses.push(text.sql); binds.push(...text.binds);
  }
  const where = clauses.length ? `WHERE ${clauses.join(' AND ')}` : '';
  const result = await env.DB.prepare(`${FACILITY_SELECT} ${where} ORDER BY CASE facility_type WHEN 'hospital' THEN 0 ELSE 1 END, name_en LIMIT ${FACILITY_LIMIT}`)
    .bind(...binds).all<FacilityRow>();
  return result.results;
}

/**
 * Keyword matches first. Visitors phrase questions loosely ("what papers do I
 * carry?"), so when no row contains a keyword we relax to the structured filters
 * alone, and only if the visitor supplied at least one filter; never return an
 * arbitrary slice of the catalog.
 *
 * Scheme precedence: explicit scheme code → scheme named in the question →
 * the state's own scheme when the "State Schemes" scope is active → state +
 * central schemes.
 */
async function getGrounding(env: Env, input: AssistInput): Promise<Grounding> {
  const terms = searchTerms(input.query);
  const named = schemeTokens(input.query);
  const stateScope = input.schemeScope === 'state';
  const wanted = input.schemeCode ?? (named[0] && !stateScope ? named[0] : undefined);
  const scoped = wanted ? { ...input, schemeCode: wanted } : input;

  const hasSchemeContext = Boolean(scoped.schemeCode || scoped.state);
  const hasFacilityContext = Boolean(scoped.state || scoped.type || scoped.schemeCode);

  let schemes = rankSchemes(await querySchemes(env, scoped, terms, { stateOnly: stateScope }), scoped, named);
  if (!schemes.length && terms.length && hasSchemeContext) {
    schemes = rankSchemes(await querySchemes(env, scoped, [], { stateOnly: stateScope }), scoped, named);
  }
  if (!schemes.length && stateScope && scoped.state) {
    // State scope with no keyword match: the state's own schemes are the answer.
    schemes = await querySchemes(env, { ...scoped, schemeCode: undefined }, [], { stateOnly: true });
  }

  const primaryScheme = schemes[0]?.code;
  // Prefer facilities linked to the scheme being explained; fall back to the
  // state/type filter only inside the same state.
  let facilities = await queryFacilities(env, scoped, terms, primaryScheme);
  if (!facilities.length && terms.length && hasFacilityContext) facilities = await queryFacilities(env, scoped, [], primaryScheme);

  return { schemes, facilities };
}

function groundingText(grounding: Grounding) {
  return JSON.stringify({
    schemes: grounding.schemes.map((s) => ({
      code: s.code, nameEn: s.name_en, nameHi: s.name_hi, state: s.state_code,
      eligibilityEn: s.eligibility_en, eligibilityHi: s.eligibility_hi,
      documents: safeJsonArray(s.documents_json), helpline: s.helpline,
    })),
    facilities: grounding.facilities.map((f) => ({
      nameEn: f.name_en, nameHi: f.name_hi, type: f.facility_type, state: f.state_code,
      district: f.district, city: f.city, addressEn: f.address_en, addressHi: f.address_hi,
      schemeCodes: safeJsonArray(f.scheme_codes_json), documents: safeJsonArray(f.documents_json),
      phone: f.phone, helpline: f.helpline,
    })),
  });
}

/**
 * Display names for seeded cities in Hindi. The Worker never transliterates:
 * an unknown city keeps its official English name rather than a guess.
 */
const CITY_HI: Record<string, string> = {
  Mumbai: 'मुंबई', Pune: 'पुणे', Nagpur: 'नागपुर', Bengaluru: 'बेंगलुरु', Mysuru: 'मैसूरु',
  Hubballi: 'हुब्बल्ली', Kalaburagi: 'कलबुर्गी', Chennai: 'चेन्नई', Coimbatore: 'कोयंबटूर',
  Madurai: 'मदुरै', Hyderabad: 'हैदराबाद', Secunderabad: 'सिकंदराबाद', Warangal: 'वारंगल',
  Kolkata: 'कोलकाता', Patna: 'पटना', Lucknow: 'लखनऊ', Varanasi: 'वाराणसी', Jaipur: 'जयपुर',
  Bhopal: 'भोपाल', Indore: 'इंदौर', Delhi: 'दिल्ली', 'New Delhi': 'नई दिल्ली',
  Thiruvananthapuram: 'तिरुवनंतपुरम', Kozhikode: 'कोझिकोड', Kochi: 'कोच्चि',
  Ahmedabad: 'अहमदाबाद', Bhubaneswar: 'भुवनेश्वर', Guwahati: 'गुवाहाटी',
};

/** Hindi label for a city when it is a seeded city, otherwise the English name. */
export function displayCityHi(city: string | null | undefined): string {
  if (!city) return '';
  return CITY_HI[city] ?? city;
}

/**
 * The deterministic, catalog-grounded answer. It only ever states what the
 * catalog holds: no invented phone numbers, no facility borrowed from another
 * state, and an explicit "nothing found here" when the requested state has no
 * match.
 */
function offlineAnswer(input: AssistInput, grounding: Grounding) {
  const scheme = grounding.schemes.find((item) => !input.schemeCode || item.code === input.schemeCode) ?? grounding.schemes[0];
  // Prefer a facility actually linked to the scheme being explained, then a hospital
  // (eligibility questions are about admission), then whatever matched first.
  const linkedFacility = scheme
    ? grounding.facilities.find((item) => safeJsonArray(item.scheme_codes_json).includes(scheme.code))
    : undefined;
  const facility = linkedFacility
    ?? grounding.facilities.find((item) => item.facility_type === 'hospital')
    ?? grounding.facilities[0];
  const en: string[] = [];
  const hi: string[] = [];
  if (scheme) {
    en.push(`${scheme.name_en}: ${scheme.eligibility_en}`);
    hi.push(`${scheme.name_hi}: ${scheme.eligibility_hi}`);
    const docs = safeJsonArray(scheme.documents_json) as Array<{ en?: string; hi?: string; required?: boolean }>;
    const requiredEn = docs.filter((d) => d.required).map((d) => d.en).filter(Boolean);
    const requiredHi = docs.filter((d) => d.required).map((d) => d.hi).filter(Boolean);
    if (requiredEn.length) en.push(`Carry these required documents: ${requiredEn.join('; ')}.`);
    if (requiredHi.length) hi.push(`ये आवश्यक दस्तावेज़ साथ रखें: ${requiredHi.join('; ')}।`);
    // Only the scheme's own published helpline is ever quoted.
    if (scheme.helpline) { en.push(`For current eligibility confirmation, call ${scheme.helpline}.`); hi.push(`पात्रता की पुष्टि के लिए ${scheme.helpline} पर कॉल करें।`); }
  } else {
    en.push('No matching scheme record was found in the available catalog. Check with your state health department or the official scheme portal.');
    hi.push('उपलब्ध सूची में कोई मेल खाती योजना नहीं मिली। अपने राज्य के स्वास्थ्य विभाग या आधिकारिक योजना पोर्टल से पुष्टि करें।');
  }
  if (facility) {
    const cityEn = facility.city ? `, ${facility.city}` : '';
    const cityHi = facility.city ? `, ${displayCityHi(facility.city)}` : '';
    // A facility phone is only quoted when the catalog carries a published number.
    const phoneEn = facility.phone ? `; phone ${facility.phone}` : '';
    const phoneHi = facility.phone ? `; फोन ${facility.phone}` : '';
    en.push(`Matching facility: ${facility.name_en}${cityEn}${phoneEn}.`);
    hi.push(`संबंधित केंद्र: ${facility.name_hi}${cityHi}${phoneHi}।`);
    if (!facility.phone) {
      const helpline = facility.helpline;
      en.push(helpline
        ? `Call ${helpline} to confirm timings and availability.`
        : 'No verified phone number is listed for this facility; confirm timings via 104 or the official portal.');
      hi.push(helpline
        ? `समय एवं उपलब्धता की पुष्टि के लिए ${helpline} पर कॉल करें।`
        : 'इस केंद्र का सत्यापित फ़ोन नंबर उपलब्ध नहीं है; समय की पुष्टि 104 या आधिकारिक पोर्टल से करें।');
    }
  } else if (input.state) {
    // Honest empty state: never substitute a facility from another state.
    en.push(`No matching facility is listed in the selected state. Call 104 (state health helpline) or 108 (ambulance) for help near you, or check the official portal.`);
    hi.push(`चयनित राज्य में कोई मेल खाता केंद्र सूचीबद्ध नहीं है। अपने नज़दीकी सहायता के लिए 104 (राज्य स्वास्थ्य हेल्पलाइन) या 108 (एम्बुलेंस) पर कॉल करें, या आधिकारिक पोर्टल देखें।`);
  }
  en.push('Eligibility is indicative; final approval depends on official records and scheme rules.');
  hi.push('यह पात्रता जानकारी केवल मार्गदर्शन है; अंतिम स्वीकृति आधिकारिक रिकॉर्ड और योजना नियमों पर निर्भर है।');
  return { answerEn: en.join(' '), answerHi: hi.join(' ') };
}

/** Model answers may not introduce phone numbers the catalog does not hold. */
function stripUnverifiedPhones(answer: { answerEn: string; answerHi: string }, grounding: Grounding) {
  const allowed = new Set<string>();
  for (const row of grounding.facilities) if (row.phone) allowed.add(row.phone.replace(/\D/g, ''));
  for (const row of grounding.schemes) if (row.helpline) allowed.add(row.helpline.replace(/\D/g, ''));
  for (const number of ['108', '112', '102', '104', '14555', '14416', '181', '1098', '1078']) allowed.add(number);
  // Landline-with-STD (e.g. 0471-2528300) and 10-digit mobiles are the risky shapes.
  const scrub = (text: string) => text.replace(/(?:\+?91[\s-]?)?(0\d{2,4}[\s-]?\d{6,8}|\b[6-9]\d{4}[\s-]?\d{5}\b)/g, (match) => {
    const digits = match.replace(/\D/g, '').replace(/^91/, '');
    return allowed.has(digits) || allowed.has(digits.replace(/^0/, '')) ? match : 'the verified helpline (104 / 14555)';
  });
  return { answerEn: scrub(answer.answerEn), answerHi: scrub(answer.answerHi) };
}

function promptFor(input: AssistInput, grounding: string) {
  const scope = [
    input.state ? `Visitor's state/UT code: ${input.state} (never name a facility, hospital or city outside it).` : null,
    input.schemeCode ? `Scheme in focus: ${input.schemeCode}.` : null,
    input.schemeScope === 'state' ? 'The visitor filtered for the state\'s own scheme(s); answer about those, not a central scheme.' : null,
  ].filter(Boolean).join(' ');
  return `You are Medize, a careful Indian public health-scheme guide. Answer the user's query in both English and Hindi. Ground every scheme, eligibility, document, and facility claim only in the supplied catalog JSON. If it does not contain an answer, say so and suggest official verification. Do not make eligibility decisions. Never invent, guess or reformat a phone number: quote a phone number only if it appears verbatim in the catalog JSON, otherwise say the number is unverified and point to 104 / 14555 / 108. Never describe a facility as open 24x7 unless the catalog marks it so. ${scope} Return only a JSON object with string fields answerEn and answerHi.\nUser query: ${input.query}\nPreferred language: ${input.lang ?? 'en'}\nCatalog JSON: ${grounding}`;
}

async function providerText(config: ProviderConfig, prompt: string): Promise<string> {
  const signal = AbortSignal.timeout(TIMEOUT_MS);
  let response: Response;
  if (config.name === 'gemini') {
    response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${config.model}:generateContent`, {
      method: 'POST', signal,
      headers: { 'content-type': 'application/json', 'x-goog-api-key': config.key },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
    });
  } else {
    const endpoint = config.name === 'groq' ? 'https://api.groq.com/openai/v1/chat/completions' : 'https://openrouter.ai/api/v1/chat/completions';
    response = await fetch(endpoint, {
      method: 'POST', signal,
      headers: { authorization: `Bearer ${config.key}`, 'content-type': 'application/json' },
      body: JSON.stringify({ model: config.model, messages: [{ role: 'user', content: prompt }], temperature: 0.2 }),
    });
  }
  if (!response.ok) throw new Error(`Provider request failed with status ${response.status}`);
  const data = await response.json() as Record<string, unknown>;
  if (config.name === 'gemini') {
    const candidates = data.candidates as Array<{ content?: { parts?: Array<{ text?: string }> } }> | undefined;
    return candidates?.[0]?.content?.parts?.map((part) => part.text ?? '').join('') ?? '';
  }
  const choices = data.choices as Array<{ message?: { content?: string } }> | undefined;
  return choices?.[0]?.message?.content ?? '';
}

function parseAnswer(text: string): { answerEn: string; answerHi: string } | null {
  const cleaned = text.trim().replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '');
  try {
    const parsed = JSON.parse(cleaned) as Record<string, unknown>;
    if (typeof parsed.answerEn === 'string' && parsed.answerEn.trim()
      && typeof parsed.answerHi === 'string' && parsed.answerHi.trim()) {
      return { answerEn: parsed.answerEn, answerHi: parsed.answerHi };
    }
  } catch { /* provider response may be plain text; reject and use fallback */ }
  return null;
}

/** Response contract shared with the UI (see `AssistResponse` in shared/types.ts). */
export async function assist(env: Env, input: AssistInput) {
  const grounding = await getGrounding(env, input);
  const offline = offlineAnswer(input, grounding);
  const matched = {
    matchedSchemes: grounding.schemes.map((item) => item.code),
    matchedFacilities: grounding.facilities.map((item) => item.id),
  };
  if (input.allowExternal === false) return { ...offline, providerUsed: null, fallbackUsed: true, ...matched };

  const context = groundingText(grounding);
  for (const config of primaryAndFailover(configs(env))) {
    activeCalls[config.name] += 1;
    try {
      const raw = await providerText(config, promptFor(input, context));
      const parsed = parseAnswer(raw);
      if (!parsed) continue;
      const answer = stripUnverifiedPhones(parsed, grounding);
      return { ...answer, providerUsed: config.name, fallbackUsed: false, ...matched };
    } catch {
      // Rate limits, timeouts, transport errors and server errors all fail over.
    } finally {
      activeCalls[config.name] -= 1;
    }
  }
  return { ...offline, providerUsed: null, fallbackUsed: true, ...matched };
}
