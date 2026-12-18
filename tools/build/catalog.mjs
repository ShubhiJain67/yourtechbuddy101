// Step 2: every topic of every track, in course order, with what its page shows to search engines.
// Reads the same source files the pages use, so the generated pages always match what the site draws.
import path from 'node:path';
import { runScripts, slug, fail } from './util.mjs';

const FREE = 1; // system design: the first topic of each chapter is free (same rule as assets/pages/hld.js)
const FREE_DSA = 3; // DSA: the first 3 of each chapter (assets/pages/dsa.js)
const FREE_LLD = 3; // LLD: the first 3 of each chapter (assets/pages/lld.js)

// a topic: { key, name, chapter: { key, title }, intro, free, sections: [{ h, items: [text] | [[question, answer]] , ol }] }
// sections are the whole topic when it's free, and only the preview a visitor sees when it's Premium
function dsa(src) {
  const D = runScripts([path.join(src, 'assets/dsa.js')]).YTBDSA;
  const list = D.list.slice().sort((a, b) => D.cats.indexOf(a.cat) - D.cats.indexOf(b.cat));
  const chapters = D.cats.map((c) => ({ key: slug(c), title: c, items: list.filter((t) => t.cat === c) })).filter((c) => c.items.length);
  return {
    key: 'dsa', title: 'DSA', chapters: chapters.map((c) => ({ key: c.key, title: c.title, topics: c.items.map((t, i) => {
      const n = t.notes || {}, free = i < FREE_DSA;
      const cx = !t.cx ? [] : t.rl ? [['Time per request', t.cx.time], ['Memory per user', t.cx.space], ['Bursts', t.cx.bursts]]
        : t.cx.time ? [['Time', t.cx.time], ['Space', t.cx.space], ['Works on', t.cx.graph]]
        : [['Best', t.cx.best], ['Average', t.cx.avg], ['Worst', t.cx.worst], ['Space', t.cx.space], ['Stable', t.cx.stable ? 'Yes' : 'No'], ['In place', t.cx.inPlace ? 'Yes' : 'No']];
      const sections = free ? [
        { h: 'How it works', items: n.how || [], ol: true },
        { h: 'Mistakes to avoid', items: n.watch || [] },
        { h: 'Tip', items: n.tip ? [n.tip] : [] },
        { h: 'Use it when', items: t.when ? [t.when] : [] },
        { h: 'Complexity', items: cx.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`) },
        { h: 'Practice questions', items: (t.links || []).map((l) => l.t) },
      ] : [{ h: 'How it works', items: (n.how || []).slice(0, 3), ol: true }];
      return { key: t.key, name: t.name, intro: t.intent || '', free, sections: sections.filter((s) => s.items.length) };
    }) })),
  };
}

// the GenAI course: the first 3 lessons of each chapter are free (same rule: assets/pages/ai.js)
const FREE_AI = 3;
function ai(src) {
  const A = runScripts([path.join(src, 'assets/aitopics.js')]).YTBAITopics;
  return {
    key: 'ai', title: 'GenAI engineering', chapters: A.sections.map((c) => ({ key: c.key, title: c.title, intro: c.intro, topics: c.items.map((it, i) => {
      const free = i < FREE_AI;
      const qa = (it.asks || []).map(([q, a]) => [q, a]);
      const sections = free ? [
        { h: 'Key ideas', items: it.points || [] },
        { h: 'Common mistakes', items: it.mistakes || [] },
        { h: 'In an interview', items: it.tip ? [it.tip] : [] },
        { h: 'Interview questions', items: qa, qa: true },
      ] : [{ h: 'Key ideas', items: (it.points || []).slice(0, 3) }];
      return { key: it.key, name: it.name, intro: it.line || '', free, sections: sections.filter((s) => s.items.length) };
    }) })),
  };
}

function hld(src) {
  const H = runScripts([path.join(src, 'assets/hldtopics.js')]).YTBHLDTopics;
  return {
    key: 'hld', title: 'System design', chapters: H.sections.map((c) => ({ key: c.key, title: c.title, intro: c.intro, topics: c.items.map((it, i) => {
      const free = i < FREE, design = !!it.level;
      const qa = (it.asks || []).map(([q, a]) => [q, a]);
      const sections = !free ? [design ? { h: 'Requirements', items: it.reqs || [] } : { h: 'Key ideas', items: (it.points || []).slice(0, 3) }]
        : design ? [
          { h: 'Requirements', items: it.reqs || [] }, { h: 'Scale', items: it.scale ? [it.scale] : [] },
          { h: 'How it works', items: it.points || [] }, { h: 'Deep dives', items: it.deep || [] },
          { h: 'Interviewers look for', items: it.tip ? [it.tip] : [] }, { h: 'Interview questions', items: qa, qa: true },
        ] : [
          { h: 'Key ideas', items: it.points || [] }, { h: 'Interviewers look for', items: it.tip ? [it.tip] : [] },
          { h: 'Interview questions', items: qa, qa: true }, { h: 'Think it through', items: it.practice ? [it.practice] : [] },
        ];
      return { key: it.key, name: it.name, intro: it.line || '', free, sections: sections.filter((s) => s.items.length), aliases: it.aliases || [] };
    }) })),
  };
}

function lld(src) {
  const w = runScripts(['lldtopics.js', 'patterns.js', 'lldprojects.js'].map((f) => path.join(src, 'assets', f)));
  const T = w.YTBLLDTopics, PX = w.YTBPatterns;
  // same chapters and order as assets/pages/lld.js
  const patterns = { key: 'patterns', title: 'Design patterns', intro: 'All 23 Gang of Four patterns.',
    items: PX.list.slice().sort((a, b) => PX.cats.indexOf(a.cat) - PX.cats.indexOf(b.cat) || a.name.localeCompare(b.name)).map((p) => ({ key: p.key, name: p.name, line: p.intent, pattern: p })) };
  const chapters = [T.get('oop'), T.get('principles'), patterns, T.get('concurrency'), w.YTBLLDProjects];
  if (chapters.some((c) => !c)) fail('assets/lldtopics.js is missing one of the chapters oop, principles, concurrency (or assets/lldprojects.js is missing)');
  return {
    key: 'lld', title: 'Low level design', chapters: chapters.map((c) => ({ key: c.key, title: c.title, intro: c.intro, topics: c.items.map((it, i) => {
      const free = i < FREE_LLD, p = it.pattern, pj = it.project;
      if (pj) { // a project: what the page shows, minus the code
        const ss = free ? [{ h: 'Functional requirements', items: pj.fr }, { h: 'Non-functional requirements', items: pj.nfr }, { h: 'Questions to ask first', items: pj.questions },
          { h: 'Entities', items: pj.entities.map((e) => `${e.name}: ${e.info}`) }, { h: 'Design patterns to use', items: pj.patterns.map((x) => `${x.name}: ${x.why}`) }, { h: 'Must-know', items: pj.must }]
          : [{ h: 'Functional requirements', items: pj.fr.slice(0, 3) }];
        return { key: it.key, name: it.name, intro: it.line || '', free, sections: ss, aliases: [] };
      }
      const parts = p ? Object.values(p.boxes || {}).map((b) => `${b.name}: ${b.info || ''}`) : [];
      const sections = !free ? [p ? { h: 'What each part does', items: parts.slice(0, 3) } : { h: 'Key ideas', items: (it.points || []).slice(0, 3) }]
        : p ? [{ h: 'Use it when', items: p.when ? [p.when] : [] }, { h: 'What each part does', items: parts }, { h: 'Interviewers look for', items: p.tip ? [p.tip] : [] }]
        : [{ h: 'Key ideas', items: it.points || [] }, { h: 'Interviewers look for', items: it.tip ? [it.tip] : [] }, { h: 'Practise it yourself', items: it.practice ? [it.practice] : [] }];
      return { key: it.key, name: it.name, intro: it.line || '', free, sections: sections.filter((s) => s.items.length), aliases: it.aliases || [] };
    }) })),
  };
}

export function catalog(src) {
  const tracks = [dsa(src), lld(src), hld(src), ai(src)];
  for (const t of tracks) {
    const keys = t.chapters.flatMap((c) => c.topics.map((x) => x.key));
    const dup = keys.find((k, i) => keys.indexOf(k) !== i);
    if (dup) fail(`two ${t.title} topics share the key "${dup}": every topic needs its own key (it is the topic's web address)`);
    const bad = keys.find((k) => !/^[a-z0-9][a-z0-9-]*$/.test(k));
    if (bad) fail(`${t.title} topic key "${bad}" can't be a web address: use lowercase letters, digits and dashes`);
    for (const c of t.chapters) for (const x of c.topics) x.chapter = { key: c.key, title: c.title };
    t.topics = t.chapters.flatMap((c) => c.topics); // course order, for previous / next
  }
  return tracks;
}
