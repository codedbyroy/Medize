/** Cloudflare Worker HTTP API backed by D1. */
import type { Env } from './env';
import type { FacilityRow, SchemeRow } from '../../shared/types';
import { readBoundedJson } from './request-body';
import { assist } from './llm';
import { workspace, workspaceConfigured } from './workspace';

const CORS_HEADERS: Record<string, string> = {
  'access-control-allow-origin': '*',
  'access-control-allow-methods': 'GET, POST, OPTIONS',
  'access-control-allow-headers': 'content-type, authorization',
  'access-control-max-age': '86400',
};

function json(data: unknown, status = 200, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', ...CORS_HEADERS, ...headers },
  });
}

function parseArray<T>(value: unknown): T[] {
  if (Array.isArray(value)) return value as T[];
  if (typeof value !== 'string') return [];
  try {
    const parsed: unknown = JSON.parse(value);
    return Array.isArray(parsed) ? parsed as T[] : [];
  } catch {
    return [];
  }
}

function mapScheme(row: SchemeRow) {
  return {
    id: row.id,
    code: row.code,
    nameEn: row.name_en,
    nameHi: row.name_hi,
    level: row.level,
    stateCode: row.state_code,
    descriptionEn: row.description_en,
    descriptionHi: row.description_hi,
    eligibilityEn: row.eligibility_en,
    eligibilityHi: row.eligibility_hi,
    coverageEn: row.coverage_en,
    coverageHi: row.coverage_hi,
    documents: parseArray(row.documents_json),
    helpline: row.helpline,
    officialUrl: row.official_url,
    sourceUrl: row.source_url,
  };
}

function mapFacility(row: FacilityRow) {
  return {
    id: row.id,
    nameEn: row.name_en,
    nameHi: row.name_hi,
    facilityType: row.facility_type,
    stateCode: row.state_code,
    stateNameEn: row.state_name_en,
    stateNameHi: row.state_name_hi,
    district: row.district,
    city: row.city,
    addressEn: row.address_en,
    addressHi: row.address_hi,
    phone: row.phone,
    helpline: row.helpline,
    latitude: row.latitude,
    longitude: row.longitude,
    schemeCodes: parseArray(row.scheme_codes_json),
    documents: parseArray(row.documents_json),
    is24x7: Boolean(row.is_24x7),
    cashless: Boolean(row.cashless),
    officialUrl: row.official_url,
    sourceUrl: row.source_url,
  };
}

function safeInt(value: string | null, fallback: number, min: number, max: number): number {
  if (value === null || !/^\d+$/.test(value)) return fallback;
  return Math.min(max, Math.max(min, Number(value)));
}

function schemeQuery(params: URLSearchParams) {
  const clauses: string[] = [];
  const binds: (string | number)[] = [];
  const state = params.get('state') ?? params.get('stateCode');
  const level = params.get('level');
  const category = params.get('category');
  const query = params.get('q');
  if (state) { clauses.push('state_code = ?'); binds.push(state); }
  if (level && ['central', 'state'].includes(level)) { clauses.push('level = ?'); binds.push(level); }
  if (category) {
    // The catalog's only classification dimension is central/state; accept the
    // scheme code as a useful category alias for clients that supply one.
    clauses.push('(level = ? OR code = ?)'); binds.push(category, category);
  }
  if (query) {
    clauses.push('(name_en LIKE ? OR name_hi LIKE ? OR code LIKE ? OR description_en LIKE ? OR description_hi LIKE ?)');
    const like = `%${query}%`;
    binds.push(like, like, like, like, like);
  }
  return { where: clauses.length ? `WHERE ${clauses.join(' AND ')}` : '', binds };
}

const SCHEME_SELECT = `SELECT id, code, name_en, name_hi, level, state_code,
  description_en, description_hi, eligibility_en, eligibility_hi, coverage_en,
  coverage_hi, documents_json, helpline, official_url, source_url FROM schemes`;
const FACILITY_SELECT = `SELECT id, name_en, name_hi, facility_type, state_code,
  state_name_en, state_name_hi, district, city, address_en, address_hi, phone,
  helpline, latitude, longitude, scheme_codes_json, documents_json, is_24x7,
  cashless, official_url, source_url FROM facilities`;

async function route(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);
  const path = url.pathname;

  if (path === '/api/health' && request.method === 'GET') {
    let db: 'ready' | 'unavailable' = 'ready';
    let counts = { schemes: 0, facilities: 0, states: 0 };
    try {
      const result = await env.DB.prepare(`SELECT
        (SELECT COUNT(*) FROM schemes) AS schemes,
        (SELECT COUNT(*) FROM facilities) AS facilities,
        (SELECT COUNT(*) FROM (SELECT state_code FROM facilities UNION SELECT state_code FROM schemes WHERE state_code IS NOT NULL)) AS states`).first<{ schemes: number; facilities: number; states: number }>();
      if (!result) throw new Error('Health query returned no result');
      counts = { schemes: Number(result.schemes), facilities: Number(result.facilities), states: Number(result.states) };
    } catch {
      db = 'unavailable';
    }
    const providers = {
      groq: Boolean(env.GROQ_API_KEY),
      gemini: Boolean(env.GEMINI_API_KEY),
      openrouter: Boolean(env.OPENROUTER_API_KEY),
    };
    return json({
      ok: db === 'ready', status: db === 'ready' ? 'ok' : 'degraded',
      service: env.APP_NAME ?? 'Medize', version: '0.1.0', db, counts,
      providers,
    }, db === 'ready' ? 200 : 503);
  }

  if (path === '/api/states' && request.method === 'GET') {
    const result = await env.DB.prepare(`SELECT state_code AS code,
      MAX(state_name_en) AS nameEn, MAX(state_name_hi) AS nameHi,
      SUM(facility_count) AS facilityCount, SUM(scheme_count) AS schemeCount
      FROM (
        SELECT state_code, state_name_en, state_name_hi, COUNT(*) AS facility_count, 0 AS scheme_count
          FROM facilities GROUP BY state_code
        UNION ALL
        SELECT state_code, NULL, NULL, 0, COUNT(*) FROM schemes
          WHERE state_code IS NOT NULL GROUP BY state_code
      ) GROUP BY state_code ORDER BY nameEn, code`).all<{ code: string; nameEn: string | null; nameHi: string | null; facilityCount: number; schemeCount: number }>();
    return json({ items: result.results.map((row) => ({
      code: row.code, nameEn: row.nameEn ?? row.code, nameHi: row.nameHi ?? row.code,
      facilityCount: Number(row.facilityCount), schemeCount: Number(row.schemeCount),
    })) });
  }

  if (path === '/api/schemes' && request.method === 'GET') {
    const { where, binds } = schemeQuery(url.searchParams);
    const result = await env.DB.prepare(`${SCHEME_SELECT} ${where} ORDER BY level, code`).bind(...binds).all<SchemeRow>();
    return json({ items: result.results.map(mapScheme) });
  }

  if (path === '/api/facilities' && request.method === 'GET') {
    const clauses: string[] = [];
    const binds: (string | number)[] = [];
    const state = url.searchParams.get('state') ?? url.searchParams.get('stateCode');
    const type = url.searchParams.get('type') ?? url.searchParams.get('facilityType');
    const scheme = url.searchParams.get('scheme') ?? url.searchParams.get('schemeCode');
    const level = url.searchParams.get('level');
    const query = url.searchParams.get('q');
    if (state) { clauses.push('state_code = ?'); binds.push(state); }
    if (type) {
      const normalizedType = type === 'empanelled_hospital' ? 'hospital' : type;
      if (!['hospital', 'jan_aushadhi', 'blood_bank', 'helpline'].includes(normalizedType)) {
        return json({ error: 'Invalid facility type', code: 'invalid_type' }, 400);
      }
      clauses.push('facility_type = ?'); binds.push(normalizedType);
    }
    if (scheme) {
      clauses.push('EXISTS (SELECT 1 FROM json_each(facilities.scheme_codes_json) AS sc WHERE sc.value = ?)');
      binds.push(scheme);
    }
    if (level) {
      // "State schemes" = facilities linked to at least one scheme whose level is `state`.
      if (!['central', 'state'].includes(level)) return json({ error: 'Invalid scheme level', code: 'invalid_level' }, 400);
      clauses.push(`EXISTS (SELECT 1 FROM json_each(facilities.scheme_codes_json) AS sc
        JOIN schemes AS sch ON sch.code = sc.value WHERE sch.level = ?)`);
      binds.push(level);
    }
    if (query) {
      clauses.push('(name_en LIKE ? OR name_hi LIKE ? OR city LIKE ? OR district LIKE ? OR address_en LIKE ? OR address_hi LIKE ?)');
      const like = `%${query}%`;
      binds.push(like, like, like, like, like, like);
    }
    const where = clauses.length ? `WHERE ${clauses.join(' AND ')}` : '';
    const limit = safeInt(url.searchParams.get('limit'), 50, 1, 200);
    const offset = safeInt(url.searchParams.get('offset'), 0, 0, 1_000_000);
    const count = await env.DB.prepare(`SELECT COUNT(*) AS total FROM facilities ${where}`).bind(...binds).first<{ total: number }>();
    const result = await env.DB.prepare(`${FACILITY_SELECT} ${where} ORDER BY facility_type, name_en LIMIT ? OFFSET ?`)
      .bind(...binds, limit, offset).all<FacilityRow>();
    return json({ items: result.results.map(mapFacility), total: Number(count?.total ?? 0), limit, offset });
  }

  const schemeMatch = path.match(/^\/api\/schemes\/([^/]+)$/);
  if (schemeMatch && request.method === 'GET') {
    const id = decodeURIComponent(schemeMatch[1]);
    const row = await env.DB.prepare(`${SCHEME_SELECT} WHERE id = ? OR code = ? LIMIT 1`).bind(id, id).first<SchemeRow>();
    return row ? json(mapScheme(row)) : json({ error: 'Scheme not found', code: 'not_found' }, 404);
  }

  const facilityMatch = path.match(/^\/api\/facilities\/([^/]+)$/);
  if (facilityMatch && request.method === 'GET') {
    const id = decodeURIComponent(facilityMatch[1]);
    const row = await env.DB.prepare(`${FACILITY_SELECT} WHERE id = ? LIMIT 1`).bind(id).first<FacilityRow>();
    return row ? json(mapFacility(row)) : json({ error: 'Facility not found', code: 'not_found' }, 404);
  }

  if (path === '/api/assist' && request.method === 'POST') {
    if (env.ASSIST_LIMIT) {
      const key = request.headers.get('cf-connecting-ip') || 'unknown';
      if (!(await env.ASSIST_LIMIT.limit({ key })).success) return json({ error: 'Try again later', code: 'rate_limited' }, 429);
    }
    let body: unknown;
    try { body = await readBoundedJson(request, 16384); } catch { return json({ error: 'Invalid JSON body', code: 'invalid_json' }, 400); }
    if (!body || typeof body !== 'object' || Array.isArray(body)) return json({ error: 'Expected a JSON object', code: 'invalid_request' }, 400);
    const input = body as Record<string, unknown>;
    if (typeof input.query !== 'string' || !input.query.trim() || input.query.length > 2000) {
      return json({ error: 'query must be a non-empty string of at most 2000 characters', code: 'invalid_query' }, 400);
    }
    if (input.lang !== undefined && input.lang !== 'en' && input.lang !== 'hi') return json({ error: 'lang must be en or hi', code: 'invalid_language' }, 400);
    if (input.schemeScope !== undefined && input.schemeScope !== null && input.schemeScope !== 'state') {
      return json({ error: 'schemeScope must be "state" when supplied', code: 'invalid_context' }, 400);
    }
    for (const field of ['state', 'type', 'schemeCode'] as const) {
      const value = input[field];
      if (value !== undefined && value !== null && (typeof value !== 'string' || value.length > 40)) {
        return json({ error: `${field} must be a short string`, code: 'invalid_context' }, 400);
      }
    }
    if (input.allowExternal !== undefined && typeof input.allowExternal !== 'boolean') {
      return json({ error: 'allowExternal must be a boolean', code: 'invalid_context' }, 400);
    }
    // Empty context values (e.g. an unset filter in the UI) mean "no filter".
    const context = {
      query: input.query,
      allowExternal: input.allowExternal as boolean | undefined,
      state: typeof input.state === 'string' && input.state ? input.state : undefined,
      type: typeof input.type === 'string' && input.type ? input.type : undefined,
      schemeCode: typeof input.schemeCode === 'string' && input.schemeCode ? input.schemeCode : undefined,
      schemeScope: input.schemeScope === 'state' ? 'state' as const : undefined,
      lang: input.lang === 'hi' ? 'hi' as const : 'en' as const,
    };
    return json(await assist(env, context), 200, { 'cache-control': 'no-store' });
  }

  if (request.method !== 'GET' && request.method !== 'POST') {
    return json({ error: 'Method not allowed', code: 'method_not_allowed' }, 405);
  }
  return json({ error: 'Not found', code: 'not_found' }, 404);
}

export default {
  async scheduled(_controller: { scheduledTime: number; cron: string }, env: Env, _ctx: ExecutionContext): Promise<void> {
    try {
      await env.DB.prepare("CREATE TABLE IF NOT EXISTS sync_meta (key TEXT PRIMARY KEY, value TEXT)").run();
      await env.DB.prepare("INSERT INTO sync_meta (key, value) VALUES ('last_synced', ?) ON CONFLICT(key) DO UPDATE SET value=excluded.value").bind(new Date().toISOString()).run();
    } catch {}
  },
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (!url.pathname.startsWith('/api/')) {
      if (env.ASSETS) {
        return env.ASSETS.fetch(request);
      }
    }
    if (url.pathname === '/api/workspace-status' && request.method === 'GET') {
      return Response.json({ configured: workspaceConfigured(env) }, { headers: { 'cache-control': 'no-store' } });
    }
    if (url.pathname.startsWith('/api/workspace/')) {
      try {
        return await workspace(request, env);
      } catch {
        return Response.json({ error: 'workspace_unavailable' }, {
          status: 503, headers: { 'cache-control': 'private, no-store' },
        });
      }
    }
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS_HEADERS });
    try {
      return await route(request, env);
    } catch {
      return json({ error: 'Internal server error', code: 'internal_error' }, 500);
    }
  },
} satisfies ExportedHandler<Env>;
