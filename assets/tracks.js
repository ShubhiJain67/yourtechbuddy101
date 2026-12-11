/* Mock interview tracks: the ONE place that defines each track and its steps.
   Used by the API (bundled by wrangler), the interview page, the practice page, admin and home.
   To add a track or a step, edit only this file. Each step: id, name (UI), long (reports/AI), short, hint,
   template, expect (what the AI checks), kind ('diagram' | 'code' | 'twist' | text). */
(function (root) {
  const TRACKS = {
    lld: {
      key: 'lld', session: 'mock-lld', course: 'lld', label: 'LLD', tag: 'Low Level Design · classes & code', round: 'Low level design round', icon: 'layers', time: '~45 min',
      title: 'Low level design mock interviews',
      sub: 'Design the classes, draw the UML, write the code. An AI interviewer scores each step and asks a follow-up.',
      desc: 'Turn a vague problem like a parking lot or BookMyShow into clean classes: requirements, entities, a UML diagram with design patterns, working code, then a twist.',
      persona: 'You are a senior software engineer running a Low Level Design (LLD) interview for an SDE-2 role at an Indian product company.',
      twistRubric: 'code',
      twistJudge: 'Judge: does the change stay contained (good design) or force rewriting core classes (weak design)? Are concurrency/edge cases handled?',
      steps: [
        { id: 'requirements', name: 'Requirements', short: 'Scope & questions',
          expect: 'Clarifying questions asked to the interviewer in the chat (shown separately), then functional and non-functional requirements and an explicit scope (what is in and out).',
          hint: 'Start like a real interview: ask the interviewer your clarifying questions in the chat, then write the functional and non-functional requirements and what you are keeping out of scope.',
          template: 'Functional requirements:\n- \n\nNon-functional requirements:\n- \n\nOut of scope:\n- ' },
        { id: 'entities', name: 'Entities', long: 'Core entities', short: 'Class names',
          expect: 'The names of the core classes, enums and interfaces the design needs: nothing missing, nothing unnecessary. Names only: attributes, methods and relationships belong in the UML step.',
          hint: 'List just the names of the core classes, enums and interfaces. Attributes, methods and relationships go in the class diagram next.',
          template: 'Entities:\n- \n\nEnums:\n- \n\nInterfaces:\n- ' },
        { id: 'uml', kind: 'diagram', name: 'UML + patterns', long: 'UML + design patterns', short: 'Class diagram', mark: '%% ---- patterns ----',
          expect: 'A UML class diagram (drawn on the whiteboard and converted to text, or written in Mermaid) for the entities from the previous step: each class with its key attributes and methods, enums and interfaces, relationships with multiplicities (has-a / is-a / implements), and the design patterns used, each with a one-line reason.',
          diagramLabel: 'Class diagram (Mermaid)', notesLabel: 'Design patterns used, and why', notesPh: 'Strategy: lets the rule change without touching the main class&#10;Factory: …', emptyMsg: 'Write a classDiagram to see it here.',
          hint: 'Draw the class diagram (or write it in Mermaid): attributes, methods, enums, interfaces and relationships. Then name the design patterns you used and why.',
          template: 'classDiagram\n  class ClassA {\n    -field: Type\n    +method(arg) ReturnType\n  }\n  class ClassB\n  ClassA "1" *-- "many" ClassB : has' },
        { id: 'code', kind: 'code', name: 'Implementation', short: 'Key methods in code',
          expect: 'Working code for ONLY the 2-3 methods the interviewer asked for, plus the minimum class skeleton those methods need, consistent with the UML.',
          hint: 'Implement only the methods the interviewer picked from your design. Write just enough of each class for them to work; skip getters, setters and boilerplate.' },
        { id: 'twist', kind: 'twist', name: 'The twist', short: 'Follow-up change',
          expect: "The candidate's answer to the interviewer's follow-up change: what changes in the design and code, and why the change stays contained.",
          hint: 'The interviewer changes the requirements based on your design. Explain what changes in your classes and code, and why the change stays small.',
          template: 'What changes:\n- \n\nNew/changed classes:\n- \n\nWhy the rest of the design stays the same:\n- ' },
      ],
    },
    hld: {
      key: 'hld', label: 'HLD', tag: 'High level design · scale & trade-offs', round: 'System design round', icon: 'server', time: '~50 min',
      title: 'System design mock interviews',
      sub: 'Design a system at scale: estimate, sketch the architecture, defend your trade-offs. Scored step by step by an AI interviewer.',
      desc: 'Design a system that serves millions, like WhatsApp or YouTube: requirements, capacity estimates, APIs and data model, architecture, scaling trade-offs, then a twist.',
      persona: 'You are a senior backend engineer running a High Level Design (system design) interview for an SDE-2/SDE-3 role at an Indian product company.',
      extraRules: '- Reward concrete numbers, named technologies with reasons, and explicit trade-offs. Penalise hand-waving like "we will scale it" without saying how.',
      twistRubric: 'deepdive',
      twistJudge: 'Judge: does the answer adapt the existing architecture sensibly, with concrete components and numbers, and discuss trade-offs and failure modes?',
      steps: [
        { id: 'requirements', name: 'Requirements', short: 'Scope & scale',
          expect: 'Clarifying questions asked to the interviewer in the chat (shown separately), then functional requirements, non-functional requirements (scale, latency, availability vs consistency, durability) and explicit scope.',
          hint: 'Ask the interviewer your clarifying questions in the chat, then write the functional and non-functional requirements (scale, latency, availability vs consistency) and what is out of scope.',
          template: 'Functional requirements:\n- \n\nNon-functional requirements (scale, latency, availability, consistency):\n- \n\nOut of scope:\n- ' },
        { id: 'estimation', name: 'Estimation', long: 'Capacity estimation', short: 'Back-of-the-envelope',
          expect: 'Back-of-the-envelope numbers: users/DAU, read and write QPS (average and peak), storage over time, bandwidth, and what these numbers imply for the design.',
          hint: 'Rough numbers are fine. Show your working: users, read and write QPS (average and peak), storage over a few years, bandwidth, and what these numbers mean for the design.',
          template: 'Users / DAU:\n\nWrite QPS (avg, peak):\n\nRead QPS (avg, peak):\n\nStorage (per record x records x years):\n\nBandwidth:\n\nWhat this tells us:\n- ' },
        { id: 'api', name: 'APIs + data model', short: 'Endpoints, tables, DB',
          expect: 'The main API endpoints (method, path, request/response), the core tables/collections with keys, and the database choice (SQL/NoSQL/etc.) with a reason.',
          hint: 'List the main API endpoints, the core tables or collections with their keys, and which database you pick and why.',
          template: 'APIs:\n- POST /... \n- GET /... \n\nData model:\n- table_name(id PK, ...)\n\nDatabase choice and why:\n- ' },
        { id: 'architecture', kind: 'diagram', name: 'Architecture', long: 'High-level architecture', short: 'Component diagram', mark: '%% ---- walkthrough ----',
          expect: 'A component diagram (drawn on the whiteboard and converted to text, or written as a Mermaid flowchart) of clients, load balancers, services, databases, caches, queues, CDN etc., plus a walkthrough of how the main request flows through it.',
          hint: 'Draw the high-level components and how they connect (or write a Mermaid flowchart), then walk through how the main request flows through them.',
          diagramLabel: 'Architecture (Mermaid flowchart)', notesLabel: 'Walk through the main request', notesPh: '1. Client calls the load balancer…&#10;2. …', emptyMsg: 'Write a flowchart to see it here.',
          template: 'flowchart LR\n  C[Client] --> LB[Load balancer]\n  LB --> S[App service]\n  S --> Cache[(Cache)]\n  S --> DB[(Database)]' },
        { id: 'deepdive', name: 'Scale & trade-offs', short: 'Bottlenecks, CAP',
          expect: 'Bottlenecks and how to scale them: caching, sharding/partitioning keys, replication, queues/async processing, consistency choices (CAP/PACELC), failure handling and monitoring.',
          hint: 'Find the bottlenecks and fix them: caching, sharding keys, replication, queues, consistency choices (CAP / PACELC), what happens when a component fails.',
          template: 'Bottlenecks:\n- \n\nCaching:\n- \n\nSharding / partitioning:\n- \n\nReplication and consistency (CAP):\n- \n\nFailures and how we handle them:\n- ' },
        { id: 'twist', kind: 'twist', name: 'The twist', short: 'Follow-up change',
          expect: "The candidate's answer to the interviewer's follow-up: what changes in the architecture, which components are added or modified, and the trade-offs.",
          hint: 'The interviewer changes the requirements based on your design. Explain what changes in your architecture, which components you add or modify, and the trade-offs.',
          template: 'What changes:\n- \n\nNew / changed components:\n- \n\nTrade-offs:\n- ' },
      ],
    },
    dsa: {
      key: 'dsa', course: 'dsa', label: 'DSA', tag: 'DSA · coding round', round: 'Coding round', icon: 'bars', time: '~45 min',
      title: 'DSA coding mock interviews',
      sub: 'Solve a coding question the way the round runs: talk through the approach, write the code and run the tests, explain the complexity, then handle a follow-up.',
      desc: 'A classic coding round on questions like Two Sum, Number of Islands and Coin Change: clarify and plan, code it in Python or Java against real tests, prove the complexity, then a follow-up.',
      persona: 'You are a senior software engineer running a 45-minute DSA coding round for an SDE role at an Indian product company (the style used at Amazon, Google, Flipkart and similar).',
      extraRules: '- Reward talking through a brute force before optimising, correct complexity with a reason, and code that handles edge cases. Penalise jumping to code with no plan, or claiming a complexity the code does not have.',
      chatStep: 'approach',   // where the "Ask the interviewer" chat sits
      work: 'solution',       // what the candidate builds ("your solution"; design tracks say "design")
      change: 'constraint',   // what the follow-up changes
      session: 'mock-dsa',    // the 1:1 offered after the report (assets/config.js sessions)
      clarifyExample: 'Assume n is up to 10^5 and the values fit in a 32-bit int.',
      levels: {               // what "judged at the SDE n bar" means here (the level picker)
        sde1: 'A working solution, its complexity, and the obvious edge cases.',
        sde2: 'Brute force first, then the optimal idea; clean, correct code; complexity with reasons.',
        sde3: 'Compares approaches, airtight edge cases and overflow, adapts fast when the constraint changes.',
      },
      twistLevels: 'SDE 1 gets an input variant that tests edge cases (duplicates, negatives, empty input, ties); SDE 2 a constraint change that forces a different approach (sorted input, O(1) extra space, return all answers instead of one); SDE 3 a scale or online version (a data stream, too big for memory, many queries) that forces a time/space trade-off.',
      codeTask: false,        // the candidate writes the whole solution; no methods are picked for them
      twistRubric: 'code',
      twistJudge: 'Judge: does the answer adapt the solution correctly, state the new time and space complexity, and handle the new edge cases?',
      steps: [
        { id: 'approach', name: 'Approach', short: 'Clarify, brute force, optimal',
          expect: 'Clarifying questions asked to the interviewer in the chat (shown separately), then the input/output and edge cases understood, a brute-force idea with its complexity, and the optimal approach with the key insight and its expected time and space complexity. No code yet.',
          hint: 'Ask the interviewer your clarifying questions in the chat (input size, duplicates, empty input…). Then write the brute force and its complexity, and the better approach with the idea that makes it work. No code yet.',
          template: 'What I understood (input, output, constraints):\n- \n\nEdge cases to handle:\n- \n\nBrute force (and its complexity):\n- \n\nBetter approach (the key idea):\n- \n\nExpected time / space:\n- ' },
        { id: 'code', kind: 'code', name: 'Code', long: 'Code and tests', short: 'Write it, run the tests',
          expect: 'A complete, working solution in the given function signature that follows the approach, handles the edge cases, and is clean and readable. The sample test results from running it are shown alongside.',
          hint: 'Write the full solution in the given function. Press Run tests to check it against the sample tests, fix what fails, then submit for review.' },
        { id: 'complexity', name: 'Complexity & dry run', short: 'Big-O, dry run, edge cases',
          expect: 'The time and space complexity of the code that was written, with a reason; a short dry run on one example; and the edge cases and how the code handles each.',
          hint: 'Give the time and space complexity of the code you wrote and why. Dry run it on one small example, step by step, then list the edge cases and how your code handles each.',
          template: 'Time complexity (and why):\n- \n\nSpace complexity (and why):\n- \n\nDry run on an example:\n- \n\nEdge cases and how my code handles them:\n- ' },
        { id: 'twist', kind: 'twist', name: 'The follow-up', short: 'Changed constraint',
          expect: "The candidate's answer to the interviewer's follow-up: how the solution changes, the new time and space complexity, and the edge cases.",
          hint: 'The interviewer changes a constraint based on your solution. Explain how your approach changes, the new complexity, and what new edge cases appear. Short code is welcome.',
          template: 'How the approach changes:\n- \n\nNew time / space complexity:\n- \n\nCode sketch (optional):\n\n\nEdge cases:\n- ' },
      ],
    },
  };
  const KEYS = Object.keys(TRACKS);
  const get = (k) => TRACKS[k] || TRACKS[KEYS[0]];
  const valid = (k) => Object.prototype.hasOwnProperty.call(TRACKS, k);
  /* Label for each step's hidden checklist in Admin. */
  const rubricLabel = (t, s) => s.kind === 'twist' ? 'Follow-up ideas (the AI picks or adapts one for each candidate)'
    : `${s.long || s.name} checklist${s.id === t.twistRubric ? ' (also used to judge the twist answer)' : ''}`;
  const api = { TRACKS, KEYS, get, valid, rubricLabel };
  root.YTBTracks = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : window);
