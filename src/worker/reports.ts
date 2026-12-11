type ReportFile = { content: number[] | Uint8Array; mime: string; name: string };
const types: Record<string, number[]> = {
  'application/pdf': [37, 80, 68, 70, 45],
  'image/png': [137, 80, 78, 71, 13, 10, 26, 10],
  'image/jpeg': [255, 216, 255],
};
const maxBytes = 512 * 1024;
const categories = new Set(['lab', 'imaging', 'other']);

function response(body: unknown, status = 200) {
  return Response.json(body, { status, headers: { 'cache-control': 'private, no-store' } });
}

async function readUpload(request: Request, signature: number[]) {
  if (!request.body) return null;
  const reader = request.body.getReader();
  const bytes = new Uint8Array(maxBytes);
  let length = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      if (length + value.length > maxBytes) {
        await reader.cancel();
        return null;
      }
      bytes.set(value, length);
      length += value.length;
    }
  } finally {
    reader.releaseLock();
  }
  return length >= signature.length && signature.every((byte, index) => bytes[index] === byte)
    ? bytes.slice(0, length) : null;
}

function decodedHeader(request: Request, key: string) {
  try { return decodeURIComponent(request.headers.get(key) ?? '').trim(); } catch { return ''; }
}

export async function reports(request: Request, db: D1Database, owner: string) {
  const path = new URL(request.url).pathname;
  const list = path === '/api/workspace/reports';
  const id = /^\/api\/workspace\/reports\/([a-f0-9-]{36})$/.exec(path)?.[1];
  if (list && request.method === 'GET') {
    const { results } = await db.prepare(
      'SELECT id, name, category, note, mime, created_at FROM workspace_reports WHERE owner = ? ORDER BY created_at DESC, id',
    ).bind(owner).all();
    return response(results);
  }
  if (list && request.method === 'POST') {
    const mime = request.headers.get('content-type') ?? '';
    const name = decodedHeader(request, 'x-report-name');
    const note = decodedHeader(request, 'x-report-note');
    const category = request.headers.get('x-report-category') ?? '';
    if (!Object.hasOwn(types, mime) || !name || name.length > 120 || note.length > 500 || !categories.has(category)) {
      return response({ error: 'invalid_report' }, 400);
    }
    const file = await readUpload(request, types[mime]);
    if (!file) return response({ error: 'invalid_file_or_size' }, 400);
    const newId = crypto.randomUUID();
    const inserted = await db.prepare(
      'INSERT INTO workspace_reports(owner, id, name, category, note, mime, content) SELECT ?, ?, ?, ?, ?, ?, ? WHERE (SELECT COUNT(*) FROM workspace_reports WHERE owner = ?) < 20',
    ).bind(owner, newId, name, category, note, mime, file, owner).run();
    return inserted.meta.changes ? response({ id: newId }, 201) : response({ error: 'report_limit' }, 409);
  }
  if (id && request.method === 'GET') {
    const file = await db.prepare(
      'SELECT name, mime, content FROM workspace_reports WHERE owner = ? AND id = ?',
    ).bind(owner, id).first<ReportFile>();
    if (!file) return response({ error: 'not_found' }, 404);
    const name = encodeURIComponent(file.name).replace(/[!'()*]/g, (char) => '%' + char.charCodeAt(0).toString(16));
    return new Response(Uint8Array.from(file.content), { headers: {
      'cache-control': 'private, no-store',
      'content-type': file.mime,
      'content-disposition': `attachment; filename*=UTF-8''${name}`,
      'x-content-type-options': 'nosniff',
      'content-security-policy': "default-src 'none'; sandbox",
    } });
  }
  if (id && request.method === 'DELETE') {
    await db.prepare('DELETE FROM workspace_reports WHERE owner = ? AND id = ?').bind(owner, id).run();
    return response({ ok: true });
  }
  return response({ error: 'not_found' }, 404);
}
