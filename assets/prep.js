/* Prep planner: the catalog of everything on the site a plan can schedule, built from the same data the
   pages use (DSA topics, LLD notes, design patterns, company checklists). The API adds mock interviews
   itself and the AI only picks ids from this list, so every task in a plan links to a real page.
   Needs assets/gen/dsa-core.js (chapters loaded), lldtopics.js, patterns.js and companies.js loaded first. Used by prep/index.html. */
(function () {
  const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
  function catalog(intake) {
    const out = [], want = new Set(intake.rounds || []);
    const D = window.YTBDSA, T = window.YTBLLDTopics, P = window.YTBPatterns, C = window.YTBCompanies;
    const co = C && intake.company ? C.get(intake.company) : null;

    // company checklist first: when you name a company, its own lists matter most
    if (co) {
      for (const tr of ['dsa', 'lld', 'hld']) {
        if (!want.has(tr)) continue;
        for (const g of C.items(co, tr)) for (const s of g.sections) {
          if (tr === 'dsa') {
            // ~25 min a problem, in chunks of at most 3 so one task fits in a short evening
            for (let i = 0, part = 1, parts = Math.ceil(s.items.length / 3); i < s.items.length; i += 3, part++) {
              const chunk = s.items.slice(i, i + 3);
              out.push({ id: `co:${co.key}:dsa:${slug(g.group)}:${slug(s.name)}:${part}`, track: 'dsa', kind: 'company', chapter: `${co.name} DSA`,
                title: `${co.name} DSA list: ${s.name}${parts > 1 ? ` (${part} of ${parts})` : ''}`,
                min: Math.max(30, chunk.length * 25), href: `companies/?c=${co.key}&t=dsa`,
                // each problem's LeetCode link (links are [label, url] pairs)
                links: chunk.map((x) => ({ t: x.name, u: ((x.links || []).find((l) => /^https:\/\/leetcode\.com\/problems\//.test(l[1])) || [])[1] })).filter((l) => l.u) });
            }
          } else {
            const concept = /concept/i.test(s.name);
            for (const x of s.items) out.push({ id: `co:${co.key}:${tr}:${slug(x.name)}`, track: tr, kind: 'company', chapter: `${co.name} ${tr.toUpperCase()}: ${s.name}`.slice(0, 60),
              title: `${co.name} ${tr.toUpperCase()}: ${x.name}`, min: concept ? 20 : /15 min/.test(s.name) ? 20 : 60, href: `companies/?c=${co.key}&t=${tr}` });
          }
        }
      }
    }
    if (want.has('dsa') && D) {
      D.list.slice().sort((a, b) => D.cats.indexOf(a.cat) - D.cats.indexOf(b.cat)).forEach((t) => {
        if (!D.cats.includes(t.cat)) return; // e.g. rate limiters: not interview DSA
        out.push({ id: `dsa:${t.key}`, track: 'dsa', kind: 'learn', chapter: t.cat, title: t.name, min: 30 + 20 * Math.min(3, (t.links || []).length),
          href: `dsa/${t.key}/`, links: (t.links || []).slice(0, 3) });
      });
    }
    if (want.has('lld') && T) {
      const sec = (k, min) => (T.get(k)?.items || []).forEach((it) => out.push({ id: `lld:${k}:${it.key}`, track: 'lld', kind: 'learn', chapter: T.get(k).title, title: it.name, min, href: `lld/${it.key}/` }));
      sec('oop', 35); sec('principles', 35);
      if (P) P.list.slice().sort((a, b) => P.cats.indexOf(a.cat) - P.cats.indexOf(b.cat)).forEach((p) => out.push({ id: `lld:patterns:${p.key}`, track: 'lld', kind: 'learn', chapter: `Design patterns: ${p.cat}`, title: p.name, min: 45, href: `lld/${p.key}/` }));
      sec('concurrency', 50);
    }
    if (want.has('lp') && C) {
      const lpCo = co && co.lp ? co : C.get('amazon');
      for (const g of C.items(lpCo, 'lp')) for (const s of g.sections)
        out.push({ id: `lp:${lpCo.key}:${s.key || slug(s.name)}`, track: 'lp', kind: 'learn', chapter: g.group, title: `${co && co.lp ? lpCo.name + ' ' : 'Behavioural: '}${s.name}: write 2 STAR stories and get AI feedback`, min: 45, href: `companies/?c=${lpCo.key}&t=lp` });
    }
    return out;
  }
  window.YTBPrep = { catalog };
})();
