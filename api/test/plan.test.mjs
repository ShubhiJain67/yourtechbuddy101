// Run: make test. Prep plan: free users get a whole plan built but see only its first 3 study days; Premium sees all of it.
// Uses a real in-memory SQLite (node:sqlite) loaded with the schema and migrations, and a fake AI that records prompts.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import worker from '../src/index.js';

const here = path.dirname(new URL(import.meta.url).pathname), api = path.join(here, '..');
function d1() {
  const db = new DatabaseSync(':memory:');
  db.exec(fs.readFileSync(path.join(api, 'schema.sql'), 'utf8'));
  for (const f of fs.readdirSync(path.join(api, 'migrations')).sort()) {
    for (const stmt of fs.readFileSync(path.join(api, 'migrations', f), 'utf8').split(/;\s*\n/)) {
      try { if (stmt.trim()) db.exec(stmt); } catch { /* already in schema.sql */ }
    }
  }
  const wrap = (sql, args = []) => ({
    bind: (...a) => wrap(sql, a),
    first: async () => db.prepare(sql).get(...args) ?? null,
    all: async () => ({ results: db.prepare(sql).all(...args) }),
    run: async () => { db.prepare(sql).run(...args); return {}; },
  });
  return { db, prepare: (sql) => wrap(sql), batch: async (list) => { for (const s of list) await s.run(); return []; } };
}
const enc = new TextEncoder(), b64 = (u) => Buffer.from(u).toString('base64url');
async function token(secret, uid, email) {
  const h = b64(JSON.stringify({ alg: 'HS256', typ: 'JWT' })), p = b64(JSON.stringify({ uid, email, exp: Math.floor(Date.now() / 1000) + 600 }));
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return `${h}.${p}.${b64(new Uint8Array(await crypto.subtle.sign('HMAC', key, enc.encode(`${h}.${p}`))))}`;
}

test('free prep plan shows the first 3 study days; buying shows the rest without rebuilding', async () => {
  const DB = d1();
  DB.db.prepare("INSERT INTO users (id, google_sub, email, name, created_at, last_login) VALUES (2, 'g2', 'free@x.co', 'Free', 0, 0)").run();
  const env = { DB, AI_MOCK: '1', SESSION_SECRET: 's', ADMIN_EMAILS: 'boss@x.co', ALLOWED_ORIGINS: 'https://yourtechbuddy101.com' };
  const tok = await token('s', 2, 'free@x.co');
  const call = async (p, method = 'GET', body, ok = 200) => {
    const r = await worker.fetch(new Request('https://api.test' + p, { method, headers: { 'content-type': 'application/json', authorization: 'Bearer ' + tok }, body: body && JSON.stringify(body) }), env);
    const j = await r.json(); if (r.status !== ok) throw new Error(r.status + ' ' + JSON.stringify(j)); return j;
  };
  const today = new Date().toISOString().slice(0, 10);
  const catalog = Array.from({ length: 30 }, (_, i) => ({ id: 'dsa:t' + i, track: 'dsa', kind: 'learn', chapter: 'Basics', title: 'Topic ' + i, href: 'dsa/t' + i + '/', min: 45, links: [] }));
  const intake = { role: 'sde2', rounds: ['dsa'], levels: { dsa: 2 }, interview: false, days: 14, weekday: 2, weekend: 3, off: [], years: 2 };
  const made = await call('/api/plan', 'POST', { intake, catalog, today });
  const dates = [...new Set(made.plan.tasks.map((t) => t.date))];
  assert.ok(dates.length <= 3 && dates.length >= 1, 'free sees at most 3 study days');
  assert.ok(made.locked && made.locked.tasks > 0 && made.locked.dates.every((d) => d > made.locked.from));
  assert.equal(made.locked.dates.length, made.locked.days);
  const got = await call('/api/plan');
  assert.deepEqual(got.plan.tasks.map((t) => t.k), made.plan.tasks.map((t) => t.k));
  const stored = JSON.parse(DB.db.prepare('SELECT plan FROM prep_plans WHERE user_id = 2').get().plan);
  const hiddenTask = stored.tasks.find((t) => t.date > made.locked.from && t.kind !== 'revise');
  await call('/api/plan/done', 'POST', { k: hiddenTask.k, done: true }, 404);              // can't tick what you can't see
  await call('/api/plan/done', 'POST', { k: made.plan.tasks[0].k, done: true });
  DB.db.prepare("INSERT INTO premium_grants (email, expires_at, created_at, updated_at) VALUES ('free@x.co', ?, 0, 0)").run(Math.floor(Date.now() / 1000) + 86400);
  const full = await call('/api/plan');
  assert.equal(full.locked, undefined);
  assert.equal(full.plan.tasks.length, stored.tasks.length);                                  // same plan, all of it
  assert.deepEqual(full.done, [made.plan.tasks[0].k]);
});
