import { createRemoteJWKSet, jwtVerify } from 'jose';
import { isEntry } from '../../shared/workspace';
import { readBoundedJson } from './request-body';
import { reports } from './reports';
import type { Env } from './env';

let keySet: { issuer: string; verify: ReturnType<typeof createRemoteJWKSet> } | undefined;

function reply(body: unknown, status = 200) {
  return Response.json(body, { status, headers: { 'cache-control': 'private, no-store' } });
}

export function workspaceConfigured(env: Env) {
  return Boolean(env.ACCESS_AUDIENCE && env.ACCESS_TEAM_URL
    && /^https:\/\/[a-z0-9-]+\.cloudflareaccess\.com$/.test(env.ACCESS_TEAM_URL));
}

async function identity(request: Request, issuer: string, audience: string) {
  const assertion = request.headers.get('cf-access-jwt-assertion');
  if (!assertion || assertion.length > 8192) return null;
  try {
    if (keySet?.issuer !== issuer) {
      keySet = { issuer, verify: createRemoteJWKSet(new URL('/cdn-cgi/access/certs', issuer)) };
    }
    const { payload } = await jwtVerify(assertion, keySet.verify, {
      issuer, audience, algorithms: ['RS256'], requiredClaims: ['sub', 'exp'],
    });
    if (payload.type !== 'app' || !payload.sub) return null;
    return JSON.stringify([issuer, payload.sub]);
  } catch {
    return null;
  }
}

export async function workspace(request: Request, env: Env): Promise<Response> {
  const issuer = env.ACCESS_TEAM_URL;
  const audience = env.ACCESS_AUDIENCE;
  if (!issuer || !audience || !workspaceConfigured(env)) {
    return reply({ error: 'workspace_unconfigured' }, 503);
  }
  const url = new URL(request.url);
  if (request.method !== 'GET' && request.headers.get('origin') !== url.origin) {
    return reply({ error: 'origin_required' }, 403);
  }
  const owner = await identity(request, issuer, audience);
  if (!owner) return reply({ error: 'sign_in_required' }, 401);
  if (env.WORKSPACE_LIMIT && !(await env.WORKSPACE_LIMIT.limit({ key: owner })).success) {
    return reply({ error: 'rate_limited' }, 429);
  }
  if (/^\/api\/workspace\/reports(?:\/|$)/.test(url.pathname)) return reports(request, env.DB, owner);
  const match = /^\/api\/workspace\/entries\/([a-f0-9-]{36})$/.exec(url.pathname);
  const id = match?.[1];
  const collection = url.pathname === '/api/workspace/entries';

  if (collection && request.method === 'GET') {
    const { results } = await env.DB.prepare(
      'SELECT id, payload FROM workspace_entries WHERE owner = ? ORDER BY day DESC, id',
    ).bind(owner).all<{ id: string; payload: string }>();
    return reply(results.map((entry) => ({ ...JSON.parse(entry.payload), id: entry.id })));
  }
  if (request.method === 'DELETE' && (id || collection)) {
    const statement = id
      ? env.DB.prepare('DELETE FROM workspace_entries WHERE owner = ? AND id = ?').bind(owner, id)
      : env.DB.prepare('DELETE FROM workspace_entries WHERE owner = ?').bind(owner);
    await statement.run();
    return reply({ ok: true });
  }
  if ((!collection || request.method !== 'POST') && (!id || request.method !== 'PUT')) {
    return reply({ error: 'not_found' }, 404);
  }
  if (!request.headers.get('content-type')?.startsWith('application/json')) return reply({ error: 'invalid_entry' }, 400);
  const entry = await readBoundedJson(request, 16384).catch(() => null);
  if (!isEntry(entry)) return reply({ error: 'invalid_entry' }, 400);

  // Store only the fields in the schema, even if callers send extra information.
  const { kind, date } = entry;
  const fields = entry.kind === 'metric'
    ? { metric: entry.metric, value: entry.value }
    : {
        title: entry.title, detail: entry.detail,
        ...('time' in entry ? { time: entry.time } : {}),
        ...(entry.kind === 'medication' ? { status: entry.status, dosage: entry.dosage } : {}),
        ...(entry.kind === 'journal' ? { mood: entry.mood, stress: entry.stress, rest: entry.rest } : {}),
        ...(entry.kind === 'emergency' ? { phone: entry.phone } : {}),
      };
  const payload = JSON.stringify({ kind, date, ...fields });
  if (id) {
    const update = await env.DB.prepare(
      'UPDATE workspace_entries SET day = ?, payload = ? WHERE owner = ? AND id = ?',
    ).bind(date, payload, owner, id).run();
    return update.meta.changes ? reply({ ...JSON.parse(payload), id }) : reply({ error: 'not_found' }, 404);
  }
  const newId = crypto.randomUUID();
  const insert = await env.DB.prepare(
    'INSERT INTO workspace_entries(owner, id, day, payload) SELECT ?, ?, ?, ? WHERE (SELECT COUNT(*) FROM workspace_entries WHERE owner = ?) < 2000',
  ).bind(owner, newId, date, payload, owner).run();
  return insert.meta.changes ? reply({ ...JSON.parse(payload), id: newId }, 201) : reply({ error: 'entry_limit' }, 409);
}
