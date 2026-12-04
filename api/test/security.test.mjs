// Run: make test   (plain Node, no packages). Exercises the Worker with a fake D1, never the real API.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import worker from '../src/index.js';

const enc = new TextEncoder(), b64 = (u) => Buffer.from(u).toString('base64url');
function fakeEnv(extra = {}) {
  const writes = [];
  const DB = { prepare: (sql) => ({ bind: (...a) => ({
    first: async () => (/COUNT/.test(sql) ? { n: 0 } : /FROM purchases/.test(sql) ? { id: 1, status: 'created', user_id: 1 } : null),
    run: async () => { writes.push({ sql, a }); return {}; },
    all: async () => ({ results: [] }),
  }) }) };
  return { env: { DB, ALLOWED_ORIGINS: 'https://yourtechbuddy101.com', SESSION_SECRET: 'test-secret', ...extra }, writes };
}
const post = (env, path, body, headers = {}) => worker.fetch(new Request('https://api.test' + path, { method: 'POST', headers: { 'content-type': 'application/json', ...headers }, body: JSON.stringify(body) }), env);
async function session(secret, uid = 1) {
  const h = b64(JSON.stringify({ alg: 'HS256', typ: 'JWT' })), p = b64(JSON.stringify({ uid, email: 'learner@example.com', exp: Math.floor(Date.now() / 1000) + 600 }));
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return `${h}.${p}.${b64(new Uint8Array(await crypto.subtle.sign('HMAC', key, enc.encode(`${h}.${p}`))))}`;
}

test('feedback keeps only http(s) links or site paths as the page (shown as a link in admin)', async () => {
  for (const [page, want] of [['javascript:alert(1)', ''], ['JaVaScRiPt:x', ''], ['//evil.example', ''], ['data:text/html,x', ''],
    ['https://yourtechbuddy101.com/dsa/', 'https://yourtechbuddy101.com/dsa/'], ['/companies/', '/companies/']]) {
    const { env, writes } = fakeEnv();
    const r = await post(env, '/api/feedback', { message: 'hello there', email: 'a@b.co', page });
    assert.equal(r.status, 200);
    assert.equal(writes[0].a[6], want, `page ${page}`);
  }
});

test('payment verify refuses when the Razorpay secret is missing', async () => {
  const { env } = fakeEnv();
  const r = await post(env, '/api/pay/verify', { razorpay_order_id: 'order_1', razorpay_payment_id: 'pay_1', razorpay_signature: 'x' }, { authorization: 'Bearer ' + await session('test-secret') });
  assert.equal(r.status, 503);
});

test('payment verify rejects a wrong signature', async () => {
  const { env } = fakeEnv({ RAZORPAY_KEY_SECRET: 'rzp-secret' });
  const r = await post(env, '/api/pay/verify', { razorpay_order_id: 'order_1', razorpay_payment_id: 'pay_1', razorpay_signature: 'deadbeef' }, { authorization: 'Bearer ' + await session('test-secret') });
  assert.equal(r.status, 400);
});

test('a session signed with another secret is not accepted', async () => {
  const { env } = fakeEnv();
  const r = await worker.fetch(new Request('https://api.test/api/me', { headers: { authorization: 'Bearer ' + await session('wrong') } }), env);
  assert.equal(r.status, 401);
});

test('admin routes need an admin', async () => {
  const { env } = fakeEnv({ ADMIN_EMAILS: 'owner@example.com' });
  const r = await worker.fetch(new Request('https://api.test/api/admin/users', { headers: { authorization: 'Bearer ' + await session('test-secret') } }), env);
  assert.equal(r.status, 403);
});

test('webhook rejects a bad signature', async () => {
  const { env, writes } = fakeEnv({ RAZORPAY_WEBHOOK_SECRET: 'wh' });
  const r = await post(env, '/api/pay/webhook', { event: 'order.paid', payload: { order: { entity: { id: 'order_1' } } } }, { 'X-Razorpay-Signature': 'nope' });
  assert.equal(r.status, 400);
  assert.equal(writes.length, 0);
});
