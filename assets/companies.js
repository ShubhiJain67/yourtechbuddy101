/* Prepare by company: a DSA, LLD and HLD checklist per company. Used by companies/index.html and the search palette.
   Item strings: "*" prefix = must-do; "Name | hint" shows the hint under the item.
   lld/hld items can point at a mock interview on this site via `practice` (name -> problem slug). */
(function () {
  const LC = (s) => ['LeetCode', 'https://leetcode.com/problems/' + s + '/'];
  const GFG = (s) => ['GFG', 'https://www.geeksforgeeks.org/problems/' + s + '/1'];
  const NC = (s) => ['NeetCode (free)', 'https://neetcode.io/problems/' + s];
  const L = (label, url) => [label, url];

  const AMAZON = {
    key: 'amazon', name: 'Amazon',
    blurb: 'Graphs, trees and sliding window lead the DSA rounds. LLD expects clean classes, the right patterns and a concurrency trap handled. HLD leans on scale, queues and DynamoDB-style storage.',
    tips: [
      'Do every ⭐ before touching anything else. Non-⭐ items are a bonus, not a measure of whether you are on track.',
      'Stuck for more than 25 minutes? Read the solution, write a one-line note on the pattern, and move on.',
      'For LLD, say the concurrency trap out loud before the interviewer asks.',
    ],
    dsa: [
      { group: 'Most asked', sections: [
        { name: 'Asked again and again', items: ['*Number of Islands', '*Rotting Oranges', '*Course Schedule I', '*Course Schedule II', '*Pacific Atlantic Water Flow', '*Cycle detection – undirected (DFS + parent / DSU)', "*Cycle detection – directed (DFS rec stack / Kahn's)", '*Amount of Time for Binary Tree to Be Infected (LC 2385)', '*Diameter of Binary Tree', '*House Robber III'] },
      ] },
      { group: 'Graphs', sections: [
        { name: 'Templates (write from memory)', items: ['*BFS template', '*DFS template (recursive + iterative)', '*DSU (path compression + union by rank)', "*Topo sort (Kahn's + DFS)", '*Dijkstra'] },
        { name: 'Multi-source BFS', items: ['*01 Matrix', 'Walls and Gates', 'As Far from Land as Possible', 'Map of Highest Peak'] },
        { name: 'Grid DFS / BFS', items: ['Max Area of Island', '*Surrounded Regions', 'Number of Enclaves', 'Number of Distinct Islands', 'Word Search'] },
        { name: 'Topological sort', items: ['*Alien Dictionary', 'Find Eventual Safe States', 'Parallel Courses'] },
        { name: 'Shortest paths', items: ['*Shortest Path in Binary Matrix', '*Word Ladder', '*Network Delay Time', '*Path With Minimum Effort', 'Cheapest Flights Within K Stops', '0-1 BFS (concept)'] },
        { name: 'DSU', items: ['*Number of Provinces', '*Redundant Connection', '*Accounts Merge', 'Number of Operations to Make Network Connected', 'Most Stones Removed'] },
        { name: 'More graphs', items: ['Clone Graph', 'Is Graph Bipartite'] },
      ] },
      { group: 'Trees', sections: [
        { name: 'Traversals', items: ['*Inorder / Preorder / Postorder (recursive + iterative)', '*Level Order Traversal', '*Zigzag Level Order'] },
        { name: 'Views', items: ['*Right Side View', 'Left View', '*Top View', 'Bottom View', '*Vertical Order Traversal', 'Boundary Traversal'] },
        { name: 'Infection family (parent map + BFS)', items: ['*All Nodes Distance K', 'Burning Tree'] },
        { name: 'Tree DP', items: ['*Binary Tree Maximum Path Sum', 'Longest Univalue Path', 'Distribute Coins in Binary Tree', 'Binary Tree Cameras (optional)'] },
        { name: 'Tree classics', items: ['*Lowest Common Ancestor', 'Validate BST', '*Serialize / Deserialize Binary Tree', 'Construct Tree from Preorder + Inorder'] },
      ] },
      { group: 'Sliding window & two pointers', sections: [
        { name: 'Sliding window & two pointers', items: ['*Longest Substring Without Repeating Characters', '*Minimum Window Substring', '*Longest Repeating Character Replacement', 'Permutation in String', 'Max Consecutive Ones III', 'Fruit Into Baskets', '*Sliding Window Maximum', '*3Sum', 'Container With Most Water', '*Trapping Rain Water', 'Sort Colors'] },
      ] },
      { group: 'Binary search, heaps & DP', sections: [
        { name: 'Binary search', items: ['*Search in Rotated Sorted Array', 'Find Min in Rotated Sorted Array', '*First and Last Position', 'Find Peak Element', '*Koko Eating Bananas', '*Capacity to Ship Packages', 'Split Array Largest Sum', 'Min Days to Make Bouquets'] },
        { name: 'Priority queues', items: ['*Kth Largest Element', '*Top K Frequent Elements', '*K Closest Points to Origin', '*Merge K Sorted Lists', '*Find Median from Data Stream', 'Task Scheduler', 'Reorganize String', 'Meeting Rooms II'] },
        { name: '1D DP', items: ['Climbing Stairs', '*House Robber I', '*House Robber II', '*Coin Change', '*Word Break', '*Longest Increasing Subsequence', 'Decode Ways', 'Partition Equal Subset Sum'] },
        { name: '2D DP', items: ['*Unique Paths I / II', '*Minimum Path Sum', '*Longest Common Subsequence', '*Edit Distance', 'Longest Palindromic Subsequence', 'Maximal Square'] },
        { name: 'Final revision', items: ['*Re-solve your 5 weakest problems out loud, timed'] },
      ] },
    ],
    lld: [
      { group: 'Low level design', sections: [
        { name: 'Write full code: 45 min timed + 15 min review', items: [
          '*Parking Lot | ParkingLot → Floor → Spot, Vehicle, Ticket, Entry/Exit Gate · trap: two cars, one spot (lock / CAS on the spot)',
          '*Unix find / File Search | FileSearcher walks the tree with iterative DFS · point to make: new filter = new class, no edits (OCP)',
          '*Amazon Locker | LockerLocation → LockerSlot, Package, PickupCode · expiry job → return to sender · trap: two packages, same slot',
          '*Vending Machine | Inventory, Product, Coin enum · refund on cancel · point to make: why State beats if/else on a status field',
        ] },
        { name: 'Sketch only: 15 min each (entities, patterns, concurrency trap; no code)', items: [
          '*Book My Show | City → Theatre → Screen → Show → Seat · seat lock with 5–10 min TTL, confirm on payment · trap: two users, same seat',
          '*Rate Limiter | ConcurrentHashMap<userId, Bucket> · thread-safe refill · reject with 429',
          '*Customer Reviews for Amazon products | Product → Review, Rating, HelpfulVote · running average, no full recompute',
          'Splitwise | User, Group, Expense, BalanceSheet (userId → userId → amount) · simplify debts with min/max heap',
          'Quick Commerce | Cart, Inventory per dark store · reserve stock at checkout · trap: two carts, last unit',
          'Hotel Reservation System | Same core as Book My Show · Hotel → Room (type) · availability by date range · trap: overlapping bookings, same room',
          'IRCTC | Same core as Book My Show · Train → Coach → Seat, availability per route segment · trap: same seat on overlapping segments',
        ] },
      ] },
    ],
    hld: [
      { group: 'High level design', sections: [
        { name: 'Core designs: 45 min each, out loud', items: [
          '*Search Autocomplete | Amazon search box · trie with top-K per prefix, built offline from search logs, served from cache · trap: hot prefixes',
          '*Distributed Rate Limiter | Token bucket in Redis with atomic Lua / INCR + TTL · per user and per API tier · trap: race between nodes',
          '*Notification System | Order updates, OTP, delivery alerts · queue per channel (SQS/Kafka), retries + dead-letter queue · trap: sending twice (idempotency key)',
          '*Payment System | Order → Payment → Ledger · idempotent APIs, double-entry ledger, reconcile with the gateway · trap: retries charging twice',
          '*Distributed Cache / Key-Value Store | DynamoDB-style: consistent hashing, replication, quorum reads/writes · trap: hot keys',
          '*URL Shortener | Base62 IDs, read-heavy, cache in front of the DB · trap: ID collisions across servers',
        ] },
        { name: 'Amazon-flavoured', items: [
          'Real-time Leaderboard | Best-sellers per category · Redis sorted sets, sharded by category',
          'Distributed Job Scheduler | Order timeouts, return-window expiry · time-bucketed queue + workers, at-least-once with idempotent jobs',
          'Web Crawler | Price tracking across sellers · URL frontier, politeness per domain, dedupe with a bloom filter',
          'Metrics Monitoring & Alerting | CloudWatch-like · time-series store, downsampling, alert rules evaluated on a stream',
          'Video Streaming | Prime Video · upload → transcode pipeline, adaptive bitrate, CDN',
          'Cloud File Storage | S3 / Drive · chunked uploads, metadata DB separate from blob storage, dedupe by hash',
        ] },
        { name: 'Concepts to revise (no practice link)', items: [
          '*Consistent hashing + virtual nodes',
          '*CAP, quorum (R + W > N) and eventual consistency',
          '*Queues: SQS vs Kafka, at-least-once delivery, idempotent consumers',
          '*Caching: cache-aside, write-through, TTLs, stampede protection',
          'Sharding and hot partitions',
          'SQL vs NoSQL: when DynamoDB fits and when it doesn\'t',
        ] },
      ] },
    ],
    // mock interviews on this site (problem slugs), by item name. "~" = closest match, not the same problem.
    practice: {
      'Parking Lot': 'parking-lot', 'Vending Machine': 'vending-machine', 'Book My Show': 'bookmyshow', 'Rate Limiter': 'rate-limiter',
      'Splitwise': 'splitwise', 'Quick Commerce': '~shopping-cart', 'Hotel Reservation System': 'hotel-booking', 'IRCTC': '~bookmyshow',
      'Search Autocomplete': 'typeahead', 'Distributed Rate Limiter': 'distributed-rate-limiter', 'Notification System': 'notification-system',
      'Payment System': 'payment-system', 'Distributed Cache / Key-Value Store': 'distributed-cache', 'URL Shortener': 'url-shortener',
      'Real-time Leaderboard': 'leaderboard', 'Distributed Job Scheduler': 'job-scheduler', 'Web Crawler': 'web-crawler',
      'Metrics Monitoring & Alerting': 'metrics-monitoring', 'Video Streaming': 'video-streaming', 'Cloud File Storage': 'cloud-storage',
    },
    // pattern → where in the system → why
    patterns: {
      'Parking Lot': [['Singleton', 'ParkingLot', 'One lot instance shared by every gate (make getInstance thread-safe)'], ['Factory', 'VehicleFactory, ParkingSpotFactory', 'Create Car/Bike/Truck or Compact/Large/EV spot from a type, no scattered new'], ['Strategy', 'SpotAllocationStrategy (NearestFirst, ByFloor)', 'Swap how a spot is picked at entry'], ['Strategy', 'PricingStrategy (Hourly, Flat, Weekend)', 'Swap how the fee is calculated at exit']],
      'Unix find / File Search': [['Composite', 'FileSystemNode → File, Directory (holds children)', 'Treat a file and a folder the same while walking the tree'], ['Specification', 'Filter: SizeFilter, ExtensionFilter, NameFilter + AndFilter / OrFilter / NotFilter', 'Combine search rules; each rule is its own class'], ['Builder', 'SearchQuery.builder().minSize(..).ext(..).build()', 'Build a query with many optional filters cleanly']],
      'Amazon Locker': [['Factory', 'LockerSlotFactory', 'Create Small / Medium / Large slots'], ['Strategy', 'SlotAssignmentStrategy (SmallestFit, NearestLocation)', 'Swap which slot a package gets'], ['State', 'LockerSlot: AVAILABLE → RESERVED → OCCUPIED', 'Block wrong actions, e.g. dropping into an occupied slot'], ['Observer', 'NotificationService subscribed to package events', 'Send OTP on drop-off, reminder before expiry']],
      'Vending Machine': [['Singleton', 'VendingMachine', 'One machine owning inventory and cash'], ['State', 'VendingState: IdleState, HasMoneyState, DispensingState, OutOfStockState', 'Each state decides what insertCoin / select / cancel do'], ['Strategy', 'ChangeStrategy (Greedy)', 'Swap how change is returned']],
      'Book My Show': [['Singleton', 'SeatLockManager', 'One place holding all seat locks'], ['State', 'Booking: PENDING → CONFIRMED / CANCELLED / EXPIRED', 'Only valid lifecycle transitions'], ['Strategy', 'PricingStrategy (weekday, weekend, seat type), PaymentStrategy (UPI, card)', 'Swap pricing and payment method'], ['Observer', 'NotificationService on booking events', 'Ticket confirmation by SMS / email']],
      'Rate Limiter': [['Strategy', 'RateLimitAlgorithm: TokenBucket, SlidingWindowLog, FixedWindow', 'Swap algorithm without touching callers'], ['Factory', 'RateLimiterFactory.create(config)', 'Pick algorithm per API or user tier from config'], ['Singleton', 'RateLimiterRegistry', 'One shared map of per-user buckets']],
      'Customer Reviews for Amazon products': [['Observer', 'RatingAggregator listens to ReviewPublished', 'Update average + count without ReviewService knowing about it'], ['Strategy', 'ReviewSortStrategy (MostHelpful, MostRecent, Rating)', 'Swap sort order on the product page'], ['Chain of Responsibility', 'ModerationHandler: Profanity → Spam → VerifiedPurchase', 'Each check passes or rejects; add checks without edits'], ['State', 'Review: PENDING → APPROVED / REJECTED', 'Controls what is shown or editable']],
      'Splitwise': [['Factory', 'ExpenseFactory.create(type, ..)', 'Build EqualExpense / ExactExpense / PercentExpense'], ['Strategy', 'SplitStrategy: Equal, Exact, Percent', 'How the amount is split + validation that it sums up'], ['Observer', 'Group members on new expense', 'Notify everyone involved']],
      'Quick Commerce': [['Factory', 'PaymentFactory', 'Create UPI / card / COD payment objects'], ['State', 'Order: PLACED → PACKED → OUT_FOR_DELIVERY → DELIVERED / CANCELLED', 'Only valid status transitions'], ['Strategy', 'DarkStoreSelectionStrategy, RiderAssignmentStrategy', 'Swap nearest vs least-loaded logic'], ['Observer', 'Customer app + rider app on order status', 'Live order tracking']],
      'Hotel Reservation System': [['Builder', 'Booking.builder().guest(..).room(..).dates(..).build()', 'Booking has many optional fields'], ['State', 'Booking: RESERVED → CHECKED_IN → CHECKED_OUT / CANCELLED', 'Lifecycle rules'], ['Strategy', 'PricingStrategy (seasonal, weekend), CancellationPolicy (free, partial, none)', 'Swap pricing and refund rules'], ['Observer', 'NotificationService on booking / cancel', 'Confirmation and reminders']],
      'IRCTC': [['Builder', 'Ticket builder with passenger list', 'Many passengers + optional fields per PNR'], ['State', 'Passenger status: WL → RAC → CNF / CANCELLED', 'Valid status moves'], ['Strategy', 'QuotaStrategy (General, Tatkal, Ladies), FareStrategy', 'Swap quota and fare rules'], ['Observer', 'WaitlistManager listens to cancellations', 'Promote the next WL/RAC passenger automatically']],
    },
    premium: ['Walls and Gates', 'Number of Distinct Islands', 'Alien Dictionary', 'Parallel Courses', 'Boundary Traversal', 'Meeting Rooms II'],
    links: {
      'Number of Islands': [LC('number-of-islands')], 'Rotting Oranges': [LC('rotting-oranges')], 'Course Schedule I': [LC('course-schedule')], 'Course Schedule II': [LC('course-schedule-ii')],
      'Pacific Atlantic Water Flow': [LC('pacific-atlantic-water-flow')],
      'Cycle detection – undirected (DFS + parent / DSU)': [GFG('detect-cycle-in-an-undirected-graph')], "Cycle detection – directed (DFS rec stack / Kahn's)": [GFG('detect-cycle-in-a-directed-graph')],
      'Amount of Time for Binary Tree to Be Infected (LC 2385)': [LC('amount-of-time-for-binary-tree-to-be-infected')], 'Diameter of Binary Tree': [LC('diameter-of-binary-tree')], 'House Robber III': [LC('house-robber-iii')],
      '01 Matrix': [LC('01-matrix')], 'Walls and Gates': [LC('walls-and-gates'), NC('islands-and-treasure')], 'As Far from Land as Possible': [LC('as-far-from-land-as-possible')], 'Map of Highest Peak': [LC('map-of-highest-peak')],
      'Max Area of Island': [LC('max-area-of-island')], 'Surrounded Regions': [LC('surrounded-regions')], 'Number of Enclaves': [LC('number-of-enclaves')],
      'Number of Distinct Islands': [LC('number-of-distinct-islands'), GFG('number-of-distinct-islands')], 'Word Search': [LC('word-search')],
      'Alien Dictionary': [LC('alien-dictionary'), NC('foreign-dictionary')], 'Find Eventual Safe States': [LC('find-eventual-safe-states')], 'Parallel Courses': [LC('parallel-courses')],
      'Shortest Path in Binary Matrix': [LC('shortest-path-in-binary-matrix')], 'Word Ladder': [LC('word-ladder')], 'Network Delay Time': [LC('network-delay-time')], 'Path With Minimum Effort': [LC('path-with-minimum-effort')],
      'Cheapest Flights Within K Stops': [LC('cheapest-flights-within-k-stops')], 'Number of Provinces': [LC('number-of-provinces')], 'Redundant Connection': [LC('redundant-connection')], 'Accounts Merge': [LC('accounts-merge')],
      'Number of Operations to Make Network Connected': [LC('number-of-operations-to-make-network-connected')], 'Most Stones Removed': [LC('most-stones-removed-with-same-row-or-column')],
      'Clone Graph': [LC('clone-graph')], 'Is Graph Bipartite': [LC('is-graph-bipartite')],
      'Inorder / Preorder / Postorder (recursive + iterative)': [L('In', 'https://leetcode.com/problems/binary-tree-inorder-traversal/'), L('Pre', 'https://leetcode.com/problems/binary-tree-preorder-traversal/'), L('Post', 'https://leetcode.com/problems/binary-tree-postorder-traversal/')],
      'Level Order Traversal': [LC('binary-tree-level-order-traversal')], 'Zigzag Level Order': [LC('binary-tree-zigzag-level-order-traversal')], 'Right Side View': [LC('binary-tree-right-side-view')],
      'Left View': [GFG('left-view-of-binary-tree')], 'Top View': [GFG('top-view-of-binary-tree')], 'Bottom View': [GFG('bottom-view-of-binary-tree')],
      'Vertical Order Traversal': [LC('vertical-order-traversal-of-a-binary-tree')], 'Boundary Traversal': [LC('boundary-of-binary-tree'), GFG('boundary-traversal-of-binary-tree')],
      'All Nodes Distance K': [LC('all-nodes-distance-k-in-binary-tree')], 'Burning Tree': [GFG('burning-tree')], 'Binary Tree Maximum Path Sum': [LC('binary-tree-maximum-path-sum')],
      'Longest Univalue Path': [LC('longest-univalue-path')], 'Distribute Coins in Binary Tree': [LC('distribute-coins-in-binary-tree')], 'Binary Tree Cameras (optional)': [LC('binary-tree-cameras')],
      'Lowest Common Ancestor': [LC('lowest-common-ancestor-of-a-binary-tree')], 'Validate BST': [LC('validate-binary-search-tree')], 'Serialize / Deserialize Binary Tree': [LC('serialize-and-deserialize-binary-tree')],
      'Construct Tree from Preorder + Inorder': [LC('construct-binary-tree-from-preorder-and-inorder-traversal')],
      'Longest Substring Without Repeating Characters': [LC('longest-substring-without-repeating-characters')], 'Minimum Window Substring': [LC('minimum-window-substring')],
      'Longest Repeating Character Replacement': [LC('longest-repeating-character-replacement')], 'Permutation in String': [LC('permutation-in-string')], 'Max Consecutive Ones III': [LC('max-consecutive-ones-iii')],
      'Fruit Into Baskets': [LC('fruit-into-baskets')], 'Sliding Window Maximum': [LC('sliding-window-maximum')], '3Sum': [LC('3sum')], 'Container With Most Water': [LC('container-with-most-water')],
      'Trapping Rain Water': [LC('trapping-rain-water')], 'Sort Colors': [LC('sort-colors')],
      'Search in Rotated Sorted Array': [LC('search-in-rotated-sorted-array')], 'Find Min in Rotated Sorted Array': [LC('find-minimum-in-rotated-sorted-array')],
      'First and Last Position': [LC('find-first-and-last-position-of-element-in-sorted-array')], 'Find Peak Element': [LC('find-peak-element')], 'Koko Eating Bananas': [LC('koko-eating-bananas')],
      'Capacity to Ship Packages': [LC('capacity-to-ship-packages-within-d-days')], 'Split Array Largest Sum': [LC('split-array-largest-sum')], 'Min Days to Make Bouquets': [LC('minimum-number-of-days-to-make-m-bouquets')],
      'Kth Largest Element': [LC('kth-largest-element-in-an-array')], 'Top K Frequent Elements': [LC('top-k-frequent-elements')], 'K Closest Points to Origin': [LC('k-closest-points-to-origin')],
      'Merge K Sorted Lists': [LC('merge-k-sorted-lists')], 'Find Median from Data Stream': [LC('find-median-from-data-stream')], 'Task Scheduler': [LC('task-scheduler')], 'Reorganize String': [LC('reorganize-string')],
      'Meeting Rooms II': [LC('meeting-rooms-ii'), NC('meeting-schedule-ii')],
      'Climbing Stairs': [LC('climbing-stairs')], 'House Robber I': [LC('house-robber')], 'House Robber II': [LC('house-robber-ii')], 'Coin Change': [LC('coin-change')], 'Word Break': [LC('word-break')],
      'Longest Increasing Subsequence': [LC('longest-increasing-subsequence')], 'Decode Ways': [LC('decode-ways')], 'Partition Equal Subset Sum': [LC('partition-equal-subset-sum')],
      'Unique Paths I / II': [L('I', 'https://leetcode.com/problems/unique-paths/'), L('II', 'https://leetcode.com/problems/unique-paths-ii/')], 'Minimum Path Sum': [LC('minimum-path-sum')],
      'Longest Common Subsequence': [LC('longest-common-subsequence')], 'Edit Distance': [LC('edit-distance')], 'Longest Palindromic Subsequence': [LC('longest-palindromic-subsequence')], 'Maximal Square': [LC('maximal-square')],
    },
    // Leadership principles: one section per principle. "gist" is our own plain-English summary; "look" is what interviewers listen for.
    lp: [
      { group: 'Amazon leadership principles', sections: [
        { key: 'customer-obsession', name: 'Customer Obsession', gist: 'Start from what the customer needs and work backwards, even when it costs you in the short term.', look: 'A real customer (internal or external), how you found out what they needed, and a trade-off you made in their favour.',
          items: ['*Tell me about a time you went above and beyond for a customer.', '*Tell me about a time you had to balance customer needs against business or team needs.', 'Tell me about a time you used customer feedback to change a product or feature.', 'Describe a time a customer was unhappy with your work. What did you do?', "Tell me about a time you said no to a customer request because it was not good for them.", "Tell me about a time you anticipated a customer need before they asked."] },
        { key: 'ownership', name: 'Ownership', gist: 'Act like an owner: think long term, and take on problems even when they are outside your job.', look: 'Something nobody assigned to you, that you picked up and saw through to the end, including the boring parts.',
          items: ['*Tell me about a time you took on something significant outside your area of responsibility.', '*Tell me about a time you made a decision that sacrificed short-term gain for long-term value.', 'Tell me about a time you saw a problem nobody else was fixing. What did you do?', 'Describe a time you had to clean up after a mistake that was not yours.', "Tell me about a time you owned a production incident from start to finish.", "Describe a time you left a project. What did you do to make sure it kept going well?"] },
        { key: 'invent-and-simplify', name: 'Invent and Simplify', gist: 'Look for new ideas everywhere and keep finding ways to make things simpler.', look: 'An idea that was yours, why the old way was worse, and a result you can measure.',
          items: ['*Tell me about the most innovative thing you have built.', '*Tell me about a time you made a complex process or system simpler.', 'Describe a time you found a new way to solve an old problem.', "Tell me about a time you automated something that others were doing by hand.", "Describe a time you removed a feature, step or piece of code to make something better.", "Tell me about an idea of yours that did not work. What did you learn?"] },
        { key: 'are-right-a-lot', name: 'Are Right, A Lot', gist: 'Have good judgement and instincts, seek out different views and work to disprove your own beliefs.', look: 'A judgement call with incomplete data, how you checked yourself, and whether you were right.',
          items: ['*Tell me about a time you made a decision with incomplete data.', '*Tell me about a time you were wrong. What did you learn?', 'Tell me about a time you changed your mind after hearing a different point of view.', "Tell me about a time you had to choose between two good options. How did you decide?", "Describe a decision where your instinct turned out to be right even though others disagreed.", "Tell me about a time you questioned an assumption everyone else took for granted."] },
        { key: 'learn-and-be-curious', name: 'Learn and Be Curious', gist: 'Keep learning and keep getting better; be curious about new possibilities.', look: 'Something you learned on your own initiative and how it changed your work.',
          items: ['*Tell me about a time you had to learn something new quickly to get the job done.', 'Tell me about something you learned recently outside work that made you better at your job.', 'Describe a time your curiosity led you to find a better solution.', "Tell me about a time you asked \"why\" and it changed how your team worked.", "Describe a technology you explored on your own that you later used at work.", "Tell me about a time you learned from someone more junior than you."] },
        { key: 'hire-and-develop', name: 'Hire and Develop the Best', gist: 'Raise the bar with every hire and take developing other people seriously.', look: 'A specific person you helped grow, what you did, and how they are doing now.',
          items: ['*Tell me about a time you mentored someone. What was the outcome?', 'Tell me about a time you gave hard feedback to a teammate.', 'Describe how you helped someone on your team move from struggling to performing well.', "Tell me about a time you helped interview or hire someone. How did you judge them?", "Describe a time you helped a teammate get promoted or take on a bigger role.", "Tell me about a time you delegated something important so someone else could grow."] },
        { key: 'highest-standards', name: 'Insist on the Highest Standards', gist: 'Keep raising the bar; do not let defects travel downstream, and fix problems so they stay fixed.', look: 'A standard you refused to lower, the push-back you got, and what it prevented.',
          items: ['*Tell me about a time you refused to compromise on quality.', '*Tell me about a time you raised the bar for your team.', 'Describe a time you were not satisfied with the status quo. What did you change?', "Tell me about a time you pushed back on shipping something that was not ready.", "Describe a process or check you introduced to stop the same mistake happening again.", "Tell me about a time your standards caused friction with your team. How did you handle it?"] },
        { key: 'think-big', name: 'Think Big', gist: 'Thinking small limits results: set a bold direction and explain it in a way that inspires.', look: 'A vision bigger than the immediate ask, how you got people behind it, and what it led to.',
          items: ['*Tell me about a time you proposed a bold idea that went beyond what was asked.', 'Tell me about your most ambitious project. How did you bring others along?', 'Describe a time you saw a bigger opportunity in a small problem.', "Tell me about a time you turned a one-off fix into something the whole team or company used.", "Describe a long-term plan you created. How far ahead did you think?", "Tell me about a time you challenged your team to aim for a much bigger goal."] },
        { key: 'bias-for-action', name: 'Bias for Action', gist: 'Speed matters. Many decisions can be reversed, so act without endless study, taking calculated risks.', look: 'A moment you moved fast without full information, why the risk was acceptable, and the result.',
          items: ['*Tell me about a time you made a quick decision under time pressure.', '*Tell me about a calculated risk you took. How did it turn out?', 'Describe a time you acted without waiting for approval or more data.', "Tell me about a time you had to choose between waiting for perfect data and moving ahead.", "Describe a time you unblocked your team by taking action yourself.", "Tell me about a time you acted quickly and it went wrong. What did you do next?"] },
        { key: 'frugality', name: 'Frugality', gist: 'Do more with less. Constraints breed resourcefulness and invention.', look: 'A tight budget, team or timeline, and the clever way you still delivered.',
          items: ['*Tell me about a time you delivered with limited resources or budget.', 'Tell me about a time you saved your team or company money or time.', 'Describe a time you had to say no to spending on something.', "Tell me about a time you reused something existing instead of building new.", "Describe a time you reduced infrastructure, tool or cloud costs.", "Tell me about a time a constraint pushed you to a better solution."] },
        { key: 'earn-trust', name: 'Earn Trust', gist: 'Listen carefully, speak openly, treat others with respect and be self-critical even when it is awkward.', look: 'Admitting a mistake or bad news openly, and how you rebuilt or kept trust.',
          items: ['*Tell me about a time you had to deliver bad news to your manager or a stakeholder.', '*Tell me about a mistake you made and how you handled it.', 'Describe a time you built trust with someone who did not trust you at first.', "Tell me about a time you received critical feedback. How did you respond?", "Describe a time you had to work with someone difficult. How did you build the relationship?", "Tell me about a time you gave credit to others for work you were part of."] },
        { key: 'dive-deep', name: 'Dive Deep', gist: 'Work at every level of detail, check the data, and be sceptical when the numbers and the story disagree.', look: 'Digging into data or logs to find a root cause others missed, with the numbers.',
          items: ['*Tell me about a time you dug into data or logs to find the root cause of a problem.', '*Tell me about a time the metrics and the anecdotes did not match. What did you do?', 'Describe the hardest bug you have debugged.', "Tell me about a time you found a problem by looking at details others skipped.", "Describe a time you challenged a number or report that looked wrong.", "Tell me about a time you had to understand a system you had never worked on to fix an issue."] },
        { key: 'backbone', name: 'Have Backbone; Disagree and Commit', gist: 'Challenge decisions you disagree with, respectfully, even when it is uncomfortable; once decided, commit fully.', look: 'A real disagreement, the data you used, how it was decided, and that you committed afterwards.',
          items: ['*Tell me about a time you disagreed with your manager. What happened?', '*Tell me about a time you committed to a decision you disagreed with.', 'Describe a time you pushed back on a senior person using data.', "Tell me about a time you spoke up in a meeting when it was uncomfortable.", "Describe a time you disagreed with a peer or another team. How was it resolved?", "Tell me about a time you were proven wrong after pushing back. What did you do?"] },
        { key: 'deliver-results', name: 'Deliver Results', gist: 'Focus on the inputs that matter and deliver them on time and to a high standard, despite setbacks.', look: 'A hard deadline or big obstacle, what you did when things went wrong, and a measurable outcome.',
          items: ['*Tell me about a time you delivered a project under a tight deadline.', '*Tell me about a time you faced a major setback but still delivered.', 'Describe a time you missed a goal. What did you learn?', "Tell me about a time you had to re-prioritise to hit an important goal.", "Describe the project you are most proud of delivering. What made it hard?", "Tell me about a time you delivered more than what was asked."] },
        { key: 'best-employer', name: "Strive to be Earth's Best Employer", gist: 'Make work safer, more productive and more fulfilling for the people around you.', look: 'Something you did to make your team\'s day-to-day better, and how you knew it worked.',
          items: ['*Tell me about a time you improved the working environment or morale of your team.', 'Tell me about a time you supported a teammate who was struggling.', 'Describe a time you made a process fairer or more inclusive.', "Tell me about a time you helped a new joiner settle in and become productive.", "Describe a time you reduced unnecessary stress, meetings or toil for your team.", "Tell me about a time you recognised and celebrated someone else's work."] },
        { key: 'broad-responsibility', name: 'Success and Scale Bring Broad Responsibility', gist: 'Think about the wider impact of your work on users, communities and the future, and act on it.', look: 'A decision where you weighed impact beyond your team, such as privacy, safety or accessibility.',
          items: ['*Tell me about a time you considered the wider impact of a decision on users or society.', 'Tell me about a time you raised a concern about privacy, security or safety.', 'Describe a time you made something more accessible or reliable for people who depend on it.', "Tell me about a time you thought about how your work could be misused, and acted on it.", "Describe a time you chose a slower or costlier option because it was the right thing for users.", "Tell me about a time you reduced waste or the environmental cost of something you worked on."] },
      ] },
    ],
    // this site's own pages for some DSA items
    site: { 'Sort Colors': 'dsa/?t=sort-012', 'Merge K Sorted Lists': 'dsa/?t=merge-two-sorted-lists', 'Kth Largest Element': 'dsa/?t=quick-sort' },
  };

  const LIST = [AMAZON];
  const TRACKS = [['dsa', 'DSA'], ['lld', 'LLD'], ['hld', 'HLD'], ['lp', 'Leadership principles']];

  /* Flatten one company's track into groups → sections → items with stable ids. */
  function items(co, track) {
    return (co[track] || []).map((g) => ({
      group: g.group,
      sections: g.sections.map((s) => ({
        name: s.name, key: s.key || '', gist: s.gist || '', look: s.look || '',
        items: s.items.map((raw) => {
          const star = raw.startsWith('*'), body = star ? raw.slice(1) : raw;
          const [name, hint] = body.split(' | ');
          const p = (co.practice || {})[name];
          return {
            id: `${track}:${name}`, name, hint: hint || '', star,
            links: (co.links || {})[name] || [], premium: (co.premium || []).includes(name), site: (co.site || {})[name] || null,
            practice: p ? { slug: p.replace(/^~/, ''), closest: p.startsWith('~') } : null,
            patterns: (co.patterns || {})[name] || [],
          };
        }),
      })),
    }));
  }

  window.YTBCompanies = { list: LIST, tracks: TRACKS, get: (k) => LIST.find((c) => c.key === k) || null, items };
})();
