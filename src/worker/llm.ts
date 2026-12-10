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
export type AssistInput = { query: string; state?: string; type?: string; schemeCode?: string; lang?: Lang };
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
async function querySchemes(env: Env, input: AssistInput, terms: string[]): Promise<SchemeRow[]> {
  const clauses: string[] = [];
  const binds: string[] = [];
  if (input.schemeCode) { clauses.push('code = ?'); binds.push(input.schemeCode); }
  else if (input.state) { clauses.push('(state_code = ? OR state_code IS NULL)'); binds.push(input.state); }
  if (terms.length) {
    const text = termClause(SCHEME_TEXT_COLUMNS, terms);
    clauses.push(text.sql); binds.push(...text.binds);
  }
  const where = clauses.length ? `WHERE ${clauses.join(' AND ')}` : '';
  const result = await env.DB.prepare(`${SCHEME_SELECT} ${where} ORDER BY level, code LIMIT ${SCHEME_LIMIT}`).bind(...binds).all<SchemeRow>();
  return result.results;
}

/** Facilities matching state / type / scheme and, when `terms` is non-empty, any keyword term. */
async function queryFacilities(env: Env, input: AssistInput, terms: string[]): Promise<FacilityRow[]> {
  const clauses: string[] = [];
  const binds: string[] = [];
  if (input.state) { clauses.push('state_code = ?'); binds.push(input.state); }
  if (input.type) {
    const type = input.type === 'empanelled_hospital' ? 'hospital' : input.type;
    if (FACILITY_TYPES.includes(type)) { clauses.push('facility_type = ?'); binds.push(type); }
  }
  if (input.schemeCode) {
    clauses.push('EXISTS (SELECT 1 FROM json_each(facilities.scheme_codes_json) AS sc WHERE sc.value = ?)');
    binds.push(input.schemeCode);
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
 */
async function getGrounding(env: Env, input: AssistInput): Promise<Grounding> {
  const terms = searchTerms(input.query);
  const hasSchemeContext = Boolean(input.schemeCode || input.state);
  const hasFacilityContext = Boolean(input.state || input.type || input.schemeCode);

  let schemes = await querySchemes(env, input, terms);
  if (!schemes.length && terms.length && hasSchemeContext) schemes = await querySchemes(env, input, []);

  let facilities = await queryFacilities(env, input, terms);
  if (!facilities.length && terms.length && hasFacilityContext) facilities = await queryFacilities(env, input, []);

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
    if (requiredHi.length) hi.push(`ये आवश्यक दस्तावेज़ साथ रखें: ${requiredHi.join('؛ ')}।`);
    if (scheme.helpline) { en.push(`For current eligibility confirmation, call ${scheme.helpline}.`); hi.push(`पात्रता की पुष्टि के लिए ${scheme.helpline} पर कॉल करें।`); }
  } else {
    en.push('No matching scheme record was found in the available catalog. Check with your state health department or the official scheme portal.');
    hi.push('उपलब्ध सूची में कोई मेल खाती योजना नहीं मिली। अपने राज्य के स्वास्थ्य विभाग या आधिकारिक योजना पोर्टल से पुष्टि करें।');
  }
  if (facility) {
    en.push(`Matching facility: ${facility.name_en}${facility.city ? `, ${facility.city}` : ''}${facility.phone ? `; phone ${facility.phone}` : ''}.`);
    hi.push(`संबंधित केंद्र: ${facility.name_hi}${facility.city ? `, ${facility.city}` : ''}${facility.phone ? `; फोन ${facility.phone}` : ''}।`);
  }
  en.push('Eligibility is indicative; final approval depends on official records and scheme rules.');
  hi.push('यह पात्रता जानकारी केवल मार्गदर्शन है; अंतिम स्वीकृति आधिकारिक रिकॉर्ड और योजना नियमों पर निर्भर है।');
  return { answerEn: en.join(' '), answerHi: hi.join(' ') };
}

function promptFor(input: AssistInput, grounding: string) {
  return `You are Medize, a careful Indian public health-scheme guide. Answer the user's query in both English and Hindi. Ground every scheme, eligibility, document, and facility claim only in the supplied catalog JSON. If it does not contain an answer, say so and suggest official verification. Do not make eligibility decisions. Return only a JSON object with string fields answerEn and answerHi.\nUser query: ${input.query}\nPreferred language: ${input.lang ?? 'en'}\nCatalog JSON: ${grounding}`;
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
    if (typeof parsed.answerEn === 'string' && typeof parsed.answerHi === 'string') {
      return { answerEn: parsed.answerEn, answerHi: parsed.answerHi };
    }
  } catch { /* provider response may be plain text; reject and use fallback */ }
  return null;
}

/** Response contract shared with the UI (see `AssistResponse` in shared/types.ts). */
export async function assist(env: Env, input: AssistInput) {
  const grounding = await getGrounding(env, input);
  const context = groundingText(grounding);
  const offline = offlineAnswer(input, grounding);
  const matched = {
    matchedSchemes: grounding.schemes.map((item) => item.code),
    matchedFacilities: grounding.facilities.map((item) => item.id),
  };
  for (const config of primaryAndFailover(configs(env))) {
    activeCalls[config.name] += 1;
    try {
      const raw = await providerText(config, promptFor(input, context));
      const answer = parseAnswer(raw);
      if (!answer) continue;
      return { ...answer, providerUsed: config.name, fallbackUsed: false, ...matched };
    } catch {
      // Rate limits, timeouts, transport errors and server errors all fail over.
    } finally {
      activeCalls[config.name] -= 1;
    }
  }
  return { ...offline, providerUsed: null, fallbackUsed: true, ...matched };
}
