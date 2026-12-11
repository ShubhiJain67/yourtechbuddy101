/* System design (HLD) course: building blocks first, then full designs. Generated from the HLD course plan.
   Building block topic: line, points, optional flow, tip (what interviewers look for), practice, asks ([question, model answer]).
   Design topic (level set): line, reqs, scale, api, data, flow, points, deep, tip, practice, asks.
   Shown by hld/index.html?t=<chapter>&p=<topic>. */
(function () {
  const S = [
 {
  "key": "basics",
  "title": "Foundations",
  "short": "Basics",
  "intro": "How a system design round works and the few ideas every answer is built on: requirements, estimates, APIs and scaling.",
  "items": [
   {
    "key": "approach",
    "name": "How to approach a system design round",
    "line": "A fixed order of steps, so you never freeze or jump straight into boxes and arrows.",
    "points": [
     "Requirements (5 min): what the system must do, and how well (scale, latency, availability). Ask; never assume.",
     "Estimates (3 min): users, requests per second, storage per year. Only the numbers that change the design.",
     "API (5 min): the few endpoints that cover the core use cases, with inputs and outputs.",
     "Data model (5 min): the main entities, how they are read, and which database fits that access pattern.",
     "High level design (10 min): the simplest diagram that works end to end, then walk one request through it.",
     "Deep dives (15 min): the 2 or 3 hardest parts (hot keys, fan-out, consistency), each with trade-offs.",
     "Wrap up: bottlenecks, failure cases, what you would monitor and what you would build next."
    ],
    "flow": "Requirements → Estimates → API → Data model → High level design → Deep dives → Wrap up",
    "tip": "Driving the conversation. Say which step you are on, check in with the interviewer, and state every trade-off out loud instead of picking silently.",
    "practice": "Take \"design Instagram\" and write only the first three steps: 4 functional requirements, 4 non-functional ones, and 3 estimates. Stop there and check you did not jump to a diagram.",
    "asks": [
     [
      "The interviewer says \"design Twitter\". What do you do in the first 5 minutes?",
      "Ask questions to pin the scope: which features (post, follow, timeline, search?), how many users, read vs write ratio, latency and consistency needs. Write the agreed functional and non-functional requirements on the board before drawing anything."
     ],
     [
      "How do you decide what to deep dive into?",
      "Pick the parts that are hardest at this scale or most specific to the product: the fan-out for a feed, the matching for Uber, double booking for tickets. Ask the interviewer if they want a different area."
     ],
     [
      "You are running out of time. What do you say?",
      "Summarise the design end to end, name the biggest bottleneck and how you would fix it, list what you skipped (analytics, abuse, multi-region) and what you would monitor."
     ]
    ]
   },
   {
    "key": "levels",
    "name": "What each level is expected to show",
    "line": "The same question is scored differently for SDE2, SDE3 and Staff. Know the bar you are aiming at.",
    "points": [
     "SDE2 / mid: a working end-to-end design, sensible components, clear API and data model, basic scaling (cache, replicas, queue).",
     "SDE3 / senior: you drive the interview, quantify with estimates, go deep on 2 or 3 hard parts, compare options with trade-offs, cover failures.",
     "Staff: you shape the problem, question requirements, discuss cost, operations, migration, team and org impact, and long-term evolution.",
     "Every level: clear communication, checking in, and not over-engineering.",
     "Signals that hurt at any level: jumping to tools by name (\"use Kafka\") without saying why, ignoring the interviewer's hints, no numbers."
    ],
    "tip": "Showing the depth of your target level, and making your trade-offs explicit.",
    "practice": "Take the URL shortener. Write one sentence an SDE2, an SDE3 and a Staff candidate would each add that the level below would not.",
    "asks": [
     [
      "What separates a senior answer from a mid-level one?",
      "Senior answers are driven by numbers and trade-offs, go deep on the hardest parts unprompted, and cover failure modes and operations."
     ],
     [
      "How much should you lead the interview?",
      "At SDE3 and above you should lead: propose the plan, set the order, and check in at each step, while adapting to the interviewer's steering."
     ],
     [
      "Is it bad to say \"I don't know\"?",
      "No. Say what you do know, reason from first principles, and state the assumption you would verify. Bluffing is worse."
     ]
    ]
   },
   {
    "key": "requirements",
    "name": "Functional and non-functional requirements",
    "line": "What the system does, and how well it has to do it. Non-functional ones decide the architecture.",
    "points": [
     "Functional: the features. \"Users can post a photo\", \"users see a feed of people they follow\".",
     "Non-functional: scale, latency, availability, consistency, durability, cost, security.",
     "Pick 3 to 5 core features and say out loud what you are leaving out (likes, ads, search).",
     "Make non-functional ones measurable: \"feed loads in under 200 ms at p99\", \"99.99% available\".",
     "Name the read to write ratio early: a 100:1 read-heavy system pushes you toward caches and replicas.",
     "Call out where you can relax consistency (likes count) and where you cannot (payments, seat booking)."
    ],
    "tip": "Clarifying questions that change the design, not filler. \"Is the feed ranked or chronological?\" matters; \"what colour is the button?\" does not.",
    "practice": "For a food delivery app, list 5 functional and 5 non-functional requirements. Mark which non-functional one is the hardest and why.",
    "asks": [
     [
      "What is the difference between availability and reliability?",
      "Availability is the share of time the system answers requests. Reliability is whether it answers correctly and keeps working without failures over time. A system can be available but unreliable if it returns wrong or stale data."
     ],
     [
      "How do non-functional requirements change a design?",
      "High read volume pushes caches and replicas; strict consistency pushes a single leader and transactions; global low latency pushes CDNs and multi-region; high durability pushes replication across zones and backups."
     ],
     [
      "What does p99 latency mean and why not use the average?",
      "p99 is the time under which 99% of requests finish. Averages hide the slow tail, and at scale 1 in 100 requests is many users; a page that makes 10 calls hits a p99 call often."
     ]
    ]
   },
   {
    "key": "estimation",
    "name": "Back-of-the-envelope estimation",
    "line": "Rough numbers, done fast, that tell you whether one machine is enough or you need a thousand.",
    "points": [
     "1 day ≈ 86,400 s ≈ 10^5 s. So 1 million requests a day ≈ 12 per second; 100 million a day ≈ 1,200 per second.",
     "Peak is usually 2 to 5 times the average. Size for the peak.",
     "Storage = items per day × size × days kept × replicas. 10M photos/day × 2 MB × 365 ≈ 7 PB a year before copies.",
     "Bandwidth = requests per second × response size.",
     "One modern server handles roughly 1k to 10k simple requests per second; one SQL primary a few thousand writes per second.",
     "Round hard: 2^10 ≈ 10^3. The goal is the right order of magnitude, not precision."
    ],
    "tip": "Using the numbers. Every estimate should end in a decision: \"7 PB a year, so photos go to blob storage, not the database.\"",
    "practice": "WhatsApp: 2 billion users, 40 messages per user a day, 100 bytes each. Work out messages per second and storage per year.",
    "asks": [
     [
      "Estimate the storage for Instagram photos for 5 years.",
      "Say 100M photos/day × 2 MB (plus ~3 resized copies, ~3 MB total) ≈ 300 TB/day ≈ 110 PB/year ≈ 550 PB in 5 years, times 3 replicas unless erasure coded. Conclusion: blob storage with tiering, never a database."
     ],
     [
      "How many servers do you need for 100k requests per second?",
      "If one server handles ~2k requests/s at safe CPU, that is 50 servers, plus headroom for peaks and losing a zone: about 75 to 100. Say the assumption out loud."
     ],
     [
      "How much cache memory to hold the hot 20% of 1 billion items of 1 KB?",
      "200M × 1 KB ≈ 200 GB. That fits in a small Redis cluster (a few nodes with 64 GB each, plus replicas)."
     ]
    ]
   },
   {
    "key": "latency",
    "name": "Latency numbers to know",
    "line": "Memory is fast, disk is slower, the network across the world is slowest. Design around that.",
    "points": [
     "Reading from memory: about 100 ns. Reading 1 MB from memory: about 10 µs.",
     "SSD random read: about 100 µs. Reading 1 MB from SSD: about 1 ms.",
     "Round trip inside one data centre: about 0.5 ms. Across continents: 100 to 150 ms.",
     "So a cache hit in Redis (network + memory) is about 1 ms, a database query with disk is 5 to 50 ms.",
     "Every extra network hop on the request path adds latency; fan-out to 100 services adds the slowest one."
    ],
    "tip": "Knowing why a cache or a CDN helps in numbers, and spotting chatty designs that make many sequential calls.",
    "practice": "A page makes 6 database calls one after another, 20 ms each. How would you bring it under 50 ms? Give two ways.",
    "asks": [
     [
      "Why is a cache in memory on the app server faster than Redis?",
      "A local read is ~100 ns of memory access; Redis adds a network round trip of ~0.5 ms. The trade-off: local caches are per server, smaller and harder to keep consistent."
     ],
     [
      "Why does a user in India feel a US-hosted site is slow?",
      "Each round trip across the world is ~200 ms; a page needs DNS, TCP, TLS and several requests, so many round trips add up to seconds. CDNs and nearby regions cut the distance."
     ],
     [
      "Sequential vs parallel calls: what is the latency difference?",
      "Sequential calls add up (5 × 20 ms = 100 ms). Parallel calls cost roughly the slowest one (~20 to 30 ms). Fan out in parallel when calls are independent."
     ]
    ]
   },
   {
    "key": "networking",
    "name": "Networking basics: TCP, UDP, TLS",
    "line": "How bytes actually travel between machines, and what each layer costs you.",
    "points": [
     "IP gets packets to a machine; TCP and UDP get them to a program on it (by port).",
     "TCP: connection based, ordered, reliable, with flow and congestion control. A new connection costs a 3-way handshake (1 round trip).",
     "UDP: no connection, no ordering, no retries. Lower latency; used for video calls, gaming, DNS, and QUIC.",
     "TLS adds encryption and server identity on top of TCP; TLS 1.3 needs 1 extra round trip (0 on resume).",
     "Connection reuse (keep-alive, pooling) saves those handshakes on every request.",
     "OSI in one line: L3 IP, L4 TCP/UDP, L7 HTTP. Load balancers and firewalls are described by the layer they work at."
    ],
    "tip": "Choosing TCP vs UDP from the product need, and knowing why connection pooling matters for latency.",
    "practice": "A video call app drops a packet. Should the audio wait for it to be resent? Which transport does that suggest and why?",
    "asks": [
     [
      "TCP vs UDP, with an example of each?",
      "TCP for anything that must arrive complete and in order (web pages, payments, files). UDP where late data is useless and speed matters (live video, voice, game state)."
     ],
     [
      "What is the TCP 3-way handshake?",
      "SYN from client, SYN-ACK from server, ACK from client. It agrees starting sequence numbers and costs one round trip before data flows."
     ],
     [
      "Why do we pool database connections?",
      "Opening a connection costs handshakes, auth and server memory. A pool keeps a fixed set open and reuses them, cutting latency and protecting the DB from too many connections."
     ]
    ]
   },
   {
    "key": "http-versions",
    "name": "HTTP/1.1, HTTP/2 and HTTP/3",
    "line": "Each version cut the waiting caused by the one before it.",
    "points": [
     "HTTP/1.1: one request at a time per connection, so browsers open ~6 connections per host; head-of-line blocking.",
     "HTTP/2: many requests multiplexed over one TCP connection, binary framing, header compression.",
     "HTTP/2 still suffers TCP head-of-line blocking: one lost packet stalls all streams.",
     "HTTP/3 runs over QUIC (on UDP): streams are independent, faster handshakes, survives network changes (Wi-Fi to 4G).",
     "gRPC is built on HTTP/2, which is why it supports streaming."
    ],
    "tip": "Knowing why HTTP/2 helps pages with many small files and why HTTP/3 helps mobile users on bad networks.",
    "practice": "Your mobile app users on 3G complain of slow loads with many small API calls. Which HTTP version change helps most and why?",
    "asks": [
     [
      "What problem did HTTP/2 solve?",
      "HTTP/1.1 could only have one request in flight per connection. HTTP/2 multiplexes many requests over one connection and compresses headers."
     ],
     [
      "Why is HTTP/3 built on UDP?",
      "To avoid TCP's head-of-line blocking and slow handshakes; QUIC implements reliability per stream itself, so one lost packet only delays its own stream."
     ],
     [
      "Is HTTP stateless? Then how do logins work?",
      "Each request is independent; state is carried by cookies or tokens the client sends with every request."
     ]
    ]
   },
   {
    "key": "client-server",
    "name": "Client-server, HTTP and REST",
    "line": "Clients ask, servers answer, over HTTP. REST is a simple convention for what those requests look like.",
    "points": [
     "HTTP is request then response. Methods: GET reads, POST creates, PUT replaces, PATCH updates, DELETE removes.",
     "Status codes: 2xx ok, 3xx redirect, 4xx your mistake (400, 401, 403, 404, 429), 5xx the server's (500, 503).",
     "REST: resources as nouns in the URL (/users/42/orders), actions as methods.",
     "Stateless servers: every request carries what it needs (a token), so any server can answer it. This is what lets you scale out.",
     "HTTPS = HTTP over TLS: encrypted and the server proves who it is.",
     "Keep-alive and HTTP/2 reuse one connection for many requests, saving handshakes."
    ],
    "tip": "Clean resource naming, correct status codes (429 for rate limits, 409 for conflicts), and keeping servers stateless.",
    "practice": "Design REST endpoints for a library: list books, borrow a book, return it, see my borrowed books. Give the method, path and one error code each.",
    "asks": [
     [
      "What happens when you type a URL and press enter?",
      "DNS lookup for the IP, TCP handshake, TLS handshake, HTTP request through CDN / load balancer to a server, the server builds the response (cache, DB), the browser receives HTML, then fetches CSS, JS and images, and renders."
     ],
     [
      "PUT vs PATCH vs POST?",
      "POST creates (not idempotent), PUT replaces a whole resource at a known URL (idempotent), PATCH changes some fields (idempotent if written as \"set\", not \"increment\")."
     ],
     [
      "Why should app servers be stateless?",
      "So any server can handle any request. Then you can add servers, lose servers or deploy without logging users out. State goes to a shared store or into a signed token."
     ]
    ]
   },
   {
    "key": "api-design",
    "name": "API design: REST, gRPC, GraphQL",
    "line": "Pick the API style by who calls it and what they need back.",
    "points": [
     "REST + JSON: simple, cacheable, works everywhere. The default for public and mobile APIs.",
     "gRPC: binary (protobuf), fast, typed, streaming. Good between your own backend services.",
     "GraphQL: the client asks for exactly the fields it needs in one call. Good when many screens need different shapes of data.",
     "Pagination: cursor based (after=<id>) beats offset for big or changing lists.",
     "Idempotency keys on POST so a retried \"pay\" request does not charge twice.",
     "Version your API (/v1/) and never break old clients silently."
    ],
    "tip": "Defining the core endpoints with request and response fields, and mentioning pagination and idempotency without being asked.",
    "practice": "Write the API for posting a tweet and reading a home timeline, including pagination for the timeline.",
    "asks": [
     [
      "Offset vs cursor pagination?",
      "Offset (page=50) is easy but slow on big tables and shows duplicates or gaps when items are inserted. Cursor (after=<last id>) uses an index seek, stays fast and stable. Feeds and chats use cursors."
     ],
     [
      "When would you pick gRPC over REST?",
      "Service-to-service calls inside your backend where speed, strict types and streaming matter. REST stays better for public, browser and partner APIs."
     ],
     [
      "How do you evolve an API without breaking mobile apps?",
      "Only add fields, never remove or rename; make new fields optional; version breaking changes (/v2); keep old versions running until old app versions die out; use feature flags."
     ]
    ]
   },
   {
    "key": "serialization",
    "name": "Data formats: JSON, Protobuf, Avro",
    "line": "How data is encoded on the wire and on disk, and how formats change safely.",
    "points": [
     "JSON: human readable, everywhere, verbose and slow to parse; no enforced schema.",
     "Protobuf (gRPC) and Thrift: compact binary with a schema and numbered fields; fast.",
     "Avro: binary with schema stored or registered separately; common in Kafka pipelines and data lakes.",
     "Schema evolution: add optional fields, never reuse field numbers or rename silently.",
     "Schema registry checks compatibility before a producer can publish a new version.",
     "Columnar formats (Parquet, ORC) for analytics files."
    ],
    "tip": "Choosing binary schemas for internal high-volume traffic and planning compatibility.",
    "practice": "A Kafka topic has 20 consumers. You need to add a field to the event. What do you do so nothing breaks?",
    "asks": [
     [
      "Why use Protobuf over JSON between services?",
      "Smaller payloads, faster parsing, typed contracts generated for every language, and safe evolution through field numbers."
     ],
     [
      "What is backward vs forward compatibility?",
      "Backward: new readers can read old data. Forward: old readers can read new data (ignoring unknown fields). Both are needed during rolling deploys."
     ],
     [
      "Why does Kafka often use Avro with a registry?",
      "Messages carry only a schema id; the registry stores schemas and enforces compatible changes across producers and consumers."
     ]
    ]
   },
   {
    "key": "scaling",
    "name": "Vertical vs horizontal scaling",
    "line": "Bigger machine, or more machines. Real systems do the second, and that is why everything else in this course exists.",
    "points": [
     "Vertical (scale up): more CPU and RAM on one box. Simple, but has a ceiling and one failure takes you down.",
     "Horizontal (scale out): many identical servers behind a load balancer. No ceiling, survives failures.",
     "Scaling out needs stateless app servers: sessions go to a shared store (Redis) or a token.",
     "The database is usually the hard part to scale out: that is replication and sharding, later in the course.",
     "Auto-scaling adds and removes servers based on CPU or queue length."
    ],
    "flow": "Clients → Load balancer → App server ×N (stateless) → Cache → Database",
    "tip": "Saying where state lives. Interviewers probe \"what happens to a user's session when that server dies?\"",
    "practice": "Your single server app is at 90% CPU. Walk through the steps to run it on 10 servers, and list what breaks on the way.",
    "asks": [
     [
      "Your service is slow under load. How do you find the bottleneck?",
      "Look at metrics: CPU, memory, DB latency, connection pool waits, queue lengths. Trace a slow request to see where the time goes. Fix the narrowest resource first; adding app servers does nothing if the DB is the limit."
     ],
     [
      "Where do user sessions go when you scale out?",
      "In a shared store like Redis keyed by session id, or in a signed token (JWT) the client sends each time. Not in one server's memory."
     ],
     [
      "What does not scale horizontally easily?",
      "Stateful parts: the primary database, anything needing global ordering or locks, and WebSocket connection state. Those need sharding, partitioning or a coordinator."
     ]
    ]
   },
   {
    "key": "numbers",
    "name": "Numbers cheat sheet: storage, QPS, servers",
    "line": "The handful of numbers worth memorising so your estimates take seconds.",
    "points": [
     "Powers of two: 2^10 ≈ thousand (KB), 2^20 ≈ million (MB), 2^30 ≈ billion (GB), 2^40 ≈ trillion (TB), 2^50 PB.",
     "Sizes: a tweet ~300 bytes, a user row ~1 KB, a photo ~200 KB to 2 MB, a minute of streamed 1080p video ~30 to 40 MB (4K ~100 MB+).",
     "Requests: 1M/day ≈ 12/s, 100M/day ≈ 1.2k/s, 1B/day ≈ 12k/s. Peak ≈ 2 to 3× average.",
     "One Redis node: ~100k operations/s. One Postgres/MySQL primary: a few thousand writes/s, more reads. One Kafka broker: hundreds of MB/s.",
     "One app server: 1k to 10k simple requests/s. 10 Gbps network ≈ 1 GB/s.",
     "Availability: 99.9% ≈ 9 h/year down, 99.99% ≈ 53 min/year."
    ],
    "tip": "Fast, confident estimates with rounded numbers, and saying what each number decides.",
    "practice": "Without a calculator: 50M daily users, each loads the feed 10 times a day. What is the average and peak QPS?",
    "asks": [
     [
      "How many requests per second is 1 billion requests a day?",
      "About 12,000 per second on average (10^9 / ~10^5 s), so plan for ~30k at peak."
     ],
     [
      "Can one Redis handle your cache?",
      "Compare required ops/s with ~100k per node and memory with the node size; shard across nodes if either is exceeded, and add replicas for reads and failover."
     ],
     [
      "What size is 1 million 1 KB records?",
      "About 1 GB. A billion is about 1 TB."
     ]
    ]
   },
   {
    "key": "decision-guide",
    "name": "When to use what: the decision guide",
    "line": "One page that maps common needs to the component you reach for, and why.",
    "table": [
     [
      "Money, orders, anything that must be correct",
      "Relational DB (Postgres/MySQL)",
      "Transactions and constraints"
     ],
     [
      "Huge write volume, query by one key + time",
      "Cassandra / DynamoDB",
      "Scales writes, partition + sort key"
     ],
     [
      "Flexible product or profile documents",
      "Document DB (MongoDB) or JSON in Postgres",
      "Schema varies per item"
     ],
     [
      "Sessions, carts, counters, leaderboards",
      "Redis",
      "In-memory, rich data structures"
     ],
     [
      "Read-heavy data that changes rarely",
      "Cache (Redis) + CDN",
      "Most reads never reach the DB"
     ],
     [
      "Images, video, files, backups",
      "Blob storage (S3) + CDN",
      "Cheap, durable, served at the edge"
     ],
     [
      "Full-text search, filters, typo tolerance",
      "Elasticsearch / OpenSearch",
      "Inverted index and relevance"
     ],
     [
      "Nearby search",
      "Geohash / H3 index (Redis GEO, PostGIS)",
      "Only nearby cells are scanned"
     ],
     [
      "Similar items, semantic search, RAG",
      "Vector DB / ANN index",
      "Nearest neighbours over embeddings"
     ],
     [
      "Analytics and dashboards over history",
      "Warehouse (BigQuery, Redshift, ClickHouse)",
      "Columnar, fast aggregations"
     ],
     [
      "Metrics over time",
      "Time-series DB",
      "Compression and range queries"
     ],
     [
      "Background work the user need not wait for",
      "Task queue (SQS, RabbitMQ)",
      "Retries, decoupling"
     ],
     [
      "Many services react to one event; replay",
      "Kafka",
      "Durable log, consumer groups"
     ],
     [
      "Server → client live updates (one way)",
      "SSE",
      "Simple, HTTP, auto reconnect"
     ],
     [
      "Two-way real-time (chat, games)",
      "WebSockets",
      "Low latency both ways"
     ],
     [
      "Audio / video calls",
      "WebRTC + SFU",
      "Peer media with server forwarding"
     ],
     [
      "Unique sortable IDs at scale",
      "Snowflake / UUIDv7",
      "No coordination, time ordered"
     ],
     [
      "Exactly one leader or lock",
      "etcd / ZooKeeper",
      "Consensus-backed"
     ],
     [
      "Multi-step business flow across services",
      "Saga + outbox",
      "Recoverable without 2PC"
     ],
     [
      "Protect APIs from overload / abuse",
      "Rate limiter at the gateway",
      "Token bucket in Redis"
     ]
    ],
    "points": [
     "Start from the access pattern and guarantees, then pick the component.",
     "Name the trade-off you are accepting with every pick.",
     "Fewer components is better: add one only when a requirement forces it."
    ],
    "tip": "Every component you draw has a reason tied to a requirement.",
    "practice": "For a food delivery app, go down this table and pick a component for each part of the app. Which rows did you not need?",
    "asks": [
     [
      "When would you not add a cache?",
      "When data changes on almost every read, must be strongly consistent, or is rarely re-read: the hit rate would be low and correctness risky."
     ],
     [
      "Kafka or SQS for sending emails?",
      "SQS (a task queue): each email is one job with retries and a dead letter queue; no need for replay or many consumers."
     ],
     [
      "Why not use one database for everything?",
      "You can at small scale (Postgres goes far). At scale, specialised stores serve their access patterns far better; the cost is syncing them."
     ]
    ]
   },
   {
    "key": "worked-example",
    "name": "Worked example: a full 45-minute interview",
    "line": "What a strong answer to \"design Instagram's news feed\" sounds like, minute by minute.",
    "script": [
     [
      "0–5 min",
      "Clarify",
      "\"Before I design, can I confirm scope? Users post photos, follow others, and see a home feed of people they follow. Is the feed ranked or chronological? Do we need likes, comments, stories? Roughly how many users?\" Agree: post, follow, feed (ranked later), 300M daily users, feed under 200 ms, eventual consistency is fine."
     ],
     [
      "5–8 min",
      "Estimate",
      "\"300M DAU, each opens the feed ~10 times: 3B feed reads a day ≈ 35k/s, peak ~100k/s. 2 posts per user per week ≈ 100M posts/day ≈ 1.2k writes/s. Reads dominate 30:1, so I'll optimise reads: precomputed feeds and caches. Photos ≈ 100M × 1 MB ≈ 100 TB/day: blob storage + CDN.\""
     ],
     [
      "8–12 min",
      "API",
      "\"POST /posts {caption, mediaIds}; POST /users/{id}/follow; GET /feed?cursor= returns post ids with author and media URLs. Media upload goes directly to blob storage with a pre-signed URL.\""
     ],
     [
      "12–16 min",
      "Data model",
      "\"Posts table keyed by post_id with author_id and created_at (sharded by post_id). Follows: two tables, followers_of and following_of, sharded by user. Feed cache: per-user list of the latest ~500 post ids in Redis.\""
     ],
     [
      "16–25 min",
      "High level design",
      "Draw: client → CDN (media) and → LB → API gateway → Post service, Follow service, Feed service. Post creation writes to the Posts DB and emits PostCreated to Kafka. Fan-out workers read followers and push the post id into each follower's feed list. Feed read: Feed service reads ids from Redis, hydrates posts from a post cache, returns. \"Let me walk one post end to end…\""
     ],
     [
      "25–38 min",
      "Deep dives",
      "\"The hardest part is fan-out for celebrities: 50M followers means 50M writes per post. I'll use a hybrid: push for normal users, and for accounts above ~100k followers, don't push; at read time merge their recent posts into the feed. Second: ranking. Candidates = feed list + celebrity posts, score with a lightweight model (affinity, recency, engagement), take the top 50. Third: cache misses for inactive users: rebuild their feed on login from followees' recent posts.\""
     ],
     [
      "38–43 min",
      "Failures and scale",
      "\"If fan-out lags, feeds are slightly stale, which is acceptable. Kafka retains events so workers replay after a crash. Redis is replicated; on loss we rebuild feeds lazily. Hot posts are cached separately. Multi-region: feeds served from the nearest region, posts replicated async.\""
     ],
     [
      "43–45 min",
      "Wrap up",
      "\"To summarise: precomputed feeds with hybrid fan-out, ranked at read time, media via CDN. Next I would add monitoring on fan-out lag and feed latency p99, and look at stories and notifications. Which area would you like to go deeper on?\""
     ]
    ],
    "points": [
     "Notice the shape: agree scope, quantify, then every design choice cites a number or requirement.",
     "Deep dives are chosen by the candidate, on the hardest parts.",
     "The candidate keeps checking in and ends with a summary and next steps."
    ],
    "tip": "Structure, numbers driving choices, and leading the deep dives.",
    "practice": "Do this same 45-minute run for \"design WhatsApp\" out loud, with a timer. Note where you ran over.",
    "asks": [
     [
      "How long should requirements take?",
      "About 5 minutes. Long enough to agree scope and scale; short enough to leave half the interview for design and deep dives."
     ],
     [
      "What if the interviewer interrupts your plan?",
      "Follow them; their question shows what they want to score. Return to your plan afterwards."
     ],
     [
      "Should you draw everything at once?",
      "No. Draw the simplest working version, walk a request through it, then add components as requirements and numbers demand."
     ]
    ]
   }
  ]
 },
 {
  "key": "traffic",
  "title": "Networking and traffic",
  "short": "Traffic",
  "intro": "How a request finds your servers and gets spread across them: DNS, CDNs, load balancers and gateways.",
  "items": [
   {
    "key": "dns",
    "name": "DNS",
    "line": "The internet's phone book: turns a name like yourtechbuddy101.com into an IP address.",
    "points": [
     "Lookup order: browser cache → OS cache → resolver (your ISP) → root → .com servers → the domain's own name server.",
     "Records: A (name to IPv4), AAAA (IPv6), CNAME (alias to another name), MX (mail), TXT (verification), NS (who answers).",
     "TTL says how long others may cache the answer. Low TTL = faster changes, more lookups.",
     "DNS can load balance: return different IPs (round robin) or the closest region (GeoDNS, latency-based routing).",
     "DNS failover: health checks remove a dead region's IP, but clients holding the old answer wait for the TTL."
    ],
    "flow": "Browser → Resolver → Root → TLD (.com) → Authoritative name server → IP back to browser",
    "tip": "Knowing DNS is cached everywhere, so it is slow to change, and using GeoDNS for multi-region designs.",
    "practice": "You are moving your site to a new server tomorrow. What do you do with the TTL today, and why?",
    "asks": [
     [
      "Why can a DNS change take hours to reach everyone?",
      "Resolvers and clients cache records until the TTL expires, and some ignore TTLs. Lower the TTL well before planned changes."
     ],
     [
      "How does DNS help in multi-region systems?",
      "GeoDNS or latency-based routing returns the IP of the nearest healthy region; health checks remove a failed region from answers."
     ],
     [
      "CNAME vs A record?",
      "An A record maps a name to an IP. A CNAME maps a name to another name (www → myapp.cdn.net), so the target can change IPs without you updating anything."
     ]
    ]
   },
   {
    "key": "cdn",
    "name": "CDN",
    "line": "Copies of your static files on servers close to users, so a user in Delhi is not served from Virginia.",
    "points": [
     "Serves images, video, JS, CSS from edge locations near the user: lower latency, less load on you.",
     "Pull CDN: fetches from your origin on the first miss, then caches. Easy, first user pays the miss.",
     "Push CDN: you upload content ahead of time. Good for big files you know will be popular.",
     "Cache control: TTL headers, versioned file names (app.3f9a.js) so a new deploy is a new URL.",
     "Invalidation (purge) exists but is slow and costly; prefer new file names.",
     "Modern CDNs also run code at the edge and absorb DDoS attacks."
    ],
    "flow": "User → nearest CDN edge → (miss) → Origin server / blob storage",
    "tip": "Putting every large static asset (video, images) behind a CDN and explaining how you update cached files.",
    "practice": "A video goes viral in India and your origin is in the US. Explain what happens with and without a CDN, in latency and in origin load.",
    "asks": [
     [
      "How do you serve a new version of a JS file through a CDN?",
      "Put a content hash in the file name (app.8f2c.js) with a long TTL. A deploy references the new name; old caches don't matter. Only HTML gets a short TTL."
     ],
     [
      "Can a CDN cache API responses?",
      "Yes for public, identical responses (product page, trending list) with short TTLs and the right Cache-Control. Never for personalised data unless keyed by user, which usually defeats the point."
     ],
     [
      "What happens when a CDN edge has a cache miss for a viral file?",
      "Many edges miss at once and all hit the origin. Origin shield (a mid-tier cache) and request collapsing make only one request reach the origin."
     ]
    ]
   },
   {
    "key": "load-balancer",
    "name": "Load balancers",
    "line": "Spreads requests over many servers and stops sending to the ones that are down.",
    "points": [
     "L4 (transport): routes by IP and port, very fast, cannot see the URL.",
     "L7 (application): reads HTTP, so it can route /api to one pool and /images to another, terminate TLS, add headers.",
     "Algorithms: round robin, weighted, least connections, IP or consistent hash (same user → same server).",
     "Health checks remove dead servers automatically.",
     "Sticky sessions pin a user to a server; avoid them by keeping servers stateless.",
     "The load balancer itself must not be a single point of failure: run a pair (active-passive) or a managed one."
    ],
    "flow": "Clients → Load balancer (health checks) → Server A / Server B / Server C",
    "tip": "Choosing L4 vs L7 with a reason, and making the load balancer redundant.",
    "practice": "Some requests take 5 s and most take 50 ms. Which algorithm would you pick, round robin or least connections, and why?",
    "asks": [
     [
      "L4 vs L7 load balancer?",
      "L4 forwards TCP/UDP by IP and port: fast, protocol agnostic. L7 understands HTTP: routes by path or header, terminates TLS, retries, can do canary splits. Many systems use L4 at the edge and L7 behind it."
     ],
     [
      "How does a load balancer know a server is dead?",
      "Health checks: it calls /health every few seconds, and after a few failures removes the server; after a few successes adds it back."
     ],
     [
      "How do you load balance WebSocket connections?",
      "The connection stays on one server, so balance at connect time (least connections), and keep a registry of user → server so messages can be routed to the right one."
     ]
    ]
   },
   {
    "key": "api-gateway",
    "name": "API gateway and reverse proxy",
    "line": "One front door for all your services that handles the common jobs once.",
    "points": [
     "Reverse proxy: sits in front of servers, hides them, can cache, compress and terminate TLS (Nginx).",
     "API gateway: a reverse proxy for microservices that also does authentication, rate limiting, routing, request logging.",
     "Clients call one host; the gateway routes /orders to the order service, /users to the user service.",
     "Backend for frontend (BFF): a gateway per client type (mobile, web) that shapes responses for that screen.",
     "Keep business logic out of the gateway, or it becomes a bottleneck every team has to change."
    ],
    "flow": "Mobile / Web → API gateway (auth, rate limit, routing) → Order service / User service / Payment service",
    "tip": "Knowing what belongs in the gateway (cross-cutting concerns) and what does not (business rules).",
    "practice": "List 5 things your gateway does for every request in a food delivery app, in the order it does them.",
    "asks": [
     [
      "API gateway vs load balancer?",
      "A load balancer spreads traffic among copies of one service. A gateway is the single entry for many services and handles auth, rate limits, routing, request shaping. They often sit together."
     ],
     [
      "What is the risk of an API gateway?",
      "It is on every request, so it can become a single point of failure and a bottleneck. Run it replicated, keep it thin, and avoid business logic in it."
     ],
     [
      "What is a BFF (backend for frontend)?",
      "A small backend per client type (mobile, web) that calls the services and returns exactly what that screen needs, so mobile apps make one call instead of ten."
     ]
    ]
   },
   {
    "key": "proxies",
    "name": "Forward vs reverse proxy",
    "line": "A forward proxy acts for clients; a reverse proxy acts for servers.",
    "points": [
     "Forward proxy: clients send traffic through it to the internet (corporate proxies, VPNs). The server sees the proxy, not the client.",
     "Reverse proxy: sits in front of your servers; clients think it is the server (Nginx, Envoy, HAProxy).",
     "Reverse proxy jobs: TLS termination, compression, caching, load balancing, buffering slow clients, hiding internal servers.",
     "Sidecar proxy: a reverse proxy next to each service instance (service mesh), handling retries and mTLS.",
     "X-Forwarded-For carries the real client IP through proxies."
    ],
    "tip": "Being precise on the difference and naming what a reverse proxy offloads from app servers.",
    "practice": "List three things you would move from your app servers into an Nginx reverse proxy, and why each helps.",
    "asks": [
     [
      "Forward proxy vs reverse proxy?",
      "A forward proxy represents clients to servers (hides clients); a reverse proxy represents servers to clients (hides servers, balances load)."
     ],
     [
      "How does a server behind a proxy get the client IP?",
      "From the X-Forwarded-For header (or PROXY protocol at L4), trusting only values added by your own proxies."
     ],
     [
      "Why terminate TLS at the proxy?",
      "Decryption is CPU heavy and certificates are easier to manage in one place; traffic inside the private network can use plain HTTP or mTLS."
     ]
    ]
   },
   {
    "key": "multi-region",
    "name": "Multi-region routing and anycast",
    "line": "Serving users from the nearest healthy region, and failing over when one goes down.",
    "points": [
     "GeoDNS / latency-based DNS returns the closest region's address.",
     "Anycast: many locations announce the same IP; the internet routes each user to the nearest one. Used by CDNs and DNS providers.",
     "Global load balancers route by health and latency and can shift traffic between regions.",
     "Data is the hard part: each region needs its data nearby, so choose per dataset between a single home region, replicas, or multi-leader.",
     "Pin users to a home region for their writes to avoid conflicts."
    ],
    "tip": "Separating traffic routing (easy) from data placement (hard) in multi-region designs.",
    "practice": "Your app is in Mumbai only. Users in the US see 300 ms latency. What do you move to a US region first, and what stays in Mumbai?",
    "asks": [
     [
      "What is anycast?",
      "The same IP is announced from many locations and BGP routes each client to the topologically nearest one, giving low latency and DDoS absorption."
     ],
     [
      "Active-active vs active-passive multi-region?",
      "Active-active serves traffic from all regions (better latency, harder data consistency). Active-passive keeps a standby region for disaster recovery (simpler, wasted capacity, slower failover)."
     ],
     [
      "How do you fail over a whole region?",
      "Health checks mark it down, DNS / global LB stops routing to it, and the other regions take load; data must already be replicated and capacity reserved."
     ]
    ]
   },
   {
    "key": "ddos-waf",
    "name": "DDoS protection and web firewalls",
    "line": "Keeping the site up when someone floods it, and filtering malicious requests at the edge.",
    "points": [
     "Volumetric attacks (floods of traffic) are absorbed by CDNs and anycast networks with huge capacity.",
     "Protocol attacks (SYN floods) are handled by edge load balancers and SYN cookies.",
     "Application attacks (expensive requests) need rate limits, caching and bot detection.",
     "A WAF filters requests by rules: SQL injection patterns, bad bots, geo blocks.",
     "Hide origin servers so attackers can't bypass the CDN.",
     "Make expensive endpoints cheap or protected (CAPTCHA, auth, quotas)."
    ],
    "tip": "Layered defence, starting at the edge, and protecting the expensive endpoints.",
    "practice": "Your search endpoint is being hit with 50k random queries per second. List your defences from the edge inwards.",
    "asks": [
     [
      "How does a CDN help against DDoS?",
      "It spreads traffic over a global network with far more capacity than your origin and filters known attack traffic before it reaches you."
     ],
     [
      "What is a WAF?",
      "A web application firewall that inspects HTTP requests and blocks those matching attack patterns or rules."
     ],
     [
      "How do you protect an expensive API?",
      "Require auth, rate limit per user and IP, cache results, add CAPTCHA for anonymous heavy use, and shed load when overloaded."
     ]
    ]
   }
  ]
 },
 {
  "key": "data",
  "title": "Storing data",
  "short": "Data",
  "intro": "Where data lives and how to keep it fast at scale: picking a database, indexes, replication, sharding, caching, files and search.",
  "items": [
   {
    "key": "databases",
    "name": "Types of databases and when to use which",
    "line": "Pick the database by how you read and write the data, not by habit.",
    "points": [
     "Relational (Postgres, MySQL): tables, joins, transactions. Default for orders, payments, users: anything that must be correct.",
     "Key-value (Redis, DynamoDB): get and put by key, extremely fast. Sessions, carts, counters, caches.",
     "Document (MongoDB): JSON documents with flexible fields. Product catalogues, user profiles.",
     "Wide-column (Cassandra, HBase): huge write volume, queries by partition key. Chat messages, activity logs, time series.",
     "Graph (Neo4j): relationships first. Friend-of-friend, recommendations, fraud rings.",
     "Search (Elasticsearch) and time-series (InfluxDB) are specialised stores you add next to the main one.",
     "Many systems use several (polyglot persistence): Postgres for orders, Redis for carts, Elasticsearch for search."
    ],
    "tip": "Justifying the choice from the access pattern: \"messages are written constantly and read by conversation id, so Cassandra partitioned by conversation id.\"",
    "practice": "For an e-commerce site, pick a database for: orders, product catalogue, shopping cart, product search, \"people also bought\". One line of reason each.",
    "asks": [
     [
      "Which database for a chat app and why?",
      "Wide-column (Cassandra) or DynamoDB: huge write volume, reads are \"latest messages of one conversation\", so partition by conversation id and sort by message id. User profiles can stay in SQL."
     ],
     [
      "When is a graph database worth it?",
      "When the core queries walk relationships several hops deep (friends of friends, fraud rings, recommendations). For one hop, a SQL join table is fine."
     ],
     [
      "Why use several databases in one system?",
      "Each access pattern has a best fit: transactions in SQL, carts in key-value, text search in Elasticsearch. The cost is keeping them in sync, usually through events."
     ]
    ]
   },
   {
    "key": "sql-nosql",
    "name": "SQL vs NoSQL and ACID vs BASE",
    "line": "Strong guarantees and flexible queries, or easy horizontal scale and flexible schema.",
    "points": [
     "ACID: Atomic (all or nothing), Consistent (rules hold), Isolated (transactions don't see each other's half-work), Durable (saved means saved).",
     "BASE: Basically Available, Soft state, Eventually consistent. Trades immediate correctness for availability and scale.",
     "SQL: fixed schema, joins, transactions; scaling writes needs sharding, which is manual work.",
     "NoSQL: schema per item, scales out by design, but joins and multi-item transactions are limited or missing.",
     "Normalise in SQL (no duplicated data); denormalise in NoSQL (store data the way you read it).",
     "It is not either/or: Postgres scales very far, and DynamoDB has transactions now."
    ],
    "tip": "Not saying \"NoSQL because it scales\" by reflex. Say what you lose (joins, transactions) and why that is fine here.",
    "practice": "A bank wants account balances and a feed of transactions. Which parts need ACID and which can be eventually consistent?",
    "asks": [
     [
      "What does \"eventually consistent\" mean in practice?",
      "After a write, some reads may return the old value for a short time (usually milliseconds to seconds) until all copies catch up. Fine for likes; not fine for a bank balance."
     ],
     [
      "Can SQL databases scale?",
      "Yes: read replicas, caching, partitioning, and sharding (manually or with Vitess, Citus). Very large companies run sharded MySQL. It is more operational work than a NoSQL store built to shard."
     ],
     [
      "Why denormalise in NoSQL?",
      "There are no joins, so you store data in the shape you read it (an order with its items embedded) to answer a query with one lookup, accepting duplicated data and more complex updates."
     ]
    ]
   },
   {
    "key": "data-modeling",
    "name": "Data modeling: normalise or denormalise",
    "line": "Design tables from the queries you must answer, not just from the entities.",
    "points": [
     "Normalised: each fact stored once, joined at read time. Easy, correct updates; joins cost at scale.",
     "Denormalised: copy data into the shape of the read (author name inside each post). Fast reads; updates must touch every copy.",
     "Start from access patterns: list the top queries with their frequency, then design keys and indexes for them.",
     "In key-value / wide-column stores, one table often serves one query (query-first design).",
     "Store counts (likes_count) instead of counting rows on every read.",
     "Soft deletes, created_at/updated_at and version columns help with audits and optimistic locking."
    ],
    "tip": "Writing the access patterns first and showing the key / index that serves each.",
    "practice": "Model a Twitter-like app: users, tweets, follows, likes. Give tables, primary keys and the index for \"latest tweets by user\".",
    "asks": [
     [
      "When would you denormalise?",
      "When a read is very frequent and the join is expensive or impossible (NoSQL, sharded data), and the duplicated field changes rarely."
     ],
     [
      "How do you model a many-to-many relationship?",
      "A join table with both ids (user_id, group_id) as a composite key, indexed in both directions if both lookups are needed."
     ],
     [
      "How do you store a like count for a viral post?",
      "A counter column updated asynchronously or a sharded counter, not COUNT(*) on the likes table per read; reconcile occasionally."
     ]
    ]
   },
   {
    "key": "isolation",
    "name": "Transactions and isolation levels",
    "line": "How much one running transaction can see of another, and the bugs each level allows.",
    "points": [
     "Dirty read: seeing uncommitted data. Non-repeatable read: a row changes between two reads. Phantom: new rows appear in a repeated query.",
     "Lost update: two transactions read-modify-write the same row and one change disappears. Write skew: two transactions each check a rule and both break it together.",
     "Read committed (Postgres default): no dirty reads.",
     "Repeatable read / snapshot isolation (MySQL InnoDB default): a stable snapshot for the whole transaction.",
     "Serializable: as if transactions ran one by one; safest, slowest, may abort and need retries.",
     "Fix lost updates with SELECT ... FOR UPDATE, atomic updates (SET stock = stock - 1 WHERE stock > 0) or optimistic version checks."
    ],
    "tip": "Spotting lost updates and write skew in a design (stock, seats, balances) and fixing them explicitly.",
    "practice": "Two doctors must not both go off call at once. Each checks \"at least one other is on call\" then leaves. Which anomaly is this and how do you stop it?",
    "asks": [
     [
      "What isolation level would you use for a bank transfer?",
      "Serializable, or read committed with explicit row locks on both accounts taken in a fixed order to avoid deadlocks."
     ],
     [
      "What is a lost update and how do you prevent it?",
      "Two read-modify-writes overlap and one overwrites the other. Use atomic updates, SELECT FOR UPDATE, or a version column checked on update."
     ],
     [
      "What is MVCC?",
      "Multi-version concurrency control: the database keeps old versions of rows so readers see a consistent snapshot without blocking writers."
     ]
    ]
   },
   {
    "key": "locking",
    "name": "Optimistic vs pessimistic locking",
    "line": "Lock first and wait, or go ahead and check for conflicts at the end.",
    "points": [
     "Pessimistic: take a lock (SELECT FOR UPDATE) before changing; others wait. Good when conflicts are frequent.",
     "Optimistic: read a version number, write with \"WHERE version = v\", retry if 0 rows changed. Good when conflicts are rare.",
     "Deadlocks: two transactions wait on each other. Lock in a consistent order and set lock timeouts.",
     "Distributed locks (Redis, ZooKeeper) protect resources across services, with lease expiry and fencing tokens.",
     "Hold locks for as short a time as possible; never across a network call to another service if you can avoid it."
    ],
    "tip": "Picking the locking style from the conflict rate, and avoiding locks held across slow calls.",
    "practice": "Editing a wiki page: two people open the same version and save. Design the optimistic locking flow and what the second person sees.",
    "asks": [
     [
      "When is optimistic locking a bad choice?",
      "When many users update the same row at once (a hot inventory row during a sale): most attempts fail and retry, wasting work. Use atomic updates or a queue."
     ],
     [
      "How do you avoid deadlocks?",
      "Always acquire locks in the same order, keep transactions short, and use timeouts with retry."
     ],
     [
      "Why is a Redis lock risky?",
      "If the holder pauses (GC) past the lease, another client gets the lock and both act. Use fencing tokens checked by the storage, or a consensus-based lock for correctness."
     ]
    ]
   },
   {
    "key": "indexes",
    "name": "Indexes",
    "line": "A sorted lookup structure that turns a full table scan into a few disk reads.",
    "points": [
     "B-tree index: sorted, supports equality and range queries (age > 30). The default in SQL databases.",
     "Hash index: equality only, very fast.",
     "LSM tree (Cassandra, RocksDB): writes go to memory then flush to sorted files; great for heavy writes.",
     "Composite index (user_id, created_at) serves \"this user's latest posts\"; column order matters.",
     "Every index speeds reads and slows writes, and costs storage. Index what your queries filter and sort on.",
     "Inverted index: word → list of documents. That is how search works."
    ],
    "tip": "Naming the exact index a query needs, including column order for composite indexes.",
    "practice": "Query: orders of a user in the last 30 days, newest first. Which index do you create? What if you also filter by status?",
    "asks": [
     [
      "Why not index every column?",
      "Each index slows every insert and update, uses storage and memory, and the optimiser may pick badly. Index for the queries you actually run."
     ],
     [
      "How does a composite index (a, b) get used?",
      "It works for filters on a, or a and b, and for sorting by b within a. It does not help a query that filters only on b (leftmost prefix rule)."
     ],
     [
      "B-tree vs LSM tree?",
      "B-trees update pages in place: fast reads, slower random writes. LSM trees append to memory and flush sorted files, then compact: very fast writes, reads may check several files (Bloom filters help)."
     ]
    ]
   },
   {
    "key": "storage-engines",
    "name": "Storage engines: B-tree, LSM and the WAL",
    "line": "What happens on disk when you write a row, and why some databases are faster at writes.",
    "points": [
     "Write-ahead log (WAL): every change is appended to a log before the data pages change, so a crash can be replayed. Replication often ships the WAL.",
     "B-tree engines (Postgres, MySQL InnoDB): pages updated in place; balanced reads and writes.",
     "LSM engines (Cassandra, RocksDB, DynamoDB internals): writes go to an in-memory table + log, flush to sorted files (SSTables), merged by compaction.",
     "LSM reads may check several files; Bloom filters skip files that can't contain the key.",
     "Write amplification (B-tree page rewrites, LSM compaction) and read amplification are the trade-off.",
     "Column stores (Parquet, Redshift, BigQuery) store each column together: great for analytics scans and compression."
    ],
    "tip": "Explaining why write-heavy systems choose LSM-based stores.",
    "practice": "An IoT system writes 500k sensor readings per second and reads recent ones per device. Which storage engine family fits and why?",
    "asks": [
     [
      "What is a write-ahead log for?",
      "Durability and recovery: changes are logged sequentially before applying, so after a crash the DB replays the log. It also feeds replication and change data capture."
     ],
     [
      "Why are LSM trees fast for writes?",
      "Writes are sequential appends to memory and log; random disk writes are avoided and merging happens in the background."
     ],
     [
      "Row store vs column store?",
      "Row stores read whole rows fast (OLTP: fetch an order). Column stores read a few columns over many rows fast (OLAP: sum revenue by month)."
     ]
    ]
   },
   {
    "key": "replication",
    "name": "Replication",
    "line": "Keep copies of the data on several machines: for safety, and to spread out reads.",
    "points": [
     "Leader-follower: all writes go to the leader, followers copy them and serve reads. The most common setup.",
     "Synchronous replication: the write waits for a follower. Safer, slower. Asynchronous: faster, may lose the last writes if the leader dies.",
     "Replication lag: a user writes, then reads from a follower that has not caught up. Fix with read-your-own-writes (read from the leader for a short time).",
     "Failover: a follower is promoted when the leader dies. Watch for split brain (two leaders).",
     "Multi-leader: writes in several regions, but conflicts need resolving (last write wins, merge).",
     "Leaderless (Dynamo, Cassandra): write to N nodes, read from R, stay consistent when R + W > N."
    ],
    "flow": "Writes → Leader → (copy) → Follower 1, Follower 2 ← Reads",
    "tip": "Noticing replication lag and fixing the user-visible bug it causes (\"I edited my profile and the old one came back\").",
    "practice": "A user updates their bio and refreshes: the old bio shows. Explain why, and give two fixes.",
    "asks": [
     [
      "Synchronous vs asynchronous replication?",
      "Synchronous waits for a replica before confirming the write: no data loss on failover, higher latency. Asynchronous confirms immediately: fast, but the last writes can be lost if the leader dies. Many systems use semi-sync (one replica sync)."
     ],
     [
      "What is split brain and how do you avoid it?",
      "Two nodes both think they are the leader and accept writes, so data diverges. Avoid it with a quorum-based election and fencing tokens so the old leader's writes are rejected."
     ],
     [
      "How do read replicas cause bugs?",
      "Replication lag: a read right after a write can return old data. Read from the leader after your own writes, or use a session timestamp to only read from caught-up replicas."
     ]
    ]
   },
   {
    "key": "sharding",
    "name": "Sharding (partitioning)",
    "line": "Split one huge dataset across many databases, each holding a slice.",
    "points": [
     "Range sharding: A-M on shard 1, N-Z on shard 2. Range queries are easy, hot spots are likely.",
     "Hash sharding: hash(key) mod N. Even spread, but range queries hit every shard and changing N moves almost everything.",
     "Directory sharding: a lookup table says where each key lives. Flexible, the table is one more thing to run.",
     "Choose the shard key from the main query: user_id for a social app, so one user's data is on one shard.",
     "Hot keys (a celebrity) overload one shard: split the key or cache it.",
     "Cross-shard joins and transactions are slow and hard; design so the common path stays on one shard."
    ],
    "tip": "Picking the shard key with a reason and naming its weak spot (hot keys, cross-shard queries).",
    "practice": "Shard a chat app's messages. Compare user_id vs conversation_id as the shard key for \"load the last 50 messages of a chat\".",
    "asks": [
     [
      "What makes a good shard key?",
      "High cardinality, even spread of data and traffic, and present in the main queries so most requests touch one shard. user_id is common; created_at is bad (all new writes hit one shard)."
     ],
     [
      "How do you reshard without downtime?",
      "Use many logical shards mapped to fewer physical servers and move logical shards; or consistent hashing; double-write to old and new locations while backfilling, then switch reads."
     ],
     [
      "How do you query across shards?",
      "Scatter-gather: send to all shards and merge. It is slow and hurts tail latency, so build secondary indexes or denormalised tables for common cross-shard queries."
     ]
    ]
   },
   {
    "key": "secondary-index-sharded",
    "name": "Secondary indexes on sharded data",
    "line": "Querying by something other than the shard key without asking every shard.",
    "points": [
     "Local index: each shard indexes only its own rows. Writes are cheap; a query by that field asks every shard.",
     "Global index: an index partitioned by the indexed field itself. Queries hit one partition; writes update a second place (often async).",
     "DynamoDB GSIs are global and eventually consistent; Cassandra secondary indexes are local.",
     "Alternative: a separate lookup table (email → user_id) you maintain yourself.",
     "Or send the data to a search engine built for many access patterns."
    ],
    "tip": "Knowing why a query by a non-shard-key field is expensive and choosing local vs global index.",
    "practice": "Users are sharded by user_id. Login looks users up by email. Design the lookup.",
    "asks": [
     [
      "Local vs global secondary index?",
      "Local: index lives with each shard, cheap writes, scatter-gather reads. Global: index partitioned by indexed value, single-partition reads, extra (often async) writes."
     ],
     [
      "How do you enforce a unique email across shards?",
      "A separate table keyed by email (sharded by email) with a conditional insert; create the user only if the email claim succeeds."
     ],
     [
      "Why are global indexes often eventually consistent?",
      "Updating the index synchronously would need a distributed transaction across partitions; async keeps writes fast."
     ]
    ]
   },
   {
    "key": "consistent-hashing",
    "name": "Consistent hashing",
    "line": "A way to spread keys over servers so adding or removing a server moves only a small share of keys.",
    "points": [
     "Servers and keys are hashed onto the same ring; a key belongs to the next server clockwise.",
     "Adding a server only takes keys from its neighbour, about 1/N of them, instead of reshuffling everything.",
     "Virtual nodes: each server appears many times on the ring, so load is even and a dead server's keys spread over many others.",
     "Used by DynamoDB, Cassandra, distributed caches and some load balancers.",
     "Replication on the ring: store each key on the next 2 or 3 distinct servers clockwise."
    ],
    "flow": "hash(key) → point on ring → walk clockwise → first server owns the key",
    "tip": "Explaining why hash mod N fails when N changes, and why virtual nodes are needed.",
    "practice": "You have 4 cache servers with hash mod 4 and add a fifth. Roughly what share of keys move? With consistent hashing?",
    "asks": [
     [
      "Why are virtual nodes needed?",
      "With few physical nodes, ring positions are uneven, so some get much more data. Many virtual nodes per server even this out and spread a failed server's load across many others."
     ],
     [
      "Where is consistent hashing used?",
      "Dynamo-style stores (DynamoDB, Cassandra), distributed caches (memcached client libraries), CDNs and load balancers that want the same key on the same server."
     ],
     [
      "What happens when a node joins?",
      "It takes over the ranges just before its positions on the ring; only keys in those ranges move, about 1/N of the total."
     ]
    ]
   },
   {
    "key": "caching",
    "name": "Caching",
    "line": "Keep hot data in memory so most reads never touch the database.",
    "points": [
     "Where: browser, CDN, gateway, app memory, a shared cache (Redis, Memcached), the database's own buffer.",
     "Cache-aside: app reads the cache, on a miss reads the DB and fills the cache. The most common pattern.",
     "Write-through: write to the cache and DB together; reads are always fresh, writes are slower.",
     "Write-back: write to the cache, flush to the DB later; fastest, can lose data.",
     "Eviction: LRU (least recently used) is the default; LFU for steady popularity; TTL so stale data expires.",
     "Cache only what is read often and changes rarely. Measure the hit ratio."
    ],
    "flow": "App → Cache (hit: return) → miss → Database → fill cache → return",
    "tip": "Saying what you cache, the key, the TTL and what happens on a miss, not just \"add Redis\".",
    "practice": "Cache a product page for an e-commerce site. Choose the key, TTL and pattern, and say what happens when the price changes.",
    "asks": [
     [
      "Cache-aside vs write-through?",
      "Cache-aside loads on a miss and is simple and resilient (cache down = slower, not broken). Write-through updates cache and DB on every write so reads are fresh, but writes are slower and the cache fills with data nobody reads."
     ],
     [
      "What would you not cache?",
      "Data that changes on almost every read, data that must be strongly consistent (balances at payment time), and rarely read data where the hit rate would be low."
     ],
     [
      "How do you size a cache?",
      "Estimate the working set (hot items × size), aim for a high hit ratio (90%+), and watch the eviction rate and hit ratio in production."
     ]
    ]
   },
   {
    "key": "cache-problems",
    "name": "Cache invalidation and its problems",
    "line": "Keeping the cache correct is the hard part of caching.",
    "points": [
     "Invalidate on write: update the DB, then delete the cache key (the next read refills it).",
     "Stale reads happen in the gap; keep TTLs as a safety net.",
     "Thundering herd / cache stampede: a hot key expires and thousands of requests hit the DB at once. Fix with a lock so one request refills, or refresh before expiry.",
     "Cache penetration: requests for keys that don't exist always miss. Cache the \"not found\" or use a Bloom filter.",
     "Hot key: one key gets most traffic. Replicate it or keep a small copy in each app server's memory.",
     "Cold start: a fresh cache sends everything to the DB; warm it before taking traffic."
    ],
    "tip": "Naming the stampede problem and its fix when you put a cache in front of a hot item.",
    "practice": "The home page key expires every 60 s and the DB spikes each minute. Explain why and give two fixes.",
    "asks": [
     [
      "Delete the cache key or update it on write?",
      "Delete. Updating can race: two writers can leave the cache with the older value. Deleting means the next read loads the latest from the DB."
     ],
     [
      "What is a cache stampede and how do you stop it?",
      "A popular key expires and many requests miss together and overload the DB. Use a lock or single-flight so one request rebuilds, serve the stale value meanwhile, or add random jitter to TTLs."
     ],
     [
      "How do you cache keys that do not exist?",
      "Store a short-TTL \"not found\" marker, or check a Bloom filter of existing keys first, so attackers asking for random ids don't reach the DB."
     ]
    ]
   },
   {
    "key": "redis",
    "name": "Redis in depth",
    "line": "Much more than a cache: data structures in memory that solve many system design problems.",
    "points": [
     "Strings (counters, cached JSON), hashes (objects), lists (queues), sets (unique visitors), sorted sets (leaderboards, rate limits, time-ordered feeds).",
     "Single-threaded command execution makes each command atomic; Lua scripts make several commands atomic.",
     "Expiry (TTL) per key; eviction policies like allkeys-lru when memory is full.",
     "Persistence: RDB snapshots and AOF log. Still treat it as able to lose recent writes.",
     "Scaling: replicas for reads and failover (Sentinel), Redis Cluster shards keys over 16,384 hash slots.",
     "Pub/sub and Streams for lightweight messaging; geo commands for nearby search."
    ],
    "tip": "Picking the right Redis data structure for the problem (sorted set for a leaderboard, SETNX for a lock).",
    "practice": "Build \"top 10 players\" for a game with 10M players using Redis. Which structure, which commands, and how do you get a player's rank?",
    "asks": [
     [
      "How would you build a leaderboard with Redis?",
      "A sorted set: ZINCRBY to add score, ZREVRANGE 0 9 for the top 10, ZREVRANK for a player's rank, all O(log n)."
     ],
     [
      "Is Redis durable?",
      "Partly: AOF with fsync every second can lose ~1 second of writes; replication is async. Use it for data you can rebuild or tolerate losing, not as the only copy of payments."
     ],
     [
      "How does Redis Cluster shard?",
      "Each key hashes to one of 16,384 slots; slots are assigned to master nodes. Multi-key operations only work when keys share a slot (hash tags)."
     ]
    ]
   },
   {
    "key": "dynamo-cassandra",
    "name": "DynamoDB and Cassandra data modeling",
    "line": "Partition key decides where data lives; sort key decides its order. Design for your queries.",
    "points": [
     "Partition key: hashed to pick the node. All items with the same partition key live together.",
     "Sort (clustering) key: orders items within a partition, enabling range queries (messages of a chat by time).",
     "Avoid hot partitions: a key that gets most traffic (today's date, a celebrity) overloads one node. Add a suffix to spread it.",
     "Partitions should stay bounded in size: bucket by time (chat_id + month).",
     "Secondary indexes (GSI in DynamoDB) support other access patterns at extra write cost; they are eventually consistent.",
     "Tunable consistency in Cassandra: ONE, QUORUM, ALL per query."
    ],
    "tip": "Choosing partition and sort keys from the queries, and preventing hot or unbounded partitions.",
    "practice": "Design the DynamoDB table for an order history page: \"my orders, newest first\" and \"order by id\". Give keys and any index.",
    "asks": [
     [
      "What causes a hot partition and how do you fix it?",
      "One partition key getting far more traffic than others. Spread it with a random or calculated suffix (key#0..9) and merge on read, or cache it."
     ],
     [
      "How do you query by something other than the partition key?",
      "Create a secondary index with that attribute as its key, or maintain a second table keyed by it; scans are too slow."
     ],
     [
      "Why would you bucket a chat partition by month?",
      "So one very active conversation doesn't grow an unbounded partition; reads fetch the latest bucket first."
     ]
    ]
   },
   {
    "key": "blob-storage",
    "name": "Blob storage",
    "line": "Cheap, durable storage for big files (images, video, backups), kept out of your database.",
    "points": [
     "Object stores (S3, GCS) keep files by key with metadata, nearly unlimited, very durable (11 nines).",
     "The database stores only the file's key and metadata; the file itself lives in blob storage.",
     "Pre-signed URLs let clients upload and download directly, without passing bytes through your servers.",
     "Multipart upload for big files: parts upload in parallel and can resume.",
     "Put a CDN in front for reads; use cheaper storage classes for old, rarely read files."
    ],
    "flow": "Client → API (get pre-signed URL) → Client uploads straight to Blob storage → CDN serves reads",
    "tip": "Never sending large files through app servers, and storing only the URL in the database.",
    "practice": "Design profile photo upload: what the client calls, where the bytes go, and what is saved in the database.",
    "asks": [
     [
      "Why not store images in the database?",
      "Large binary rows bloat the DB, slow backups and replication, and waste expensive DB storage. Blob stores are cheaper, built for big files, and serve through a CDN."
     ],
     [
      "What is a pre-signed URL?",
      "A URL with a signature and expiry that lets a client upload or download one object directly from blob storage without credentials, so bytes skip your servers."
     ],
     [
      "How is blob storage so durable?",
      "Each object is stored with replication or erasure coding across disks and data centres, with checksums and background repair."
     ]
    ]
   },
   {
    "key": "dfs",
    "name": "Distributed file systems (GFS / HDFS)",
    "line": "Store huge files across thousands of machines and read them in parallel.",
    "points": [
     "Files split into large chunks (64 to 128 MB), each replicated (usually 3 times) on different machines and racks.",
     "A master / NameNode keeps metadata (file → chunks → locations); data flows directly between clients and chunk servers.",
     "Optimised for large sequential reads and appends, not small random writes.",
     "Rack-aware placement survives a whole rack failing.",
     "Foundation for MapReduce/Spark; today often replaced by object storage for data lakes."
    ],
    "tip": "Explaining the metadata vs data split and why chunks are large.",
    "practice": "Why would storing millions of tiny 1 KB files in HDFS be a problem?",
    "asks": [
     [
      "Why are chunks so big in GFS/HDFS?",
      "Fewer chunks mean less metadata in the master and efficient sequential reads; workloads are large batch files."
     ],
     [
      "What is the single point of failure and how is it handled?",
      "The metadata master; it uses a write-ahead log, standby replicas and automatic failover."
     ],
     [
      "HDFS vs S3 for a data lake?",
      "S3 separates storage from compute, scales without managing nodes and is cheaper to keep; HDFS gives data locality but needs a cluster always running."
     ]
    ]
   },
   {
    "key": "search",
    "name": "Search and inverted indexes",
    "line": "Find documents by words in them, ranked by relevance, in milliseconds.",
    "points": [
     "Inverted index: each word maps to the list of documents that contain it.",
     "Indexing: split text into tokens, lower-case, remove stop words, stem (running → run).",
     "Ranking: TF-IDF or BM25 scores how well a document matches; add signals like popularity.",
     "Elasticsearch / OpenSearch shard the index and replicate it, like a database.",
     "Keep the main database as the source of truth and feed changes to the search index (change data capture or a queue). The index is eventually consistent.",
     "Typeahead uses a different structure: a trie or prefix index with top results stored per prefix."
    ],
    "flow": "DB → change stream → Indexer → Search cluster ← Search API ← User",
    "tip": "Keeping the search index separate from the source of truth and explaining how it stays in sync.",
    "practice": "A product's price changes. Trace how that change reaches search results and how stale it may be.",
    "asks": [
     [
      "Why not use SQL LIKE for search?",
      "LIKE '%word%' can't use a normal index, so it scans everything; it has no ranking, typo tolerance or stemming. An inverted index answers in milliseconds with relevance scores."
     ],
     [
      "How do you keep Elasticsearch in sync with the database?",
      "Change data capture (Debezium reading the DB log) or events on a queue feeding an indexer; periodic full reindex to fix drift. The DB stays the source of truth."
     ],
     [
      "How is a search index scaled?",
      "It is split into shards (each a full index of part of the documents) with replicas; a query goes to all shards in parallel and results are merged."
     ]
    ]
   },
   {
    "key": "oltp-olap",
    "name": "OLTP vs OLAP, warehouses and data lakes",
    "line": "Keep the app database for transactions and move analytics to systems built for big scans.",
    "points": [
     "OLTP: many small reads and writes (place order). OLAP: few huge queries (revenue by city by month).",
     "Running analytics on the production DB slows the app; copy data out with ETL/ELT or change data capture.",
     "Data warehouse (BigQuery, Snowflake, Redshift): columnar, SQL, fast aggregations.",
     "Data lake: raw files (Parquet) in blob storage, queried by Spark / Presto; cheap and flexible.",
     "Star schema: a fact table (orders) with dimension tables (date, product, city)."
    ],
    "tip": "Not running dashboards on the primary database, and naming the pipeline that feeds analytics.",
    "practice": "The business wants a daily dashboard of orders by city and category. Design the data flow from the orders DB to the dashboard.",
    "asks": [
     [
      "Why not run analytics queries on the main database?",
      "They scan huge amounts of data, lock resources and evict the cache, hurting user-facing latency. Use replicas or a warehouse."
     ],
     [
      "ETL vs ELT?",
      "ETL transforms data before loading into the warehouse; ELT loads raw data first and transforms inside the warehouse, which is common with cheap cloud warehouses."
     ],
     [
      "What is change data capture?",
      "Reading the database's change log (binlog / WAL) and streaming every insert, update and delete to other systems (search, cache, warehouse) in near real time."
     ]
    ]
   },
   {
    "key": "cdc",
    "name": "Change data capture (CDC)",
    "line": "Stream every database change to other systems by reading the database's own log.",
    "points": [
     "Tools like Debezium read the MySQL binlog or Postgres WAL and publish each insert, update, delete to Kafka.",
     "Keeps search indexes, caches, warehouses and other services in sync with the source of truth.",
     "No dual writes: the app writes only to its DB; everything else follows.",
     "Events are ordered per row/key; consumers must handle replays and schema changes.",
     "Initial snapshot + then streaming changes to bootstrap a new consumer."
    ],
    "flow": "App → Orders DB → binlog/WAL → CDC connector → Kafka → Search indexer / Cache invalidator / Warehouse loader",
    "tip": "Using CDC instead of dual writes to keep derived stores in sync.",
    "practice": "Product prices change in Postgres. Show how the search index, the cache and the warehouse all get the new price.",
    "asks": [
     [
      "Why is CDC better than writing to the DB and Kafka from the app?",
      "Dual writes can half-fail and diverge; CDC derives events from the committed log, so every committed change is published exactly as stored."
     ],
     [
      "What are CDC's downsides?",
      "Events mirror table structure (leaking internals), schema changes ripple downstream, and connectors are another system to run."
     ],
     [
      "How does a new consumer get old data?",
      "The connector takes an initial snapshot of the table, then continues from the log position where the snapshot ended."
     ]
    ]
   },
   {
    "key": "data-lifecycle",
    "name": "Data lifecycle: retention, archiving, hot and cold storage",
    "line": "Not all data deserves the same expensive storage forever.",
    "points": [
     "Hot data (recent, often read) on fast storage and caches; cold data (old, rarely read) on cheap storage.",
     "Tiering: move old partitions to object storage or archive classes (S3 Glacier) automatically.",
     "Time-partitioned tables make dropping or moving old data cheap.",
     "Retention policies driven by product, cost and law (keep invoices 8 years, delete logs after 30 days).",
     "TTL-based deletes in Redis, Cassandra, DynamoDB."
    ],
    "tip": "Mentioning retention and tiering when a design stores ever-growing data.",
    "practice": "Chat messages: users rarely open chats older than a year. Design storage tiers and what happens when they do.",
    "asks": [
     [
      "How do you keep a growing table fast?",
      "Partition by time, keep indexes on recent partitions hot, archive or drop old partitions, and move analytics elsewhere."
     ],
     [
      "What is cold storage good for?",
      "Backups, compliance archives and rarely read history: very cheap to store, slow and costly to retrieve."
     ],
     [
      "How do you delete data at scale?",
      "Drop whole time partitions or use TTLs rather than row-by-row deletes that create load and fragmentation."
     ]
    ]
   },
   {
    "key": "geo",
    "name": "Geospatial indexing: geohash, quadtree, H3",
    "line": "Find things near a point quickly by splitting the map into cells.",
    "points": [
     "Geohash: encodes lat/long into a string; nearby places share a prefix. Search your cell plus its 8 neighbours.",
     "Quadtree: splits a region into 4 until each cell holds few points; dense cities get small cells.",
     "H3 (Uber): hexagonal cells, equal distances to neighbours, good for supply/demand per area.",
     "Databases: PostGIS, Redis GEO, Elasticsearch geo queries.",
     "For moving objects (drivers), keep the index in memory and update it frequently."
    ],
    "tip": "Explaining how a \"nearby\" query avoids scanning everything, and handling cell edges (search neighbours).",
    "practice": "Find restaurants within 2 km of a user. Which cell size do you pick and why must you search neighbouring cells?",
    "asks": [
     [
      "How does a geohash nearby search work?",
      "Compute the user's geohash at a precision matching the radius, fetch places in that cell and its 8 neighbours, then filter by exact distance."
     ],
     [
      "Quadtree vs geohash?",
      "Geohash uses fixed grid sizes (simple, works as a DB key); a quadtree adapts to density (good when places cluster in cities) but is an in-memory structure to maintain."
     ],
     [
      "Why does Uber use hexagons?",
      "Every neighbour of a hexagon is the same distance away, which makes area-based maths (demand, surge, ETA smoothing) more even than squares."
     ]
    ]
   },
   {
    "key": "probabilistic",
    "name": "Bloom filters, HyperLogLog, Count-Min Sketch",
    "line": "Tiny data structures that answer big questions approximately, using a fraction of the memory.",
    "points": [
     "Bloom filter: \"definitely not in the set\" or \"maybe in it\". Used to skip disk reads, check seen URLs, block weak passwords.",
     "HyperLogLog: counts unique items (daily active users) with ~1% error in ~12 KB.",
     "Count-Min Sketch: approximate counts per item in a stream; good for heavy hitters (trending hashtags).",
     "They trade exactness for huge memory savings and constant-time operations.",
     "Redis supports HyperLogLog natively (PFADD, PFCOUNT) and Bloom filters via a module."
    ],
    "tip": "Reaching for the right approximate structure when the numbers are huge and exactness isn't needed.",
    "practice": "Count unique visitors per page per day for 1 billion page views. Compare a set of user ids with HyperLogLog in memory.",
    "asks": [
     [
      "Can a Bloom filter give a false negative?",
      "No. It can say \"maybe present\" for an absent item (false positive), but never \"absent\" for a present one."
     ],
     [
      "How would you count daily unique users cheaply?",
      "HyperLogLog per day; it merges across servers and days, with about 1% error in kilobytes of memory."
     ],
     [
      "How do you find the top 100 trending hashtags in a stream?",
      "A Count-Min Sketch for approximate counts plus a min-heap of the current top 100, per time window."
     ]
    ]
   },
   {
    "key": "counters",
    "name": "Counters at scale and hot keys",
    "line": "Likes, views and stock counts that millions update at once.",
    "points": [
     "A single counter row updated by everyone becomes a lock and a hot spot.",
     "Sharded counters: split into N sub-counters, increment a random one, sum on read.",
     "Buffer and batch: count in memory or Redis, flush to the DB every few seconds.",
     "Stream aggregation: events to Kafka, a stream job sums per key and writes totals.",
     "Approximate is often fine for display (\"1.2M views\"); exact where money or stock is involved."
    ],
    "tip": "Recognising a hot counter and choosing between sharding, batching and streaming.",
    "practice": "A cricket final: 10M users tap \"like\" in a minute. Design the like counter so it doesn't melt the database.",
    "asks": [
     [
      "How do you count likes on a viral post?",
      "Increment in Redis (or sharded counters), push events to a stream, and write aggregated totals to the DB periodically; show approximate counts."
     ],
     [
      "How do you keep stock counts correct during a flash sale?",
      "Atomic decrement with a guard (stock > 0) in Redis or the DB, possibly pre-split stock into buckets; reconcile with orders."
     ],
     [
      "What is a hot key and how do you handle it in a cache?",
      "A key with outsized traffic. Replicate it to several keys/nodes, keep a local in-process copy for a few seconds, or put it behind a CDN."
     ]
    ]
   }
  ]
 },
 {
  "key": "distributed",
  "title": "Distributed systems",
  "short": "Distributed",
  "intro": "What changes when data and work are spread over many machines that can fail and disagree.",
  "items": [
   {
    "key": "cap-pacelc",
    "name": "CAP and PACELC",
    "line": "When the network splits, you choose: stay available, or stay consistent. PACELC adds the normal-day trade-off.",
    "points": [
     "C: every read sees the latest write. A: every request gets an answer. P: the system works even if nodes can't talk.",
     "Partitions will happen, so the real choice during one is C or A.",
     "CP: refuse or wait rather than return stale data (bank balances, seat booking).",
     "AP: answer with possibly stale data and fix up later (likes, feeds, shopping cart).",
     "PACELC: if Partition, choose A or C; Else (normal operation), choose Latency or Consistency.",
     "DynamoDB and Cassandra are PA/EL by default; Spanner and most SQL setups are PC/EC."
    ],
    "tip": "Choosing per feature, not per system: \"the order is CP, the order history page can be AP.\"",
    "practice": "For a ticket booking app, mark each as CP or AP: seat availability view, seat booking, my bookings, reviews.",
    "asks": [
     [
      "Is MongoDB / Cassandra CP or AP?",
      "Cassandra is AP by default with tunable consistency (QUORUM reads and writes get closer to CP). MongoDB with a single primary and majority writes behaves CP. Say \"it depends on configuration\" and explain the knob."
     ],
     [
      "Why is \"CA\" not a real option?",
      "Network partitions happen in any distributed system, so you can't opt out of P. CA only describes a single-node system."
     ],
     [
      "Give an example of choosing latency over consistency when there is no partition.",
      "A social feed reads from the nearest replica even if it is a second behind, to answer fast. That is the \"EL\" in PACELC."
     ]
    ]
   },
   {
    "key": "consistency",
    "name": "Consistency models",
    "line": "How fresh a read is guaranteed to be, from \"always latest\" to \"eventually\".",
    "points": [
     "Strong (linearizable): reads always see the latest write, as if there were one copy.",
     "Eventual: copies agree if writes stop; a read may be stale for a while.",
     "Read-your-own-writes: you always see your own changes, others may lag.",
     "Monotonic reads: you never see data go back in time between two reads.",
     "Causal: if B was caused by A (a reply to a message), everyone sees A before B.",
     "Quorums (R + W > N) give strong reads in leaderless stores at the cost of latency."
    ],
    "tip": "Picking the weakest model that keeps the product correct, and naming the user-visible bug of going weaker.",
    "practice": "In a comments section, which model stops a reply from appearing before the comment it answers?",
    "asks": [
     [
      "Strong vs eventual consistency: when do you need strong?",
      "When acting on stale data causes harm: money, inventory at checkout, seat booking, unique usernames, permissions."
     ],
     [
      "What is read-your-own-writes and how do you build it?",
      "A user always sees their own updates. Route that user's reads to the leader for a short time after a write, or attach a write timestamp and read only from replicas that have caught up."
     ],
     [
      "What is a quorum?",
      "With N copies, a write waits for W acks and a read asks R copies. If R + W > N, every read overlaps the latest write, giving strong consistency."
     ]
    ]
   },
   {
    "key": "quorums",
    "name": "Quorums and leaderless replication",
    "line": "Write to some copies, read from some copies, and make sure the two always overlap.",
    "points": [
     "N copies of each item; a write waits for W acks, a read asks R nodes and takes the newest.",
     "R + W > N guarantees overlap, so reads see the latest write (N=3, W=2, R=2 is common).",
     "Lower W or R for speed and availability, at the cost of stale reads.",
     "Sloppy quorum and hinted handoff: if home nodes are down, write elsewhere and hand back later.",
     "Read repair and anti-entropy (Merkle trees) fix copies that fell behind."
    ],
    "tip": "Using R, W, N to explain a tunable trade-off between consistency and latency.",
    "practice": "N = 5. Pick W and R for (a) fastest writes, (b) strong reads, (c) surviving 2 node failures for both reads and writes.",
    "asks": [
     [
      "N=3, W=1, R=1: what can go wrong?",
      "Reads may hit a copy that hasn't got the latest write, so you can read stale data; writes can be lost if that one node dies before replicating."
     ],
     [
      "What is read repair?",
      "When a read sees copies with different versions, it returns the newest and writes it back to the stale copies."
     ],
     [
      "What is hinted handoff?",
      "If a replica is down, another node accepts the write with a hint and delivers it when the replica returns, keeping writes available."
     ]
    ]
   },
   {
    "key": "clocks",
    "name": "Time and ordering: clocks, Lamport, vector clocks",
    "line": "Machines don't agree on the time, so ordering events needs more than timestamps.",
    "points": [
     "Wall clocks drift and are synced by NTP with millisecond-level error; they can even jump backwards.",
     "\"Last write wins\" by timestamp can silently drop a newer write from a machine with a slow clock.",
     "Lamport clock: a counter that increments on each event and on receive takes max(own, received) + 1. Gives an order consistent with causality.",
     "Vector clock: one counter per node; can tell \"A happened before B\" from \"they were concurrent\" (a conflict).",
     "Google Spanner uses TrueTime (bounded clock uncertainty) and waits out the uncertainty to order transactions globally."
    ],
    "tip": "Not trusting timestamps from different machines to order events, and knowing what vector clocks detect.",
    "practice": "Two users edit the same profile field on different replicas at the \"same\" time. What does last-write-wins do and what would a vector clock tell you?",
    "asks": [
     [
      "Why can't we order events by server timestamps?",
      "Clocks on different machines differ by milliseconds or more and can jump, so a later event can get an earlier timestamp."
     ],
     [
      "Lamport vs vector clocks?",
      "Lamport clocks give a total order consistent with causality but can't detect concurrency; vector clocks can tell if two events are concurrent, at the cost of a counter per node."
     ],
     [
      "What does a vector clock conflict mean for the app?",
      "Neither version happened before the other, so both are kept as siblings and the app or user resolves them (merge carts, pick one)."
     ]
    ]
   },
   {
    "key": "gossip",
    "name": "Gossip, heartbeats and failure detection",
    "line": "How nodes in a big cluster learn who is alive without a central list.",
    "points": [
     "Heartbeats: nodes ping each other or a coordinator; missing several means \"suspected dead\".",
     "You can't tell a dead node from a slow network: timeouts are a trade-off between false alarms and slow detection.",
     "Gossip protocol: each node periodically shares its view with a few random nodes; news spreads to all in O(log n) rounds.",
     "Phi accrual detectors (Cassandra) output a suspicion level instead of a yes/no.",
     "Merkle trees let two replicas compare big datasets quickly and sync only the differing ranges."
    ],
    "tip": "Admitting failure detection is probabilistic and designing for false positives (fencing, idempotency).",
    "practice": "A node stops responding for 8 seconds due to a GC pause, then comes back. What could go wrong if the cluster declared it dead at 5 seconds?",
    "asks": [
     [
      "How does gossip scale?",
      "Each node talks to only a few peers per round, but information spreads exponentially, reaching all nodes in about log(n) rounds with constant per-node load."
     ],
     [
      "How do you detect a failed node?",
      "Missed heartbeats beyond a timeout, ideally confirmed by several nodes (indirect probes) to avoid declaring a node dead because of one bad link."
     ],
     [
      "What is a Merkle tree used for in databases?",
      "Anti-entropy: replicas compare hashes of key ranges top-down and transfer only ranges whose hashes differ."
     ]
    ]
   },
   {
    "key": "conflicts",
    "name": "Conflict resolution and CRDTs",
    "line": "When two copies accept different writes, something has to decide the final value.",
    "points": [
     "Conflicts happen with multi-leader or leaderless replication and offline-first apps.",
     "Last write wins: simple, loses data.",
     "Application merge: keep both versions and merge (union of shopping cart items).",
     "CRDTs: data types designed to merge automatically and always converge: counters, sets, text sequences.",
     "Operational transformation (Google Docs) transforms concurrent edits against each other via a central server.",
     "Avoid conflicts where possible: route all writes for one item to one leader."
    ],
    "tip": "Choosing a resolution strategy per data type instead of defaulting to last write wins.",
    "practice": "A shopping cart edited on phone (offline) and laptop. Design how the two carts merge when the phone comes online.",
    "asks": [
     [
      "What is a CRDT?",
      "A conflict-free replicated data type: replicas update independently and merge in any order to the same result, e.g. a grow-only counter that sums per-node counts."
     ],
     [
      "OT vs CRDT for collaborative editing?",
      "OT transforms operations through a central server (Google Docs); CRDTs merge without a central authority and suit peer-to-peer or offline editing (Figma, many newer editors)."
     ],
     [
      "Why is last-write-wins dangerous?",
      "Concurrent writes are silently discarded, and with clock skew the \"last\" may not be the latest."
     ]
    ]
   },
   {
    "key": "unique-ids",
    "name": "Unique ID generation",
    "line": "Many machines creating IDs at once without clashing, ideally sortable by time.",
    "points": [
     "Auto-increment: simple, but one database becomes the bottleneck and IDs leak your volume.",
     "UUID v4: 128-bit random, no coordination, not sortable, big for indexes.",
     "Snowflake: 64 bits = timestamp + machine id + sequence. Sortable by time, ~4,000 per ms per machine.",
     "ULID / UUID v7: time-ordered UUIDs, good index locality.",
     "Ticket server or ID ranges: a central service hands each server a block of IDs.",
     "Clock skew can break ordering in time-based IDs; machines must not go back in time."
    ],
    "tip": "Choosing time-sortable IDs when you will page or sort by them, and handling clock problems.",
    "practice": "Design IDs for tweets that must be unique across 1,000 servers and sortable by time. Lay out the 64 bits.",
    "asks": [
     [
      "Why not just use UUIDs everywhere?",
      "They are 128-bit, random so they scatter B-tree inserts (slow writes), and not time sorted. Fine for low volume; Snowflake or UUIDv7 suit high-volume, sorted data."
     ],
     [
      "How does Snowflake avoid duplicates?",
      "Each ID = timestamp (ms) + a unique machine id + a per-ms sequence on that machine. Two machines never share a machine id, and one machine increments the sequence within a ms."
     ],
     [
      "What breaks if a server's clock goes backwards?",
      "It could repeat timestamps and produce duplicate or out-of-order IDs. Generators refuse to issue IDs until the clock passes the last used timestamp."
     ]
    ]
   },
   {
    "key": "idempotency",
    "name": "Idempotency and delivery guarantees",
    "line": "Retries are unavoidable, so doing the same request twice must not do the thing twice.",
    "points": [
     "Idempotent: same request, same effect, however many times. GET, PUT, DELETE are; POST usually isn't.",
     "Idempotency key: the client sends a unique key; the server stores it with the result and replays the result on a retry.",
     "At-most-once: may lose messages. At-least-once: may duplicate. Exactly-once is at-least-once + idempotent handling.",
     "Consumers of queues must deduplicate (by message id) because brokers redeliver.",
     "Make updates idempotent by design: \"set status = PAID\" instead of \"add ₹100\"."
    ],
    "tip": "Adding an idempotency key to any money or order API, and deduplicating queue consumers.",
    "practice": "The payment call times out and the app retries. Walk through how an idempotency key stops a double charge.",
    "asks": [
     [
      "How is an idempotency key stored?",
      "In a table with a unique constraint: key, request hash, status, response, expiry. On a duplicate, return the stored response; if still processing, return 409 or wait."
     ],
     [
      "Is exactly-once delivery possible?",
      "Not on the network. You get at-least-once delivery and make processing idempotent (dedupe by message id, or transactions that record offsets and results together) to get an exactly-once effect."
     ],
     [
      "How do you make \"add ₹100 to wallet\" safe to retry?",
      "Record each credit as a ledger entry with a unique transaction id; a retry with the same id is rejected by the unique constraint. The balance is derived from the ledger."
     ]
    ]
   },
   {
    "key": "transactions",
    "name": "Distributed transactions: 2PC and Saga",
    "line": "Keeping several services or databases in step when one step can fail.",
    "points": [
     "Two-phase commit: a coordinator asks all to prepare, then tells all to commit. Correct, but blocking and slow.",
     "Saga: a chain of local transactions, each with a compensating action (book hotel → if flight fails, cancel hotel).",
     "Choreography: services react to each other's events. Orchestration: one orchestrator calls each step.",
     "Outbox pattern: write the DB change and the event in one local transaction, then publish the event. No lost events.",
     "Sagas are eventually consistent: design states like PENDING, CONFIRMED, CANCELLED."
    ],
    "flow": "Create order → Reserve stock → Charge payment → (fails) → Release stock → Cancel order",
    "tip": "Reaching for a saga with compensations instead of 2PC across microservices, and mentioning the outbox.",
    "practice": "Write the saga for placing a food order: steps and the compensation for each if payment fails.",
    "asks": [
     [
      "Why avoid 2PC across microservices?",
      "The coordinator is a single point of failure, participants hold locks while waiting (blocking), and it couples services tightly. Sagas give availability with eventual consistency."
     ],
     [
      "Orchestration vs choreography saga?",
      "Orchestration: one service drives the steps; easy to follow and change. Choreography: services react to events; loosely coupled but the flow is hard to see and debug as it grows."
     ],
     [
      "What is the outbox pattern?",
      "Write the business change and an \"event to publish\" row in the same DB transaction; a relay publishes outbox rows to the queue. No case where the DB changed but the event was lost."
     ]
    ]
   },
   {
    "key": "consensus",
    "name": "Consensus and leader election",
    "line": "How a group of machines agrees on one value or one leader even when some fail.",
    "points": [
     "Problem: nodes crash and messages are delayed, yet all must agree (who is leader, what is committed).",
     "Raft: elect a leader by majority vote; the leader replicates a log; an entry is committed once a majority has it.",
     "A majority (quorum) means the cluster survives (N−1)/2 failures: 5 nodes survive 2.",
     "You rarely build this: use ZooKeeper, etcd or Consul for leader election, locks and config.",
     "Distributed locks need leases (expiry) and fencing tokens so a paused old leader can't write."
    ],
    "tip": "Knowing when you need a coordinator (one scheduler, one leader) and using an existing one.",
    "practice": "Only one server should send the daily report email. How do you make sure exactly one does, even if one crashes?",
    "asks": [
     [
      "Why do consensus clusters have an odd number of nodes?",
      "A majority is needed to decide. 3 nodes tolerate 1 failure, 4 also only 1, 5 tolerate 2. Even counts add cost without more tolerance."
     ],
     [
      "What is a fencing token?",
      "A number that increases each time a lock or leadership is granted. Storage rejects writes with an older token, so a paused old leader that wakes up can't corrupt data."
     ],
     [
      "Where would you use ZooKeeper or etcd?",
      "Leader election, distributed locks, service discovery and shared config: small, critical, strongly consistent data. Not as a general database."
     ]
    ]
   },
   {
    "key": "dist-locks",
    "name": "Distributed locks and leases",
    "line": "Making sure only one worker does something at a time across many machines.",
    "points": [
     "Use cases: one cron runner, one worker per job, exclusive access to an external resource.",
     "Redis: SET key value NX PX 30000; release only if the value is yours (Lua). Fast, but not safe under failover or long pauses.",
     "ZooKeeper / etcd: consensus-backed locks with sessions that end when the holder dies.",
     "Leases expire, so a crashed holder doesn't lock forever; holders must renew.",
     "Fencing tokens: each grant gets a higher number; the resource rejects stale tokens.",
     "Often you can avoid a lock: idempotent operations, unique constraints, or a single-partition queue."
    ],
    "tip": "Knowing locks are leases that can be lost, and protecting the resource with fencing or idempotency.",
    "practice": "A job processes each uploaded file exactly once using 20 workers. Design it with and without a distributed lock.",
    "asks": [
     [
      "How does a Redis lock work and what is the danger?",
      "SET NX with an expiry; delete only if you still own it. Danger: a paused holder's lease expires, another takes it, and both act."
     ],
     [
      "How do you guarantee a scheduled job runs once?",
      "Leader election (one scheduler instance) or a lock per job run id, plus idempotent execution so a rare double run is harmless."
     ],
     [
      "What can replace a lock?",
      "A unique constraint (insert job_run(id) fails for the second worker), conditional updates, or partitioning work so each item belongs to one consumer."
     ]
    ]
   }
  ]
 },
 {
  "key": "async",
  "title": "Async and real-time",
  "short": "Async",
  "intro": "Doing work later, in the background, and pushing updates to users the moment they happen.",
  "items": [
   {
    "key": "queues",
    "name": "Message queues and async processing",
    "line": "Put work in a queue, reply to the user now, and let workers do it at their own pace.",
    "points": [
     "Decouples producers from consumers: the API stays fast even if the email service is slow.",
     "Absorbs spikes: the queue grows, workers drain it.",
     "Examples: SQS, RabbitMQ for task queues; Kafka for event streams.",
     "Each message is processed by one worker; failed messages are retried, then go to a dead letter queue.",
     "Visibility timeout: a message being worked on is hidden; if the worker dies, it reappears.",
     "Use for: emails, notifications, video processing, reports, anything the user need not wait for."
    ],
    "flow": "API → Queue → Worker ×N → DB / external service (failures → Dead letter queue)",
    "tip": "Moving slow work off the request path and handling retries and poison messages.",
    "practice": "A user uploads a video. Which steps happen in the request, and which go to a queue? Draw the flow.",
    "asks": [
     [
      "What happens if a worker crashes mid-message?",
      "The message was not acknowledged, so after the visibility timeout it is redelivered to another worker. That is why processing must be idempotent."
     ],
     [
      "What is a dead letter queue?",
      "Where messages go after failing N times, so one bad message doesn't block or loop forever. You alert on it and inspect or replay later."
     ],
     [
      "How do you scale consumers?",
      "Add workers; watch queue depth and age of the oldest message, and autoscale on them. For ordered processing, scale by partitions, not just workers."
     ]
    ]
   },
   {
    "key": "pubsub-kafka",
    "name": "Pub/sub and event streaming (Kafka)",
    "line": "One event, many listeners. Kafka keeps the events as a log that anyone can replay.",
    "points": [
     "Pub/sub: a publisher sends to a topic; every subscribed service gets its own copy.",
     "Kafka: topics split into partitions; each partition is an ordered, append-only log kept for days.",
     "Order is guaranteed only within a partition: key by order_id so one order's events stay in order.",
     "Consumer groups: partitions are shared among consumers in a group; each group reads independently.",
     "Consumers track their own offset, so they can replay from any point.",
     "Use for: event-driven microservices, activity streams, logs, feeding search and analytics."
    ],
    "flow": "Order service → topic \"orders\" (partitions) → Payment / Notification / Analytics consumer groups",
    "tip": "Choosing the partition key for ordering, and knowing queue vs stream (deleted after use vs kept log).",
    "practice": "An \"order placed\" event must reach payments, notifications and analytics. Queue or Kafka topic? What is the partition key?",
    "asks": [
     [
      "How does Kafka keep messages in order?",
      "Only within a partition. Messages with the same key go to the same partition, so all events of one order stay in order."
     ],
     [
      "Kafka vs RabbitMQ / SQS?",
      "Kafka is a durable log: messages stay for days, many groups can read and replay, very high throughput. RabbitMQ/SQS are task queues: a message is consumed and deleted, with per-message routing, delays and retries."
     ],
     [
      "What limits consumer parallelism in Kafka?",
      "The number of partitions: in one consumer group, each partition is read by one consumer. More consumers than partitions sit idle."
     ]
    ]
   },
   {
    "key": "kafka-deep",
    "name": "Kafka in depth",
    "line": "How Kafka gets its throughput and durability, and the settings interviewers ask about.",
    "points": [
     "Each partition has a leader broker and follower replicas; the in-sync replica set (ISR) are followers that are caught up.",
     "acks=all + min.insync.replicas=2 means a write survives a broker loss.",
     "Throughput comes from sequential disk writes, batching, compression and zero-copy sends.",
     "Retention by time or size; log compaction keeps only the latest value per key (good for state).",
     "Consumer offsets are committed to Kafka; commit after processing for at-least-once.",
     "Idempotent producers and transactions give exactly-once within Kafka (read-process-write).",
     "Rebalancing pauses a consumer group when members join or leave."
    ],
    "tip": "Knowing the durability settings, the partition-to-consumer limit and how offsets give delivery guarantees.",
    "practice": "You need 50k messages/s with ordering per user and no message loss if a broker dies. Choose partitions, key, acks and replication.",
    "asks": [
     [
      "How does Kafka avoid losing messages?",
      "Replication factor 3, acks=all, min.insync.replicas=2, and consumers committing offsets only after processing."
     ],
     [
      "What is log compaction?",
      "Kafka keeps the latest message per key and deletes older ones, so a topic becomes a changelog of current state (user settings, prices)."
     ],
     [
      "How many partitions should a topic have?",
      "Enough for target throughput and max consumer parallelism (each consumer in a group reads whole partitions), with headroom; too many add overhead and slow rebalances."
     ]
    ]
   },
   {
    "key": "scheduler",
    "name": "Scheduled and delayed jobs",
    "line": "Running work at a time in the future (send reminder at 9 AM, cancel unpaid order in 15 min) reliably at scale.",
    "points": [
     "A jobs table with run_at, status, attempts; workers poll for due jobs with SELECT ... FOR UPDATE SKIP LOCKED.",
     "Delay queues: SQS delay, RabbitMQ delayed exchange, Redis sorted set by timestamp.",
     "Time-bucketed design for huge volumes: jobs grouped per minute, a scanner enqueues each bucket when due.",
     "Leader-elected scheduler for cron-like recurring jobs so they don't run on every server.",
     "Jobs must be idempotent and have retries with backoff and a max attempt count."
    ],
    "tip": "Making sure jobs are neither lost nor run twice, and scaling the polling.",
    "practice": "Cancel every order not paid within 15 minutes, for 1M orders a day. Design it.",
    "asks": [
     [
      "How do you implement \"run this in 15 minutes\"?",
      "Put it in a delay queue or a Redis sorted set scored by due time; a worker pulls due items and processes them idempotently."
     ],
     [
      "How do multiple workers pick jobs without collisions?",
      "SELECT FOR UPDATE SKIP LOCKED in SQL, atomic claim (UPDATE ... WHERE status='pending'), or a queue that hands each message to one consumer."
     ],
     [
      "What if the scheduler is down at the scheduled time?",
      "Jobs stay due in storage; when it recovers it picks up all overdue jobs, so storage-backed schedules never get lost."
     ]
    ]
   },
   {
    "key": "webhooks",
    "name": "Webhooks",
    "line": "Calling your customers' servers when something happens, reliably and safely.",
    "points": [
     "An HTTP POST to a URL the customer registered, with the event payload.",
     "Send from a queue with retries and exponential backoff for hours or days; then disable and alert.",
     "Sign payloads (HMAC with a shared secret) so receivers can verify the sender.",
     "Include an event id; receivers must be idempotent because of retries.",
     "Ordering is not guaranteed; include a version or timestamp, or let receivers fetch the latest state."
    ],
    "tip": "Retries, signatures and idempotent receivers, from both sending and receiving sides.",
    "practice": "You receive Razorpay payment webhooks. List what your endpoint must check and do before marking an order paid.",
    "asks": [
     [
      "How do you make webhooks reliable?",
      "Persist the event, deliver from a queue, retry with backoff on failure or timeout, record attempts, expose a manual replay, and alert on repeated failures."
     ],
     [
      "How does a receiver verify a webhook?",
      "Recompute the HMAC of the raw body with the shared secret and compare to the signature header; reject old timestamps to stop replays."
     ],
     [
      "Polling vs webhooks?",
      "Webhooks push changes instantly and save calls but need a public endpoint and retry handling; polling is simpler and works behind firewalls but adds delay and load."
     ]
    ]
   },
   {
    "key": "backpressure",
    "name": "Backpressure and load shedding",
    "line": "What a system does when work arrives faster than it can finish it.",
    "points": [
     "Without limits, queues and memory grow until something crashes.",
     "Backpressure: slow the producer down (bounded queues, blocking, TCP flow control, reactive streams).",
     "Load shedding: reject or drop low-priority work early with 429/503 so core work survives.",
     "Bounded queues with timeouts: a request waiting too long is useless; drop it.",
     "Autoscale consumers on queue depth, but limits still protect you while scaling catches up."
    ],
    "tip": "Designing what happens at overload instead of assuming infinite capacity.",
    "practice": "Your image-processing queue grows by 1M per hour during a sale. List three things you do, in order.",
    "asks": [
     [
      "What is backpressure?",
      "A signal from a slow consumer to producers to slow down, so the system stays within capacity instead of buffering forever."
     ],
     [
      "Load shedding vs rate limiting?",
      "Rate limiting caps each client fairly; load shedding protects the server by dropping excess or low-priority work when it is overloaded, regardless of who sent it."
     ],
     [
      "Why are unbounded queues dangerous?",
      "They hide overload until memory runs out and latency becomes huge; by the time work is processed it may be useless."
     ]
    ]
   },
   {
    "key": "realtime",
    "name": "Polling, long polling, SSE and WebSockets",
    "line": "Four ways for the server to get new data to the client, from simplest to most real-time.",
    "points": [
     "Short polling: the client asks every few seconds. Simple, wasteful, delayed.",
     "Long polling: the request is held open until there is news or a timeout, then the client asks again.",
     "Server-Sent Events: one long HTTP connection, server pushes text events one way. Great for live scores, feeds, notifications.",
     "WebSockets: one connection, both directions, low latency. Chat, games, collaborative editing.",
     "Persistent connections are stateful: you need to know which server holds which user (a connection registry, often Redis).",
     "Scale: each server holds tens of thousands of connections; use pub/sub between servers to deliver to the right one."
    ],
    "tip": "Picking the simplest one that fits (SSE for one-way) and explaining how to find the server a user is connected to.",
    "practice": "Pick one for each: live cricket score, chat, order status updates, stock ticker. One reason each.",
    "asks": [
     [
      "WebSockets vs SSE?",
      "WebSockets are two-way and binary-capable, suited to chat and games. SSE is one-way server → client over plain HTTP with automatic reconnect, simpler and enough for feeds and notifications."
     ],
     [
      "How do you send a message to a user connected to another server?",
      "Look up which gateway holds the user in a registry (Redis), then publish to that gateway via pub/sub or a direct call; the gateway writes it to the socket."
     ],
     [
      "How many WebSocket connections can a server hold?",
      "Tens to hundreds of thousands with tuned OS limits and an async server, because idle connections use little CPU. Memory per connection and file descriptors are the limits."
     ]
    ]
   },
   {
    "key": "webrtc",
    "name": "Real-time audio and video: WebRTC, SFU, TURN",
    "line": "How video calls send media with very low delay, and why servers are still needed.",
    "points": [
     "WebRTC: browser/app standard for real-time audio, video and data, usually over UDP with built-in encryption.",
     "Signalling (your server, often WebSocket) exchanges offers, answers and network candidates; media then flows separately.",
     "STUN finds a device's public address; TURN relays media when direct connection is blocked by NATs or firewalls.",
     "Peer-to-peer works for 2 people; for groups an SFU (selective forwarding unit) receives each stream once and forwards it to everyone.",
     "Simulcast: senders upload several qualities; the SFU forwards the right one to each receiver.",
     "MCU mixes streams into one (heavy CPU); used for recording or weak clients."
    ],
    "flow": "Client A ⇄ Signalling server ⇄ Client B\nClient A → SFU → Clients B, C, D (media)\nBlocked networks → TURN relay",
    "tip": "Separating signalling from media and choosing P2P vs SFU by call size.",
    "practice": "A 20-person call: compare upload bandwidth per user for mesh P2P vs an SFU.",
    "asks": [
     [
      "Why not peer-to-peer for group calls?",
      "In a mesh each user uploads their video to every other user; 20 people means 19 uploads each, which home connections can't handle. An SFU needs one upload."
     ],
     [
      "What is TURN and why is it costly?",
      "A relay that forwards all media when direct paths fail; it carries full video bandwidth for those users, so it is the expensive part to run."
     ],
     [
      "SFU vs MCU?",
      "An SFU forwards streams without decoding (cheap, scalable); an MCU decodes and mixes into one stream (CPU heavy, simpler clients)."
     ]
    ]
   },
   {
    "key": "batch-stream",
    "name": "Batch vs stream processing",
    "line": "Process data in big chunks on a schedule, or event by event as it arrives.",
    "points": [
     "Batch (Spark, MapReduce): run over a whole day's data. High throughput, results are hours old.",
     "Stream (Flink, Kafka Streams): handle each event within seconds. Live counters, fraud checks.",
     "Windows: count events per 1 minute (tumbling) or last 5 minutes sliding.",
     "Lambda architecture: a stream layer for fresh results plus a batch layer to correct them.",
     "Pick batch when hours of delay are fine; stream when the product needs it now."
    ],
    "tip": "Matching freshness to the product: trending hashtags need streaming, monthly invoices need batch.",
    "practice": "YouTube view counts: what is shown live, and what is recomputed in batch? Why both?",
    "asks": [
     [
      "What is a watermark in stream processing?",
      "A marker that says \"events older than time T have probably all arrived\", so a window can be closed and emitted. Late events after it are dropped or sent as corrections."
     ],
     [
      "Event time vs processing time?",
      "Event time is when it happened on the device; processing time is when the server saw it. Mobile events arrive late, so counting by event time is correct but needs watermarks."
     ],
     [
      "When is batch still the right answer?",
      "Billing, reports, ML training, backfills: when completeness and low cost matter more than seconds of freshness."
     ]
    ]
   }
  ]
 },
 {
  "key": "architecture",
  "title": "Architecture patterns",
  "short": "Architecture",
  "intro": "How big systems are split into services and how those services find, call and trust each other.",
  "items": [
   {
    "key": "monolith-microservices",
    "name": "Monolith vs microservices",
    "line": "One deployable app, or many small services each owning its data. Both are valid; the trade-offs are real.",
    "points": [
     "Monolith: one codebase and deploy. Simple to build, test and debug; scaling and team independence get harder as it grows.",
     "Microservices: each service owns one business area and its own database; teams deploy independently and scale parts separately.",
     "Costs of microservices: network calls that fail, distributed transactions, harder debugging, more infrastructure.",
     "Modular monolith: clear internal modules first, split out services only where scale or team boundaries demand it.",
     "Split by business capability (orders, payments, catalogue), not by technical layer.",
     "No shared database between services: share data through APIs or events."
    ],
    "tip": "Not defaulting to microservices; justifying each service boundary and its data ownership.",
    "practice": "Split a food delivery app into services. For each, name the data it owns and one event it publishes.",
    "asks": [
     [
      "When would you choose a monolith?",
      "Early products, small teams, unclear domain boundaries: speed of change matters more than independent scaling. Keep it modular so it can be split later."
     ],
     [
      "Why shouldn't microservices share a database?",
      "Shared tables couple services: one team's schema change breaks another, and nobody owns the data. Each service exposes its data through its API or events."
     ],
     [
      "What problems appear after moving to microservices?",
      "Network failures and latency, data consistency across services (sagas), distributed debugging (tracing), versioning APIs, and operational overhead."
     ]
    ]
   },
   {
    "key": "service-discovery",
    "name": "Service discovery",
    "line": "How a service finds the current addresses of another service whose instances keep changing.",
    "points": [
     "Instances come and go (autoscaling, deploys), so hard-coded IPs break.",
     "Service registry (Consul, etcd, Eureka) keeps a live list of healthy instances.",
     "Client-side discovery: the caller asks the registry and load balances itself.",
     "Server-side discovery: the caller hits a load balancer or DNS name that knows the instances.",
     "Kubernetes does this for you: a Service gets a stable DNS name and routes to healthy pods."
    ],
    "tip": "Knowing how calls are routed to healthy instances in an elastic environment.",
    "practice": "An order service needs to call the payment service, which runs 3 to 30 instances. Explain how it finds one healthy instance in Kubernetes.",
    "asks": [
     [
      "Client-side vs server-side discovery?",
      "Client-side: callers query the registry and pick an instance (fewer hops, smarter clients). Server-side: callers use a stable address and a load balancer picks (simpler clients)."
     ],
     [
      "How does the registry know an instance is unhealthy?",
      "Instances register with a TTL and send heartbeats, or the registry runs health checks; missing ones are removed."
     ],
     [
      "What does Kubernetes provide here?",
      "A Service object with a DNS name and virtual IP that load balances across ready pods, updated as pods start and stop."
     ]
    ]
   },
   {
    "key": "service-mesh",
    "name": "Service mesh and sidecars",
    "line": "A proxy next to every service that handles the networking so the code doesn't have to.",
    "points": [
     "Sidecar proxy (Envoy) runs beside each instance; all traffic in and out goes through it.",
     "It handles retries, timeouts, circuit breaking, mTLS encryption and identity, and traffic splitting for canaries.",
     "It emits uniform metrics and traces for every call.",
     "Control plane (Istio, Linkerd) pushes configuration to all sidecars.",
     "Cost: extra latency per hop, more moving parts. Worth it with many services and languages."
    ],
    "tip": "Knowing which cross-cutting networking concerns move out of app code into the mesh.",
    "practice": "Your company has 80 services in 4 languages and each implements retries differently. Argue for or against a service mesh.",
    "asks": [
     [
      "What is a sidecar?",
      "A helper process deployed alongside each service instance (same pod) that adds features like proxying, logging or security without changing the service."
     ],
     [
      "What does a service mesh give you?",
      "Consistent retries, timeouts, mTLS, traffic shaping and observability across all services, configured centrally."
     ],
     [
      "When is a mesh overkill?",
      "With a handful of services in one language, a shared library or the API gateway is simpler."
     ]
    ]
   },
   {
    "key": "event-driven",
    "name": "Event-driven architecture",
    "line": "Services announce what happened; others react. Nobody has to know who is listening.",
    "points": [
     "Events are facts in the past tense: OrderPlaced, PaymentCaptured.",
     "Producers don't call consumers, so adding a new consumer needs no change to the producer.",
     "Event notification (small event, consumers fetch details) vs event-carried state transfer (event has all the data).",
     "Trade-offs: eventual consistency, harder to follow the flow, need schema management (versioned event schemas).",
     "Events need the outbox pattern to be published reliably with the DB change."
    ],
    "flow": "Order service → OrderPlaced → Kafka → Payment, Inventory, Notification, Analytics (each reacts on its own)",
    "tip": "Using events to decouple services, while handling ordering, duplicates and schema changes.",
    "practice": "After an order is placed, 5 things must happen. Which should be synchronous calls and which events?",
    "asks": [
     [
      "Commands vs events?",
      "A command asks one service to do something (ChargeCard) and expects a result; an event announces something happened (OrderPlaced) to anyone interested."
     ],
     [
      "How do you evolve event schemas?",
      "Use a schema registry and backward-compatible changes (add optional fields only); version topics or events for breaking changes."
     ],
     [
      "What are the downsides of event-driven systems?",
      "Eventual consistency, duplicate and out-of-order events, and business flows spread across services that are hard to trace."
     ]
    ]
   },
   {
    "key": "cqrs",
    "name": "CQRS and event sourcing",
    "line": "Separate the model you write to from the models you read from; optionally store the events themselves as the truth.",
    "points": [
     "CQRS: commands update a write model; one or more read models (views) are built for fast queries.",
     "Read models update from events, so they are eventually consistent.",
     "Event sourcing: store every change as an event (Deposited 100, Withdrew 30); current state = replay of events.",
     "Gives a full audit trail, time travel and the ability to build new views from history.",
     "Costs: complexity, event schema evolution, snapshots needed for long histories.",
     "Fits ledgers, order lifecycles and collaborative domains; overkill for simple CRUD."
    ],
    "tip": "Using CQRS where read and write needs really differ, and knowing event sourcing's costs.",
    "practice": "A bank account with an audit requirement and a \"balance over time\" chart. Sketch the event-sourced design and the read model.",
    "asks": [
     [
      "What is CQRS?",
      "Command Query Responsibility Segregation: different models (often different stores) for writes and for reads, synced asynchronously."
     ],
     [
      "How do you get current state in event sourcing quickly?",
      "Keep periodic snapshots and replay only events after the latest snapshot; also maintain read models."
     ],
     [
      "When should you not use event sourcing?",
      "Simple CRUD domains, teams new to it, or when you need to truly delete data (events are append-only, deletion needs extra design)."
     ]
    ]
   },
   {
    "key": "multi-tenancy",
    "name": "Multi-tenancy",
    "line": "Serving many customer organisations from one system without them seeing or slowing each other.",
    "points": [
     "Shared everything: one database, tenant_id on every row. Cheapest; strict filtering needed.",
     "Schema per tenant or database per tenant: stronger isolation, more operational work.",
     "Hybrid: big customers get dedicated resources, small ones share.",
     "Noisy neighbour: one tenant's load hurts others. Per-tenant rate limits and quotas.",
     "Every query and cache key must include the tenant; test for leaks."
    ],
    "tip": "Choosing an isolation level per tenant size and preventing cross-tenant data leaks.",
    "practice": "Design a SaaS for 10,000 small schools and 5 huge universities. How do you store their data?",
    "asks": [
     [
      "Shared database vs database per tenant?",
      "Shared is cheap and simple to run but needs careful isolation and suffers noisy neighbours; per-tenant isolates data and performance but costs more and makes migrations heavier."
     ],
     [
      "How do you stop one tenant seeing another's data?",
      "tenant_id on every table enforced in a data access layer or row-level security, tenant in every cache key, and tests that try cross-tenant access."
     ],
     [
      "How do you handle a noisy neighbour?",
      "Per-tenant rate limits and quotas, separate queues or pools for heavy tenants, or moving them to dedicated infrastructure."
     ]
    ]
   },
   {
    "key": "serverless",
    "name": "Serverless and containers",
    "line": "Where your code runs: functions that scale to zero, or containers you orchestrate.",
    "points": [
     "Containers (Docker) package an app with its dependencies; Kubernetes schedules, scales and heals them.",
     "Serverless functions (Lambda, Cloudflare Workers) run per request or event; no servers to manage; pay per use.",
     "Serverless limits: cold starts, execution time limits, connection limits to databases, vendor lock-in.",
     "Good fits: spiky or low traffic, event glue (image resize on upload), scheduled jobs.",
     "Long-running, steady, high-traffic services are usually cheaper on containers."
    ],
    "tip": "Picking the runtime from traffic shape and constraints, not trend.",
    "practice": "A thumbnail generator runs only when someone uploads (very spiky). Container or function? What about the main API at 20k requests/s?",
    "asks": [
     [
      "What is a cold start?",
      "The delay when a function runs on a fresh instance that must start the runtime and load code; avoided with warm instances or lighter runtimes."
     ],
     [
      "Why can serverless overload a database?",
      "Each concurrent function may open its own connection; thousands of instances exhaust DB connections. Use a connection proxy or HTTP-based data APIs."
     ],
     [
      "What does Kubernetes do for you?",
      "Schedules containers on machines, restarts failed ones, scales replicas, rolls out new versions and gives service discovery."
     ]
    ]
   },
   {
    "key": "mobile-offline",
    "name": "Mobile clients and offline-first design",
    "line": "Phones lose network, sleep, and have limited battery. The backend design must expect that.",
    "points": [
     "Local database on the device; the UI reads it, a sync engine talks to the server.",
     "Queue writes while offline, send them with idempotency keys when back online.",
     "Sync with cursors or version numbers: \"give me changes since version 812\".",
     "Push notifications to wake the app instead of constant polling (battery).",
     "Small payloads, pagination, image sizes per screen, retries with backoff.",
     "Old app versions live for years: APIs must stay backward compatible; force-upgrade only as a last resort."
    ],
    "tip": "Designing APIs for flaky networks and old clients, not just for the browser.",
    "practice": "A field-sales app must take orders with no network. Design how orders are stored and synced without duplicates.",
    "asks": [
     [
      "How does an offline-first app sync?",
      "It records local changes, sends them with ids when online, and pulls server changes since its last version; conflicts are resolved by rules or merge."
     ],
     [
      "How do you avoid draining battery with real-time updates?",
      "Use push notifications or a single long-lived connection only while the app is in use, and batch background syncs."
     ],
     [
      "Why is API versioning harder for mobile?",
      "You can't update users' apps; versions from months ago keep calling your API, so you must support them or force an upgrade."
     ]
    ]
   },
   {
    "key": "migration",
    "name": "Migrating systems: strangler fig and dual writes",
    "line": "Replacing an old system piece by piece while it keeps serving users.",
    "points": [
     "Strangler fig: put a routing layer in front; move one feature at a time to the new system until the old one is empty.",
     "Data migration: backfill history, then keep both in sync (dual writes or change data capture).",
     "Shadow traffic: send real requests to the new system too and compare results without serving them.",
     "Cut over gradually by percentage of users, with a quick switch back.",
     "Avoid big-bang rewrites."
    ],
    "tip": "A step-by-step migration plan with verification and rollback at each step.",
    "practice": "Move a monolith's user table into a new user service without downtime. Write the steps.",
    "asks": [
     [
      "What is the strangler fig pattern?",
      "Gradually routing parts of an old system's functionality to a new one behind a facade until the old system can be retired."
     ],
     [
      "Why are dual writes risky?",
      "One write can succeed and the other fail, leaving the stores inconsistent. Prefer CDC from the source of truth, or outbox events, plus reconciliation."
     ],
     [
      "How do you verify the new system is correct?",
      "Shadow reads compare responses, data comparison jobs, gradual rollout with metrics, and an instant fallback path."
     ]
    ]
   }
  ]
 },
 {
  "key": "ai",
  "title": "AI and ML systems",
  "short": "AI/ML",
  "intro": "The building blocks behind recommendations, semantic search and LLM products: embeddings, RAG, model serving, recommenders and experiments.",
  "items": [
   {
    "key": "embeddings-vector",
    "name": "Embeddings and vector search",
    "line": "Turn text, images or users into vectors so \"similar\" becomes \"close together\", then search by distance.",
    "points": [
     "An embedding model maps an item to a vector (e.g. 768 numbers); similar meaning → nearby vectors.",
     "Similarity by cosine or dot product.",
     "Exact search over millions of vectors is slow; approximate nearest neighbour (ANN) indexes trade a little recall for speed.",
     "HNSW (graph based) is the common index: fast and accurate, memory heavy. IVF and product quantisation cut memory.",
     "Vector stores: pgvector, Elasticsearch/OpenSearch kNN, Pinecone, Milvus, Weaviate.",
     "Hybrid search combines keyword (BM25) and vector scores for best results."
    ],
    "tip": "Knowing why ANN is needed, the recall/latency/memory trade-off, and combining with keyword search.",
    "practice": "Search 100M product images by a photo. Estimate memory for 512-dim float vectors and say how you would reduce it.",
    "asks": [
     [
      "What is an embedding?",
      "A fixed-size vector produced by a model where distances reflect similarity of meaning or content."
     ],
     [
      "Why approximate nearest neighbour instead of exact?",
      "Exact search compares against every vector (too slow at millions); ANN indexes like HNSW find nearly the best matches in milliseconds."
     ],
     [
      "How do you update a vector index with new items?",
      "Insert incrementally into HNSW-style indexes, or rebuild partitions periodically; keep metadata filters in sync."
     ]
    ]
   },
   {
    "key": "rag",
    "name": "RAG: retrieval-augmented generation",
    "line": "Give an LLM the right documents at question time so it answers from your data, not from memory.",
    "points": [
     "Ingest: split documents into chunks, embed each chunk, store vectors + text + metadata (source, permissions).",
     "Query: embed the question, retrieve top chunks (hybrid keyword + vector), optionally re-rank with a cross-encoder.",
     "Prompt the LLM with the question and retrieved chunks; ask it to cite sources.",
     "Permissions: filter retrieved chunks by what the user may see.",
     "Freshness: re-embed changed documents via a pipeline (CDC or webhooks).",
     "Evaluate: retrieval recall, answer faithfulness, latency and cost per query."
    ],
    "flow": "Docs → chunk → embed → vector store\nQuestion → embed → retrieve (+ keyword) → re-rank → LLM with context → answer + citations",
    "tip": "Covering chunking, retrieval quality, permissions and evaluation, not just \"put it in a vector DB\".",
    "practice": "Design RAG over a company's 1M internal documents where different teams can see different documents.",
    "asks": [
     [
      "Why RAG instead of fine-tuning?",
      "RAG uses current data without retraining, can cite sources and respect permissions; fine-tuning changes style or skills but is costly to keep up to date."
     ],
     [
      "How do you choose chunk size?",
      "Small enough to be specific, large enough to keep context (often a few hundred tokens with overlap); tune with retrieval evaluations."
     ],
     [
      "How do you reduce hallucinations?",
      "Better retrieval and re-ranking, instructing the model to answer only from context and cite, and refusing when nothing relevant is found."
     ]
    ]
   },
   {
    "key": "llm-serving",
    "name": "Serving LLMs: latency, cost and streaming",
    "line": "Running large models for many users is a GPU capacity and cost problem first.",
    "points": [
     "Latency = time to first token + time per output token. Stream tokens to the user (SSE) so it feels fast.",
     "GPUs are the bottleneck: batch requests together (continuous batching) to use them well.",
     "KV cache holds attention state per conversation; long contexts use lots of GPU memory.",
     "Cost levers: smaller models for easy tasks (routing), caching repeated prompts and answers, shorter prompts, quantisation.",
     "Rate limits and quotas per user/tenant by tokens, not just requests.",
     "Fallbacks between models or providers when one is overloaded."
    ],
    "tip": "Talking in tokens, GPU capacity and cost per request, and streaming responses.",
    "practice": "A chatbot serves 1M questions a day, 1,000 input + 300 output tokens each. Estimate tokens per second and what you would do to cut cost by half.",
    "asks": [
     [
      "Why stream LLM responses?",
      "Generation takes seconds; streaming shows the first words in under a second, and lets users stop early."
     ],
     [
      "What is continuous batching?",
      "The server adds new requests to the running batch as others finish, keeping the GPU busy instead of waiting for a whole batch to end."
     ],
     [
      "How do you reduce LLM costs?",
      "Route simple queries to small models, cache answers and prompt prefixes, trim context, set max tokens, and quantise self-hosted models."
     ]
    ]
   },
   {
    "key": "recsys",
    "name": "Recommendation systems",
    "line": "Pick the few items each user is most likely to want from millions, in milliseconds.",
    "points": [
     "Two (or three) stages: candidate generation (thousands from millions), ranking (score each), re-ranking (diversity, business rules).",
     "Candidates from collaborative filtering (\"people like you liked\"), content similarity (embeddings), popularity, follows.",
     "Ranking model uses features: user history, item stats, context (time, device).",
     "Offline training on logged impressions and clicks; online serving with features from a feature store.",
     "Cold start: new users get popular / onboarding-based picks; new items get exploration traffic.",
     "Feedback loop: log what was shown and what was clicked."
    ],
    "flow": "User request → candidate generators (ANN, co-visitation, trending) → feature store → ranking model → re-rank (diversity, rules) → results\nLogs → training pipeline → new model",
    "tip": "The multi-stage funnel and the online/offline split.",
    "practice": "Design \"recommended for you\" on a quick-commerce home screen. What candidates, what features, and how do you handle a brand new user?",
    "asks": [
     [
      "Why split candidate generation and ranking?",
      "Scoring millions of items with a heavy model per request is too slow; cheap retrieval narrows to hundreds, which the heavy model can score."
     ],
     [
      "How do you handle cold start?",
      "Popular and trending items, onboarding questions, content-based similarity for new items, and exploration slots to gather data."
     ],
     [
      "How do you measure a recommender?",
      "Offline metrics (recall, NDCG) to filter models, then online A/B tests on click-through, conversion and long-term engagement."
     ]
    ]
   },
   {
    "key": "feature-store",
    "name": "Feature stores and model serving",
    "line": "Give models the same features in training and in production, fast.",
    "points": [
     "Offline store (warehouse) holds feature history for training.",
     "Online store (Redis, DynamoDB) holds the latest feature values for millisecond lookups.",
     "One definition of each feature feeds both, avoiding training/serving skew.",
     "Streaming features (clicks in the last 10 minutes) computed by stream jobs.",
     "Model serving: a model server behind an API, versioned models, canary rollout, shadow testing, monitoring for drift."
    ],
    "tip": "Naming training/serving skew and how the online/offline split avoids it.",
    "practice": "A fraud model needs \"number of payments by this card in the last hour\" at prediction time. How is that feature computed and served?",
    "asks": [
     [
      "What is training/serving skew?",
      "Features computed differently in training and production, so the model sees different data live and performs worse."
     ],
     [
      "Why an online and an offline store?",
      "Training needs large history (cheap warehouse); serving needs the latest values in milliseconds (key-value store)."
     ],
     [
      "How do you roll out a new model safely?",
      "Shadow it on live traffic, compare, then canary a small percentage with metrics and automatic rollback."
     ]
    ]
   },
   {
    "key": "ab-testing",
    "name": "A/B testing and experimentation",
    "line": "Decide with data whether a change actually helps, by showing it to a random part of users.",
    "points": [
     "Assign users to variants by hashing user id with the experiment id (stable, random).",
     "Choose a primary metric and guardrail metrics (latency, crashes, revenue) before starting.",
     "Run long enough for statistical significance and to cover weekly cycles.",
     "Log exposures (who saw what) and outcomes; analyse in the warehouse.",
     "Beware novelty effects, too many simultaneous peeks, and interference (users influencing each other)."
    ],
    "tip": "Deterministic assignment, pre-registered metrics and guardrails.",
    "practice": "Test a new checkout button. How do you assign users, what do you measure, and when do you stop?",
    "asks": [
     [
      "How do you assign users to variants?",
      "Hash(user id + experiment id) into buckets; the same user always lands in the same variant and experiments are independent."
     ],
     [
      "What are guardrail metrics?",
      "Metrics that must not get worse (errors, latency, revenue) even if the primary metric improves."
     ],
     [
      "Why not stop an experiment as soon as it looks significant?",
      "Repeatedly peeking inflates false positives; decide sample size up front or use sequential testing methods."
     ]
    ]
   }
  ]
 },
 {
  "key": "reliability",
  "title": "Reliability and operations",
  "short": "Reliability",
  "intro": "Keeping the system up, safe and observable when parts of it fail every day.",
  "items": [
   {
    "key": "availability",
    "name": "Availability, SLAs and redundancy",
    "line": "How often the system works, and the copies you keep so one failure is not an outage.",
    "points": [
     "99.9% ≈ 8.8 hours down a year; 99.99% ≈ 53 minutes; 99.999% ≈ 5 minutes.",
     "SLI is what you measure, SLO is your target, SLA is the promise to customers with penalties.",
     "Components in a chain multiply: two 99.9% services in series ≈ 99.8%.",
     "Redundancy: no single point of failure. Two of everything, across availability zones.",
     "Active-active (both serve) vs active-passive (standby takes over).",
     "Multi-region for disaster recovery: define RPO (data you can lose) and RTO (time to recover)."
    ],
    "tip": "Walking the diagram and asking \"what if this box dies?\" for every box.",
    "practice": "Your app has a load balancer, 3 app servers and one database. List every single point of failure and fix each.",
    "asks": [
     [
      "How do you get from 99.9% to 99.99%?",
      "Remove single points of failure, run across availability zones, automate failover, use health checks and fast rollbacks, and reduce risky deploys (canaries). Each extra nine roughly 10× harder."
     ],
     [
      "What are RPO and RTO?",
      "RPO: how much data you can afford to lose (e.g. 5 minutes, decides backup and replication frequency). RTO: how long until you are back up (decides standby and automation)."
     ],
     [
      "Two services each 99.9%: what is the availability of a request that needs both?",
      "About 99.8% (0.999 × 0.999). Dependencies in series multiply, which is why fewer synchronous hops and graceful fallbacks matter."
     ]
    ]
   },
   {
    "key": "slo",
    "name": "SLOs and error budgets",
    "line": "Agree how reliable is reliable enough, and use the leftover as a budget for change.",
    "points": [
     "SLI: a measured signal (share of requests under 300 ms and successful).",
     "SLO: the target (99.9% over 30 days). SLA: a contract with penalties, looser than the SLO.",
     "Error budget = 100% − SLO. 99.9% allows ~43 minutes of failure per month.",
     "Budget left: ship faster. Budget burned: freeze risky launches and fix reliability.",
     "Alert on burn rate (how fast the budget is being spent), not on every error."
    ],
    "tip": "Defining measurable SLIs for the system you designed and tying alerts to them.",
    "practice": "Write 2 SLIs and SLOs for a checkout API, and the alert that pages someone at night.",
    "asks": [
     [
      "SLI vs SLO vs SLA?",
      "SLI is the measurement, SLO is the internal target, SLA is the external promise with consequences."
     ],
     [
      "What is an error budget?",
      "The allowed amount of unreliability (1 − SLO). Teams spend it on releases and experiments; when it runs out, reliability work takes priority."
     ],
     [
      "Why not aim for 100%?",
      "Each nine costs far more, users can't tell beyond a point (their network is less reliable), and it would freeze all change."
     ]
    ]
   },
   {
    "key": "resilience",
    "name": "Timeouts, retries and circuit breakers",
    "line": "Small patterns that stop one slow service from taking everything down with it.",
    "points": [
     "Always set timeouts on calls to other services; a hung call holds a thread forever.",
     "Retry only safe (idempotent) calls, with exponential backoff and jitter so retries don't arrive in waves.",
     "Circuit breaker: after many failures, stop calling for a while and fail fast; test again later (half-open).",
     "Bulkhead: separate thread pools per dependency so one bad dependency can't use them all.",
     "Graceful degradation: show cached or partial results instead of an error (feed without recommendations).",
     "Load shedding: drop low-priority work when overloaded."
    ],
    "tip": "Spotting cascading failure risk and naming the pattern that stops it.",
    "practice": "The recommendations service is slow and the home page times out. Fix it with three patterns from this topic.",
    "asks": [
     [
      "Why add jitter to retries?",
      "Without it, all clients retry at the same moments and hit the recovering service in synchronised waves. Random jitter spreads them out."
     ],
     [
      "How does a circuit breaker work?",
      "Closed: calls pass and failures are counted. Open (too many failures): calls fail fast for a cooldown. Half-open: a few test calls; if they succeed it closes again."
     ],
     [
      "What is a retry storm and how do you prevent it?",
      "Every layer retries a failing call, so load multiplies (3 layers × 3 attempts each = 27×). Retry at one layer only, cap with a retry budget, and back off."
     ]
    ]
   },
   {
    "key": "deployments",
    "name": "Deployments: blue-green, canary, feature flags",
    "line": "Most outages come from changes. Ship in ways that limit the damage and roll back fast.",
    "points": [
     "Rolling deploy: replace instances a few at a time.",
     "Blue-green: run the new version beside the old, switch traffic at once, switch back if broken.",
     "Canary: send 1%, then 10%, then 100% of traffic to the new version while watching metrics.",
     "Feature flags: deploy code dark and turn features on per user or percentage, without a deploy.",
     "Database changes in steps (expand, migrate, contract) so old and new code both work during rollout.",
     "Automatic rollback when error rate or latency crosses a threshold."
    ],
    "tip": "Safe rollout and backward-compatible schema changes.",
    "practice": "You must rename a column used by a live service. Plan the steps so there is no downtime.",
    "asks": [
     [
      "Canary vs blue-green?",
      "Canary shifts a small share of traffic gradually and watches metrics; blue-green switches all traffic between two full environments at once with an instant rollback."
     ],
     [
      "How do you change a database schema with zero downtime?",
      "Expand (add new column), deploy code writing both, backfill, switch reads, stop writing old, then drop the old column later."
     ],
     [
      "Why use feature flags?",
      "Separate deploy from release: test in production for some users, roll out gradually, and turn off a broken feature instantly."
     ]
    ]
   },
   {
    "key": "disaster-recovery",
    "name": "Backups and disaster recovery",
    "line": "Plan for losing a server, a zone, a region, or the data itself through a bad deploy.",
    "points": [
     "Replication protects against hardware loss but copies mistakes too (a bad DELETE replicates instantly).",
     "Backups: full snapshots plus continuous logs for point-in-time recovery. Keep copies in another region and account.",
     "Test restores regularly; an untested backup is a guess.",
     "Strategies by cost: backup and restore (hours), pilot light, warm standby, active-active (seconds).",
     "Pick per system from its RPO and RTO."
    ],
    "tip": "Separating replication from backups, and matching the DR strategy to RPO/RTO.",
    "practice": "A bug deleted half of the users table 2 hours ago and replicas have it too. How do you recover?",
    "asks": [
     [
      "Isn't replication a backup?",
      "No. Replication copies every change, including accidental deletes and corruption, within seconds. Backups let you go back in time."
     ],
     [
      "What is point-in-time recovery?",
      "Restoring the last full backup and replaying the write-ahead log up to a chosen moment just before the incident."
     ],
     [
      "Warm standby vs active-active?",
      "Warm standby runs a scaled-down copy that is scaled up on failover (minutes). Active-active serves live traffic in all regions (near-instant failover, costlier and harder for data)."
     ]
    ]
   },
   {
    "key": "capacity",
    "name": "Capacity planning and autoscaling",
    "line": "Having enough servers for the peak without paying for idle ones all year.",
    "points": [
     "Forecast from growth and known events (sales, IPL finals); load test to find each service's limit.",
     "Keep headroom: run at 50 to 70% of capacity so a zone failure or spike fits.",
     "Autoscale on CPU, request rate or queue depth; scaling takes minutes, so pre-scale for known spikes.",
     "Stateful systems (databases) scale slowly: plan them months ahead.",
     "Cost levers: spot instances for batch, reserved for baseline, scale-to-zero for rare jobs."
    ],
    "tip": "Pre-scaling for predictable spikes and knowing autoscaling lag.",
    "practice": "An IPL final brings 10× normal traffic for 4 hours. Write the plan for the week before.",
    "asks": [
     [
      "Why isn't autoscaling enough for a flash sale?",
      "New instances take minutes to start and warm caches; a spike in seconds overwhelms you first. Pre-scale, warm caches and use queues or waiting rooms."
     ],
     [
      "What metric would you autoscale a queue worker on?",
      "Queue depth or age of the oldest message relative to the processing rate, not CPU."
     ],
     [
      "How do you find a service's capacity?",
      "Load test with realistic traffic until latency or errors break the SLO; that is the limit per instance."
     ]
    ]
   },
   {
    "key": "load-chaos",
    "name": "Load testing and chaos engineering",
    "line": "Find the breaking points on purpose, before real users do.",
    "points": [
     "Load test with realistic traffic mixes and data volumes; ramp until latency or errors break the SLO.",
     "Soak tests run for hours to find memory leaks; spike tests check sudden jumps.",
     "Test in an environment like production, or carefully in production with shadow traffic.",
     "Chaos engineering: deliberately kill instances, add latency, cut a zone, and verify the system degrades gracefully.",
     "Game days: rehearse incidents with the team, including failover runbooks."
    ],
    "tip": "Proving capacity and resilience with tests instead of assuming.",
    "practice": "Plan a chaos experiment for a checkout service: what you break, what you expect, and when you abort.",
    "asks": [
     [
      "Load test vs stress test?",
      "A load test checks expected peak traffic meets SLOs; a stress test pushes beyond it to find the breaking point and how it fails."
     ],
     [
      "What is chaos engineering?",
      "Running controlled experiments that inject failures to confirm the system handles them as designed."
     ],
     [
      "Why test failover regularly?",
      "Untested failover usually fails when needed: configs drift, capacity is missing, runbooks are outdated."
     ]
    ]
   },
   {
    "key": "rate-limiting",
    "name": "Rate limiting algorithms",
    "line": "Cap how many requests a user or client can make, to protect the system and share it fairly.",
    "points": [
     "Token bucket: tokens refill at a fixed rate; each request spends one. Allows short bursts. Most common.",
     "Leaky bucket: requests leave at a fixed rate; smooths traffic.",
     "Fixed window: count per minute. Simple, but allows 2× at the window edge.",
     "Sliding window log / counter: accurate, a bit more memory or maths.",
     "Store counters in Redis with atomic operations so all servers share one limit.",
     "Return 429 with a Retry-After header."
    ],
    "tip": "Comparing algorithms by burst behaviour and memory, and making the limit work across many servers.",
    "practice": "Allow 100 requests per minute per user with short bursts. Which algorithm, and what do you store in Redis?",
    "asks": [
     [
      "Token bucket vs sliding window?",
      "Token bucket allows bursts up to the bucket size with a steady refill: good for user APIs. A sliding window enforces a strict count per rolling period: good for hard quotas."
     ],
     [
      "Where do you put the rate limiter?",
      "At the API gateway for global per-user or per-IP limits; inside services for expensive operations; client-side too, to be polite."
     ],
     [
      "How do you rate limit across many servers?",
      "Keep counters in a shared Redis with atomic operations (Lua or INCR with expiry). For extreme scale, give each server a local share and accept small inaccuracy."
     ]
    ]
   },
   {
    "key": "observability",
    "name": "Monitoring, logging and tracing",
    "line": "You cannot fix what you cannot see. Metrics say something is wrong, logs and traces say why.",
    "points": [
     "Metrics: numbers over time. Watch latency (p50, p99), traffic, errors and saturation (the four golden signals).",
     "Logs: structured (JSON) with a request id, so one request can be followed across services.",
     "Tracing: one trace id across every service call shows where the time went.",
     "Alerts on symptoms users feel (error rate, p99), not on every CPU blip.",
     "Dashboards per service; health checks for the load balancer."
    ],
    "tip": "Ending a design with what you would measure and alert on.",
    "practice": "For a checkout service, name 4 metrics you would alert on and the threshold for each.",
    "asks": [
     [
      "Metrics vs logs vs traces?",
      "Metrics are cheap numbers over time for alerting. Logs are detailed events for debugging one case. Traces follow one request across services to see where time went."
     ],
     [
      "Why alert on symptoms, not causes?",
      "Users feel errors and latency, not CPU. Symptom alerts catch every cause and avoid noisy pages for harmless spikes."
     ],
     [
      "What is a correlation / trace id?",
      "An id created at the edge and passed in headers to every service and log line, so all the logs of one request can be found together."
     ]
    ]
   },
   {
    "key": "security",
    "name": "Security basics: auth, tokens and encryption",
    "line": "Who you are, what you may do, and keeping data safe on the wire and on disk.",
    "points": [
     "Authentication: proving who you are (password, OAuth / Google sign-in, OTP).",
     "Authorization: what you may do (roles, permissions, ownership checks on every request).",
     "Sessions vs JWT: a session id looked up on the server, or a signed token the server can verify without a lookup (harder to revoke).",
     "HTTPS everywhere; encrypt sensitive data at rest; never store raw passwords (bcrypt / argon2).",
     "Secrets in a secret manager, not in code.",
     "Common attacks to mention: SQL injection, XSS, CSRF, DDoS (rate limits, CDN)."
    ],
    "tip": "Checking authorization on the server for every resource (\"can user 42 read order 99?\").",
    "practice": "Design login for a mobile app with Google sign-in: what the app stores, what the server checks on each request, how logout works.",
    "asks": [
     [
      "JWT vs server-side sessions?",
      "JWT is verified without a DB lookup and works across services, but can't be revoked before expiry (use short expiry + refresh tokens). Sessions are easy to revoke but need a shared store."
     ],
     [
      "How do you store passwords?",
      "Never in plain text or with a fast hash. Use a slow, salted hash like bcrypt, scrypt or argon2, so stolen hashes are expensive to crack."
     ],
     [
      "What is the difference between authentication and authorization?",
      "Authentication proves who you are; authorization decides what you may do. A logged-in user still must not read someone else's order."
     ]
    ]
   },
   {
    "key": "oauth",
    "name": "OAuth 2.0, OpenID Connect and SSO",
    "line": "How \"Sign in with Google\" works and how apps get limited access to your data.",
    "points": [
     "OAuth 2.0 is for authorization: an app gets an access token to call an API on your behalf with limited scopes.",
     "OpenID Connect adds authentication: an ID token (JWT) saying who the user is.",
     "Authorization code flow with PKCE: the app redirects to the provider, gets a code, and exchanges it for tokens on the back channel.",
     "Short-lived access tokens with refresh tokens; revoke by revoking the refresh token.",
     "SSO: one login (identity provider) for many apps, via OIDC or SAML.",
     "Service-to-service auth: client credentials flow or mTLS."
    ],
    "tip": "Distinguishing OAuth (access) from OIDC (identity) and choosing the code + PKCE flow for mobile and web.",
    "practice": "Walk through every redirect and token in \"Sign in with Google\" for a web app.",
    "asks": [
     [
      "OAuth vs OpenID Connect?",
      "OAuth gives an app permission to access resources (access token). OIDC builds on it to tell the app who the user is (ID token)."
     ],
     [
      "Why use refresh tokens?",
      "Access tokens stay short-lived (minutes) to limit damage if stolen; refresh tokens get new ones and can be revoked centrally."
     ],
     [
      "What is PKCE for?",
      "It stops a stolen authorization code from being exchanged by an attacker, by tying the code to a secret only the original app knows. Required for mobile and single-page apps."
     ]
    ]
   },
   {
    "key": "data-protection",
    "name": "Encryption, secrets and data privacy",
    "line": "Protecting sensitive data in transit, at rest, and from people inside the company.",
    "points": [
     "In transit: TLS everywhere, mTLS between services.",
     "At rest: disk / database encryption with keys in a key management service (KMS); envelope encryption.",
     "Field-level encryption or tokenisation for the most sensitive data (card numbers, Aadhaar).",
     "Secrets (API keys, DB passwords) in a secret manager with rotation, never in code or logs.",
     "Least privilege access, audit logs of who read what.",
     "Privacy rules (GDPR, India's DPDP Act): data minimisation, consent, right to delete, data residency."
    ],
    "tip": "Mentioning encryption, PII handling and deletion when the design stores personal data.",
    "practice": "A user asks you to delete all their data. List every place in a typical system you must handle (including backups and logs).",
    "asks": [
     [
      "What is envelope encryption?",
      "Data is encrypted with a data key; the data key is encrypted with a master key held in KMS. Rotating the master key doesn't require re-encrypting all data."
     ],
     [
      "How do you handle card numbers?",
      "Don't store them: use the payment provider's tokenisation so you only keep a token, which keeps you out of most PCI scope."
     ],
     [
      "How do you implement \"delete my account\" across services?",
      "Publish a deletion event; every service deletes or anonymises its data; log the completion; let backups age out or crypto-shred the user's key."
     ]
    ]
   },
   {
    "key": "abuse",
    "name": "Abuse, bots and fraud prevention",
    "line": "Any system with free sign-ups, money or user content will be attacked. Plan for it.",
    "points": [
     "Threats: fake accounts, credential stuffing, scraping, spam, promo abuse, payment fraud.",
     "Signals: IP and device fingerprint, velocity (actions per minute), account age, behaviour patterns, graph links between accounts.",
     "Controls: rate limits, CAPTCHA, phone/email verification, step-up auth (OTP) for risky actions.",
     "Risk scoring service: rules first, ML models later; decide allow, challenge, review or block.",
     "Asynchronous review queues and feedback loops from user reports and chargebacks."
    ],
    "flow": "Action → Risk service (rules + model, features from a fast store) → allow / challenge / block → events → review & model training",
    "tip": "Adding an abuse layer when the design involves sign-ups, money, coupons or user content.",
    "practice": "Your site gives 50% off to new sign-ups. List how people will abuse it and your defences.",
    "asks": [
     [
      "How do you stop credential stuffing?",
      "Rate limit by IP and account, detect many failed logins across accounts from one source, require CAPTCHA or OTP, and check passwords against breach lists."
     ],
     [
      "How would you detect fake accounts?",
      "Velocity of sign-ups per IP/device, disposable emails, shared devices or payment methods across accounts, and behaviour that differs from real users."
     ],
     [
      "Rules or ML for fraud?",
      "Start with rules (fast, explainable), then add models trained on labelled outcomes as data grows; keep rules for hard limits."
     ]
    ]
   },
   {
    "key": "moderation",
    "name": "Content moderation",
    "line": "Keeping illegal, harmful or spam content off a platform at scale.",
    "points": [
     "Pipeline: hash matching of known bad content, ML classifiers, then human review for uncertain cases.",
     "Pre-publication checks for high-risk content; post-publication for the rest with fast takedown.",
     "User reports feed a prioritised review queue.",
     "Store decisions and reasons for appeals and audits.",
     "Region-specific rules (laws differ by country)."
    ],
    "tip": "A layered, mostly asynchronous moderation pipeline with human review for edge cases.",
    "practice": "Design moderation for user-uploaded profile photos: what runs before upload completes, and what runs after.",
    "asks": [
     [
      "Should moderation block publishing?",
      "For high-risk or low-latency-tolerant content, yes; otherwise publish and scan asynchronously to keep the experience fast, with rapid takedown."
     ],
     [
      "How do you find known illegal images?",
      "Perceptual hash matching against industry hash databases, which survives resizing and small edits."
     ],
     [
      "How do humans scale with ML?",
      "Models auto-handle confident cases; only uncertain ones go to reviewers, prioritised by risk and reach."
     ]
    ]
   }
  ]
 },
 {
  "key": "designs",
  "title": "Real designs",
  "short": "Designs",
  "intro": "Full system design problems, from starter to advanced, each worked through like the interview: requirements, estimates, API, data, design, deep dives and the questions interviewers ask.",
  "items": [
   {
    "key": "url-shortener",
    "name": "URL shortener (TinyURL)",
    "level": "Starter",
    "line": "Turn a long link into a short one and redirect fast. Read-heavy, simple, a classic first design.",
    "reqs": [
     "Create a short link for a long URL, optionally with a custom alias and expiry",
     "Redirect short → long fast",
     "Non-functional: very high availability, redirect under 50 ms, links never collide"
    ],
    "scale": "100M new links a month ≈ 40 writes/s; 100:1 read to write ≈ 4,000 redirects/s; 500 bytes each ≈ 600 GB a year, about 6 TB over 10 years.",
    "api": [
     "POST /urls {longUrl, alias?, expiresAt?} → {shortUrl}",
     "GET /{code} → 301/302 redirect to longUrl"
    ],
    "data": "urls(code PK, long_url, user_id, created_at, expires_at). Key-value access by code, so DynamoDB or a sharded SQL table.",
    "flow": "Client → LB → URL service → Cache (code → URL) → DB\nCreate: ID generator → base62(id) → save",
    "points": [
     "Code = base62 of a unique ID: 7 characters give 62^7 ≈ 3.5 trillion codes.",
     "Unique IDs from ranges handed out by a counter service, so no collision checks are needed.",
     "Redirect path: cache first (most traffic is a few hot links), DB on a miss.",
     "301 is cached by browsers (less load, no click stats); 302 hits you every time (stats)."
    ],
    "deep": [
     "Hash of the URL vs counter: hashing needs collision handling; counters need a coordinator.",
     "Custom aliases: check-and-insert with a unique constraint.",
     "Analytics: send click events to a queue, never slow the redirect.",
     "Expired links: lazy check on read plus a cleanup job."
    ],
    "tip": "Clean code generation without collisions and keeping the redirect path to one cache lookup.",
    "practice": "how do you stop people from guessing short codes to find private links?",
    "answer": ["Make codes long and random: 7+ characters from a 62-letter alphabet drawn from a secure random source, never a counter, so there are trillions of codes and almost none are used.", "Rate-limit redirects per IP and alert on many 404s from one source: guessing shows up as a burst of misses.", "For truly private links, don't rely on the code alone: require sign-in or a second secret (a token in the link) and check access on redirect.", "Never list or sitemap private links, and let owners expire or revoke them."],
    "asks": [
     [
      "Why not use a hash of the long URL as the code?",
      "Truncated hashes collide, so you need collision checks and retries, and the same URL always gets the same code (bad for per-user links). A counter in base62 never collides."
     ],
     [
      "How do you handle 10× read traffic on a viral link?",
      "It sits in the cache (and CDN if you use 301s or cache redirects at the edge); the database never sees the hot path."
     ],
     [
      "How would you count clicks without slowing redirects?",
      "Fire an event to a queue/Kafka asynchronously and aggregate in a stream job; the redirect returns immediately."
     ]
    ],
    "tradeoffs": [
     [
      "Code generation",
      "Counter + base62",
      "Hash of URL",
      "No collision checks; hashing needs retries and gives one code per URL"
     ],
     [
      "Redirect type",
      "302",
      "301",
      "302 lets us count every click; 301 saves load but browsers skip us"
     ],
     [
      "Storage",
      "Key-value store",
      "SQL",
      "Single-key lookups at high volume; no joins needed"
     ]
    ],
    "levels": [
     "Working API, base62 codes, cache in front of the DB, rough estimates.",
     "Collision-free ID ranges, 301 vs 302 trade-off, analytics off the hot path, expiry and abuse.",
     "Multi-region reads, ID service failure modes, cost per billion redirects, abuse at scale."
    ]
   },
   {
    "key": "rate-limiter",
    "name": "Rate limiter",
    "level": "Starter",
    "line": "A shared service that says yes or no to each request based on how many the client has made.",
    "reqs": [
     "Limit requests per user / IP / API key with configurable rules",
     "Work across many API servers",
     "Non-functional: adds under 5 ms, never becomes the outage itself"
    ],
    "scale": "1M requests/s across 100 gateway servers; one counter read and write per request.",
    "api": [
     "Internal: allow(clientId, rule) → {allowed, remaining, retryAfter}",
     "Responses carry X-RateLimit-Remaining and 429 + Retry-After"
    ],
    "data": "Redis keys like rl:{client}:{rule} holding a token count and last refill time, with TTL.",
    "flow": "Client → API gateway → Rate limiter (Redis) → allowed → Service\n                                              ↘ blocked → 429",
    "points": [
     "Token bucket per client in Redis, updated atomically with a Lua script.",
     "Rules (100/min for free users, 1,000/min for paid) loaded from config and cached in memory.",
     "Runs in the gateway so every service is protected without code changes."
    ],
    "deep": [
     "Race conditions: atomic Lua script instead of read-then-write.",
     "Redis down: fail open (allow) for most APIs, fail closed for login and OTP.",
     "Multi-region: local limits per region, or sync counters with some error allowed.",
     "Hot clients: shard Redis by client key."
    ],
    "tip": "Atomic counters, the fail-open decision, and comparing two algorithms.",
    "practice": "limit OTP SMS to 3 per hour per phone number and 10 per day per IP. What changes?",
    "answer": ["Keep two independent limits, each with its own key: phone → 3 per sliding hour, IP → 10 per day. A request must pass both.", "Use a sliding-window log or counter in Redis per key, with an atomic Lua script so check-and-increment can't race.", "Count only OTPs actually sent, and answer a blocked request with 429 and a Retry-After so the app can show a timer.", "Watch for abuse that spreads across phones from one IP (the per-IP limit) and many IPs for one phone (the per-phone limit)."],
    "asks": [
     [
      "Fail open or fail closed if Redis is down?",
      "Fail open for normal APIs so an outage of the limiter doesn't take the product down; fail closed for abuse-sensitive endpoints like login, OTP and payments."
     ],
     [
      "How do you keep the check atomic?",
      "A Lua script in Redis reads, refills and decrements in one step, so two servers can't both spend the last token."
     ],
     [
      "How do you limit by several rules at once?",
      "Evaluate each rule (per user per second, per user per day, per IP) and reject if any is exceeded; batch the Redis calls in one script."
     ]
    ],
    "tradeoffs": [
     [
      "Algorithm",
      "Token bucket",
      "Sliding window log",
      "Allows bursts and uses O(1) memory per client; log is exact but stores every request"
     ],
     [
      "Where",
      "API gateway",
      "Each service",
      "One place protects everything; services add limits only for expensive calls"
     ],
     [
      "On Redis failure",
      "Fail open (most APIs)",
      "Fail closed",
      "An outage of the limiter should not take the product down; OTP and login fail closed"
     ]
    ],
    "levels": [
     "One algorithm explained well, Redis counter, 429 response.",
     "Atomic Lua updates, multiple rules, fail open vs closed, distributed counters.",
     "Multi-region limits, cost of accuracy, per-tenant quotas as a product, abuse patterns."
    ]
   },
   {
    "key": "notifications",
    "name": "Notification system",
    "level": "Starter",
    "line": "Send push, SMS and email to millions of users reliably, without spamming them.",
    "reqs": [
     "Send push, SMS, email; immediate and scheduled",
     "User preferences and opt-outs",
     "Non-functional: at-least-once delivery, no duplicates shown, handle spikes of millions"
    ],
    "scale": "10M notifications/day, peaks of 100k/s during campaigns.",
    "api": [
     "POST /notifications {userIds | segment, template, data, channels, sendAt?}",
     "PUT /users/{id}/preferences"
    ],
    "data": "notifications(id, user_id, channel, status, created_at), preferences(user_id, channel, enabled), templates, device tokens.",
    "flow": "Services → Notification API → validate + prefs → Queue per channel → Workers → APNs / FCM / SMS / Email providers",
    "points": [
     "A queue per channel so a slow SMS provider doesn't delay push.",
     "Workers render the template, check preferences and rate limits, call the provider, record status.",
     "Retries with backoff; dead letter queue for permanent failures."
    ],
    "deep": [
     "Deduplication by notification id so retries don't send twice.",
     "Scheduled sends: a scheduler table polled into the queue.",
     "Per-user caps and quiet hours.",
     "Tracking delivery and opens via provider callbacks."
    ],
    "tip": "Decoupling with queues per channel, idempotent sends and respecting user preferences.",
    "practice": "a campaign to 50M users must finish in 1 hour. Work out the send rate and how you scale workers.",
    "answer": ["50M in 1 hour is about 14,000 sends per second on average; plan for a peak around 2×, so ~30k/s.", "Split the audience into batches (say 1,000 users each) on a queue; stateless workers pull batches, render and hand off to providers.", "Size workers from provider throughput: if one worker sends 500/s, you need ~60 workers, plus headroom, autoscaled on queue depth.", "Respect each provider's rate limits with per-channel queues, retry with backoff, and dedupe by (campaign, user) so a retry never double-sends."],
    "asks": [
     [
      "How do you avoid sending the same push twice?",
      "Give each notification an id; workers record sent ids (with a unique constraint or a Redis SETNX) and skip duplicates on retry."
     ],
     [
      "How do you send to 50M users quickly?",
      "Split the audience into batches, fan out into the queue, scale workers horizontally, and respect provider rate limits per channel."
     ],
     [
      "How do you handle device tokens that no longer work?",
      "Providers return \"invalid token\"; remove or mark it so you stop sending, and refresh tokens when the app opens."
     ]
    ],
    "tradeoffs": [
     [
      "Pipeline",
      "Queue per channel",
      "One shared queue",
      "A slow SMS provider cannot delay push or email"
     ],
     [
      "Delivery",
      "At-least-once + dedupe",
      "At-most-once",
      "Missing an OTP is worse than a rare duplicate we can filter"
     ],
     [
      "Scheduling",
      "Scheduler table → queue",
      "Delayed messages only",
      "Millions of future sends need querying and cancelling"
     ]
    ],
    "levels": [
     "Queue + workers + providers, user preferences.",
     "Retries, dedupe, rate caps per user, templates, delivery tracking.",
     "Campaign scale planning, provider failover, cost per message, priority lanes."
    ]
   },
   {
    "key": "pastebin",
    "name": "Pastebin",
    "level": "Starter",
    "line": "Store a block of text and share it by a short link. Like a URL shortener, but the content is the data.",
    "reqs": [
     "Create a paste (text up to a few MB), get a short link",
     "Read by link; optional expiry and private pastes",
     "Non-functional: reads fast, pastes never lost before expiry"
    ],
    "scale": "1M new pastes/day ≈ 12/s; reads 10× that; 10 KB average ≈ 10 GB/day ≈ 3.6 TB/year.",
    "api": [
     "POST /pastes {content, expiresIn?, private?} → {url}",
     "GET /{code} → content"
    ],
    "data": "Metadata in a key-value / SQL table (code, blob_key, owner, expires_at); content in blob storage.",
    "flow": "Client → API → ID generator → Blob storage (content) + Metadata DB\nRead: CDN / cache → metadata → blob",
    "points": [
     "Content goes to blob storage; the database holds only metadata.",
     "Short code from a unique ID in base62, as in the URL shortener.",
     "Popular pastes served from cache or CDN."
    ],
    "deep": [
     "Expiry: TTL on metadata plus a cleanup job deleting blobs.",
     "Private pastes: unguessable longer codes plus auth check.",
     "Abuse: size limits, rate limits, scanning for secrets or malware."
    ],
    "tip": "Separating metadata from content and handling expiry cleanly.",
    "practice": "How would you add syntax highlighting without slowing reads?",
    "answer": ["Highlight once, at write time (or lazily on first read) in a background worker, and store the rendered HTML next to the raw text.", "Reads serve the stored HTML from the CDN/cache, so they cost the same as before.", "Alternatively ship the raw text and highlight in the browser: zero server cost, at some client CPU for huge pastes.", "Cap highlighting for very large pastes (show plain text past a size) so one paste can't stall a worker."],
    "asks": [
     [
      "Why put paste content in blob storage?",
      "Pastes can be megabytes; blob storage is cheaper and keeps the metadata database small and fast."
     ],
     [
      "How do you delete expired pastes?",
      "Check expiry on read (lazy) and run a background job that deletes expired metadata and blobs in batches."
     ],
     [
      "How is this different from a URL shortener?",
      "The stored value is large content instead of a URL, so storage and caching of content dominate the design."
     ]
    ],
    "tradeoffs": [
     [
      "Content storage",
      "Blob storage",
      "Database rows",
      "Large text bloats the DB; blobs are cheap and CDN friendly"
     ],
     [
      "Expiry",
      "Lazy check + cleanup job",
      "Exact-time deletion",
      "Simpler; a few minutes of lag is fine"
     ]
    ],
    "levels": [
     "Metadata vs content split, short codes.",
     "Expiry, private pastes, caching hot pastes.",
     "Abuse scanning, storage tiering and cost."
    ]
   },
   {
    "key": "leaderboard",
    "name": "Gaming leaderboard",
    "level": "Starter",
    "line": "Live ranks for millions of players, updated every time someone scores.",
    "reqs": [
     "Update a player's score",
     "Show top 100 and a player's own rank with neighbours",
     "Non-functional: rank updates within a second, high write rate"
    ],
    "scale": "10M daily players, 50M score updates/day ≈ 600/s, peaks of 10k/s.",
    "api": [
     "POST /scores {playerId, delta}",
     "GET /leaderboard/top?n=100",
     "GET /leaderboard/players/{id}/rank"
    ],
    "data": "Redis sorted set per leaderboard (member = playerId, score). Durable score history in a DB.",
    "flow": "Game server → Score service → Redis ZINCRBY (sorted set) + DB (history)\nReads → Redis ZREVRANGE / ZREVRANK",
    "points": [
     "Sorted set gives O(log n) updates and rank queries.",
     "Separate sorted sets per period (daily, weekly, all-time) with expiry.",
     "Player names fetched from a cache after getting ids."
    ],
    "deep": [
     "Hundreds of millions of players: shard by score range or approximate ranks for the long tail.",
     "Ties broken by time reached.",
     "Cheating: validate scores on the game server, never trust the client."
    ],
    "tip": "Using a sorted set and explaining how to scale past one Redis node.",
    "practice": "Show a player their rank among their friends only. What changes?",
    "answer": ["A global sorted set can't answer \"rank among friends\" directly: you need the scores of just that user's friends.", "Fetch the friend list (usually hundreds), read their scores in one batch (ZMSCORE / pipeline), and sort in memory: cheap at that size.", "Cache the friends' leaderboard per user for a short time and refresh on demand.", "For users with huge friend lists, precompute or cap to the top N friends by activity."],
    "asks": [
     [
      "Why not ORDER BY score in SQL?",
      "Ranking millions of rows on every request is slow; a sorted set keeps the order as you write."
     ],
     [
      "How do you find a player's rank in a sharded leaderboard?",
      "Shard by score range; rank = players in higher shards (counts kept per shard) + rank within the player's shard."
     ],
     [
      "How do you build weekly leaderboards?",
      "A separate sorted set keyed by week, written alongside all-time, expired after it ends."
     ]
    ],
    "tradeoffs": [
     [
      "Ranking store",
      "Redis sorted set",
      "SQL ORDER BY",
      "O(log n) rank queries vs scanning millions of rows"
     ],
     [
      "Huge player counts",
      "Exact top, approximate tail",
      "Exact everywhere",
      "Players care about exact rank near the top only"
     ]
    ],
    "levels": [
     "Sorted set commands and API.",
     "Periodic boards, ties, persistence, sharding plan.",
     "Hundreds of millions of players, anti-cheat, regional boards."
    ]
   },
   {
    "key": "coupons",
    "name": "Coupons and promo codes",
    "level": "Starter",
    "line": "Validate and apply discount codes at checkout without letting people abuse them.",
    "reqs": [
     "Create campaigns: percentage or flat, min order, expiry, usage limits (total and per user)",
     "Validate and apply at checkout",
     "Non-functional: never exceed limits, fast validation, abuse resistant"
    ],
    "scale": "100k checkouts/hour at peak, a few hundred active campaigns, some codes used 1M times.",
    "api": [
     "POST /admin/campaigns",
     "POST /cart/apply-coupon {code} → discount",
     "Redemption recorded on order placement"
    ],
    "data": "campaigns(rules), codes(code, campaign_id), redemptions(code, user_id, order_id UNIQUE), usage counters.",
    "flow": "Checkout → Coupon service (rules, eligibility) → reserve usage (atomic counter) → Order placed → redemption confirmed\nPayment fails → release usage",
    "points": [
     "Rules engine checks eligibility (user segment, cart value, category, first order).",
     "Usage limits enforced by atomic increment with a guard; per-user limit by a unique (code, user) constraint.",
     "Reserve on checkout, confirm on order success, release on failure or timeout."
    ],
    "deep": [
     "Single-use codes generated in bulk with unguessable values.",
     "Stacking rules and priority between offers.",
     "Abuse: many accounts per device, referral loops.",
     "Hot code during a sale: sharded counters."
    ],
    "tradeoffs": [
     [
      "Usage counting",
      "Atomic reserve → confirm",
      "Count after payment",
      "Otherwise a popular code can be overused during the payment window"
     ],
     [
      "Rules",
      "Config-driven rules engine",
      "Code per campaign",
      "Marketing launches campaigns without deploys"
     ]
    ],
    "levels": [
     "Campaign model, validation API, limits.",
     "Atomic reservations, per-user limits, expiry and release.",
     "Abuse detection, stacking policy, analytics on campaign ROI."
    ],
    "tip": "Enforcing usage limits correctly under concurrency.",
    "practice": "A code allows 1,000 uses and 5,000 people apply it in the same second. Walk through what your system does.",
    "answer": ["Keep the remaining count in one place that can decrement atomically: a Redis DECR (or Lua script), or a database row with UPDATE ... SET left = left − 1 WHERE left > 0.", "Exactly 1,000 decrements succeed; the other 4,000 see zero and get a clear \"code fully used\" error.", "Make redemption idempotent per (user, code) so retries or double clicks don't use two.", "Write the redemption to the order in the same transaction (or reconcile Redis to the DB) so a crash can't lose or double-count a use."],
    "asks": [
     [
      "How do you stop a code being used more than its limit?",
      "Atomic increment with a guard (UPDATE ... SET used = used + 1 WHERE used < limit, or a Redis Lua script) at reservation time."
     ],
     [
      "How do you limit one use per user?",
      "A unique constraint on (campaign or code, user_id) in redemptions, plus device and payment-method checks for multi-account abuse."
     ],
     [
      "What if payment fails after applying a coupon?",
      "The reservation is released on failure or after a timeout, so the use returns to the pool."
     ]
    ]
   },
   {
    "key": "live-score",
    "name": "Live cricket scores (Cricbuzz)",
    "level": "Starter",
    "line": "Push every ball's update to tens of millions of fans within a second or two.",
    "reqs": [
     "Live scorecard and ball-by-ball commentary",
     "Push updates to app and web",
     "Non-functional: tens of millions concurrent, updates within ~2 s, read-only for users"
    ],
    "scale": "20M concurrent users; one update every ~30 s per match, but each update fans out to everyone.",
    "api": [
     "GET /matches/{id}/score (cacheable)",
     "SSE /matches/{id}/stream"
    ],
    "data": "Score state per match in a small DB + cache; commentary as an append-only list.",
    "flow": "Scorer app → Score service → DB + publish → pub/sub → SSE edge servers → clients\nPolling clients → CDN (1–2 s TTL) → cache",
    "points": [
     "Writes are tiny and rare; the problem is fan-out of reads.",
     "SSE servers subscribe to the match channel and push to their connected clients.",
     "Fallback: short-TTL CDN caching for clients that poll."
    ],
    "deep": [
     "Millions of connections: many SSE servers, each with ~100k connections.",
     "Reconnect storms: clients reconnect with jitter and get the latest state.",
     "Push notifications for wickets via a separate notification pipeline."
    ],
    "tradeoffs": [
     [
      "Delivery",
      "SSE + CDN polling fallback",
      "WebSockets",
      "One-way updates; SSE is simpler and HTTP-friendly"
     ],
     [
      "Data freshness",
      "1–2 s",
      "Instant",
      "Allows CDN caching for the long tail of clients"
     ]
    ],
    "levels": [
     "Publish-subscribe with SSE or polling.",
     "Connection scale, CDN caching, reconnect handling.",
     "Multi-region edges, cost per million connections, degradation under spikes."
    ],
    "tip": "Seeing that the write path is trivial and the read fan-out is the design.",
    "practice": "The SSE fleet goes down during the last over. What do clients see and how do they recover?",
    "answer": ["Clients lose the stream and reconnect with exponential backoff and jitter, so the recovering fleet isn't stampeded.", "On reconnect they send Last-Event-ID; the server replays missed events from a short buffer (Redis stream), or the client fetches the current score snapshot first.", "Meanwhile the app keeps the last score on screen and falls back to polling a cached /score endpoint every few seconds.", "Spread SSE servers across zones behind a load balancer so one failure doesn't take the whole fleet."],
    "asks": [
     [
      "Polling or push for live scores?",
      "Push (SSE) for active viewers for freshness; short-TTL CDN polling as a fallback, which is cheap because every user sees the same data."
     ],
     [
      "Why can a CDN help with live data?",
      "Every viewer gets the identical scorecard; a 1–2 s TTL lets the CDN serve millions of requests from one origin fetch."
     ],
     [
      "How do you handle a reconnect storm?",
      "Exponential backoff with jitter in clients, and serving the current state from cache on reconnect."
     ]
    ]
   },
   {
    "key": "chat",
    "name": "Chat app (WhatsApp)",
    "level": "Core",
    "line": "One-to-one and group messages delivered in real time, in order, even to users who were offline.",
    "reqs": [
     "1:1 and group chat, sent / delivered / read ticks",
     "Online status, offline delivery, media",
     "Non-functional: low latency, messages never lost, ordered per chat"
    ],
    "scale": "500M daily users × 40 messages ≈ 20B messages/day ≈ 230k/s; ~2 TB/day of text.",
    "api": [
     "WebSocket: send {chatId, clientMsgId, text}, receive message and receipt events",
     "GET /chats/{id}/messages?before=<id> for history"
    ],
    "data": "messages partitioned by chat_id, sorted by message id (Cassandra). chats, members, and an inbox of undelivered messages per user.",
    "flow": "Client ⇄ WebSocket gateway → Chat service → Message store\n                     ↘ connection registry (Redis: user → gateway) → pub/sub → recipient's gateway",
    "points": [
     "Each user holds a WebSocket to a gateway server; a registry maps user → gateway.",
     "Send: store the message, then route it to the recipient's gateway; if offline, keep it in the inbox and send a push.",
     "Ordering via per-chat sequence numbers; clientMsgId deduplicates retries."
    ],
    "deep": [
     "Groups: fan-out on write for small groups; for big ones, members fetch.",
     "Receipts as small events back to the sender.",
     "Presence with heartbeats, eventually consistent.",
     "Media via blob storage and pre-signed URLs; end-to-end encryption means the server stores ciphertext."
    ],
    "tip": "The connection registry, per-chat ordering and offline delivery.",
    "practice": "a user is logged in on phone and laptop. How does each device get every message once?",
    "answer": ["Each message gets a per-conversation sequence number when it's stored; delivery is per device, not per user.", "The server fans out to every connected session of the recipient (phone and laptop are separate connections).", "Each device keeps its own last-seen sequence and, on reconnect, syncs everything after it, so offline devices catch up.", "Clients dedupe by message id, so a resend after a flaky ack never shows twice."],
    "asks": [
     [
      "How do you guarantee message order in a chat?",
      "Assign a sequence number per conversation at the server (or a time-sortable id) and have clients sort by it; partition storage by conversation id."
     ],
     [
      "How do offline users get messages?",
      "Messages are stored first; undelivered ones stay in the user's inbox. On reconnect the client syncs from its last seen sequence number; meanwhile a push notification is sent."
     ],
     [
      "How do you handle a group with 100k members?",
      "Don't write a copy per member. Store the message once, and members fetch it when they open the group; push only to online members via fan-out on read."
     ]
    ],
    "tradeoffs": [
     [
      "Transport",
      "WebSockets",
      "Long polling",
      "Two-way, low latency, fewer connections opened"
     ],
     [
      "Message store",
      "Cassandra by conversation id",
      "SQL",
      "Huge write volume, reads are latest messages of one chat"
     ],
     [
      "Group delivery",
      "Fan-out on write (small groups), on read (large)",
      "Always fan-out on write",
      "A copy per member is too expensive for 100k-member groups"
     ]
    ],
    "levels": [
     "WebSocket gateway, message store, offline delivery via push.",
     "Connection registry, ordering per chat, receipts, multi-device sync.",
     "End-to-end encryption impact, global routing, group scale, storage cost over years."
    ]
   },
   {
    "key": "news-feed",
    "name": "News feed (Instagram / Twitter)",
    "level": "Core",
    "line": "Show each user the latest posts from people they follow, fast, even when a celebrity has 100M followers.",
    "reqs": [
     "Post, follow, see a home feed",
     "Feed loads fast, newest or ranked",
     "Non-functional: feed under 200 ms, eventual consistency is fine"
    ],
    "scale": "300M daily users, 600M posts/day ≈ 7k writes/s; feed reads ≈ 100k/s.",
    "api": [
     "POST /posts",
     "POST /follow/{userId}",
     "GET /feed?cursor="
    ],
    "data": "posts(post_id, author_id, created_at...), follows(follower, followee), feed cache per user: list of post ids in Redis.",
    "flow": "Post → Post service → DB + queue → Fan-out workers → follower feed caches\nRead: Feed service → feed cache → hydrate posts (cache) → rank",
    "points": [
     "Fan-out on write (push): on post, add the post id to every follower's feed. Reads are instant.",
     "Fan-out on read (pull): build the feed at read time from followees. Writes are cheap.",
     "Hybrid: push for normal users, pull for celebrities, merged at read time."
    ],
    "deep": [
     "Celebrity problem and the hybrid model.",
     "Feed cache size: keep the latest ~500 ids per user.",
     "Ranking: candidate generation then a scoring model.",
     "Cursor pagination by post id."
    ],
    "tip": "Comparing push vs pull with numbers and solving the celebrity case.",
    "practice": "a user unfollows someone. What happens to the posts already in their feed cache?",
    "answer": ["Update the follow graph first, so no new posts from that author fan out to this user.", "The posts already cached can be cleaned up two ways: a background job removes that author's post ids from the cached feed, or the feed is filtered at read time.", "Read-time filtering is the common choice: when posts are loaded, drop authors the user no longer follows and backfill so the page stays full. It's immediate and needs no big cache rewrite.", "A cleanup job can still tidy the cache later, so it doesn't keep the filtered posts forever."],
    "asks": [
     [
      "Push vs pull for a feed?",
      "Push (fan-out on write) makes reads fast but celebrities cause millions of writes per post. Pull is cheap on write but slow on read. Use push for most users and pull for celebrities, merging at read time."
     ],
     [
      "How do you rank a feed?",
      "Generate a few hundred candidates (recent posts from follows), score them with a model using features like affinity and engagement, then pick the top and mix in diversity rules."
     ],
     [
      "What do you store in the feed cache?",
      "Only post ids (and maybe timestamps) per user, capped to a few hundred; post content is fetched from a separate post cache."
     ]
    ],
    "tradeoffs": [
     [
      "Feed build",
      "Hybrid push/pull",
      "Pure push",
      "Celebrities would cause millions of writes per post"
     ],
     [
      "Feed cache",
      "Post ids only",
      "Full posts",
      "Smaller cache, posts updated in one place"
     ],
     [
      "Order",
      "Ranked",
      "Chronological",
      "Better engagement; costs a ranking pipeline"
     ]
    ],
    "levels": [
     "Post, follow and feed APIs with fan-out on write.",
     "Push vs pull with numbers, celebrity handling, pagination, cache sizing.",
     "Ranking pipeline, multi-region, cost, freshness vs latency SLOs."
    ]
   },
   {
    "key": "typeahead",
    "name": "Search autocomplete (typeahead)",
    "level": "Core",
    "line": "Suggest the top completions for every keystroke in under 100 ms.",
    "reqs": [
     "Top 5-10 suggestions for a prefix, ranked by popularity",
     "Updates as trends change",
     "Non-functional: under 100 ms, highly available"
    ],
    "scale": "10M daily users × 10 searches × ~6 keystrokes ≈ 7k requests/s average, much higher at peak.",
    "api": [
     "GET /suggest?q=<prefix>&limit=10"
    ],
    "data": "Trie (or prefix → top-k list) built offline from query logs, kept in memory, sharded by prefix.",
    "flow": "Client (debounce) → CDN/browser cache → Suggest service (in-memory trie) \nQuery logs → batch job (counts) → new trie → deploy",
    "points": [
     "Store the top-k completions at each trie node so a lookup is one walk down the prefix.",
     "Rebuild from logs hourly or daily; swap the new trie in.",
     "Cache popular prefixes in the CDN and browser; debounce keystrokes on the client."
    ],
    "deep": [
     "Trending queries: a small streaming layer on top of the batch counts.",
     "Personalisation by merging user history.",
     "Filtering offensive suggestions.",
     "Sharding by first letters and handling uneven prefixes."
    ],
    "tip": "Precomputing top-k per prefix instead of searching at read time.",
    "practice": "a news event makes a new query popular. How fast can it appear in suggestions in your design?",
    "answer": ["If suggestions come from a trie rebuilt daily, a new trend can take up to a day: too slow for news.", "Add a fast path: stream recent queries (Kafka) into a sliding-window counter of the last minutes or hours.", "Merge trending candidates with the stable trie at query time, boosting fast-rising prefixes.", "With this, a spike can appear in minutes, limited by the counter window and cache TTLs."],
    "asks": [
     [
      "Why precompute top results per prefix?",
      "Walking the whole subtree of a prefix at read time is slow for short prefixes like \"a\". Storing the top 10 at each node makes every lookup O(prefix length)."
     ],
     [
      "How do you reduce the number of requests?",
      "Debounce typing on the client (~100 ms), cache results in the browser and CDN for short prefixes, and only call after 1 to 2 characters."
     ],
     [
      "How are suggestions updated?",
      "Aggregate query logs offline (hourly or daily) to rebuild the trie; a streaming job can boost fast-rising queries in between."
     ]
    ],
    "tradeoffs": [
     [
      "Lookup structure",
      "Trie with top-k per node",
      "Search index query",
      "Constant-time per keystroke"
     ],
     [
      "Freshness",
      "Hourly rebuild + trending layer",
      "Real-time updates",
      "Rebuilds are simple; real-time trie edits are hard to scale"
     ]
    ],
    "levels": [
     "Trie and API, client debounce.",
     "Top-k per node, offline rebuild, sharding by prefix, caching.",
     "Personalisation, multilingual input, trending pipeline, filtering."
    ]
   },
   {
    "key": "youtube",
    "name": "Video streaming (YouTube)",
    "level": "Core",
    "line": "Upload, process and stream video to millions, adapting quality to each viewer's network.",
    "reqs": [
     "Upload, watch, search, view counts",
     "Smooth playback on any network",
     "Non-functional: uploads never lost, playback starts in under 2 s, huge read volume"
    ],
    "scale": "500 hours uploaded per minute; billions of views a day; storage grows by petabytes per year.",
    "api": [
     "POST /videos (get upload URL)",
     "GET /videos/{id} (metadata + manifest URL)",
     "GET /search?q="
    ],
    "data": "Video metadata in SQL/NoSQL; raw and encoded files in blob storage; view counts in a counter store.",
    "flow": "Upload → Blob (raw) → Queue → Transcoding workers (many resolutions, chunks) → Blob → CDN\nPlayer → manifest → CDN chunks (adaptive bitrate)",
    "points": [
     "Direct upload to blob storage with resumable multipart upload.",
     "Transcoding pipeline split into small chunks processed in parallel (a DAG of tasks).",
     "Adaptive bitrate (HLS/DASH): the player switches quality chunk by chunk.",
     "The CDN serves almost all video bytes."
    ],
    "deep": [
     "Popular vs long-tail video: hot ones on the CDN edge, cold ones from origin.",
     "View counting with streaming aggregation.",
     "Thumbnails and metadata caching.",
     "Copyright and moderation as more pipeline steps."
    ],
    "tip": "The upload → transcode → CDN pipeline and adaptive bitrate.",
    "practice": "a transcoding worker crashes halfway through a 2-hour video. How does your pipeline recover?",
    "answer": ["Split the video into chunks (for example 10-second segments) and transcode each chunk as its own task.", "Tasks sit on a queue; a worker that crashes stops heartbeating, its task's lease expires and another worker retries just that chunk.", "Store finished chunks in object storage and track per-chunk status, so recovery resumes where it stopped.", "Make each task idempotent (same input, same output path), so a retry never corrupts the result."],
    "asks": [
     [
      "What is adaptive bitrate streaming?",
      "The video is encoded at several qualities and cut into short chunks; the player picks the quality for each chunk based on current bandwidth, avoiding buffering."
     ],
     [
      "Why split a video into chunks before transcoding?",
      "Chunks transcode in parallel on many machines, so a long video finishes fast, and a failed chunk is retried alone."
     ],
     [
      "How do you count views at this scale?",
      "Send view events to Kafka, aggregate in a stream job into counters per video, and write periodically; show approximate counts and correct them in batch."
     ]
    ],
    "tradeoffs": [
     [
      "Upload path",
      "Direct to blob via pre-signed URL",
      "Through API servers",
      "Bytes never touch app servers"
     ],
     [
      "Transcoding",
      "Chunked, parallel DAG",
      "Whole file on one machine",
      "Faster, retries only failed chunks"
     ],
     [
      "Delivery",
      "CDN + adaptive bitrate",
      "Origin serving",
      "Only way to serve petabytes with low buffering"
     ]
    ],
    "levels": [
     "Upload → transcode → CDN flow, metadata store.",
     "Chunked pipeline, ABR, view counting, failure recovery.",
     "CDN cost strategy, popularity tiers, global capacity, moderation pipeline."
    ]
   },
   {
    "key": "ticket-booking",
    "name": "Ticket booking (BookMyShow)",
    "level": "Core",
    "line": "Many people race for the same seats; no seat can ever be sold twice.",
    "reqs": [
     "Browse shows, pick seats, pay, get a ticket",
     "Seats held for a few minutes during payment",
     "Non-functional: no double booking, survive huge spikes for big releases"
    ],
    "scale": "10M bookings a month; spikes of 1M users for a blockbuster opening.",
    "api": [
     "GET /shows/{id}/seats",
     "POST /holds {showId, seatIds} → holdId",
     "POST /bookings {holdId, paymentId}"
    ],
    "data": "shows, seats(show_id, seat_id, status, hold_id, hold_expires_at) in SQL with transactions.",
    "flow": "Client → Booking service → Seat hold (DB row lock or Redis lock with TTL) → Payment → Confirm booking",
    "points": [
     "Hold seats with a conditional update: set status=HELD where status=AVAILABLE. Only one wins.",
     "Holds expire after ~10 minutes if payment doesn't complete.",
     "Seat map reads come from a cache; the booking write path is strongly consistent."
    ],
    "deep": [
     "Virtual waiting room to queue users during spikes.",
     "Payment succeeded but hold expired: refund or honour, decide and explain.",
     "Optimistic vs pessimistic locking.",
     "Idempotent booking confirmation."
    ],
    "tip": "Preventing double booking with an atomic conditional update and handling hold expiry.",
    "practice": "two users click the same seat in the same millisecond. Walk through exactly what each sees.",
    "answer": ["Both requests try to hold the seat with an atomic conditional write: UPDATE seats SET status='held', user=? WHERE id=? AND status='free' (or a Redis SETNX with a TTL).", "Exactly one update succeeds; that user sees the seat held for a few minutes to pay.", "The other gets 0 rows updated and sees \"this seat was just taken\", with the seat map refreshed.", "The hold expires if payment doesn't finish, returning the seat to free."],
    "asks": [
     [
      "How do you stop two users booking the same seat?",
      "An atomic conditional update (UPDATE seats SET status='HELD' WHERE id=? AND status='AVAILABLE') or a row lock; only one update succeeds. Or a Redis SET NX with a TTL as the hold."
     ],
     [
      "What is a virtual waiting room?",
      "During huge demand, users are queued before reaching booking and let in at a rate the system can handle, keeping the booking path stable and fair."
     ],
     [
      "What if payment succeeds after the hold expired?",
      "Either try to re-hold the seat and confirm, or automatically refund. Make it a clear state in the booking state machine and tell the user."
     ]
    ],
    "tradeoffs": [
     [
      "Seat hold",
      "Conditional update with expiry",
      "Pessimistic lock until payment",
      "Locks held for minutes block others and pile up"
     ],
     [
      "Spikes",
      "Virtual waiting room",
      "Autoscale only",
      "Scaling cannot react in seconds; queues keep the core stable"
     ]
    ],
    "levels": [
     "Seat states, booking API, transactions.",
     "Hold expiry, double-booking proof, payment edge cases.",
     "Blockbuster launches, fairness, multi-region, partner theatre systems."
    ]
   },
   {
    "key": "ratings-reviews",
    "name": "Ratings and reviews (Blinkit)",
    "level": "Core",
    "line": "Let customers rate and review products, show averages instantly, and keep spam out. Based on a system built for real at Blinkit.",
    "reqs": [
     "Rate and review a product after a delivered order",
     "Show average rating, count and top reviews on the product page",
     "Non-functional: product page reads are huge; writes are few; moderation before showing"
    ],
    "scale": "1M reviews/day; product page reads ≈ 50k/s.",
    "api": [
     "POST /products/{id}/reviews {orderId, rating, text, photos}",
     "GET /products/{id}/reviews?sort=helpful&cursor=",
     "GET /products/{id}/rating-summary"
    ],
    "data": "reviews(review_id, product_id, user_id, order_id, rating, text, status), rating_summary(product_id, count, sum, histogram).",
    "flow": "Review → Review service (check order delivered) → DB (PENDING) → queue → moderation (rules + ML) → APPROVED\n→ update rating summary → cache → product page",
    "points": [
     "Only verified buyers: check the order was delivered and not already reviewed.",
     "Keep a precomputed summary (count, sum, histogram) updated incrementally, not an AVG() query on every read.",
     "Async moderation pipeline before a review is visible."
    ],
    "deep": [
     "Hot products: summary served from cache, updated via events.",
     "Ranking reviews by helpfulness and recency.",
     "Editing a review: adjust the summary by the difference.",
     "Fake review detection signals."
    ],
    "tip": "Precomputed aggregates for a read-heavy page and the verified-purchase check.",
    "practice": "a moderator removes 1,000 fake reviews of one product. How does the average get corrected?",
    "answer": ["Store the rating aggregate as count and sum (or a per-star histogram), not just the average.", "Removing a review subtracts its stars from the sum and 1 from the count; the average is sum ÷ count.", "For 1,000 removals, run a batch job that recomputes the aggregate from the remaining reviews and writes it once.", "Then invalidate the product's cached rating so pages show the corrected value."],
    "asks": [
     [
      "Why not compute the average with AVG() on every page load?",
      "Product pages are read thousands of times per second; scanning reviews each time is wasteful. Keep count and sum (and a star histogram) updated incrementally and cached."
     ],
     [
      "How do you ensure only real buyers review?",
      "Allow a review only against a delivered order owned by the user, one review per order item, enforced with a unique constraint."
     ],
     [
      "How do you rank which reviews show first?",
      "Combine helpful votes, recency, rating balance, presence of photos and length, with a minimum quality bar; demote suspected spam."
     ]
    ],
    "tradeoffs": [
     [
      "Average rating",
      "Precomputed summary",
      "AVG() per read",
      "Product page reads are 1000× writes"
     ],
     [
      "Moderation",
      "Async before visible",
      "Publish then remove",
      "Prevents spam from ever showing"
     ]
    ],
    "levels": [
     "Review API, verified buyer check, summary table.",
     "Incremental aggregates, moderation pipeline, ranking reviews.",
     "Fraud detection signals, multi-marketplace reuse, ML ranking."
    ]
   },
   {
    "key": "distributed-cache",
    "name": "Distributed cache (Memcached / Redis Cluster)",
    "level": "Core",
    "line": "A cache spread over many machines that apps use as one fast key-value store.",
    "reqs": [
     "get, set with TTL, delete",
     "Scale memory and throughput by adding nodes",
     "Non-functional: sub-millisecond, highly available, losing a node loses only some keys"
    ],
    "scale": "1 TB of hot data, 1M operations/s → ~20 nodes with 64 GB and ~50k ops each, plus replicas.",
    "api": [
     "get(key)",
     "set(key, value, ttl)",
     "delete(key)"
    ],
    "data": "In each node: a hash map plus an LRU list; keys spread by consistent hashing.",
    "flow": "App (client library with ring) → node chosen by hash(key) → in-memory hash map + LRU",
    "points": [
     "Consistent hashing with virtual nodes picks the node for a key.",
     "Each node: hash table for O(1) lookup, doubly linked list for LRU eviction, TTL checked lazily and by sweeps.",
     "Replicas per shard for availability."
    ],
    "deep": [
     "Node failure: replica promotion, or accept misses and refill.",
     "Hot keys: replicate across nodes or keep a local near-cache.",
     "Memory fragmentation: slab allocation (Memcached).",
     "Cluster membership via gossip or a config service."
    ],
    "tip": "Consistent hashing, the LRU structure inside a node, and hot-key handling.",
    "practice": "Implement LRU eviction in O(1). Which two data structures do you use and why?",
    "answer": ["A hash map from key to node gives O(1) lookup.", "A doubly linked list ordered by recency gives O(1) move-to-front on access and O(1) removal of the tail on eviction.", "On get: find via the map, move the node to the head. On put: insert at the head; if over capacity, drop the tail and delete it from the map.", "A singly linked list or a heap would make removal O(n) or O(log n)."],
    "asks": [
     [
      "How does a node implement LRU in O(1)?",
      "A hash map from key to a node in a doubly linked list; on access move the node to the front, on eviction remove from the tail."
     ],
     [
      "What happens when a cache node dies?",
      "Its keys become misses (DB load rises) until a replica takes over or the keys refill; consistent hashing limits it to that node's share."
     ],
     [
      "Memcached vs Redis?",
      "Memcached is a simple multi-threaded string cache. Redis has rich data structures, persistence, replication and clustering."
     ]
    ],
    "tradeoffs": [
     [
      "Partitioning",
      "Consistent hashing",
      "hash mod N",
      "Adding a node moves 1/N keys, not all"
     ],
     [
      "Eviction",
      "LRU",
      "LFU",
      "Simple and good for recency-driven traffic; LFU for steady hot sets"
     ]
    ],
    "levels": [
     "Get/set/TTL, LRU, sharding.",
     "Consistent hashing, replication, hot keys, failure behaviour.",
     "Memory efficiency, cross-region caching, client library design."
    ]
   },
   {
    "key": "top-k",
    "name": "Top-K trending (heavy hitters)",
    "level": "Core",
    "line": "Find the most played songs or trending hashtags in the last hour, from a firehose of events.",
    "reqs": [
     "Top K items in the last 1 minute, hour, day",
     "Results refreshed every minute",
     "Non-functional: handle millions of events/s; approximate counts are fine"
    ],
    "scale": "1M events/s, 100M distinct items.",
    "api": [
     "GET /trending?window=1h&k=100"
    ],
    "data": "Per-window aggregates; Count-Min Sketch + heap in stream processors; final top-K in a cache.",
    "flow": "Events → Kafka (partitioned by item) → stream workers (counts per window) → merge top-K → cache → API",
    "points": [
     "Partition events by item so each worker counts a subset exactly or with a sketch.",
     "Each worker keeps its local top-K per window; a merger combines them.",
     "Batch job recomputes exact counts for daily lists."
    ],
    "deep": [
     "Count-Min Sketch to bound memory.",
     "Sliding windows from per-minute buckets.",
     "Spam and bot filtering before counting.",
     "Merging local top-Ks can miss items: keep more than K locally."
    ],
    "tip": "Partitioned aggregation and the approximate-vs-exact trade-off.",
    "practice": "Why can merging each worker's local top 10 give a wrong global top 10, and how do you reduce the error?",
    "answer": ["An item can be just outside the top 10 on every worker yet be in the true global top 10 once its counts are added up.", "So merging local top 10s can miss it entirely, or rank items wrongly.", "Reduce the error by having each worker send more than k (say top 100), or count with a Count-Min Sketch so everything has an estimate.", "For exact answers, route all events for an item to the same worker (shard by item) so each local count is complete."],
    "asks": [
     [
      "How do you count items in a stream with limited memory?",
      "A Count-Min Sketch gives approximate counts in fixed memory, combined with a min-heap of the current top K."
     ],
     [
      "How do you build a \"last 1 hour\" window?",
      "Keep per-minute counts and sum the last 60 buckets, dropping the oldest each minute."
     ],
     [
      "Why partition by item?",
      "All events of an item go to one worker, so its count is complete there and workers don't need to coordinate."
     ]
    ],
    "tradeoffs": [
     [
      "Counting",
      "Count-Min Sketch + heap",
      "Exact hash map",
      "Fixed memory for 100M items"
     ],
     [
      "Accuracy",
      "Stream approximate + batch exact",
      "Batch only",
      "Trending must be fresh; reports must be exact"
     ]
    ],
    "levels": [
     "Stream counts per window, heap for top k.",
     "Partitioning, merge errors, sliding windows.",
     "Lambda vs kappa, cost, spam resistance."
    ]
   },
   {
    "key": "proximity",
    "name": "Nearby places (Yelp / Google Places)",
    "level": "Core",
    "line": "Find restaurants near a user, filtered and ranked, in under 200 ms.",
    "reqs": [
     "Search places within a radius with filters",
     "View place details and reviews",
     "Non-functional: low latency; places change rarely; reads dominate"
    ],
    "scale": "200M places, 100k searches/s at peak.",
    "api": [
     "GET /places/search?lat=&lng=&radius=&category=",
     "GET /places/{id}"
    ],
    "data": "Places in SQL/NoSQL; a geo index (geohash → place ids) in memory or Elasticsearch.",
    "flow": "Client → LB → Search service → geo index (geohash cells) → filter + rank → place cache",
    "points": [
     "Geohash the user's location, fetch places in the cell and neighbours, filter by exact distance.",
     "Place data is read-heavy and changes rarely: cache aggressively, rebuild the index nightly plus incremental updates.",
     "Replicate the geo index widely for read throughput."
    ],
    "deep": [
     "Dense cities: finer cells or a quadtree.",
     "Ranking by distance, rating, open now.",
     "Business updates propagate within minutes (eventual consistency is fine)."
    ],
    "tip": "Geospatial indexing and noticing the data is mostly static.",
    "practice": "The user zooms the map out to a whole city. How does your query change?",
    "answer": ["The search area becomes huge, so querying fine geohash cells or radius search returns far too many places.", "Switch to a coarser index level (bigger geohash cells / higher quadtree level) for that zoom.", "Return clusters or only the top-ranked places per cell, not every place.", "Cache results per (cell, zoom), since many users view the same city map."],
    "asks": [
     [
      "How do you store places for nearby search?",
      "In a geo index keyed by geohash prefix (or a quadtree / Elasticsearch geo_point) so a search reads only nearby cells."
     ],
     [
      "How do you handle a radius crossing cell borders?",
      "Always include the 8 neighbouring cells, then filter by true distance."
     ],
     [
      "Why not compute distance to all places?",
      "200M distance calculations per query is far too slow; the index cuts it to a few hundred candidates."
     ]
    ],
    "tradeoffs": [
     [
      "Geo index",
      "Geohash cells",
      "Quadtree",
      "Simple DB key; quadtree better only for very uneven density"
     ],
     [
      "Updates",
      "Nightly rebuild + incremental",
      "Strongly consistent index",
      "Places change rarely"
     ]
    ],
    "levels": [
     "Geohash search with neighbours.",
     "Index sizing, caching, ranking filters.",
     "Global replication, density handling, search relevance."
    ]
   },
   {
    "key": "job-scheduler",
    "name": "Distributed job scheduler",
    "level": "Core",
    "line": "Run millions of one-off and recurring jobs on time, each exactly once in effect.",
    "reqs": [
     "Schedule one-time and cron jobs, cancel, see status",
     "Retries with backoff",
     "Non-functional: jobs run within seconds of their time, never lost, scale to millions"
    ],
    "scale": "10M jobs/day, peaks of 10k due per second (top of the hour).",
    "api": [
     "POST /jobs {type, payload, runAt | cron}",
     "DELETE /jobs/{id}",
     "GET /jobs/{id}"
    ],
    "data": "jobs(id, run_at, status, attempts, owner); partitioned by time bucket; execution history.",
    "flow": "API → Jobs DB (by run_at bucket) → Scanners (one per partition, leased) → Queue → Workers → status update",
    "points": [
     "Scanners claim partitions with leases and enqueue due jobs.",
     "Workers process from the queue and update status; failures retried with backoff.",
     "Recurring jobs: after each run, compute and insert the next run."
    ],
    "deep": [
     "Top-of-hour spikes: add jitter, pre-enqueue slightly early.",
     "Exactly-once effect: idempotent job handlers keyed by job id + run time.",
     "Scanner failure: lease expiry lets another take its partition."
    ],
    "tip": "Partitioned scanning with leases and idempotent execution.",
    "practice": "A job must not overlap with its previous run if that run is still going. How do you enforce it?",
    "answer": ["Before starting a run, take a lock for that job (a database row lease or Redis SET NX with a TTL).", "If the lock is held, the previous run is still going: skip this run or queue it, by the job's policy.", "The running worker renews the lease as a heartbeat; if it dies, the lease expires so the job isn't stuck forever.", "Use a fencing token so a worker that lost its lease can't keep writing results."],
    "asks": [
     [
      "How do you avoid two scanners enqueuing the same job?",
      "Each time partition is leased to one scanner; claiming a job is an atomic status update from SCHEDULED to QUEUED."
     ],
     [
      "What if a worker dies mid-job?",
      "The queue redelivers after the visibility timeout; the handler is idempotent so a re-run is safe."
     ],
     [
      "How do you handle millions of jobs due at midnight?",
      "Spread with jitter where allowed, enqueue ahead of time, and autoscale workers on queue depth."
     ]
    ],
    "tradeoffs": [
     [
      "Due-job detection",
      "Partitioned scanners with leases",
      "One master scheduler",
      "No single point of failure, scales with partitions"
     ],
     [
      "Execution",
      "At-least-once + idempotent jobs",
      "Exactly-once machinery",
      "Simpler and robust"
     ]
    ],
    "levels": [
     "Jobs table, workers, retries.",
     "Leases, partitioning, idempotency, cron recurrence.",
     "Multi-tenant fairness, priorities, spikes at the hour."
    ]
   },
   {
    "key": "dropbox",
    "name": "File sync (Dropbox / Google Drive)",
    "level": "Core",
    "line": "Keep files in sync across devices, uploading only what changed.",
    "reqs": [
     "Upload, download, sync across devices, share",
     "Version history",
     "Non-functional: never lose a file, efficient on bandwidth, works offline"
    ],
    "scale": "500M users, 10 changes/user/day ≈ 60k/s; exabytes of storage.",
    "api": [
     "POST /files/upload-session",
     "PUT chunks to blob storage",
     "POST /files/commit {chunkHashes}",
     "GET /changes?cursor="
    ],
    "data": "Files split into ~4 MB chunks stored by content hash in blob storage; metadata (file → chunk list, versions) in a sharded SQL DB.",
    "flow": "Client (chunk + hash) → Metadata service (which chunks are new?) → upload only new chunks to Blob\n→ commit new version → notify other devices (long poll / push) → they fetch changes",
    "points": [
     "Chunking + content hashing: only changed chunks upload; identical chunks are stored once (deduplication).",
     "Metadata service is the source of truth for file versions.",
     "Devices learn of changes via a notification channel and pull a change list by cursor."
    ],
    "deep": [
     "Conflicts: two devices edit offline; keep both as \"conflicted copy\".",
     "Large files: resumable chunk uploads.",
     "Sharing and permissions on folders.",
     "Cold storage tiers for old versions."
    ],
    "tip": "Chunking with content hashes, dedup and the change-notification flow.",
    "practice": "A user edits one line in a 1 GB file. How much data goes over the network in your design?",
    "answer": ["Files are split into blocks (for example 4 MB), each identified by its content hash.", "Editing one line changes one block (or two at a boundary), so the client uploads only those, about 4 to 8 MB.", "With content-defined chunking, inserted bytes don't shift every later block, so this holds even for inserts.", "The server stores a new file version as the list of block hashes; unchanged blocks are shared."],
    "asks": [
     [
      "Why split files into chunks?",
      "Only changed chunks are uploaded, uploads can resume and run in parallel, and identical chunks across files and users are stored once."
     ],
     [
      "How do other devices learn about a change?",
      "They hold a long-poll or push connection to a notification service, then call a changes API with their cursor to get new versions."
     ],
     [
      "How do you handle conflicting edits?",
      "Detect that both edits were based on the same version, keep one as the main file and save the other as a conflicted copy for the user to resolve."
     ]
    ],
    "tradeoffs": [
     [
      "Upload unit",
      "4 MB content-hashed chunks",
      "Whole files",
      "Only changed chunks move; dedupe across users"
     ],
     [
      "Change notification",
      "Long poll + change cursor",
      "Clients poll often",
      "Instant sync with little wasted traffic"
     ]
    ],
    "levels": [
     "Chunking, metadata DB, blob storage.",
     "Dedupe, sync protocol, conflicts, resumable upload.",
     "Exabyte storage tiers, global metadata sharding, sharing permissions."
    ]
   },
   {
    "key": "food-delivery",
    "name": "Food delivery (Swiggy / Zomato)",
    "level": "Core",
    "line": "Browse restaurants, place an order, and get it delivered by a partner tracked live.",
    "reqs": [
     "Browse nearby restaurants and menus, order, pay",
     "Assign a delivery partner, live tracking, ETA",
     "Non-functional: ordering must be reliable at dinner peaks; tracking near real time"
    ],
    "scale": "3M orders/day, dinner peak ~150 orders/s; 300k partners sending location every 5 s ≈ 60k/s.",
    "api": [
     "GET /restaurants?lat=&lng=",
     "POST /orders",
     "WebSocket: order status and partner location"
    ],
    "data": "Restaurants and menus (SQL + search index + cache), orders (SQL, state machine), partner locations (in-memory geo index).",
    "flow": "User → Order service → Payment → Restaurant accepts → Dispatch (find nearby partner) → Tracking (location stream → WebSocket to user)",
    "points": [
     "Order state machine: PLACED → ACCEPTED → PREPARING → PICKED_UP → DELIVERED / CANCELLED.",
     "Dispatch picks partners near the restaurant using a geo index and ETA, timing the assignment to food readiness.",
     "Location updates go through Kafka to the tracking service and out over WebSockets."
    ],
    "deep": [
     "Batching two orders on one trip.",
     "Peak handling: menu and restaurant pages cached; order path kept lean.",
     "Restaurant tablet offline: timeouts and auto-cancel with refund.",
     "ETA prediction from historical data."
    ],
    "tip": "The order state machine, dispatch with geo indexing and the real-time tracking path.",
    "practice": "The assigned partner's phone dies after pickup. What does each part of your system do?",
    "answer": ["The partner's location stops updating; after a timeout the system marks them as lost contact.", "Ops and the customer see the last known location and an updated ETA; support is alerted.", "The order stays assigned, since the food is with that partner: reassigning would be wrong.", "When the phone comes back, it resyncs its state. Repeated loss for in-flight orders escalates to a call."],
    "asks": [
     [
      "How do you assign a delivery partner?",
      "Find available partners near the restaurant via a geo index, score by ETA to the restaurant vs food ready time, offer to the best with a timeout, lock them on accept."
     ],
     [
      "How do you show live location to the customer?",
      "Partner app sends GPS every few seconds to a location service; updates are published to the order's channel and pushed to the customer over WebSocket or SSE."
     ],
     [
      "What must be strongly consistent here?",
      "Payment and order state transitions, and partner assignment (one partner per order at a time). Menus and ratings can be eventually consistent."
     ]
    ],
    "tradeoffs": [
     [
      "Partner locations",
      "In-memory geo index",
      "DB writes",
      "60k updates/s is too much for a database"
     ],
     [
      "Assignment timing",
      "When food is nearly ready",
      "At order time",
      "Less partner waiting at restaurants"
     ]
    ],
    "levels": [
     "Order flow, state machine, tracking.",
     "Dispatch algorithm, geo index, failure cases.",
     "Batching, ETA models, city-level capacity planning."
    ]
   },
   {
    "key": "quick-commerce",
    "name": "Quick commerce: 10-minute delivery (Blinkit)",
    "level": "Core",
    "line": "Show only what the nearest dark store has right now, and never sell stock that isn't on the shelf.",
    "reqs": [
     "Map the user to a serviceable dark store, show its live catalogue and stock",
     "Cart, checkout, pick-pack, delivery in minutes",
     "Non-functional: no overselling, catalogue reads very high, flash-sale spikes"
    ],
    "scale": "1M orders/day across 500 stores; catalogue reads ~50k/s; stock changes on every order and every restock.",
    "api": [
     "GET /store?lat=&lng=",
     "GET /stores/{id}/catalogue?category=",
     "POST /cart/checkout"
    ],
    "data": "Store polygons (geo), product catalogue (shared) + per-store inventory (store_id, sku, available, reserved), orders.",
    "flow": "User location → Store mapper (polygon lookup) → Catalogue service (product data + per-store stock from cache)\nCheckout → reserve stock (atomic) → payment → order to store picker app → rider",
    "points": [
     "Location → dark store via service-area polygons; store decides the catalogue.",
     "Per-store stock cached for browsing; reservation at checkout is an atomic decrement on the source of truth.",
     "Reservations expire if payment fails; stock released back."
    ],
    "deep": [
     "Overselling under concurrency: conditional decrement (available >= qty).",
     "Search and listing per store: store_id filter in the index, stock updates streamed in.",
     "Store goes over capacity: temporarily shrink the serviceable area.",
     "Substitutions when an item is found missing during picking."
    ],
    "tip": "Per-store inventory, atomic reservation and keeping browse reads off the inventory database.",
    "practice": "Two users checkout the last 1 unit of milk in the same store at the same moment. Walk through both requests.",
    "answer": ["Stock per (store, item) is decremented atomically at checkout: UPDATE stock SET qty = qty − 1 WHERE qty > 0, or a Redis DECR with a check.", "The first request reserves the unit; the second sees zero and gets \"out of stock\" before payment.", "The reservation has a TTL so it's released if payment fails.", "Never show stock as confirmed until this reservation succeeds."],
    "asks": [
     [
      "How do you stop overselling?",
      "Reserve at checkout with an atomic conditional update on the store's stock (or Redis DECR with a guard), release on payment failure or timeout, and reconcile with physical counts."
     ],
     [
      "Why cache stock for browsing but not for checkout?",
      "Browsing tolerates a few seconds of staleness and is 100× the traffic; checkout must be exact, so it goes to the source of truth."
     ],
     [
      "How do you pick the store for a user?",
      "Point-in-polygon lookup against store service areas (geo index), choosing the one that is open and has capacity."
     ]
    ],
    "tradeoffs": [
     [
      "Browse stock",
      "Cached, seconds stale",
      "Live DB reads",
      "Browsing is 100× checkout traffic"
     ],
     [
      "Checkout stock",
      "Atomic reservation on source",
      "Trust the cache",
      "Overselling breaks the 10-minute promise"
     ]
    ],
    "levels": [
     "Store mapping, catalogue, checkout reservation.",
     "Concurrency on last units, expiry of reservations, search per store.",
     "Capacity-driven service areas, substitutions, inventory reconciliation."
    ]
   },
   {
    "key": "hotel-booking",
    "name": "Hotel booking (Airbnb / Booking.com)",
    "level": "Core",
    "line": "Search availability over date ranges and book rooms without double booking.",
    "reqs": [
     "Search hotels by location and dates, view, book, cancel",
     "Hosts manage rooms and prices",
     "Non-functional: no double booking, search fast, booking strongly consistent"
    ],
    "scale": "1M bookings/day; searches 100× that.",
    "api": [
     "GET /search?location=&checkIn=&checkOut=&guests=",
     "POST /reservations {roomTypeId, dates, idempotencyKey}"
    ],
    "data": "room_type_inventory(hotel_id, room_type, date, total, reserved) in SQL; search index of hotels with cached availability.",
    "flow": "Search → Search index (location, amenities) + availability cache → results\nBook → Reservation service → transaction over each night's inventory row → payment",
    "points": [
     "Inventory per room type per night; booking updates every night in the range in one transaction with a check (reserved < total).",
     "Search uses a cached, slightly stale availability; booking re-checks.",
     "Idempotency key on reservation."
    ],
    "deep": [
     "Optimistic locking vs constraints on the inventory rows.",
     "Overbooking policies some hotels allow.",
     "Price calendar and dynamic pricing.",
     "Holding during payment with expiry."
    ],
    "tip": "Date-range inventory modelling and the transactional check.",
    "practice": "How does your design change for Airbnb where each listing is unique (one unit) vs a hotel with 50 identical rooms?",
    "answer": ["A hotel room type has an inventory count per night; booking decrements the count for each night of the stay.", "An Airbnb listing is a single unit, so a booking is an exclusive lock on the date range.", "Model it as availability per (listing, date) or as reservations with a no-overlapping-ranges constraint.", "Concurrency is stricter for single units: any two overlapping requests conflict, so use row locks on the dates or the exclusion constraint."],
    "asks": [
     [
      "How do you model availability over date ranges?",
      "One row per room type per night with total and reserved counts; a booking increments every night in its range atomically."
     ],
     [
      "Why can search show a room that is gone at booking?",
      "Search uses cached availability for speed; the booking transaction is the real check and may fail, and the UI handles it."
     ],
     [
      "How do you prevent double booking?",
      "A transaction that updates only if reserved + n ≤ total for each night (or a unique constraint per unit per night for single listings)."
     ]
    ],
    "tradeoffs": [
     [
      "Inventory model",
      "Count per room type per night",
      "Row per physical room",
      "Hotels sell room types; counts are simpler"
     ],
     [
      "Search availability",
      "Cached",
      "Live",
      "Search is 100× bookings; booking re-checks"
     ]
    ],
    "levels": [
     "Search and booking APIs, inventory table.",
     "Date-range transactions, holds, idempotency.",
     "Dynamic pricing, overbooking policies, channel managers."
    ]
   },
   {
    "key": "instagram",
    "name": "Photo sharing (Instagram)",
    "level": "Core",
    "line": "Upload photos, process them into sizes, and serve them fast to a feed and profiles.",
    "reqs": [
     "Upload photos with captions, view profile grid and feed, like, comment",
     "Non-functional: uploads reliable, images load instantly, huge storage"
    ],
    "scale": "100M photos/day ≈ 1.2k uploads/s; 3 sizes per photo; ~300 TB/day new media.",
    "api": [
     "POST /media/upload-url",
     "POST /posts {mediaId, caption}",
     "GET /users/{id}/posts?cursor=",
     "POST /posts/{id}/likes"
    ],
    "data": "Posts (by post id, indexed by author), media metadata, likes (counter + table), comments; images in blob storage.",
    "flow": "Client → pre-signed upload → Blob (original) → event → Image workers (resize, strip EXIF, moderation) → Blob (sizes) → CDN\nPost service → Posts DB → feed fan-out",
    "points": [
     "Direct upload; post becomes visible after processing (or optimistic with a placeholder).",
     "Resized variants for thumbnails, feed and full screen; served by CDN with long TTLs.",
     "Likes as sharded counters; comments in a store partitioned by post id."
    ],
    "deep": [
     "Profile grid: index posts by (author_id, created_at).",
     "Image formats (WebP/AVIF) per device.",
     "Deleting a post: remove from CDN and feeds.",
     "Storage cost: cold tier for old originals."
    ],
    "tradeoffs": [
     [
      "Processing",
      "Async workers",
      "In the upload request",
      "Upload returns fast; workers scale independently"
     ],
     [
      "Like counts",
      "Sharded / batched counter",
      "COUNT(*)",
      "Viral posts get thousands of likes per second"
     ]
    ],
    "levels": [
     "Upload flow, storage, feed basics.",
     "Processing pipeline, CDN strategy, counters, profile queries.",
     "Storage economics, global replication, moderation at scale."
    ],
    "tip": "Media pipeline and CDN, plus the counters for viral posts.",
    "practice": "A celebrity posts and gets 2M likes in 10 minutes. Trace the writes and how the count stays fast to read.",
    "answer": ["Each like is written to a likes store keyed by (post, user), so duplicates are ignored.", "A counter is incremented asynchronously: batched or in Redis, so one post's hot row isn't hammered.", "For hot posts, shard the counter into N sub-counters and sum them on read.", "Reads serve a cached count that is a few seconds stale, which is fine for likes."],
    "asks": [
     [
      "How do you make images load fast worldwide?",
      "Generate sized variants, use modern formats, serve via CDN with long TTLs and content-hashed URLs."
     ],
     [
      "When is a post visible after upload?",
      "After processing completes (seconds), or immediately to the uploader with a local preview while processing finishes."
     ],
     [
      "How do you store comments for a viral post?",
      "Partition by post id with time-sorted comment ids, paginate by cursor, and cache the first page."
     ]
    ]
   },
   {
    "key": "twitter-search",
    "name": "Tweet search (Twitter / X search)",
    "level": "Core",
    "line": "Make every new tweet searchable within seconds and return relevant results fast.",
    "reqs": [
     "Search tweets by keywords, hashtags, users",
     "Newest and top results",
     "Non-functional: indexed within seconds, results under 200 ms"
    ],
    "scale": "500M tweets/day ≈ 6k/s; 100k searches/s; years of history.",
    "api": [
     "GET /search?q=&sort=latest|top&cursor="
    ],
    "data": "Real-time in-memory index for recent tweets; larger on-disk indexes partitioned by time for history.",
    "flow": "Tweet → Kafka → Indexers (tokenise) → real-time index (recent, in memory)\nArchive indexes (by time range) on disk\nQuery → Broker → fan out to index shards → merge → rank → results",
    "points": [
     "Indexes are partitioned by time; most queries hit only recent partitions.",
     "Within a time partition, shard by document; brokers fan out and merge.",
     "Ranking for \"top\": engagement, author quality, recency."
    ],
    "deep": [
     "Deletes and edits: tombstones in the index.",
     "Hot queries (breaking news): cache results for seconds.",
     "Spam filtering before ranking."
    ],
    "tradeoffs": [
     [
      "Partitioning",
      "By time, then by document",
      "By term",
      "Recent data is searched most; term partitioning creates hot shards"
     ],
     [
      "Recent index",
      "In memory",
      "On disk",
      "Seconds-fresh indexing at 6k tweets/s"
     ]
    ],
    "levels": [
     "Inverted index and indexing pipeline.",
     "Time partitioning, scatter-gather, ranking.",
     "Multi-tier index storage, relevance tuning, cost."
    ],
    "tip": "Time-based index partitioning and a fast ingest path.",
    "practice": "A hashtag explodes during an event. Which parts of your system feel it and how do you protect them?",
    "answer": ["Ingestion and indexing get the spike first, then the hot shards for that hashtag.", "Buffer writes in Kafka so indexing absorbs the burst at its own pace.", "Cache results for the hot query for a few seconds: many users search the same hashtag.", "Add replicas for hot shards, and degrade gracefully (recent results first, fewer per page) under load."],
    "asks": [
     [
      "How is a tweet searchable within seconds?",
      "It flows through Kafka to indexers that add it to an in-memory real-time index, which is queried along with older indexes."
     ],
     [
      "Why partition the index by time?",
      "Most searches care about recent tweets, so queries hit few partitions; older partitions are compacted and stored cheaply."
     ],
     [
      "Document vs term partitioning?",
      "Document partitioning puts all terms for a subset of docs on a shard (query every shard, even load). Term partitioning puts a term's postings on one shard (fewer shards per query, hot spots)."
     ]
    ]
   },
   {
    "key": "reddit",
    "name": "Comments and voting (Reddit)",
    "level": "Core",
    "line": "Nested comment threads and up/down votes that rank posts and comments live.",
    "reqs": [
     "Posts in communities, nested comments, up/down votes",
     "Hot / top / new sorting",
     "Non-functional: read heavy, votes very frequent, rankings near real time"
    ],
    "scale": "50M daily users, 10M votes/hour, threads with 50k comments.",
    "api": [
     "POST /posts/{id}/comments {parentId, text}",
     "POST /votes {targetId, dir}",
     "GET /posts/{id}/comments?sort=top"
    ],
    "data": "Comments with parent_id and path; votes(user, target, dir) unique; score counters; precomputed rankings.",
    "flow": "Vote → Vote service (dedupe per user) → counter update + event → ranking workers → sorted lists in cache\nRead thread → cache (top N comments tree) → DB for expansion",
    "points": [
     "One vote per user per item enforced by a unique key; changes adjust the counter by the difference.",
     "Hot ranking = score with time decay, recomputed on vote events.",
     "Comment trees: store parent id (and a materialised path) and load the top levels first."
    ],
    "deep": [
     "Deep threads: lazy loading \"more replies\".",
     "Vote manipulation detection.",
     "Cache invalidation for hot threads with constant votes."
    ],
    "tradeoffs": [
     [
      "Tree storage",
      "Parent id + materialised path",
      "Nested sets",
      "Cheap inserts; nested sets are expensive to update"
     ],
     [
      "Ranking",
      "Precomputed on vote events",
      "Computed per read",
      "Reads far outnumber votes"
     ]
    ],
    "levels": [
     "Data model for comments and votes.",
     "Vote dedupe, ranking formula, tree loading.",
     "Anti-manipulation, caching hot threads, community-level sharding."
    ],
    "tip": "Comment tree storage and vote counting at scale.",
    "practice": "Load a 50k-comment thread: what does the first request return and what loads later?",
    "answer": ["The first request returns the top-level comments ranked by score, each with only its first few replies and a reply count.", "Deeper replies and lower-ranked comments come later via \"load more\" links that fetch by parent id and cursor.", "Store comments with parent ids and precomputed scores so one level can be fetched quickly.", "Cache the first page of popular threads."],
    "asks": [
     [
      "How do you store nested comments?",
      "Each comment stores parent_id and a path (e.g. 0001.0042.0007) so a subtree can be fetched with a prefix query; load top levels first."
     ],
     [
      "How do you prevent double voting?",
      "A unique (user_id, target_id) row; changing the vote updates it and adjusts the score by the delta."
     ],
     [
      "How is \"hot\" ranking computed?",
      "A score from net votes combined with age decay, so new popular items rise and old ones fall; recomputed as votes arrive."
     ]
    ]
   },
   {
    "key": "online-judge",
    "name": "Online judge (LeetCode)",
    "level": "Core",
    "line": "Run untrusted code safely against test cases and return a verdict in seconds.",
    "reqs": [
     "Browse problems, submit code in many languages, get verdict (accepted, wrong, time limit)",
     "Contests with live leaderboards",
     "Non-functional: sandbox security, fair time limits, contest spikes"
    ],
    "scale": "1M submissions/day; contest peaks of 10k submissions/minute.",
    "api": [
     "POST /submissions {problemId, lang, code} → id",
     "GET /submissions/{id} (poll) or WebSocket for verdict"
    ],
    "data": "Problems and hidden test cases (blob storage), submissions (status, verdict, runtime), contest scores (Redis sorted sets).",
    "flow": "Submit → API → Queue (per language) → Judge workers (sandboxed containers) → run tests → verdict → DB → notify client\nContest → leaderboard in Redis",
    "points": [
     "Execution in isolated sandboxes (containers/microVMs like Firecracker) with no network, CPU/memory/time limits.",
     "Queue decouples spikes; workers autoscale per language.",
     "Compare outputs to expected; special checkers for problems with many valid answers."
    ],
    "deep": [
     "Fair timing: dedicated CPU cores, warm containers.",
     "Security: seccomp, read-only filesystem, kill on limits.",
     "Contest fairness: queue priority for contest submissions.",
     "Plagiarism detection after contests."
    ],
    "tradeoffs": [
     [
      "Isolation",
      "MicroVM / gVisor sandbox",
      "Plain containers",
      "Stronger isolation for hostile code"
     ],
     [
      "Verdict delivery",
      "Async queue + notify",
      "Synchronous run",
      "Spikes would time out requests"
     ]
    ],
    "levels": [
     "Submission flow, queue, workers.",
     "Sandboxing, limits, contest leaderboard.",
     "Security hardening, fairness, capacity planning for contests."
    ],
    "tip": "Sandboxing untrusted code and queueing for spikes.",
    "practice": "Someone submits code that forks processes forever. Which layers stop it?",
    "answer": ["Run each submission in a sandbox with a process limit (cgroups pids.max or seccomp blocking fork), so a fork bomb hits the limit.", "CPU time and wall-clock limits kill it if it keeps running.", "A memory limit caps total memory.", "The sandbox runs in a throwaway container or VM with no network, destroyed after each run, so nothing leaks to the next one."],
    "asks": [
     [
      "How do you run untrusted code safely?",
      "In a sandbox with no network, limited syscalls (seccomp), cgroup CPU/memory/process limits, a time limit, and a throwaway filesystem; microVMs add a stronger boundary."
     ],
     [
      "Why use a queue for submissions?",
      "Execution takes seconds and contests spike; the queue absorbs bursts and lets workers scale."
     ],
     [
      "How do you keep runtimes fair?",
      "Pin runs to dedicated cores, keep machines identical, limit concurrent runs per machine, and set limits per language."
     ]
    ]
   },
   {
    "key": "distributed-logging",
    "name": "Distributed logging (ELK / Splunk)",
    "level": "Core",
    "line": "Collect logs from thousands of servers, search them in seconds, keep them affordably.",
    "reqs": [
     "Ingest logs from all services",
     "Search and filter by service, time, text, trace id",
     "Non-functional: no loss during spikes, search recent logs fast, retention 30+ days"
    ],
    "scale": "5,000 servers × 1k lines/s × 500 bytes ≈ 2.5 GB/s, ~200 TB/day.",
    "api": [
     "Agents push batches",
     "GET /search?q=&service=&from=&to="
    ],
    "data": "Kafka buffer; search index (Elasticsearch/OpenSearch or a cheaper log store like Loki) partitioned by day; old logs in blob storage.",
    "flow": "Agents (on each host) → Kafka → Indexers → hot index (recent days) → warm → blob archive\nSearch UI → query service → indexes",
    "points": [
     "Agents batch, compress and buffer locally if the pipeline is down.",
     "Kafka absorbs spikes and decouples ingestion from indexing.",
     "Time-based indexes; drop or archive whole days."
    ],
    "deep": [
     "Cost: index only some fields (labels) and store raw text compressed (Loki approach).",
     "Sampling of noisy debug logs.",
     "PII scrubbing in the pipeline.",
     "Correlating with traces via trace id."
    ],
    "tradeoffs": [
     [
      "Indexing",
      "Index labels + full text for recent days",
      "Full-text index everything forever",
      "Cost grows with data; most searches are recent"
     ],
     [
      "Buffer",
      "Kafka",
      "Direct to index",
      "Indexing outages would lose logs"
     ]
    ],
    "levels": [
     "Agents, pipeline, index, search.",
     "Buffering, time partitions, retention tiers.",
     "Cost per GB, multi-tenant quotas, sampling policy."
    ],
    "tip": "Buffering for reliability and tiering for cost.",
    "practice": "One service starts logging 10× normal volume after a bad deploy. How does your pipeline protect everyone else?",
    "answer": ["Rate-limit or sample per service at the collector, so one noisy service can't use everyone's capacity.", "Partition Kafka topics by service (or use quotas) so its backlog doesn't delay other services' logs.", "Drop or sample low-priority levels first (debug, info) and keep errors.", "Alert the owning team on the volume spike."],
    "asks": [
     [
      "Why put Kafka between agents and the index?",
      "It buffers spikes and index outages so logs are not lost, and lets several consumers (index, archive, alerts) read the same stream."
     ],
     [
      "How do you keep logging affordable?",
      "Retention tiers, compression, indexing fewer fields, sampling debug logs, and per-team quotas."
     ],
     [
      "How do you search logs across services for one request?",
      "Every log line carries a trace id; search by it to see the whole request path."
     ]
    ]
   },
   {
    "key": "uber",
    "name": "Ride hailing (Uber)",
    "level": "Advanced",
    "line": "Match riders with nearby drivers in seconds while millions of drivers send their location every few seconds.",
    "reqs": [
     "Request a ride, match the nearest driver, track the trip, pay",
     "Live driver locations",
     "Non-functional: matching in seconds, a driver gets one ride at a time"
    ],
    "scale": "5M active drivers sending location every 4 s ≈ 1.25M writes/s.",
    "api": [
     "POST /rides {pickup, drop}",
     "WebSocket: driver location updates, ride offers, trip events"
    ],
    "data": "Live locations in memory, indexed by geohash / H3 cell (Redis geo); trips in SQL.",
    "flow": "Driver app → Location service → in-memory geo index\nRider → Ride service → Matching (nearby drivers in cells) → offer → accept → Trip service",
    "points": [
     "Geospatial index: divide the map into cells (geohash, quadtree, H3) and look up drivers in nearby cells.",
     "Location updates go to memory, not a database write each time.",
     "Matching offers the ride to one driver at a time with a timeout, locking the driver while offered."
    ],
    "deep": [
     "Hot areas (airport): smaller cells.",
     "ETA from a routing service.",
     "Surge pricing from supply/demand per cell.",
     "Trip state machine and payments at the end."
    ],
    "tip": "Geospatial indexing and keeping location writes in memory.",
    "practice": "two riders are matched to the same driver at the same time. How do you stop it?",
    "answer": ["Assigning a driver is an atomic conditional write: set driver.state = matched where state = available (row lock, compare-and-set or Redis SETNX).", "Only one match succeeds; the other rider's matcher sees the failure and picks the next candidate.", "Shard matching by area so each driver is owned by one matcher, which avoids most races in the first place.", "The driver's acceptance is a second confirmation step before the trip starts."],
    "asks": [
     [
      "How do you find nearby drivers fast?",
      "Index driver locations by geohash or H3 cell in memory; query the rider's cell and its neighbours, then sort by distance or ETA."
     ],
     [
      "Why not write every location update to a database?",
      "Over a million updates per second would overload it and the data is stale in seconds anyway. Keep latest positions in memory (Redis / an in-memory service) and sample to storage for history."
     ],
     [
      "How do you prevent a driver getting two rides?",
      "Lock the driver when an offer is made (atomic state change AVAILABLE → OFFERED with a timeout), so concurrent matchers can't pick them."
     ]
    ],
    "tradeoffs": [
     [
      "Location storage",
      "In memory, geo cells",
      "Database",
      "1M+ writes/s and data stale in seconds"
     ],
     [
      "Matching",
      "Offer to one driver at a time",
      "Broadcast to many",
      "No double accept; slightly slower"
     ]
    ],
    "levels": [
     "Location updates, nearby search, ride flow.",
     "Geo index choice, driver locking, trip state machine.",
     "Surge, ETA service, city sharding, failover of matching."
    ]
   },
   {
    "key": "payments",
    "name": "Payment system",
    "level": "Advanced",
    "line": "Move money correctly: never charge twice, never lose a payment, and match every rupee in the books.",
    "reqs": [
     "Pay for an order through external providers (cards, UPI)",
     "Refunds, status tracking",
     "Non-functional: exactly-once effect, strong consistency, full audit trail"
    ],
    "scale": "1M payments/day ≈ 12/s; correctness matters far more than throughput.",
    "api": [
     "POST /payments {orderId, amount, method, idempotencyKey}",
     "Webhook POST /psp-callbacks",
     "POST /refunds"
    ],
    "data": "payments(id, order_id, amount, status, psp_ref, idempotency_key UNIQUE), ledger entries (double-entry, append-only).",
    "flow": "Checkout → Payment service (idempotency) → PSP (Razorpay / Stripe) → webhook → update status → ledger → order service (event)",
    "points": [
     "Idempotency key on every payment request, stored with the result.",
     "Status machine: CREATED → PENDING → SUCCESS / FAILED; only forward transitions.",
     "Double-entry ledger: every movement is a debit and a credit that sum to zero."
    ],
    "deep": [
     "Timeouts with the provider: poll the status before retrying.",
     "Reconciliation job that matches your ledger to the provider's settlement report daily.",
     "Outbox pattern to emit \"payment succeeded\" reliably.",
     "Security: never store card numbers (tokenisation, PCI)."
    ],
    "tip": "Idempotency, the state machine and reconciliation.",
    "practice": "the provider's webhook arrives twice and once never arrives. How does your design handle both?",
    "answer": ["Webhooks are processed idempotently by provider event id: a duplicate is recognised and ignored.", "For one that never arrives, a reconciliation job polls the provider's API for payments still pending after N minutes.", "Payment state moves through a state machine (pending → paid/failed), so late or out-of-order events can't move it backwards.", "Every change is recorded in a ledger for audit."],
    "asks": [
     [
      "How do you make sure a payment is not charged twice?",
      "Idempotency keys end to end: client → your service (unique key stored with result) → provider (pass the key). Retries return the original result."
     ],
     [
      "What is reconciliation and why is it needed?",
      "Comparing your ledger to the provider's and bank's records daily to catch mismatches (missed webhooks, partial failures). Systems drift; reconciliation finds and fixes it."
     ],
     [
      "Why a double-entry ledger?",
      "Every movement is recorded as matching debits and credits, append-only. Balances can always be recomputed and audited, and errors show as entries that don't sum to zero."
     ]
    ],
    "tradeoffs": [
     [
      "Consistency",
      "Strong, single source of truth",
      "Eventual",
      "Money must never be lost or doubled"
     ],
     [
      "Record keeping",
      "Double-entry ledger",
      "Balance column only",
      "Auditable and recomputable"
     ],
     [
      "Provider outcome",
      "Webhook + polling fallback",
      "Webhook only",
      "Webhooks get lost"
     ]
    ],
    "levels": [
     "Payment API, provider call, status.",
     "Idempotency, state machine, webhooks, reconciliation.",
     "Multi-provider routing, ledger at scale, compliance (PCI), refunds and disputes."
    ]
   },
   {
    "key": "ecommerce-search",
    "name": "E-commerce product search",
    "level": "Advanced",
    "line": "Search millions of products with typos, filters and ranking, while prices and stock change every minute.",
    "reqs": [
     "Keyword search with filters (price, brand) and sorting",
     "Typo tolerance, synonyms",
     "Non-functional: under 200 ms, stock and price fresh within a minute"
    ],
    "scale": "10M products, 5k searches/s, 1k product updates/s.",
    "api": [
     "GET /search?q=&filters=&sort=&cursor=",
     "GET /suggest?q="
    ],
    "data": "Catalogue DB is the source of truth; Elasticsearch index of searchable fields; fast-changing stock in a separate store.",
    "flow": "Catalogue DB → change stream → Indexer → Search cluster\nUser → Search API (query understanding → retrieve → rank) → results",
    "points": [
     "Query understanding: spelling fix, synonyms (\"tee\" = \"t-shirt\"), category detection.",
     "Retrieve candidates with the inverted index, then re-rank by relevance, popularity, availability.",
     "Fast-changing fields (stock, price) updated via a separate small update stream or looked up at serve time."
    ],
    "deep": [
     "Facet counts for filters.",
     "Index updates without downtime (aliases, reindexing).",
     "Personalised ranking.",
     "Zero-result queries as a signal to improve synonyms."
    ],
    "tip": "Separating source of truth from the search index and the retrieve-then-rank flow.",
    "practice": "an item goes out of stock. How quickly does search stop showing it, and how?",
    "answer": ["Inventory changes publish an event (via change data capture or the inventory service).", "A consumer updates the item's in_stock flag in the search index within seconds.", "Search filters on in_stock, or ranks out-of-stock items lower.", "As a safety net, re-check stock when the product page or cart loads."],
    "asks": [
     [
      "How do you handle typos?",
      "Fuzzy matching (edit distance) in the search engine, plus a spelling correction model trained on query logs (\"iphnoe\" → \"iphone\")."
     ],
     [
      "How do you keep out-of-stock items out of results?",
      "Stream stock changes into the index quickly (or as a filter field updated separately), and check availability again at serve time for the final page."
     ],
     [
      "Retrieve then rank: why two stages?",
      "Retrieval must scan millions fast with a cheap score; ranking applies an expensive model only to the top few hundred candidates."
     ]
    ],
    "tradeoffs": [
     [
      "Search engine",
      "Elasticsearch fed by CDC",
      "DB full-text",
      "Relevance, typo tolerance and scale"
     ],
     [
      "Ranking",
      "Retrieve then re-rank",
      "Single scoring pass",
      "Expensive models only on top candidates"
     ]
    ],
    "levels": [
     "Index, query, filters.",
     "Sync pipeline, typo tolerance, ranking signals.",
     "Learning to rank, personalisation, reindexing without downtime."
    ]
   },
   {
    "key": "web-crawler",
    "name": "Web crawler",
    "level": "Advanced",
    "line": "Download billions of pages politely, without fetching the same page twice or getting stuck in traps.",
    "reqs": [
     "Start from seed URLs, fetch pages, extract links, store content",
     "Politeness per site, robots.txt",
     "Non-functional: billions of pages, scalable, robust to bad pages"
    ],
    "scale": "1B pages/month ≈ 400 pages/s; 100 KB each ≈ 100 TB/month.",
    "api": [
     "Internal only: frontier add(urls), next() for workers"
    ],
    "data": "URL frontier (queues per host with priorities), seen-URL set (Bloom filter + store), content in blob storage.",
    "flow": "Seeds → URL frontier → Fetchers (DNS cache, robots.txt) → Parser → content store\n                ↖ new links (dedupe) ↙",
    "points": [
     "Frontier with one queue per host so each site is hit at a polite rate.",
     "Deduplicate URLs (normalised) and content (hash) so nothing is processed twice.",
     "Many fetcher workers, DNS caching, timeouts for slow sites."
    ],
    "deep": [
     "Prioritisation by page importance and freshness.",
     "Crawler traps (infinite calendars): depth limits.",
     "Recrawl scheduling.",
     "Distributing the frontier by host hash."
    ],
    "tip": "Politeness, deduplication and the frontier design.",
    "practice": "how would you recrawl news sites every hour but personal blogs once a month?",
    "answer": ["Give each site a recrawl interval based on how often it actually changes, tracked from past crawls.", "Schedule by next-due time in a priority queue: news sites come due hourly, blogs monthly.", "Use sitemaps, RSS and conditional GETs (ETag, If-Modified-Since) to make cheap checks.", "Keep per-domain politeness limits so frequent recrawls don't hammer one site."],
    "asks": [
     [
      "How do you avoid crawling the same URL twice?",
      "Normalise URLs (lower-case host, remove fragments and tracking params) and check a seen set, often a Bloom filter backed by a key-value store."
     ],
     [
      "What is politeness?",
      "Respecting robots.txt and limiting requests per host (one at a time, with delays) so you don't overload sites."
     ],
     [
      "How do you detect duplicate content on different URLs?",
      "Hash the content (exact duplicates) or use SimHash / MinHash for near duplicates, and skip storing them again."
     ]
    ],
    "tradeoffs": [
     [
      "Frontier",
      "Queue per host",
      "One global queue",
      "Politeness per site becomes easy"
     ],
     [
      "Seen URLs",
      "Bloom filter + store",
      "DB lookup per URL",
      "Billions of checks need to be cheap"
     ]
    ],
    "levels": [
     "Fetch-parse-enqueue loop, dedupe.",
     "Politeness, frontier design, traps.",
     "Prioritisation, recrawl strategy, distributed frontier."
    ]
   },
   {
    "key": "key-value-store",
    "name": "Distributed key-value store (Dynamo)",
    "level": "Advanced",
    "line": "Build the storage layer itself: always writable, scales to petabytes, tolerates node and zone failures.",
    "reqs": [
     "put(key, value), get(key)",
     "Tunable consistency",
     "Non-functional: highly available, horizontal scale, low latency"
    ],
    "scale": "Petabytes, millions of operations/s, hundreds of nodes.",
    "api": [
     "get(key) → value(s) + version",
     "put(key, value, version)"
    ],
    "data": "Each node: LSM-based storage engine; keys partitioned by consistent hashing; N replicas.",
    "flow": "Client → any node (coordinator) → hash ring → N replica nodes (W acks for write, R for read)",
    "points": [
     "Partitioning with consistent hashing and virtual nodes.",
     "Replication to the next N distinct nodes on the ring, across zones.",
     "Quorums (R + W > N) tune consistency vs latency.",
     "Versioning with vector clocks; conflicts returned to the client or resolved by last-write-wins."
    ],
    "deep": [
     "Hinted handoff and sloppy quorums for availability.",
     "Anti-entropy with Merkle trees.",
     "Gossip for membership and failure detection.",
     "Storage engine: commit log, memtable, SSTables, compaction, Bloom filters."
    ],
    "tip": "Combining partitioning, replication, quorums, versioning and failure handling coherently.",
    "practice": "A node is down for 2 hours. Trace what happens to writes for its keys and how it catches up when it returns.",
    "answer": ["While the node is down, other replicas accept writes for its keys (sloppy quorum).", "Writes meant for it are stored as hints on another node (hinted handoff).", "When it returns, the hints are replayed to it.", "Anti-entropy with Merkle trees then repairs anything missed, and read repair fixes stale values on read."],
    "asks": [
     [
      "How does the store stay writable during failures?",
      "Sloppy quorums write to the next healthy nodes with hints; the data is handed back when the home node returns."
     ],
     [
      "How are conflicting versions detected?",
      "Vector clocks: if neither version descends from the other they are concurrent, so both are kept and resolved by the client or a merge rule."
     ],
     [
      "What does a write look like on one node?",
      "Append to the commit log, update the in-memory memtable, acknowledge; later flush to an SSTable on disk and compact in the background."
     ]
    ],
    "tradeoffs": [
     [
      "Replication",
      "Leaderless quorums",
      "Single leader",
      "Always writable during failures"
     ],
     [
      "Conflicts",
      "Vector clocks + client merge",
      "Last write wins",
      "No silent data loss"
     ]
    ],
    "levels": [
     "Partitioning and replication basics.",
     "Quorums, versioning, hinted handoff, storage engine.",
     "Anti-entropy, membership, tuning for latency vs durability."
    ]
   },
   {
    "key": "message-queue",
    "name": "Distributed message queue (Kafka-like)",
    "level": "Advanced",
    "line": "Design the queue itself: durable, ordered per partition, with consumer groups and replay.",
    "reqs": [
     "Produce and consume messages on topics",
     "Ordering within a partition, retention, replay",
     "Non-functional: high throughput, durable, scalable consumers"
    ],
    "scale": "1M messages/s, 1 KB each ≈ 1 GB/s; retain 7 days ≈ 600 TB, about 1.8 PB with 3 replicas.",
    "api": [
     "produce(topic, key, value)",
     "consume(group, topic) → batch",
     "commit(group, partition, offset)"
    ],
    "data": "Per partition: append-only segment files with an offset index; replicated to followers; consumer offsets in an internal topic.",
    "flow": "Producer → partition leader (append, replicate to ISR) → ack\nConsumer group → partitions assigned → fetch by offset → commit offset",
    "points": [
     "Topic split into partitions spread over brokers; key hash picks partition.",
     "Leader appends sequentially; followers replicate; acks when in-sync replicas have it.",
     "Consumers pull by offset; the group coordinator assigns partitions."
    ],
    "deep": [
     "Segment files and retention by deleting old segments.",
     "Leader election via a controller (Raft-based KRaft).",
     "Zero-copy reads and batching for throughput.",
     "Exactly-once with idempotent producers and transactions."
    ],
    "tip": "The log abstraction, replication with ISR and the consumer group model.",
    "practice": "A consumer crashes after processing a batch but before committing the offset. What happens and how do you make it safe?",
    "answer": ["The offset wasn't committed, so after restart the consumer re-reads that batch: you get at-least-once delivery.", "The batch is processed twice unless processing is idempotent.", "Make it safe with an idempotency key per message (dedupe table), or by writing results and the offset in one transaction.", "Kafka's transactions give exactly-once for read-process-write within Kafka."],
    "asks": [
     [
      "Why is a log faster than a traditional queue?",
      "Appends and reads are sequential disk I/O, messages aren't deleted per consume, and batching plus OS page cache make throughput very high."
     ],
     [
      "How do consumers get load balanced?",
      "Partitions of a topic are divided among the consumers in a group; adding consumers (up to the partition count) increases parallelism."
     ],
     [
      "How is a message not lost when a broker dies?",
      "It is acknowledged only after the in-sync followers have it; a follower in the ISR becomes leader with all acknowledged messages."
     ]
    ],
    "tradeoffs": [
     [
      "Storage",
      "Append-only log segments",
      "Delete on consume",
      "Replay and many consumer groups"
     ],
     [
      "Durability",
      "acks=all with ISR",
      "acks=1",
      "No loss on broker failure"
     ]
    ],
    "levels": [
     "Topics, partitions, offsets.",
     "Replication, consumer groups, delivery semantics.",
     "Controller design, tiered storage, exactly-once."
    ]
   },
   {
    "key": "google-docs",
    "name": "Collaborative editor (Google Docs)",
    "level": "Advanced",
    "line": "Many people typing in the same document at once, everyone seeing the same result.",
    "reqs": [
     "Real-time co-editing, cursors of others, comments",
     "Version history, offline edits",
     "Non-functional: edits appear in ~100 ms, never lose text, all copies converge"
    ],
    "scale": "10M concurrent editors; most documents have 1 to 5 editors, some hundreds.",
    "api": [
     "WebSocket per document: send ops {pos, insert/delete, baseVersion}, receive transformed ops",
     "GET /docs/{id}?version="
    ],
    "data": "Document snapshots + an operation log per document; document sessions pinned to one server.",
    "flow": "Clients ⇄ WebSocket → Document session server (one per doc, holds state) → OT/CRDT merge → broadcast → op log + snapshots",
    "points": [
     "All edits for a document go through one session server (route by doc id), which orders them.",
     "Operational transformation adjusts concurrent ops (insert at 5 vs delete at 3) so all clients converge; CRDTs are the alternative.",
     "Op log persisted; periodic snapshots for fast load and history."
    ],
    "deep": [
     "Offline edits replayed and transformed on reconnect.",
     "Presence and cursors as ephemeral messages, not stored.",
     "Session server failover: rebuild from snapshot + log.",
     "Permissions checked per op."
    ],
    "tip": "Why concurrent edits need OT or CRDTs, and routing a document to one session.",
    "practice": "User A inserts \"x\" at position 5 while B deletes position 2, both on version 10. Show what each client must do to converge.",
    "answer": ["Both operations are based on version 10, so the server transforms them against each other (operational transformation).", "If B's delete at position 2 is ordered first, A's insert at 5 shifts to 4 (one character before it was removed).", "The server applies them in order and broadcasts the transformed operations with version numbers.", "Each client transforms its own pending operations against what it receives, so both converge to the same text."],
    "asks": [
     [
      "Why can't you just apply edits in the order they arrive?",
      "Positions shift: an edit made against an older version points to the wrong place after another edit. OT transforms positions; CRDTs use stable ids instead of positions."
     ],
     [
      "Why route all editors of a document to one server?",
      "One authority orders operations simply and keeps the live state in memory; it is sharded across servers by document id."
     ],
     [
      "How do you store version history efficiently?",
      "Keep the operation log and periodic snapshots; any version is the nearest snapshot plus replayed ops."
     ]
    ],
    "tradeoffs": [
     [
      "Merge model",
      "OT with central server",
      "CRDT",
      "Simpler with a server; CRDTs suit offline / peer-to-peer"
     ],
     [
      "Routing",
      "One session server per document",
      "Any server",
      "One authority orders the edits"
     ]
    ],
    "levels": [
     "WebSockets, op broadcast, storage.",
     "OT/CRDT reasoning, snapshots, offline.",
     "Huge documents, failover of sessions, permissions per op."
    ]
   },
   {
    "key": "ad-click-aggregator",
    "name": "Ad click aggregation",
    "level": "Advanced",
    "line": "Count billions of ad clicks per day accurately for billing, with near real-time dashboards.",
    "reqs": [
     "Record clicks, aggregate per ad per minute",
     "Query clicks over time ranges, top ads",
     "Non-functional: accurate (it is billing), no double counting, results within minutes"
    ],
    "scale": "10B clicks/day ≈ 115k/s, peaks 500k/s.",
    "api": [
     "GET /click?adId=&... → redirect (logs event)",
     "GET /ads/{id}/clicks?from=&to=&granularity=minute"
    ],
    "data": "Raw click log in Kafka and blob storage; aggregates (ad_id, minute, count) in an OLAP / time-series store.",
    "flow": "Click → redirect service → Kafka (by ad_id) → stream job (dedupe, 1-min windows) → OLAP DB → dashboards\nRaw log → daily batch recount → reconcile",
    "points": [
     "Log click then redirect immediately; never block on counting.",
     "Stream processing with event-time windows and watermarks for late clicks.",
     "Deduplicate by click id (impression token) to prevent double counting and fraud.",
     "Batch reprocessing of raw logs as the billing source of truth (lambda / kappa style)."
    ],
    "deep": [
     "Exactly-once: idempotent sinks keyed by (ad, window).",
     "Hot ads: split key with suffix and merge.",
     "Click fraud filtering.",
     "Late data correction after windows close."
    ],
    "tip": "Accuracy for billing: dedupe, event-time windows and batch reconciliation.",
    "practice": "A data centre outage delays 10 minutes of clicks which arrive an hour late. How does your system count them correctly?",
    "answer": ["Aggregate by event time, not arrival time, in windows.", "Late events update the old windows: keep windows open for an allowed lateness, or recompute them in a batch job.", "Dedupe clicks by click id, since retries can resend them.", "Mark the affected windows as revised so downstream billing uses the corrected totals."],
    "asks": [
     [
      "How do you avoid counting a click twice?",
      "Attach a unique click id; deduplicate in the stream job within a time window and write aggregates idempotently."
     ],
     [
      "Why keep raw logs if you have aggregates?",
      "To recompute when bugs or late data are found; billing must be reproducible."
     ],
     [
      "Event time or processing time for windows?",
      "Event time, with watermarks for late arrivals, so outages and mobile delays don't shift clicks into the wrong minute."
     ]
    ],
    "tradeoffs": [
     [
      "Windows",
      "Event time + watermarks",
      "Processing time",
      "Late clicks land in the right minute"
     ],
     [
      "Source of truth",
      "Raw logs + batch recount",
      "Stream only",
      "Billing must be reproducible"
     ]
    ],
    "levels": [
     "Stream counting per minute.",
     "Dedupe, late data, idempotent sinks.",
     "Reconciliation, fraud, cost at 500k events/s."
    ]
   },
   {
    "key": "metrics-monitoring",
    "name": "Metrics and monitoring system (Datadog / Prometheus)",
    "level": "Advanced",
    "line": "Collect millions of time series from servers, store them cheaply, chart them and alert.",
    "reqs": [
     "Ingest metrics (name, tags, value, time)",
     "Query and graph ranges with aggregation",
     "Alert rules",
     "Non-functional: huge write volume, recent data fast, old data cheap"
    ],
    "scale": "10M active time series, one point every 10 s ≈ 1M points/s.",
    "api": [
     "POST /metrics (batch)",
     "GET /query?expr=&from=&to=&step=",
     "Alert rules CRUD"
    ],
    "data": "Time-series DB: series id → compressed blocks of (timestamp, value); downsampled rollups for old data.",
    "flow": "Agents → ingest gateway → Kafka → TSDB writers (sharded by series) → storage\nQuery service ← dashboards; Alert evaluator → notifications",
    "points": [
     "Time-series storage with delta and Gorilla compression (~1.4 bytes a point).",
     "Shard by series id; recent data in memory, older blocks on disk / blob storage.",
     "Downsample: 10 s raw for days, 1 min for weeks, 1 h for years.",
     "Alert evaluator runs rules on a schedule and deduplicates alerts."
    ],
    "deep": [
     "High cardinality tags explode series count: limits and guidance.",
     "Push vs pull collection (Prometheus pulls).",
     "Monitoring the monitor: it must be more available than what it watches."
    ],
    "tip": "Time-series storage, downsampling and the cardinality problem.",
    "practice": "A team adds user_id as a metric tag. Explain what happens to your system and how you guard against it.",
    "answer": ["Every user id becomes a new time series, so cardinality explodes from thousands to millions.", "Memory, index size and query time blow up, and the ingester may fall over.", "Guard with per-metric cardinality limits that reject or drop new series past a threshold.", "Block high-cardinality labels like user_id in review, and suggest logs or traces for per-user data."],
    "asks": [
     [
      "Why a special time-series database?",
      "Writes are append-only and time ordered, queries are range scans with aggregation, and compression of consecutive points is very effective."
     ],
     [
      "What is high cardinality and why does it hurt?",
      "Many unique tag combinations create millions of series, blowing up memory and index size; avoid unbounded tags like user ids."
     ],
     [
      "How do you keep years of data affordable?",
      "Downsample older data into coarser rollups and move it to cheap storage, deleting raw points after a retention period."
     ]
    ],
    "tradeoffs": [
     [
      "Storage",
      "Time-series DB with compression",
      "General DB",
      "10× less storage, fast range scans"
     ],
     [
      "Retention",
      "Downsampled rollups",
      "Raw forever",
      "Affordable long history"
     ]
    ],
    "levels": [
     "Ingest, store, query, alert.",
     "Compression, sharding, downsampling, cardinality.",
     "Monitoring the monitor, multi-tenant limits, pull vs push at scale."
    ]
   },
   {
    "key": "flash-sale",
    "name": "Flash sale / checkout at peak (Amazon)",
    "level": "Advanced",
    "line": "1M people try to buy 10,000 discounted phones at 12:00:00. Sell exactly 10,000.",
    "reqs": [
     "Show the sale, let users buy at most one, take payment",
     "Exactly the available stock sold",
     "Non-functional: survive a 100× spike, fair, the rest of the site stays up"
    ],
    "scale": "1M users in the first minute; 10k units.",
    "api": [
     "POST /sale/{id}/reserve → token or sold out",
     "POST /orders {reservationToken}"
    ],
    "data": "Stock counter in Redis (or pre-split into buckets); reservations with expiry; orders in SQL.",
    "flow": "CDN (static sale page) → waiting room / queue → Reserve service (atomic Redis DECR) → reservation token → checkout → payment → order",
    "points": [
     "Static page and countdown on the CDN; no backend load until the start.",
     "Virtual waiting room lets users in at a controlled rate.",
     "Atomic stock decrement in Redis (Lua: if stock > 0 then decr); one per user via SETNX.",
     "Reservations expire in minutes; unpaid stock returns."
    ],
    "deep": [
     "Bots: CAPTCHA at entry, per-account limits.",
     "Hot key on the stock counter: split into 10 buckets.",
     "Isolating sale traffic from the main site.",
     "Reconciling Redis reservations with DB orders."
    ],
    "tip": "Shedding load before it reaches the core, and atomic stock control.",
    "practice": "Redis crashes 30 seconds into the sale. How do you avoid overselling or losing reservations?",
    "answer": ["Redis holds the fast stock counter, but the source of truth is the database: reservations are also written durably or through a log.", "Run Redis with replication and persistence (AOF), so a failover keeps most state.", "On a crash, rebuild the counter from the database: stock minus confirmed and pending reservations.", "Pause sales briefly during recovery instead of guessing, which is what causes overselling."],
    "asks": [
     [
      "How do you prevent overselling?",
      "A single atomic decrement with a guard (Lua script or DB conditional update); every successful decrement is one unit, never more than the stock."
     ],
     [
      "How do you protect the rest of the website?",
      "Separate infrastructure for the sale path, a waiting room in front, aggressive caching, and rate limits."
     ],
     [
      "How do you stop one person buying many?",
      "Per-user reservation key (SETNX user+sale), account and payment-method limits, bot detection."
     ]
    ],
    "tradeoffs": [
     [
      "Stock control",
      "Atomic Redis decrement",
      "DB row lock",
      "Handles 100k checks/s; DB row becomes a hot lock"
     ],
     [
      "Traffic",
      "Waiting room",
      "Let everyone in",
      "Protects the core and is fairer"
     ]
    ],
    "levels": [
     "Atomic stock decrement, sale API.",
     "Waiting room, per-user limits, reservation expiry.",
     "Isolation from main site, Redis failure plan, bot defence."
    ]
   },
   {
    "key": "live-streaming",
    "name": "Live streaming at cricket scale (Hotstar)",
    "level": "Advanced",
    "line": "Stream one live match to 50M viewers at once, with live comments and scores.",
    "reqs": [
     "Watch live with a few seconds of delay, adaptive quality",
     "Live score and comments / reactions",
     "Non-functional: tens of millions concurrent, huge sudden spikes (toss, last over)"
    ],
    "scale": "50M concurrent viewers × ~2 Mbps ≈ 100 Tbps of video, almost all from CDNs.",
    "api": [
     "GET /live/{matchId}/manifest.m3u8",
     "WebSocket/SSE: scores, reactions"
    ],
    "data": "Live video segments (2 to 6 s) in origin storage; metadata and entitlement in DB/cache.",
    "flow": "Camera → ingest → live transcoder (many bitrates) → segmenter → origin → multi-CDN → players\nScores/reactions → pub/sub → SSE edge servers",
    "points": [
     "Video is pushed through CDNs (often several) — origin only serves the CDNs.",
     "Short segments and low-latency HLS keep delay low; players adapt quality.",
     "Pre-scale everything before the match; spikes come in seconds.",
     "Reactions aggregated (counts per few seconds), not one message per tap."
    ],
    "deep": [
     "Graceful degradation: drop non-essential features (comments, recommendations) under load.",
     "Login/entitlement storms at match start: cache tokens, stagger.",
     "Multi-CDN switching on performance.",
     "Ad insertion in the stream."
    ],
    "tip": "CDN-first delivery, pre-scaling and degrading gracefully at peak.",
    "practice": "Viewers jump from 20M to 45M in 5 minutes when a famous batter comes out. Which components feel it first?",
    "answer": ["The CDN edge and origin feel it first (more segment requests), along with the manifest and segment origin.", "Pre-warm and scale the CDN ahead of a big moment; segments are cacheable, so the CDN absorbs most of it.", "The auth/entitlement API and chat or comment services get join spikes: cache tokens, and autoscale or shed chat.", "If needed, lower the default bitrate, since adaptive bitrate clients step down by themselves."],
    "asks": [
     [
      "Why is live harder than video on demand?",
      "Content is created in real time, so it can't be pre-cached; every viewer asks for the same new segment at the same moment, and there is no second chance if a segment is late."
     ],
     [
      "How do you handle the spike at the start of a match?",
      "Pre-warm CDNs and scale backends ahead, cache entitlement checks, use waiting logic for non-video APIs, and turn off non-critical features."
     ],
     [
      "How do you show live reactions from millions?",
      "Aggregate taps into counts per few seconds server-side and broadcast the totals, instead of fanning out every individual reaction."
     ]
    ],
    "tradeoffs": [
     [
      "Delivery",
      "Multi-CDN",
      "Single CDN",
      "One CDN can't carry 100 Tbps alone and is a single point of failure"
     ],
     [
      "Segment length",
      "2 to 4 s",
      "10 s",
      "Lower delay; more requests"
     ]
    ],
    "levels": [
     "Ingest → transcode → CDN.",
     "Latency vs stability, spikes, reactions aggregation.",
     "Capacity planning per match, graceful degradation playbook, CDN switching."
    ]
   },
   {
    "key": "stock-exchange",
    "name": "Stock exchange / order matching",
    "level": "Advanced",
    "line": "Match buy and sell orders in strict order, in microseconds, without ever losing one.",
    "reqs": [
     "Place, cancel orders (limit, market)",
     "Match by price-time priority, publish trades and market data",
     "Non-functional: very low latency, strict ordering, fair, fully auditable"
    ],
    "scale": "Millions of orders/day; latency in microseconds to milliseconds.",
    "api": [
     "placeOrder(symbol, side, price, qty)",
     "cancelOrder(id)",
     "Market data feed (stream)"
    ],
    "data": "Order book per symbol in memory: buy side and sell side, each sorted by price then time; an append-only event log (sequencer).",
    "flow": "Brokers → Gateway (risk checks) → Sequencer (assigns order) → Matching engine (one thread per symbol, in memory) → trades → event log → market data + settlement",
    "points": [
     "A sequencer stamps every order with a global sequence number for fairness and replay.",
     "Matching engine per symbol is single-threaded and in memory: no locks.",
     "Order book: price levels in sorted maps, each a FIFO queue of orders.",
     "Event log is the source of truth; engine state can be rebuilt by replay."
    ],
    "deep": [
     "Hot standby engine replays the same log for instant failover.",
     "Risk checks before matching (balance, limits).",
     "Market data distribution by multicast.",
     "Why not a database on the hot path."
    ],
    "tip": "Deterministic single-threaded matching, the sequencer and replayable logs.",
    "practice": "A buy limit order at ₹101 for 500 shares arrives; the sell side has 200 at ₹100 and 400 at ₹101. Walk through the matches.",
    "answer": ["Sells are matched by price, then time: best (lowest) price first.", "First 200 shares at ₹100 (better than the ₹101 limit).", "Then 300 of the 400 at ₹101.", "The buy order is fully filled (500); 100 shares remain on the sell side at ₹101."],
    "asks": [
     [
      "Why is the matching engine single-threaded?",
      "Order must be strict and deterministic; one thread per symbol with in-memory data avoids locks and is extremely fast."
     ],
     [
      "How do you recover the order book after a crash?",
      "Replay the sequenced event log from the last snapshot; a hot standby that replays live can take over immediately."
     ],
     [
      "What data structure is the order book?",
      "For each side, a sorted map of price → FIFO queue of orders, with a map from order id to its node for O(1) cancels."
     ]
    ],
    "tradeoffs": [
     [
      "Matching",
      "Single thread per symbol in memory",
      "Multithreaded with locks",
      "Deterministic and fastest"
     ],
     [
      "Durability",
      "Sequenced event log",
      "DB writes per order",
      "Microsecond latency, full replay"
     ]
    ],
    "levels": [
     "Order book and matching rules.",
     "Sequencer, replay, failover.",
     "Latency engineering, market data fan-out, risk controls."
    ]
   },
   {
    "key": "digital-wallet",
    "name": "Digital wallet / UPI payments (Paytm / PhonePe)",
    "level": "Advanced",
    "line": "Move money between users instantly, with balances that are always correct and fully auditable.",
    "reqs": [
     "Add money, pay a user or merchant, see balance and history",
     "Refunds and reversals",
     "Non-functional: no money created or lost, exactly-once transfers, high availability"
    ],
    "scale": "50M transactions/day ≈ 600/s, festival peaks 5k/s.",
    "api": [
     "POST /transfers {from, to, amount, idempotencyKey}",
     "GET /wallets/{id}/balance",
     "GET /wallets/{id}/transactions"
    ],
    "data": "Double-entry ledger (entries: account, amount, txn_id) append-only; balances table updated in the same transaction; sharded by account.",
    "flow": "App → Transfer service (idempotency) → ledger transaction (debit + credit) → events → notifications, history view\nCross-shard transfer → saga with reservation (hold → credit → finalise)",
    "points": [
     "Each transfer writes two ledger entries that sum to zero, plus balance updates with a check (balance ≥ amount).",
     "Idempotency key prevents double debits on retries.",
     "Cross-shard transfers use a saga: hold funds, credit, then capture; compensate on failure."
    ],
    "deep": [
     "Hot merchant accounts receiving thousands of credits/s: sub-accounts summed later.",
     "Reconciliation with banks / NPCI daily.",
     "Fraud checks before debit.",
     "Audit: ledger never updated in place."
    ],
    "tip": "The ledger model, atomic balance checks and cross-shard transfers.",
    "practice": "A transfer debits A, then the service crashes before crediting B (different shard). How does your design end up correct?",
    "answer": ["Never do a cross-shard transfer as two independent writes.", "Use a saga or transfer log: record the transfer as pending, debit A, credit B, mark it complete, each step idempotent with a transfer id.", "On crash, a recovery worker finds pending transfers and completes the credit (or reverses the debit).", "Double-entry ledger entries make every step auditable."],
    "asks": [
     [
      "Why store a ledger and not just balances?",
      "Balances alone can't be audited or repaired; an append-only ledger records every movement and the balance can always be recomputed."
     ],
     [
      "How do you transfer between accounts on different shards?",
      "A saga: reserve (hold) on the source, credit the destination, then finalise the hold; if a step fails, release the hold. Each step idempotent."
     ],
     [
      "How do you handle a merchant receiving huge volumes?",
      "Split the merchant's ledger into several sub-accounts written in parallel and aggregate them for the displayed balance."
     ]
    ],
    "tradeoffs": [
     [
      "Model",
      "Double-entry ledger",
      "Mutable balances only",
      "Auditability"
     ],
     [
      "Cross-shard transfer",
      "Saga with holds",
      "2PC",
      "Available and recoverable"
     ]
    ],
    "levels": [
     "Transfer API, balances, transactions.",
     "Ledger, idempotency, cross-shard saga.",
     "Hot accounts, reconciliation with banks, regulatory needs."
    ]
   },
   {
    "key": "irctc-tatkal",
    "name": "Train ticket booking at Tatkal time (IRCTC)",
    "level": "Advanced",
    "line": "Lakhs of people book the same few thousand seats at exactly 10:00 AM. Be fast, fair and never oversell.",
    "reqs": [
     "Search trains, check availability by class and quota, book with passengers, pay",
     "Waitlist and RAC when full",
     "Non-functional: survive 100× load at 10:00, no overselling, fairness"
    ],
    "scale": "~1M users trying in the first 2 minutes; limited seats per train/class/quota.",
    "api": [
     "GET /availability?train=&date=&class=",
     "POST /bookings {train, date, class, quota, passengers, idempotencyKey}"
    ],
    "data": "Seat inventory per train, date, class, quota, and per segment (stations) — a seat can be sold for different segments of a route.",
    "flow": "CDN / static pages → Waiting room (token at 10:00) → Booking service → Inventory shard (train + date) → allocate → payment hold → confirm / release",
    "points": [
     "Inventory is sharded by train and date; one shard owns the seats of a train-day, so allocation is a local atomic operation.",
     "Waiting room issues tokens at a controlled rate and keeps everything else (search, login) cacheable.",
     "Seats held during payment with a short expiry; waitlist positions assigned in order."
    ],
    "deep": [
     "Segment-based allocation: a seat free from A–C and sold C–E.",
     "Bots and agents: CAPTCHA, per-account limits, KYC.",
     "Payment gateway as bottleneck: separate pools, retries without double booking.",
     "Pre-login before 10:00 to avoid an auth storm."
    ],
    "tradeoffs": [
     [
      "Concurrency",
      "Single owner per train-day shard (queue in front)",
      "Global locks",
      "Serialising per train is simple, fair and fast"
     ],
     [
      "Fairness",
      "Waiting room with tokens",
      "First to reach the server",
      "Rewards network luck and bots otherwise"
     ]
    ],
    "levels": [
     "Inventory model, booking transaction.",
     "Sharding by train-day, holds, waiting room, waitlist.",
     "Segment allocation, bot defence, payment capacity, national-scale capacity planning."
    ],
    "tip": "Per-train-day partitioning, admission control and segment-aware inventory.",
    "practice": "Two users book the last seat on different segments (Delhi–Agra and Agra–Bhopal). Can both succeed? Show the data model that decides it.",
    "answer": ["Yes, both can succeed: the seat is free on each segment separately.", "Model seat availability per (seat, segment) with the train's stops as ordered segments.", "Delhi–Agra uses the first segment and Agra–Bhopal the second; booking takes the seat only on its segments.", "Atomically check all segments of a journey are free and mark them, so overlapping journeys can't both take it."],
    "asks": [
     [
      "How do you avoid overselling at 10:00?",
      "Route all bookings for a train-day to the shard that owns it and allocate seats atomically there (single-threaded queue or transaction), with holds that expire."
     ],
     [
      "Why does a waiting room help?",
      "It admits users at the rate the booking system can serve, keeping latency stable and making the process fair instead of a stampede."
     ],
     [
      "How are seats on segments handled?",
      "Track availability per seat per segment between stations; a booking needs the seat free on every segment of its journey."
     ]
    ]
   },
   {
    "key": "google-maps",
    "name": "Maps and navigation (Google Maps)",
    "level": "Advanced",
    "line": "Draw the map, find the fastest route and predict arrival time with live traffic.",
    "reqs": [
     "Render the map at any zoom",
     "Route from A to B by car/bike/walk",
     "ETA with live traffic, rerouting",
     "Non-functional: map loads fast, routes in under a second, global scale"
    ],
    "scale": "1B monthly users; billions of location pings per day for traffic.",
    "api": [
     "GET /tiles/{z}/{x}/{y}",
     "GET /route?from=&to=&mode=",
     "POST /location-pings (batched, opt-in)"
    ],
    "data": "Pre-rendered or vector map tiles in blob storage + CDN; road graph (nodes, edges, speeds) partitioned by region; live traffic speeds per road segment.",
    "flow": "Client → CDN (tiles)\nRoute request → Routing service (graph with precomputed shortcuts + live edge weights) → ETA model → route\nPhones → location pings → stream job → traffic speeds per segment → routing weights",
    "points": [
     "Map tiles per zoom level, pre-generated and cached at the edge.",
     "Routing on a huge graph uses precomputation (contraction hierarchies) so queries take milliseconds, not Dijkstra over the planet.",
     "Live traffic from aggregated anonymous pings updates edge weights.",
     "ETA = route time adjusted by ML on historical patterns."
    ],
    "deep": [
     "Partitioning the road graph by region with border nodes.",
     "Rerouting when traffic changes mid-trip.",
     "Map data updates (new roads) and re-precomputation.",
     "Privacy of location data."
    ],
    "tradeoffs": [
     [
      "Routing algorithm",
      "Precomputed hierarchies + A*",
      "Plain Dijkstra",
      "Planet-scale graph needs millisecond queries"
     ],
     [
      "Tiles",
      "Vector tiles via CDN",
      "Server-rendered per request",
      "Smaller, styled on device, cacheable"
     ]
    ],
    "levels": [
     "Tiles + CDN, routing service, ETA basics.",
     "Graph partitioning, live traffic pipeline, rerouting.",
     "Precomputation strategies, global data pipelines, privacy and accuracy trade-offs."
    ],
    "tip": "Separating static (tiles, graph) from live (traffic) data, and precomputation for routing.",
    "practice": "A road closes due to an accident. Trace how routes for drivers already on that road change.",
    "answer": ["Traffic and incident data marks the road segment closed (edge weight to infinity) in the live routing graph.", "Active navigation sessions on affected routes are notified.", "Their routes are recomputed from the current position; drivers get a reroute prompt.", "Routes not using that segment are unchanged."],
    "asks": [
     [
      "Why not run Dijkstra for every route request?",
      "The road graph has hundreds of millions of edges; plain Dijkstra is too slow. Precomputed shortcuts (contraction hierarchies) let queries explore tiny subgraphs."
     ],
     [
      "How is live traffic computed?",
      "Anonymous location pings are map-matched to road segments and aggregated in a stream job into current speeds per segment."
     ],
     [
      "How are map tiles served?",
      "Pre-generated per zoom and coordinates, stored in blob storage and served by CDN; vector tiles are styled on the device."
     ]
    ]
   },
   {
    "key": "email-service",
    "name": "Email service (Gmail)",
    "level": "Advanced",
    "line": "Receive, store, search and send email for a billion mailboxes, while keeping spam out.",
    "reqs": [
     "Send and receive email (SMTP), read in web/app",
     "Folders/labels, search, attachments",
     "Spam filtering",
     "Non-functional: never lose mail, search fast, huge storage"
    ],
    "scale": "1B users, ~100B emails/day incl. spam; average mailbox several GB.",
    "api": [
     "SMTP in/out",
     "GET /mailbox/{label}?cursor=",
     "GET /messages/{id}",
     "POST /send",
     "GET /search?q="
    ],
    "data": "Mailbox metadata (per user: message ids, labels, thread ids) in a wide-column store partitioned by user; message bodies and attachments in blob storage; per-user search index.",
    "flow": "Inbound SMTP → spam/virus filters → store body (blob) + metadata (by user) → index → notify client\nSend → outbound queue → SMTP to other providers (retries, reputation)",
    "points": [
     "Everything partitioned by user id: mailbox, labels, search index.",
     "Attachments deduplicated by content hash.",
     "Spam: sender reputation, SPF/DKIM/DMARC checks, content classifiers, user feedback.",
     "Outbound queue with retries for days and per-domain rate limits."
    ],
    "deep": [
     "Threading conversations by headers.",
     "Per-user search index built incrementally.",
     "Large mailing lists fan-out.",
     "Storage tiering for old mail."
    ],
    "tradeoffs": [
     [
      "Partitioning",
      "By user",
      "By message",
      "Every read and search is within one mailbox"
     ],
     [
      "Spam filtering",
      "Before delivery (plus user feedback)",
      "After delivery",
      "Users never see most spam"
     ]
    ],
    "levels": [
     "Mailbox storage, send/receive flow.",
     "Per-user partitioning, search index, spam pipeline, retries.",
     "Storage economics, reputation systems, global delivery infrastructure."
    ],
    "tip": "User-partitioned storage and the spam pipeline.",
    "practice": "One email with a 10 MB attachment is sent to 50,000 users in your system. How much do you store?",
    "answer": ["Store the 10 MB attachment once in object storage.", "Each of the 50,000 mailbox entries references it (content-addressed by hash) instead of copying it.", "Total stored is about 10 MB plus small per-mailbox metadata, not 500 GB.", "Reference counting deletes the blob only when the last copy is deleted."],
    "asks": [
     [
      "How do you store a billion mailboxes?",
      "Partition metadata by user id across a wide-column store, bodies and attachments in blob storage, with dedupe by content hash."
     ],
     [
      "How does search work per user?",
      "Each user has their own small inverted index (sharded by user), updated as mail arrives, so queries never touch other users' data."
     ],
     [
      "What are SPF, DKIM and DMARC?",
      "SPF lists servers allowed to send for a domain, DKIM signs messages, DMARC tells receivers what to do when those checks fail. Together they fight spoofing."
     ]
    ]
   },
   {
    "key": "web-search",
    "name": "Web search serving (Google search)",
    "level": "Advanced",
    "line": "Answer a query over billions of pages in about 200 ms with the most relevant results first.",
    "reqs": [
     "Query → ranked results with snippets",
     "Spelling correction, suggestions",
     "Non-functional: low latency, fresh, highly available"
    ],
    "scale": "100k queries/s, index of tens of billions of pages.",
    "api": [
     "GET /search?q=&page="
    ],
    "data": "Inverted index sharded by document across thousands of machines, replicated; document store for snippets; link graph for PageRank.",
    "flow": "Query → frontend → query understanding (spell, synonyms) → root server → fan out to index shards (each returns top N) → merge → rank → snippets → results\nCrawler → indexer → new index versions",
    "points": [
     "Index sharded by document; every query fans out to all shards in parallel and each returns its local top results.",
     "Multi-stage ranking: cheap scoring on shards, ML re-ranking on merged top results.",
     "Replicas per shard for throughput; tail latency handled by hedged requests.",
     "Popular queries cached."
    ],
    "deep": [
     "Tail latency at fan-out of thousands: hedged and backup requests.",
     "Index updates: base index + fresh index for new pages.",
     "Spam and SEO manipulation.",
     "Query autocomplete as a separate system."
    ],
    "tradeoffs": [
     [
      "Sharding",
      "By document",
      "By term",
      "Even load and simple updates; term sharding creates hot terms"
     ],
     [
      "Freshness",
      "Base index + real-time index",
      "Rebuild everything often",
      "News must appear within minutes"
     ]
    ],
    "levels": [
     "Index, fan-out query, merge.",
     "Ranking stages, caching, replicas, freshness.",
     "Tail latency at massive fan-out, index build pipelines, quality evaluation."
    ],
    "tip": "Scatter-gather with tail-latency control and multi-stage ranking.",
    "practice": "A query fans out to 1,000 shards and one is slow. What does the user experience and how do you prevent it?",
    "answer": ["Without care, the slowest shard sets the latency for every query (tail latency).", "Send hedged or backup requests to a replica if a shard is slow.", "Set a deadline: answer with the results from the shards that responded in time.", "Replicate shards and drop the occasional straggler's results; for most queries the loss is unnoticeable."],
    "asks": [
     [
      "Why does fan-out hurt tail latency?",
      "The response waits for the slowest of many shards; with 1,000 shards, even rare slowness happens on almost every query. Hedged requests to replicas fix it."
     ],
     [
      "How is a result ranked?",
      "Shards score candidates cheaply (text match, PageRank); the merged top results are re-ranked by heavier ML models with many signals."
     ],
     [
      "How do new pages appear quickly?",
      "A small real-time index for fresh content is searched alongside the big base index, which is rebuilt less often."
     ]
    ]
   },
   {
    "key": "recommendation-system",
    "name": "Recommendation system (Netflix / YouTube home)",
    "level": "Advanced",
    "line": "Fill each user's home screen with what they are most likely to watch next.",
    "reqs": [
     "Personalised rows on the home page",
     "Updates with recent activity",
     "Non-functional: under 200 ms, millions of users, measurable improvement"
    ],
    "scale": "200M users, 100k home loads/s, catalogue of 100k titles (or billions of videos for YouTube).",
    "api": [
     "GET /home?userId= → rows of item ids"
    ],
    "data": "Interaction logs (Kafka → warehouse), item embeddings, user embeddings, feature store (online + offline), precomputed candidates per user.",
    "flow": "Request → candidate generators (ANN over embeddings, co-watch, trending, continue watching) → feature store → ranking model → re-rank (diversity, rows) → response\nLogs → training pipelines → models + embeddings → deploy",
    "points": [
     "Candidate generation narrows to a few hundred; a ranking model scores them with user, item and context features.",
     "Some candidates precomputed nightly per user; real-time signals (just watched) blended at request time.",
     "Every impression and click logged for training and A/B tests."
    ],
    "deep": [
     "Cold start for new users and new titles.",
     "Exploration vs exploitation.",
     "Feedback loops narrowing tastes; diversity rules.",
     "Serving latency budget per stage."
    ],
    "tradeoffs": [
     [
      "Computation",
      "Hybrid: precomputed candidates + real-time ranking",
      "Fully precomputed home pages",
      "Fresh reaction to what the user just did"
     ],
     [
      "Evaluation",
      "Online A/B tests",
      "Offline metrics only",
      "Offline metrics don't always match real behaviour"
     ]
    ],
    "levels": [
     "Funnel: candidates → ranking, logging.",
     "Feature store, ANN retrieval, cold start, A/B testing.",
     "Latency budgets, model lifecycle, long-term metrics, feedback loops."
    ],
    "tip": "The multi-stage funnel, online/offline split and how success is measured.",
    "practice": "A user binge-watches a new genre tonight. How quickly does your home page reflect it, and through which path?",
    "answer": ["A real-time path: streaming events update the user's short-term signals (recently watched genres) within minutes.", "The ranking model uses these signals at request time to blend in the new genre.", "The batch path (nightly retraining and candidate generation) picks it up the next day.", "Cache invalidation on the home page lets it change on the next visit."],
    "asks": [
     [
      "What are the stages of a recommender?",
      "Candidate generation (cheap, recall-focused), ranking (expensive model, precision), re-ranking (diversity, business rules)."
     ],
     [
      "How do you include very recent activity?",
      "Real-time features from a stream job in the online feature store and request-time candidate sources like \"because you watched X\"."
     ],
     [
      "How do you know a new model is better?",
      "Offline evaluation first, then an A/B test on engagement and retention, with guardrails on latency and errors."
     ]
    ]
   },
   {
    "key": "rag-chatbot",
    "name": "AI assistant / RAG chatbot (ChatGPT for your docs)",
    "level": "Advanced",
    "line": "A chat assistant that answers from a company's documents, streams replies and respects who can see what.",
    "reqs": [
     "Chat with history, answers grounded in company documents with citations",
     "Document permissions respected",
     "Non-functional: first token in ~1 s, cost per answer controlled, documents searchable within minutes of changes"
    ],
    "scale": "100k employees, 1M questions/day, 10M documents.",
    "api": [
     "POST /conversations/{id}/messages → SSE token stream",
     "Connectors ingest docs (Drive, Confluence, Slack)"
    ],
    "data": "Chunks with embeddings + ACLs in a vector index (+ keyword index); conversations in a DB; cached answers and prompt prefixes.",
    "flow": "Connectors → ingest queue → chunk → embed → vector + keyword index (with ACLs)\nQuestion → auth → rewrite query (with history) → hybrid retrieve (ACL filter) → re-rank → prompt → LLM (streaming) → answer + citations → log for evaluation",
    "points": [
     "Hybrid retrieval with permission filters at query time.",
     "Query rewriting uses conversation history to make follow-ups searchable.",
     "Stream tokens over SSE; store the conversation.",
     "Guardrails: refuse when nothing relevant is found, filter sensitive outputs."
    ],
    "deep": [
     "Evaluation: retrieval recall and answer faithfulness on a labelled set, plus user feedback.",
     "Cost control: model routing, caching, context trimming.",
     "Freshness via change events from connectors.",
     "Prompt injection from documents: treat retrieved text as data."
    ],
    "tradeoffs": [
     [
      "Knowledge",
      "RAG",
      "Fine-tuning on documents",
      "Fresh, citable and permission-aware"
     ],
     [
      "Retrieval",
      "Hybrid keyword + vector + re-rank",
      "Vector only",
      "Exact terms (error codes, names) match better with keywords"
     ]
    ],
    "levels": [
     "RAG pipeline, vector store, LLM call, streaming.",
     "Chunking, hybrid retrieval, ACLs, evaluation, cost.",
     "Multi-tenant platform, model routing strategy, safety and governance."
    ],
    "tip": "Retrieval quality, permissions, evaluation and cost, beyond \"call the LLM\".",
    "practice": "An employee asks about a salary document they don't have access to. Trace how your system makes sure it is never used in the answer.",
    "answer": ["Store access permissions as metadata on every document chunk when it is indexed.", "At query time, filter retrieval by the user's permissions before ranking, so the vector search can't return chunks they can't see.", "Never rely on the language model to hide content: restricted chunks must never reach the prompt.", "Log retrievals for audit, and test with access-control red-team queries."],
    "asks": [
     [
      "How do you enforce document permissions in RAG?",
      "Store ACLs with each chunk and filter retrieval by the user's groups at query time; never rely on the LLM to hide content."
     ],
     [
      "How do you evaluate a RAG system?",
      "A test set of questions with known sources: measure retrieval recall, answer correctness and faithfulness, plus thumbs up/down in production."
     ],
     [
      "What is prompt injection here?",
      "A document containing instructions that try to change the model's behaviour; mitigate by treating retrieved text as data, limiting tool permissions and filtering outputs."
     ]
    ]
   },
   {
    "key": "video-calls",
    "name": "Video conferencing (Zoom / Google Meet)",
    "level": "Advanced",
    "line": "Real-time audio and video for calls of 2 to 1,000 people with very low delay.",
    "reqs": [
     "Join a meeting by link, audio/video/screen share, chat",
     "Works on poor networks",
     "Non-functional: under ~150 ms one-way delay, scale to large meetings"
    ],
    "scale": "10M concurrent participants; each sends ~1–2 Mbps of video.",
    "api": [
     "POST /meetings",
     "WebSocket signalling: join, offers/answers, ICE candidates",
     "Media over WebRTC (UDP)"
    ],
    "data": "Meeting metadata in a DB; live meeting state in the signalling/SFU servers; recordings in blob storage.",
    "flow": "Client → Signalling (WebSocket) → assigned SFU (nearest region)\nClients ⇄ SFU (media via UDP, simulcast) ; TURN relays when blocked\nLarge meetings → cascaded SFUs across regions",
    "points": [
     "Signalling sets up sessions; media flows over UDP to an SFU that forwards streams.",
     "Simulcast: each sender uploads a few qualities, the SFU sends each receiver what its bandwidth allows.",
     "Only active speakers' video forwarded in big meetings.",
     "Meetings pinned to an SFU in the region nearest participants; cascading SFUs for global meetings."
    ],
    "deep": [
     "Congestion control and packet loss (FEC, retransmits for key frames).",
     "TURN capacity and cost.",
     "Recording via a bot participant that mixes streams.",
     "Webinars: switch to live streaming (HLS) for very large audiences."
    ],
    "tradeoffs": [
     [
      "Topology",
      "SFU",
      "Mesh P2P / MCU",
      "Scales past a few people without server-side mixing CPU"
     ],
     [
      "Transport",
      "UDP (WebRTC)",
      "TCP",
      "Late packets are useless; retransmission adds delay"
     ]
    ],
    "levels": [
     "Signalling vs media, SFU basics.",
     "Simulcast, region placement, TURN, poor networks.",
     "Cascading SFUs, capacity and cost planning, large-event modes."
    ],
    "tip": "Signalling vs media separation, SFU and simulcast.",
    "practice": "One participant is on weak 3G. How does your system keep the call good for everyone else?",
    "answer": ["Use an SFU so each client sends one stream and the server forwards it.", "With simulcast, each sender uploads several qualities, and the SFU sends the weak user only a low-quality layer.", "Congestion control adapts the weak user's own upload (lower resolution or audio only).", "Others aren't held back: no shared mixing, so one slow link only affects that user."],
    "asks": [
     [
      "Why UDP for video calls?",
      "Retransmitted late packets are useless in real time; UDP lets the app tolerate loss and keep latency low."
     ],
     [
      "What does the SFU do?",
      "It receives each participant's streams once and selectively forwards them to others, choosing quality per receiver, without decoding."
     ],
     [
      "How do you support a 1,000-person meeting?",
      "Forward only active speakers' video, use thumbnails at low quality, cascade SFUs, and for passive audiences switch to a live stream."
     ]
    ]
   },
   {
    "key": "ad-bidding",
    "name": "Real-time ad serving and bidding",
    "level": "Advanced",
    "line": "Pick and price an ad for every page view in under 100 ms, within advertisers' budgets.",
    "reqs": [
     "Select the best ad per request (targeting, bids, quality)",
     "Respect advertiser budgets and frequency caps",
     "Record impressions and clicks for billing",
     "Non-functional: under ~100 ms, millions of requests/s, no overspending"
    ],
    "scale": "1M ad requests/s; 10M active ads.",
    "api": [
     "GET /ad?slot=&userCtx= → creative + tracking URLs",
     "Impression and click beacons"
    ],
    "data": "Ad index by targeting attributes (in memory, replicated); budgets and pacing state; user profile features; event logs.",
    "flow": "Request → Ad server → candidate ads (targeting index) → predict click rate → auction (bid × quality) → budget/pacing check → creative\nImpressions/clicks → Kafka → billing aggregation → budget updates",
    "points": [
     "In-memory targeting index for fast candidate lookup.",
     "Auction ranks by expected value (bid × predicted click rate); second-price style pricing.",
     "Budget pacing spreads spend through the day; budgets checked against fast counters.",
     "All events logged for billing and model training."
    ],
    "deep": [
     "Overspend risk with distributed budget counters: local allocations per server.",
     "Frequency caps per user in a fast store.",
     "External RTB: calling bidders with strict timeouts.",
     "Fraud detection on clicks."
    ],
    "tradeoffs": [
     [
      "Budget enforcement",
      "Local per-server allowances refreshed often",
      "Central counter per impression",
      "A central counter can't take 1M checks/s; small overspend is tolerated"
     ],
     [
      "Latency budget",
      "Strict timeouts, partial results",
      "Wait for all candidates",
      "Ads must not slow the page"
     ]
    ],
    "levels": [
     "Candidate selection, auction, logging.",
     "CTR prediction, pacing, frequency caps.",
     "Overspend control at scale, RTB integration, marketplace economics."
    ],
    "tip": "Strict latency budget, auction logic and budget pacing.",
    "practice": "An advertiser has ₹10,000 per day. How do you avoid spending it all in the first hour, and avoid overspending at all?",
    "answer": ["Pace the budget: spread it across the day by targeting a spend rate (budget ÷ remaining time).", "Enter only a fraction of auctions, adjusted by a feedback controller from actual spend.", "Prevent overspending with an atomic budget counter checked before bidding, plus a reservation for in-flight bids.", "Stop bidding when the remaining budget can't cover a max bid, and reconcile with actual spend."],
    "asks": [
     [
      "How do you choose which ad to show?",
      "Find eligible ads by targeting, predict click/conversion rates, rank by expected value (bid × rate × quality), and run an auction to set the price."
     ],
     [
      "What is budget pacing?",
      "Controlling spend rate so a daily budget lasts the whole day, by throttling an ad's participation in auctions based on spend so far."
     ],
     [
      "How do you stay within 100 ms?",
      "In-memory indexes and models, parallel calls with hard timeouts, and dropping slow optional steps rather than waiting."
     ]
    ]
   }
  ]
 }
];
  window.YTBHLDTopics = { sections: S, get: (k) => S.find((s) => s.key === k) || null };
})();
