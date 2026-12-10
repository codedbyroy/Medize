import type { Env } from './env';
import type { FacilityRow, SchemeRow } from '../../shared/types';

type Lang = 'en' | 'hi';
type Provider = 'groq' | 'gemini' | 'openrouter';
type AssistInput = { query: string; state?: string; type?: string; schemeCode?: string; lang?: Lang };
type ProviderConfig = { name: Provider; key: string; model: string };

const PRIORITY: Provider[] = ['groq', 'gemini', 'openrouter'];
const activeCalls: Record<Provider, number> = { groq: 0, gemini: 0, openrouter: 0 };
const TIMEOUT_MS = 8_000;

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

async function getGrounding(env: Env, input: AssistInput) {
  const clauses: string[] = [];
  const binds: string[] = [];
  if (input.state) { clauses.push('state_code = ?'); binds.push(input.state); }
  if (input.schemeCode) { clauses.push('code = ?'); binds.push(input.schemeCode); }
  if (input.query.trim()) {
    clauses.push('(name_en LIKE ? OR name_hi LIKE ? OR description_en LIKE ? OR description_hi LIKE ? OR eligibility_en LIKE ? OR eligibility_hi LIKE ?)');
    const term = `%${input.query.trim()}%`;
    binds.push(term, term, term, term, term, term);
  }
  const schemeWhere = clauses.length ? `WHERE ${clauses.join(' AND ')}` : '';
  let schemes = (await env.DB.prepare(`SELECT id, code, name_en, name_hi, level, state_code,
    description_en, description_hi, eligibility_en, eligibility_hi, coverage_en, coverage_hi,
    documents_json, helpline, official_url, source_url FROM schemes ${schemeWhere} ORDER BY level, code LIMIT 6`)
    .bind(...binds).all<SchemeRow>()).results;
  if (!schemes.length && !input.schemeCode && input.query.trim()) {
    // Avoid an empty result just because the visitor used a symptom or synonym
    // absent from scheme descriptions; use state-matched catalog entries.
    schemes = (await env.DB.prepare(`SELECT id, code, name_en, name_hi, level, state_code,
      description_en, description_hi, eligibility_en, eligibility_hi, coverage_en, coverage_hi,
      documents_json, helpline, official_url, source_url FROM schemes
      ${input.state ? 'WHERE state_code = ? OR state_code IS NULL' : ''} ORDER BY level, code LIMIT 4`)
      .bind(...(input.state ? [input.state] : [])).all<SchemeRow>()).results;
  }

  const fClauses: string[] = [];
  const fBinds: string[] = [];
  if (input.state) { fClauses.push('state_code = ?'); fBinds.push(input.state); }
  if (input.type) {
    const type = input.type === 'empanelled_hospital' ? 'hospital' : input.type;
    if (['hospital', 'jan_aushadhi', 'blood_bank', 'helpline'].includes(type)) { fClauses.push('facility_type = ?'); fBinds.push(type); }
  }
  if (input.schemeCode) {
    fClauses.push('EXISTS (SELECT 1 FROM json_each(facilities.scheme_codes_json) AS sc WHERE sc.value = ?)');
    fBinds.push(input.schemeCode);
  }
  if (input.query.trim()) {
    fClauses.push('(name_en LIKE ? OR name_hi LIKE ? OR city LIKE ? OR district LIKE ?)');
    const term = `%${input.query.trim()}%`;
    fBinds.push(term, term, term, term);
  }
  const facilityWhere = fClauses.length ? `WHERE ${fClauses.join(' AND ')}` : '';
  const facilities = (await env.DB.prepare(`SELECT id, name_en, name_hi, facility_type, state_code,
    state_name_en, state_name_hi, district, city, address_en, address_hi, phone, helpline,
    latitude, longitude, scheme_codes_json, documents_json, is_24x7, cashless, official_url, source_url
    FROM facilities ${facilityWhere} ORDER BY facility_type, name_en LIMIT 5`)
    .bind(...fBinds).all<FacilityRow>()).results;
  return { schemes, facilities };
}

function groundingText(grounding: Awaited<ReturnType<typeof getGrounding>>) {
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

function offlineAnswer(input: AssistInput, grounding: Awaited<ReturnType<typeof getGrounding>>) {
  const scheme = grounding.schemes.find((item) => !input.schemeCode || item.code === input.schemeCode) ?? grounding.schemes[0];
  const facility = grounding.facilities[0];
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

export async function assist(env: Env, input: AssistInput) {
  const grounding = await getGrounding(env, input);
  const context = groundingText(grounding);
  const offline = offlineAnswer(input, grounding);
  const available = configs(env);
  for (const config of primaryAndFailover(available)) {
    activeCalls[config.name] += 1;
    try {
      const raw = await providerText(config, promptFor(input, context));
      const answer = parseAnswer(raw);
      if (!answer) continue;
      return {
        ...answer,
        providerUsed: config.name,
        fallbackUsed: false,
        matchedSchemes: grounding.schemes.map((item) => item.code),
        matchedFacilities: grounding.facilities.map((item) => item.id),
      };
    } catch {
      // Rate limits, timeouts, transport errors and server errors all fail over.
    } finally {
      activeCalls[config.name] -= 1;
    }
  }
  return {
    ...offline,
    providerUsed: null,
    fallbackUsed: true,
    matchedSchemes: grounding.schemes.map((item) => item.code),
    matchedFacilities: grounding.facilities.map((item) => item.id),
  };
}
