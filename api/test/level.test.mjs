// Run: make test. Mock interviews judge the candidate against the bar for the level they chose (SDE 1/2/3).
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

test('the chosen level is saved, sent to the AI with its bar, and shown in the report', async () => {
  const DB = d1(), prompts = [];
  DB.db.prepare("INSERT INTO users (id, google_sub, email, name, created_at, last_login) VALUES (1, 'g1', 'boss@x.co', 'Boss', 0, 0)").run();
  const AI = { run: async (_m, { messages }) => { prompts.push(messages[1].content); return { response: { score: 6, verdict: 'ready', summary: 'Decent.', strengths: ['clear'], gaps: ['no failure handling'], followUp: 'What if a gate goes down?', nextLevel: 'Discuss failure modes and scale.' } }; } };
  const env = { DB, AI, SESSION_SECRET: 's', ADMIN_EMAILS: 'boss@x.co', ALLOWED_ORIGINS: 'https://yourtechbuddy101.com' };
  const tok = await token('s', 1, 'boss@x.co');
  const call = async (p, method = 'GET', body) => {
    const r = await worker.fetch(new Request('https://api.test' + p, { method, headers: { 'content-type': 'application/json', authorization: 'Bearer ' + tok }, body: body && JSON.stringify(body) }), env);
    const j = await r.json(); if (r.status !== 200) throw new Error(r.status + ' ' + JSON.stringify(j)); return j;
  };
  assert.equal((await call('/api/practice/usage')).level, '');                                  // never chosen
  const { attempt } = await call('/api/practice/attempts', 'POST', { slug: 'parking-lot', level: 'sde2' });
  assert.equal(attempt.level, 'sde2');
  assert.equal((await call('/api/practice/usage')).level, 'sde2');                              // remembered on the account
  const a2 = (await call(`/api/practice/attempts/${attempt.id}`, 'PUT', { level: 'sde1' })).attempt; // changeable before the first review
  assert.equal(a2.level, 'sde1');
  const answers = { requirements: 'Park and exit vehicles of three sizes, tickets, hourly fees, several floors and gates.' };
  const rv = await call(`/api/practice/attempts/${attempt.id}/review`, 'POST', { step: 'requirements', answers });
  assert.match(prompts.at(-1), /Candidate's level: SDE 1/);
  assert.match(prompts.at(-1), /Senior depth|0-2 years|new grad/);
  assert.equal(rv.review.nextLevel, 'Discuss failure modes and scale.');
  const a3 = (await call(`/api/practice/attempts/${attempt.id}`, 'PUT', { level: 'sde3' })).attempt; // locked after a review
  assert.equal(a3.level, 'sde1');
  const done = (await call(`/api/practice/attempts/${attempt.id}/finish`, 'POST')).attempt;
  assert.equal(done.report.levelLabel, 'SDE 1');
  assert.equal(done.report.nextLabel, 'SDE 2');
  assert.deepEqual(done.report.toNext.map((x) => x.text), ['Discuss failure modes and scale.']);
  const list = (await call('/api/practice/attempts')).attempts;
  assert.equal(list[0].level, 'sde1');
});
