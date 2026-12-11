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
  const W = runScripts([A('dsa.js'), A('companies.js'), A('lldprojects.js'), A('hldtopics.js'), A('lldtopics.js'), A('patterns.js')]);
  const D = W.YTBDSA, C = W.YTBCompanies, P = W.YTBLLDProjects, H = W.YTBHLDTopics;
  if (!D || !C || !P || !H) fail('cross links: a data file did not load (dsa, companies, lldprojects or hldtopics)');

  // DSA: a problem title → the topic whose practice list has it (first one wins: topics are in teaching order)
  const prob = new Map(), byName = new Map(), names = {};
  for (const t of D.list) {
    names[t.key] = t.name;
    byName.set(NORM(t.name), t.key);
    for (const l of t.links || []) { const n = NORM(l.t || l[0] || ''); if (n && !prob.has(n)) prob.set(n, t.key); }
  }
  // company items that name a concept or a problem no topic lists among its practice problems: the lesson that teaches it
  const ALIAS = new Map(Object.entries({"Course Schedule I": "cycle-detection","Cycle detection – undirected (DFS + parent / DSU)": "cycle-detection","Cycle detection – directed (DFS rec stack / Kahn's)": "cycle-detection","BFS template": "bfs","DFS template (recursive + iterative)": "dfs","DSU (path compression + union by rank)": "union-find","Topo sort (Kahn's + DFS)": "topological-sort","Dijkstra": "dijkstra","Walls and Gates": "grid-bfs","Map of Highest Peak": "grid-bfs","Number of Enclaves": "flood-fill","Number of Distinct Islands": "flood-fill","Alien Dictionary": "topological-sort","Parallel Courses": "topological-sort","0-1 BFS (concept)": "zero-one-bfs","Most Stones Removed": "union-find","Inorder / Preorder / Postorder (recursive + iterative)": "tree-traversals","Zigzag Level Order": "level-order","Right Side View": "tree-views","Left View": "tree-views","Top View": "tree-views","Bottom View": "tree-views","Vertical Order Traversal": "tree-views","Boundary Traversal": "tree-views","All Nodes Distance K": "tree-parent-map","Burning Tree": "tree-parent-map","Longest Univalue Path": "tree-dfs-values","Distribute Coins in Binary Tree": "tree-dfs-values","Validate BST": "validate-bst","Serialize / Deserialize Binary Tree": "serialize-tree","Construct Tree from Preorder + Inorder": "tree-construct","Find Min in Rotated Sorted Array": "modified-binary-search","First and Last Position": "lower-upper-bound","Capacity to Ship Packages": "binary-search-answer","Min Days to Make Bouquets": "binary-search-answer","Meeting Rooms II": "heap-scheduling","House Robber I": "dp-1d","Unique Paths I / II": "grid-dp","Trapping Rain Water II": "trapping-rain-water","Bus Routes": "bfs","Shortest Path in a Grid with Obstacles Elimination": "bidirectional-bfs","Text Justification": "string-parsing","My Calendar I": "merge-intervals","Regular Expression Matching": "lcs","Word Break II": "partition-dp","Sum of Prefix Scores of Strings": "trie","Stock Price Fluctuation": "heap-operations","Design Hit Counter": "hit-counter","Design Search Autocomplete System": "trie","Design File System": "trie","Design In-Memory File System": "trie","Allocate Minimum Pages": "binary-search-answer","Longest Absolute File Path": "stack-simulation","Binary Tree Upside Down": "tree-basics"}).map(([k, v]) => [NORM(k), v]));
  for (const v of ALIAS.values()) if (!names[v]) fail(`cross links: alias points at a DSA topic that doesn't exist: ${v}`);
  const projects = P.items.map((i) => [NORM(i.name), i.key]);
  const designs = H.sections.find((s) => s.key === 'designs').items.map((i) => [NORM(i.name), i.key]);
  for (const i of P.items) names['lld:' + i.key] = i.name;
  for (const sec of W.YTBLLDTopics.sections) for (const i of sec.items) names['lld:' + i.key] = i.name;
  for (const p of W.YTBPatterns.list) names['lld:' + p.key] = p.name + ' pattern';
  for (const sec of H.sections) for (const i of sec.items) names['hld:' + i.key] = i.name;
  // LLD / HLD items with no matching project or design: the closest lesson ("track:key" to point at the other track)
  const TALIAS = { lld: {"Unix find / File Search": "file-system", "Hotel Reservation System": "hotel-booking", "Movie Ticket Booking": "bookmyshow", "IRCTC": "bookmyshow", "Quick Commerce": "shopping-cart", "Document Editor with Undo / Redo": "command", "Score Board": "observer", "SOLID with a real example from your code": "srp", "Producer-consumer: blocking queue, wait/notify": "producer-consumer", "Thread safety: locks vs atomics vs immutable objects": "locking", "REST API design and contracts: versioning, idempotency, error codes": "hld:api-design"}, hld: {"Real-time Leaderboard": "leaderboard", "Metrics Monitoring & Alerting": "metrics-monitoring", "Cloud File Storage": "dropbox", "Unique ID Generator": "unique-ids", "Serving an LLM to users": "llm-serving", "Consistent hashing + virtual nodes": "consistent-hashing", "CAP, quorum (R + W > N) and eventual consistency": "quorums", "Queues: SQS vs Kafka, at-least-once delivery, idempotent consumers": "queues", "Caching: cache-aside, write-through, TTLs, stampede protection": "caching", "Sharding and hot partitions": "sharding", "SQL vs NoSQL: when DynamoDB fits and when it doesn't": "sql-nosql", "Consistent hashing, replication and quorum (R + W > N)": "consistent-hashing", "Caching: cache-aside, TTLs, stampede protection": "caching", "Sharding, hot partitions and rebalancing": "sharding", "MapReduce-style batch jobs vs stream processing": "batch-stream", "Bloom filters, tries and geohashes: where each fits": "probabilistic", "Single Sign-On (SSO)": "oauth", "SQL vs NoSQL: how you would model a catalogue in each": "sql-nosql", "Caching and CDNs for large media files": "cdn", "Queues and async processing for slow jobs (renders, exports)": "queues", "Auth: sessions vs tokens, OAuth flows": "oauth"} };
  const talias = {};
  for (const [t, m] of Object.entries(TALIAS)) {
    talias[t] = new Map(Object.entries(m).map(([k, v]) => [NORM(k), v]));
    for (const v of Object.values(m)) { const full = v.includes(':') ? v : t + ':' + v; if (!names[full]) fail(`cross links: alias points at a page that doesn't exist: ${full}`); }
  }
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
      const key = track === 'dsa' ? ((own && own[1]) || prob.get(n) || byName.get(n) || ALIAS.get(n) || null) : (pick(n, track === 'lld' ? projects : designs) || talias[track].get(n) || null);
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
