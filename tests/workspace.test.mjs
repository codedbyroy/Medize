import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { SignJWT, exportJWK, generateKeyPair } from 'jose';
import { callWorker, d1, openDatabase } from './helpers/worker-harness.mjs';

const collection = '/api/workspace/entries';
const team = 'https://medize-test.cloudflareaccess.com';
const audience = 'synthetic-audience';
const origin = 'https://medize.test';
const sample = { kind: 'metric', date: '2026-12-10', metric: 'sleep', value: 7.5 };

test('private workspace fails closed without a configured identity provider', async () => {
  const response = await callWorker({}, collection);
  assert.equal(response.status, 503);
  assert.equal(response.headers.get('cache-control'), 'private, no-store');
});

test('workspace verifies Access tokens and isolates list, update and deletion by owner', async (t) => {
  const { publicKey, privateKey } = await generateKeyPair('RS256');
  const key = { ...await exportJWK(publicKey), kid: 'fixture-key', alg: 'RS256' };
  t.mock.method(globalThis, 'fetch', async (url) => {
    assert.equal(String(url), team + '/cdn-cgi/access/certs');
    return Response.json({ keys: [key] });
  });
  const sign = (subject, aud = audience) => new SignJWT({ type: 'app' })
    .setProtectedHeader({ alg: 'RS256', kid: 'fixture-key' })
    .setIssuer(team).setAudience(aud).setSubject(subject).setExpirationTime('5m').sign(privateKey);
  const db = openDatabase();
  t.after(() => db.close());
  db.exec(readFileSync(new URL('../db/migrations/0001_workspace.sql', import.meta.url), 'utf8'));
  db.exec(readFileSync(new URL('../db/migrations/0002_reports.sql', import.meta.url), 'utf8'));
  const env = { DB: d1(db), ACCESS_TEAM_URL: team, ACCESS_AUDIENCE: audience };
  const alice = await sign('fixture-a');
  const bob = await sign('fixture-b');
  const request = (token, { path = collection, method = 'GET', body, requestOrigin = origin } = {}) =>
    callWorker(env, path, { method, body, headers: { 'cf-access-jwt-assertion': token, origin: requestOrigin } });

  assert.equal((await request('fake')).status, 401);
  assert.equal((await request(await sign('fixture-a', 'wrong'))).status, 401);
  assert.equal((await request(alice, { method: 'POST', body: sample, requestOrigin: 'https://other.test' })).status, 403);
  assert.equal((await request(alice, { method: 'POST', body: { ...sample, date: '2026-02-30' } })).status, 400);
  const create = await request(alice, { method: 'POST', body: { ...sample, unused: 'discard this' } });
  assert.equal(create.status, 201);
  const saved = await create.json();
  assert.deepEqual(saved, { ...sample, id: saved.id });
  assert.deepEqual(await (await request(bob)).json(), []);
  const path = `${collection}/${saved.id}`;
  assert.equal((await request(bob, { path, method: 'PUT', body: { ...sample, value: 6 } })).status, 404);
  await request(bob, { path, method: 'DELETE' });
  assert.deepEqual(await (await request(alice)).json(), [saved]);
  assert.equal((await request(alice, { path, method: 'PUT', body: { ...sample, value: 8 } })).status, 200);
  assert.equal((await (await request(alice)).json())[0].value, 8);
  await request(alice, { method: 'DELETE' });
  assert.deepEqual(await (await request(alice)).json(), []);

  const reports = '/api/workspace/reports';
  const uploadHeaders = {
    'cf-access-jwt-assertion': alice, origin, 'content-type': 'application/pdf',
    'x-report-name': 'Synthetic%20report.pdf', 'x-report-category': 'lab',
  };
  const upload = (body) => callWorker(env, reports, { method: 'POST', body, headers: uploadHeaders });
  assert.equal((await upload(Uint8Array.of(0, 1, 2))).status, 400);
  const fixture = new TextEncoder().encode('%PDF-synthetic test bytes');
  const uploaded = await upload(fixture);
  assert.equal(uploaded.status, 201);
  const report = await uploaded.json();
  const file = `${reports}/${report.id}`;
  assert.deepEqual(await (await request(bob, { path: reports })).json(), []);
  assert.equal((await request(bob, { path: file })).status, 404);
  await request(bob, { path: file, method: 'DELETE' });
  const download = await request(alice, { path: file });
  assert.match(download.headers.get('content-disposition'), /^attachment/);
  assert.equal(download.headers.get('cache-control'), 'private, no-store');
  assert.deepEqual(new Uint8Array(await download.arrayBuffer()), fixture);
  await request(alice, { path: file, method: 'DELETE' });
  assert.equal((await request(alice, { path: file })).status, 404);
});
