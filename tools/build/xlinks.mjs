// Step 2: links between sections, worked out from the data so nobody has to keep them in sync by hand.
//
//   assets/gen/xlinks.js  →  window.YTBXL
//     dsa:   company DSA question (normalised name) → DSA topic key that teaches it
//            (matched against each topic's own practice problems, then the topic names)
//     lld:   company LLD question → LLD project key      hld: company HLD question → system design key
//     asked: DSA topic key → companies whose lists ask one of its problems
//     names: topic key → topic name, for link text
//
// Used by the company pages ("Learn: Flood fill") and the DSA topic pages ("Asked at Amazon").
import path from 'node:path';
import { runScripts, write, fail, hash } from './util.mjs';

// the same function ships in the output file, so the pages normalise names exactly the way the build did
const NORM = (s) => String(s).toLowerCase().replace(/^\*/, '').replace(/\(.*?\)/g, ' ').replace(/[–—-]/g, ' ').replace(/[^a-z0-9]+/g, ' ').trim();

export function crossLinks(src, out) {
  const A = (p) => path.join(src, 'assets', p);
  const W = runScripts([A('dsa.js'), A('companies.js'), A('lldprojects.js'), A('hldtopics.js')]);
  const D = W.YTBDSA, C = W.YTBCompanies, P = W.YTBLLDProjects, H = W.YTBHLDTopics;
  if (!D || !C || !P || !H) fail('cross links: a data file did not load (dsa, companies, lldprojects or hldtopics)');

  // DSA: a problem title → the topic whose practice list has it (first one wins: topics are in teaching order)
  const prob = new Map(), byName = new Map(), names = {};
  for (const t of D.list) {
    names[t.key] = t.name;
    byName.set(NORM(t.name), t.key);
    for (const l of t.links || []) { const n = NORM(l.t || l[0] || ''); if (n && !prob.has(n)) prob.set(n, t.key); }
  }
  const projects = P.items.map((i) => [NORM(i.name), i.key]);
  const designs = H.sections.find((s) => s.key === 'designs').items.map((i) => [NORM(i.name), i.key]);
  for (const i of P.items) names['lld:' + i.key] = i.name;
  for (const i of H.sections.find((s) => s.key === 'designs').items) names['hld:' + i.key] = i.name;
  // "Book My Show" ↔ "BookMyShow", "Movie Ticket Booking": compare without spaces, and either way round
  const squash = (s) => s.replace(/ /g, '');
  const pick = (n, list) => {
    const sq = squash(n);
    const hit = list.find(([k]) => squash(k) === sq) || list.find(([k]) => sq.includes(squash(k)) && k.length >= 5) || list.find(([k]) => squash(k).includes(sq) && sq.length >= 5);
    return hit ? hit[1] : null;
  };

  const map = { dsa: {}, lld: {}, hld: {} }, asked = {}, unmatched = { dsa: 0, lld: 0, hld: 0 }, total = { dsa: 0, lld: 0, hld: 0 };
  for (const co of C.list) {
    const c = C.get(co.key);
    for (const track of ['dsa', 'lld', 'hld']) for (const g of c[track] || []) for (const s of g.sections) for (const raw of s.items) {
      const name = raw.replace(/^\*/, '').split(' | ')[0].trim(), n = NORM(name);
      total[track]++;
      const own = ((c.site || {})[name] || '').match(/^dsa\/([\w-]+)\/?$/); // a company's hand-picked lesson wins
      const key = track === 'dsa' ? ((own && own[1]) || prob.get(n) || byName.get(n) || null) : pick(n, track === 'lld' ? projects : designs);
      if (!key) { unmatched[track]++; continue; }
      map[track][n] = key;
      if (track === 'dsa') (asked[key] ||= []).includes(co.key) || asked[key].push(co.key);
    }
  }
  const cos = Object.fromEntries(C.list.map((co) => [co.key, C.get(co.key).name]));
  const body = `window.YTBXL = ${JSON.stringify({ ...map, asked, names, cos })};\nwindow.YTBXL.norm = ${NORM.toString()};\n`;
  write(path.join(out, 'assets/gen/xlinks.js'), body);
  crossLinks.version = hash(body); // build.mjs puts this into ytb.js so a changed file is fetched fresh
  const pct = (t) => `${total[t] - unmatched[t]}/${total[t]}`;
  return `cross links: company questions linked to a lesson: DSA ${pct('dsa')}, LLD ${pct('lld')}, HLD ${pct('hld')}; ${Object.keys(asked).length} DSA topics show where they're asked`;
}
