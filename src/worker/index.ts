/**
 * Medize / Swasthya Setu — Cloudflare Worker entry point.
 *
 * Serves the read API over the D1 `DB` binding. All secrets (GROQ_API_KEY,
 * GEMINI_API_KEY, OPENROUTER_API_KEY) are read from Worker secrets at runtime
 * and are never hardcoded here or in wrangler.toml.
 */
import type { Env } from './env';
import type { FacilityRow, HealthResponse, SchemeRow } from '../../shared/types';

const CORS_HEADERS: Record<string, string> = {
  'access-control-allow-origin': '*',
  'access-control-allow-methods': 'GET, OPTIONS',
  'access-control-allow-headers': 'content-type',
};

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', ...CORS_HEADERS },
  });
}

interface FacilityQuery {
  state?: string;
  type?: string;
  scheme?: string;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }
    if (request.method !== 'GET') {
      return json({ error: 'Method not allowed', code: 'method_not_allowed' }, 405);
    }

    const url = new URL(request.url);

    if (url.pathname === '/api/health') {
      let db: HealthResponse['db'] = 'unavailable';
      try {
        await env.DB.prepare('SELECT 1 AS ok').first();
        db = 'ready';
      } catch {
        db = 'unavailable';
      }
      const body: HealthResponse = {
        ok: db === 'ready',
        service: env.APP_NAME ?? 'Medize',
        version: '0.1.0',
        db,
      };
      return json(body);
    }

    if (url.pathname === '/api/schemes') {
      const rows = await env.DB.prepare(
        `SELECT id, code, name_en, name_hi, level, state_code, helpline, official_url
           FROM schemes
          ORDER BY level, code`,
      ).all<SchemeRow>();
      return json({ items: rows.results });
    }

    if (url.pathname === '/api/facilities') {
      const params: FacilityQuery = {
        state: url.searchParams.get('state') ?? undefined,
        type: url.searchParams.get('type') ?? undefined,
        scheme: url.searchParams.get('scheme') ?? undefined,
      };

      const where: string[] = [];
      const binds: string[] = [];
      if (params.state) {
        where.push('state_code = ?');
        binds.push(params.state);
      }
      if (params.type) {
        where.push('facility_type = ?');
        binds.push(params.type);
      }
      if (params.scheme) {
        where.push('EXISTS (SELECT 1 FROM json_each(facilities.scheme_codes_json) WHERE json_each.value = ?)');
        binds.push(params.scheme);
      }

      const sql =
        `SELECT id, name_en, name_hi, facility_type, state_code, district, city,
                scheme_codes_json, is_24x7, cashless
           FROM facilities
          ${where.length > 0 ? `WHERE ${where.join(' AND ')}` : ''}
          ORDER BY facility_type, name_en
          LIMIT 200`;

      const rows = await env.DB.prepare(sql).bind(...binds).all<FacilityRow>();
      return json({ items: rows.results });
    }

    return json({ error: 'Not found', code: 'not_found' }, 404);
  },
} satisfies ExportedHandler<Env>;
