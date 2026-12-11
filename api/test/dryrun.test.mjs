import { test } from 'node:test';
import assert from 'node:assert/strict';
import worker from '../src/index.js';
const enc = new TextEncoder(), b64 = (u) => Buffer.from(u).toString('base64url');
async function session(secret, email) {
  const h = b64(JSON.stringify({ alg: 'HS256', typ: 'JWT' })), p = b64(JSON.stringify({ uid: 7, email, exp: Math.floor(Date.now() / 1000) + 600 }));
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return `${h}.${p}.${b64(new Uint8Array(await crypto.subtle.sign('HMAC', key, enc.encode(`${h}.${p}`))))}`;
}
test('dry run: second identical run is served from the saved table without calling the server or counting', async () => {
  const cache = new Map(); let counted = 0, serverCalls = 0;
  const stmt = (sql) => ({ bind: (...a) => ({ sql, a,
    first: async () => /FROM dryrun_cache/.test(sql) ? (cache.has(a[0]) && cache.get(a[0]).t > a[1] ? { body: cache.get(a[0]).body } : null)
      : /INSERT INTO ai_usage/.test(sql) ? { count: ++counted } : null,
    run: async () => ({}), all: async () => ({ results: [] }) }) });
  const DB = { prepare: stmt, batch: async (list) => { for (const s of list) if (/INSERT OR REPLACE INTO dryrun_cache/.test(s.sql)) cache.set(s.a[0], { body: s.a[1], t: s.a[2] }); return []; } };
  const env = { DB, SESSION_SECRET: 's', ADMIN_EMAILS: 'boss@x.co', DRYRUN_URL: 'https://dr.test', DRYRUN_KEY: 'k', ALLOWED_ORIGINS: 'https://yourtechbuddy101.com' };
  const real = globalThis.fetch;
  globalThis.fetch = async () => { serverCalls++; return new Response(JSON.stringify({ steps: [{ line: 3 }], out: 'hi', cut: false })); };
  try {
    const tok = await session('s', 'boss@x.co');
    const call = (code) => worker.fetch(new Request('https://api.test/api/dryrun/run', { method: 'POST',
      headers: { 'content-type': 'application/json', authorization: 'Bearer ' + tok }, body: JSON.stringify({ lang: 'java', code, stdin: '' }) }), env);
    const r1 = await call('class Main{}'); assert.equal(r1.status, 200); assert.equal((await r1.json()).out, 'hi');
    const r2 = await call('class Main{}'); assert.equal(r2.status, 200); assert.equal(r2.headers.get('x-dryrun-cache'), 'hit'); assert.equal((await r2.json()).out, 'hi');
    assert.equal(serverCalls, 1); assert.equal(counted, 1);
    await call('class Other{}'); assert.equal(serverCalls, 2);
    // server hiccups are not saved
    globalThis.fetch = async () => { serverCalls++; return new Response(JSON.stringify({ steps: [], error: { line: 0, msg: 'Sandbox error' } })); };
    await call('bad'); await call('bad'); assert.equal(serverCalls, 4);
  } finally { globalThis.fetch = real; }
});
test('dry run: a free signed-in user gets 3 server runs a day, then a Premium answer (402)', async () => {
  let counted = 0;
  const stmt = (sql) => ({ bind: (...a) => ({ sql, a,
    first: async () => /INSERT INTO ai_usage/.test(sql) ? { count: ++counted } : /UPDATE ai_usage/.test(sql) ? null : null,
    run: async () => { if (/UPDATE ai_usage SET count = MAX/.test(sql)) counted = Math.max(0, counted - 1); return {}; }, all: async () => ({ results: [] }) }) });
  const DB = { prepare: stmt, batch: async () => [] };   // no purchases, no grants, nothing cached: a free user
  const env = { DB, SESSION_SECRET: 's', ADMIN_EMAILS: 'boss@x.co', DRYRUN_URL: 'https://dr.test', DRYRUN_KEY: 'k', ALLOWED_ORIGINS: 'https://yourtechbuddy101.com' };
  const real = globalThis.fetch;
  globalThis.fetch = async () => new Response(JSON.stringify({ steps: [{ line: 1 }], out: 'ok', cut: false }));
  try {
    const tok = await session('s', 'free@x.co');
    const call = (code) => worker.fetch(new Request('https://api.test/api/dryrun/run', { method: 'POST',
      headers: { 'content-type': 'application/json', authorization: 'Bearer ' + tok }, body: JSON.stringify({ lang: 'java', code, stdin: '' }) }), env);
    for (let i = 0; i < 3; i++) assert.equal((await call('class A' + i + '{}')).status, 200);
    const r4 = await call('class A4{}');
    assert.equal(r4.status, 402);
    assert.match((await r4.json()).error, /3 free dry runs/);
    assert.equal(counted, 3);                                   // the refused run gives its count back
  } finally { globalThis.fetch = real; }
});
