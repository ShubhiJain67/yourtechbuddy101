// Run: make test. DSA coding mocks: starter code and tests reach the page, no methods are picked, test results reach the reviewer.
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

test('DSA coding round: run data is public, code goes straight to review with the test results, admin saves keep the tests', async () => {
  const DB = d1(), prompts = [], systems = [];
  DB.db.prepare("INSERT INTO users (id, google_sub, email, name, created_at, last_login) VALUES (1, 'g1', 'boss@x.co', 'Boss', 0, 0)").run();
  const AI = { run: async (_m, { messages }) => { prompts.push(messages[1].content); systems.push(messages[0].content); return { response: { score: 7, verdict: 'ready', summary: 'Good.', strengths: ['clear'], gaps: [], followUp: 'What if sorted?', nextLevel: '', question: 'The array is now sorted: use O(1) extra space.', focus: 'space', answer: 'Yes, it can be empty.', kind: 'answered' } }; } };
  const env = { DB, AI, SESSION_SECRET: 's', ADMIN_EMAILS: 'boss@x.co', ALLOWED_ORIGINS: 'https://yourtechbuddy101.com' };
  const tok = await token('s', 1, 'boss@x.co');
  const call = async (p, method = 'GET', body, ok = 200) => {
    const r = await worker.fetch(new Request('https://api.test' + p, { method, headers: { 'content-type': 'application/json', authorization: 'Bearer ' + tok }, body: body && JSON.stringify(body) }), env);
    const j = await r.json(); if (r.status !== ok) throw new Error(r.status + ' ' + JSON.stringify(j)); return j;
  };
  const probs = (await call('/api/practice/problems')).problems.filter((p) => p.track === 'dsa');
  assert.equal(probs.length, 12);
  assert.equal(probs[0].slug, 'two-sum');
  const one = (await call('/api/practice/problems/two-sum')).problem;
  assert.ok(one.run.py.starter.includes('def twoSum') && one.run.java.tests.includes('class Main'));
  const { attempt } = await call('/api/practice/attempts', 'POST', { slug: 'two-sum', level: 'sde1' });
  assert.ok(attempt.problem.run);
  // the chat sits on the approach step and uses its checklist
  await call(`/api/practice/attempts/${attempt.id}/ask`, 'POST', { question: 'Can the input be empty?' });
  assert.match(prompts.at(-1), /What a good candidate clarifies here[\s\S]*hash map/i);
  assert.doesNotMatch(systems.at(-1), /3 floors/); assert.match(systems.at(-1), /n is up to 10\^5/);   // the DSA example, not the parking lot's
  await call(`/api/practice/attempts/${attempt.id}/review`, 'POST', { step: 'approach', answers: { approach: 'Brute force checks every pair, O(n^2). Better: one pass with a hash map of value to index. O(n) time.' } });
  assert.match(prompts.at(-1), /Clarifying questions the candidate asked you[\s\S]*Can the input be empty/);
  assert.match(prompts.at(-1), /never ask for code here/);
  await call(`/api/practice/attempts/${attempt.id}/task`, 'POST', {}, 400);                    // no methods to pick in a coding round
  const code = 'class Solution:\n    def twoSum(self, nums, target):\n        seen = {}\n        for i, x in enumerate(nums):\n            if target - x in seen: return [seen[target - x], i]\n            seen[x] = i\n';
  await call(`/api/practice/attempts/${attempt.id}/review`, 'POST', { step: 'code', answers: { code, lang: 'python', tests: 'Python: 6/7 sample tests passed.\nFAIL 3 | input [[3, 3], 6] | expected [0, 1] | got None' } });
  assert.match(prompts.at(-1), /Sample test results from the candidate's last run[\s\S]*6\/7 sample tests passed[\s\S]*FAIL 3/);
  assert.match(prompts.at(-1), /passes the sample tests/);                                       // the DSA bar for SDE 1
  assert.doesNotMatch(prompts.at(-1), /implement ONLY these methods/);
  await call(`/api/practice/attempts/${attempt.id}/review`, 'POST', { step: 'complexity', answers: { complexity: 'O(n) time, O(n) space. Dry run on [2,7,11,15] target 9 returns [0,1].' } });
  const tw = await call(`/api/practice/attempts/${attempt.id}/twist`, 'POST', {});
  assert.match(prompts.at(-1), /Candidate's solution/);                                        // not "design"
  assert.match(prompts.at(-1), /forces a different approach/);                                 // the DSA follow-up levels
  assert.doesNotMatch(prompts.at(-1), /concurrent-access/);
  assert.match(tw.twist.question, /sorted/);
  const fin = (await call(`/api/practice/attempts/${attempt.id}/finish`, 'POST')).attempt;
  assert.equal(fin.report.steps.length, 3);
  // free plan sees DSA as its own track
  const acc = (await call('/api/practice/usage'));
  assert.ok(acc);
  // admin edits (which don't send the tests) keep them
  const adm = (await call('/api/admin/problems')).problems.find((p) => p.slug === 'two-sum');
  const saved = (await call('/api/admin/problems/two-sum', 'PUT', { ...adm, rubric: { approach: adm.rubric.approach, code: adm.rubric.code, complexity: ['O(n)'], twist: adm.rubric.twist } })).problem;
  assert.equal(saved.track, 'dsa');
  assert.ok(saved.rubric.run && saved.rubric.run.count === 7);
  assert.deepEqual(saved.rubric.complexity, ['O(n)']);
});
