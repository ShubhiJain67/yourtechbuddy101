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
      { group: 'Arrays, hashing & linked lists', sections: [
        { name: 'Hashing & intervals', items: ['*Two Sum', '*Group Anagrams', '*Merge Intervals', 'Product of Array Except Self', 'Subarray Sum Equals K'] },
        { name: 'Linked lists', items: ['*LRU Cache', '*Reverse Linked List', '*Copy List with Random Pointer', 'Reverse Nodes in k-Group', 'Add Two Numbers', 'Linked List Cycle II'] },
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
          'Flash Sale (Prime Day) | Lightning deals · admission queue, stock pre-split into Redis counters, async order creation · trap: overselling the last unit',
          'E-commerce Product Search | amazon.in search · inverted index, ranking with sales and availability, stock and price fresh within a minute',
          'Recommendation System | "Customers also bought" · candidate generation + ranking, precomputed for most users, fallbacks for new ones',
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
      'Parking Lot': 'parking-lot', 'Amazon Locker': 'amazon-locker', 'Unix find / File Search': 'file-system', 'Vending Machine': 'vending-machine', 'Book My Show': 'bookmyshow', 'Rate Limiter': 'rate-limiter',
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
      'Two Sum': [LC('two-sum')], 'Group Anagrams': [LC('group-anagrams')], 'Merge Intervals': [LC('merge-intervals')],
      'Product of Array Except Self': [LC('product-of-array-except-self')], 'Subarray Sum Equals K': [LC('subarray-sum-equals-k')],
      'LRU Cache': [LC('lru-cache')], 'Reverse Linked List': [LC('reverse-linked-list')], 'Copy List with Random Pointer': [LC('copy-list-with-random-pointer')],
      'Reverse Nodes in k-Group': [LC('reverse-nodes-in-k-group')], 'Add Two Numbers': [LC('add-two-numbers')], 'Linked List Cycle II': [LC('linked-list-cycle-ii')],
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
    site: { 'Sort Colors': 'dsa/sort-012/', 'Merge K Sorted Lists': 'dsa/k-way-merge/', 'Kth Largest Element': 'dsa/top-k/' },
  };


  /* ---------- Google: researched Dec 2026 from candidate reports (Glassdoor, LeetCode Discuss, interviewing.io / Exponent guides).
     Loop: phone screen, then 3–4 coding rounds and a Googleyness & Leadership round; system design is its own round from L5,
     light or folded into coding at L3–L4. ---------- */
  const GOOGLE = {
    key: 'google', name: 'Google',
    lpLabel: 'Googleyness & leadership',
    blurb: 'Mostly DSA: three or four coding rounds on arrays, strings, graphs and DP, plus a Googleyness & Leadership round that can sink an otherwise strong loop. System design is a full round from L5; at L3–L4 it is light or folded into coding.',
    tips: [
      'Do every ⭐ first. Arrays, strings, DP, graphs and trees make up most of what is asked, so spend your time there.',
      'You may not get to run your code. Write it cleanly, then walk through your own test cases out loud, including the edge cases.',
      'Expect a follow-up on every problem ("what if it streams in?", "what if it does not fit in memory?"). After solving each one, ask yourself the follow-up.',
      'Interviewing for L5 or above? Treat the system design round as one you must pass.',
    ],
    dsa: [
      { group: 'Most asked', sections: [
        { name: 'Reported most often in Google interviews', items: ['*Two Sum', '*Merge Intervals', '*LRU Cache', '*Longest Substring Without Repeating Characters', '*Word Break', '*Valid Parentheses', '*Container With Most Water', '*Trapping Rain Water', '*Binary Tree Maximum Path Sum', '*Coin Change', '*Longest Increasing Subsequence', '*Serialize / Deserialize Binary Tree', '*Number of Islands', 'Merge Two Sorted Lists', 'Median of Two Sorted Arrays', 'Trapping Rain Water II'] },
      ] },
      { group: 'Graphs', sections: [
        { name: 'BFS / DFS (spot the hidden graph)', items: ['*Word Ladder', '*Course Schedule I', '*Course Schedule II', '*Alien Dictionary', 'Walls and Gates', 'Evaluate Division', 'Bus Routes'] },
        { name: 'Shortest paths', items: ['*Network Delay Time', '*Cheapest Flights Within K Stops', 'Shortest Path in a Grid with Obstacles Elimination', 'Swim in Rising Water', 'Path With Minimum Effort'] },
        { name: 'Union-find', items: ['*Number of Provinces', 'Accounts Merge', 'Redundant Connection'] },
      ] },
      { group: 'Arrays & strings', sections: [
        { name: 'Two pointers & sliding window', items: ['*3Sum', '*Minimum Window Substring', 'Longest Repeating Character Replacement', 'Sliding Window Maximum', 'Next Permutation'] },
        { name: 'Hashing & prefix sums', items: ['*Group Anagrams', '*Product of Array Except Self', '*Subarray Sum Equals K', 'Longest Consecutive Sequence', 'Text Justification'] },
      ] },
      { group: 'Intervals, heaps & binary search', sections: [
        { name: 'Intervals & heaps', items: ['*Meeting Rooms II', '*K Closest Points to Origin', '*Kth Largest Element', '*Find Median from Data Stream', 'Insert Interval', 'Meeting Rooms III', 'My Calendar I'] },
        { name: 'Binary search on the answer', items: ['*Koko Eating Bananas', '*Split Array Largest Sum', 'Capacity to Ship Packages', 'Find K-th Smallest Pair Distance'] },
      ] },
      { group: 'Dynamic programming', sections: [
        { name: 'Sequences', items: ['*Maximum Subarray', '*Longest Common Subsequence', '*Edit Distance', '*Decode Ways', 'Longest Palindromic Substring', 'Regular Expression Matching'] },
        { name: 'Harder DP', items: ['Burst Balloons', 'Longest Increasing Path in a Matrix', 'Word Break II'] },
      ] },
      { group: 'Trees & tries', sections: [
        { name: 'Trees', items: ['*Lowest Common Ancestor', '*Level Order Traversal', '*Validate BST', 'Count Complete Tree Nodes', 'Vertical Order Traversal', 'Binary Tree Upside Down'] },
        { name: 'Tries', items: ['*Implement Trie', '*Word Search II', 'Sum of Prefix Scores of Strings'] },
      ] },
      { group: 'Design a data structure', sections: [
        { name: 'Combine two structures to hit the complexity', items: ['*Insert Delete GetRandom O(1)', '*Time Based Key-Value Store', 'LFU Cache', 'Snapshot Array', 'Stock Price Fluctuation', 'Design Hit Counter', 'Design Search Autocomplete System', 'Design File System', 'Design In-Memory File System'] },
        { name: 'Final revision', items: ['*Re-solve your 5 weakest problems out loud, timed, without running the code'] },
      ] },
    ],
    hld: [
      { group: 'System design (one round at L5, up to two above; light at L3–L4)', sections: [
        { name: 'Core designs: 45 min each, out loud', items: [
          '*Search Autocomplete | Google search box · trie / top-K per prefix built offline from query logs, served from memory · trap: freshness vs latency',
          '*Web Crawler | URL frontier, politeness per host, dedupe with a bloom filter / content hash · trap: crawler traps and duplicate pages',
          '*Cloud File Storage | Google Drive · chunked uploads, metadata DB apart from blob storage, sync and conflicts · trap: two devices editing the same file',
          '*Video Streaming | YouTube · upload → transcode pipeline, adaptive bitrate, CDN · trap: hot videos and cold storage cost',
          '*Collaborative Editor | Google Docs · operational transform or CRDTs, presence, version history · trap: two people typing in the same spot',
          '*URL Shortener | Base62 IDs, read-heavy, cache in front · trap: ID collisions across servers',
        ] },
        { name: 'Also reported', items: [
          'Chat App | Gmail / Chat style messaging · fan-out, delivery receipts, offline sync',
          'Distributed Cache / Key-Value Store | Consistent hashing, replication, quorum · trap: hot keys',
          'Unique ID Generator | Snowflake-style IDs across data centres · clock skew',
          'Metrics Monitoring & Alerting | Time-series store, downsampling, alert rules on a stream',
          'Notification System | Queue per channel, retries, idempotency',
          'Nearby places (Maps) | Geohash / quadtree index, read-heavy, cache popular areas',
          'Serving an LLM to users | Request queue, batching on GPUs, streaming responses, rate limits per user',
        ] },
        { name: 'Concepts to revise (no practice link)', items: [
          '*Consistent hashing, replication and quorum (R + W > N)',
          '*Caching: cache-aside, TTLs, stampede protection',
          '*Sharding, hot partitions and rebalancing',
          'MapReduce-style batch jobs vs stream processing',
          'Bloom filters, tries and geohashes: where each fits',
        ] },
      ] },
    ],
    practice: {
      'Search Autocomplete': 'typeahead', 'Web Crawler': 'web-crawler', 'Cloud File Storage': 'cloud-storage', 'Video Streaming': 'video-streaming',
      'Collaborative Editor': 'collaborative-editor', 'URL Shortener': 'url-shortener', 'Chat App': 'chat-app', 'Distributed Cache / Key-Value Store': 'distributed-cache',
      'Unique ID Generator': 'unique-id-generator', 'Metrics Monitoring & Alerting': 'metrics-monitoring', 'Notification System': 'notification-system',
    },
    premium: ['Walls and Gates', 'Meeting Rooms II', 'Binary Tree Upside Down', 'Design Hit Counter', 'Design Search Autocomplete System', 'Design File System', 'Design In-Memory File System', 'Alien Dictionary'],
    links: {
      'Two Sum': [LC('two-sum')],
      'Merge Intervals': [LC('merge-intervals')],
      'LRU Cache': [LC('lru-cache')],
      'Longest Substring Without Repeating Characters': [LC('longest-substring-without-repeating-characters')],
      'Word Break': [LC('word-break')],
      'Valid Parentheses': [LC('valid-parentheses')],
      'Container With Most Water': [LC('container-with-most-water')],
      'Trapping Rain Water': [LC('trapping-rain-water')],
      'Binary Tree Maximum Path Sum': [LC('binary-tree-maximum-path-sum')],
      'Coin Change': [LC('coin-change')],
      'Longest Increasing Subsequence': [LC('longest-increasing-subsequence')],
      'Serialize / Deserialize Binary Tree': [LC('serialize-and-deserialize-binary-tree')],
      'Number of Islands': [LC('number-of-islands')],
      'Merge Two Sorted Lists': [LC('merge-two-sorted-lists')],
      'Median of Two Sorted Arrays': [LC('median-of-two-sorted-arrays')],
      'Trapping Rain Water II': [LC('trapping-rain-water-ii')],
      'Word Ladder': [LC('word-ladder')],
      'Course Schedule I': [LC('course-schedule')],
      'Course Schedule II': [LC('course-schedule-ii')],
      'Alien Dictionary': [LC('alien-dictionary'), NC('foreign-dictionary')],
      'Walls and Gates': [LC('walls-and-gates'), NC('islands-and-treasure')],
      'Evaluate Division': [LC('evaluate-division')],
      'Bus Routes': [LC('bus-routes')],
      'Network Delay Time': [LC('network-delay-time')],
      'Cheapest Flights Within K Stops': [LC('cheapest-flights-within-k-stops')],
      'Shortest Path in a Grid with Obstacles Elimination': [LC('shortest-path-in-a-grid-with-obstacles-elimination')],
      'Swim in Rising Water': [LC('swim-in-rising-water')],
      'Path With Minimum Effort': [LC('path-with-minimum-effort')],
      'Number of Provinces': [LC('number-of-provinces')],
      'Accounts Merge': [LC('accounts-merge')],
      'Redundant Connection': [LC('redundant-connection')],
      '3Sum': [LC('3sum')],
      'Minimum Window Substring': [LC('minimum-window-substring')],
      'Longest Repeating Character Replacement': [LC('longest-repeating-character-replacement')],
      'Sliding Window Maximum': [LC('sliding-window-maximum')],
      'Next Permutation': [LC('next-permutation')],
      'Group Anagrams': [LC('group-anagrams')],
      'Product of Array Except Self': [LC('product-of-array-except-self')],
      'Subarray Sum Equals K': [LC('subarray-sum-equals-k')],
      'Longest Consecutive Sequence': [LC('longest-consecutive-sequence')],
      'Text Justification': [LC('text-justification')],
      'Meeting Rooms II': [LC('meeting-rooms-ii'), NC('meeting-schedule-ii')],
      'K Closest Points to Origin': [LC('k-closest-points-to-origin')],
      'Kth Largest Element': [LC('kth-largest-element-in-an-array')],
      'Find Median from Data Stream': [LC('find-median-from-data-stream')],
      'Insert Interval': [LC('insert-interval')],
      'Meeting Rooms III': [LC('meeting-rooms-iii')],
      'My Calendar I': [LC('my-calendar-i')],
      'Koko Eating Bananas': [LC('koko-eating-bananas')],
      'Split Array Largest Sum': [LC('split-array-largest-sum')],
      'Capacity to Ship Packages': [LC('capacity-to-ship-packages-within-d-days')],
      'Find K-th Smallest Pair Distance': [LC('find-k-th-smallest-pair-distance')],
      'Maximum Subarray': [LC('maximum-subarray')],
      'Longest Common Subsequence': [LC('longest-common-subsequence')],
      'Edit Distance': [LC('edit-distance')],
      'Decode Ways': [LC('decode-ways')],
      'Longest Palindromic Substring': [LC('longest-palindromic-substring')],
      'Regular Expression Matching': [LC('regular-expression-matching')],
      'Burst Balloons': [LC('burst-balloons')],
      'Longest Increasing Path in a Matrix': [LC('longest-increasing-path-in-a-matrix')],
      'Word Break II': [LC('word-break-ii')],
      'Lowest Common Ancestor': [LC('lowest-common-ancestor-of-a-binary-tree')],
      'Level Order Traversal': [LC('binary-tree-level-order-traversal')],
      'Validate BST': [LC('validate-binary-search-tree')],
      'Count Complete Tree Nodes': [LC('count-complete-tree-nodes')],
      'Vertical Order Traversal': [LC('vertical-order-traversal-of-a-binary-tree')],
      'Binary Tree Upside Down': [LC('binary-tree-upside-down')],
      'Implement Trie': [LC('implement-trie-prefix-tree')],
      'Word Search II': [LC('word-search-ii')],
      'Sum of Prefix Scores of Strings': [LC('sum-of-prefix-scores-of-strings')],
      'Insert Delete GetRandom O(1)': [LC('insert-delete-getrandom-o1')],
      'Time Based Key-Value Store': [LC('time-based-key-value-store')],
      'LFU Cache': [LC('lfu-cache')],
      'Snapshot Array': [LC('snapshot-array')],
      'Stock Price Fluctuation': [LC('stock-price-fluctuation')],
      'Design Hit Counter': [LC('design-hit-counter')],
      'Design Search Autocomplete System': [LC('design-search-autocomplete-system')],
      'Design File System': [LC('design-file-system')],
      'Design In-Memory File System': [LC('design-in-memory-file-system')],
    },
    lp: [
      { group: 'Googleyness & leadership', sections: [
        { key: 'g-ambiguity', name: 'Handling ambiguity', gist: 'Make progress on vague problems without waiting for perfect requirements: clarify, gather data, and iterate.', look: 'How you added structure to a messy situation, the questions you asked, and how you checked your assumptions.',
          items: ['*Tell me about a time you had to solve a problem with unclear requirements.', '*Tell me about a time you made a decision without having all the information.', 'Describe a project whose direction changed halfway. What did you do?'] },
        { key: 'g-feedback', name: 'Feedback and humility', gist: 'Separate who you are from what you built; take criticism with curiosity rather than defensiveness.', look: 'A real mistake you own, the root cause, and what you changed so it does not happen again.',
          items: ['*Tell me about a time you made a significant mistake.', '*Tell me about the hardest feedback you have received. What did you do with it?', 'Describe a time you changed your mind after someone challenged your approach.'] },
        { key: 'g-status-quo', name: 'Challenging the status quo', gist: 'Notice broken processes, tech debt or slow tooling outside your own tasks and fix them without being asked.', look: 'Something outside your scope that you improved, why it mattered, and the measurable result.',
          items: ['*Tell me about a time you improved a process outside your scope.', 'Describe a time you pushed for a change that others resisted.', 'Tell me about tech debt you paid down. How did you justify the time?'] },
        { key: 'g-user', name: 'Doing the right thing for the user', gist: 'Protect user trust, quality, accessibility and security, even when business pressure points the other way.', look: 'A moment you pushed back for the user, the trade-off you weighed, and what happened.',
          items: ['*Describe a time you pushed back because a feature was not right for the user.', 'Tell me about a time you chose quality or security over a deadline.', 'Describe a time you used data about users to change a decision.'] },
        { key: 'g-leadership', name: 'Leadership without authority', gist: 'Step up when a team is stuck, split or under pressure, through mentoring, unblocking or guiding a change of direction, even without a title.', look: 'Something you led without being the manager, how you brought people along, and the outcome.',
          items: ['*Tell me about a time you led a team through a disagreement or a deadlock.', '*Tell me about a time you mentored someone. What changed for them?', 'Describe a time you influenced a decision you did not own.'] },
        { key: 'g-collaboration', name: 'Collaboration and conflict', gist: 'Work well with people who think or work differently; share credit, never blame, and resolve conflict with data.', look: '"I" for your actions, "we" for the team\'s result, and a fair account of the other side.',
          items: ['*Describe a time you strongly disagreed with a tech lead or manager.', '*How would you deal with a colleague whose working style is different from yours and blocks your work?', 'Tell me about a time you depended on another team that was not delivering.'] },
        { key: 'g-why', name: 'Motivation', gist: 'Know why you want this job and what leadership means to you, in your own words.', look: 'A specific, honest answer tied to the work Google does, not a list of perks.',
          items: ['*Why do you want to work at Google?', 'What does leadership mean to you?', 'Tell me about a project you are most proud of and why.'] },
      ] },
    ],
  };

  /* ---------- Adobe: researched Dec 2026 from candidate reports (Glassdoor, LeetCode Discuss, interviewing.io, Naukri Code360).
     Loop: online test for some roles, hiring manager screen, then DSA rounds, an LLD round with design patterns, an HLD round
     for experienced hires, and a manager or director round on past projects. ---------- */
  const ADOBE = {
    key: 'adobe', name: 'Adobe',
    lpLabel: 'Behavioural & manager round',
    blurb: 'DSA in nearly every round (trees, linked lists, strings, arrays, DP), an LLD round where design patterns are expected, and HLD for experienced hires. Manager and director rounds dig deep into your past projects. Noida C++ roles also test language fundamentals.',
    tips: [
      'Do every ⭐ first. Adobe rewards clean, optimised code over a brute force that passes, and usually asks a follow-up variant.',
      'With 3+ years of experience, LLD and HLD weigh more than DSA. Name the design patterns you use and say why.',
      'Prepare a 10-minute walkthrough of your best project: the architecture, your part, a hard trade-off and the numbers.',
      'Applying for a C++ role? Revise memory management, virtual functions, smart pointers and the STL.',
    ],
    dsa: [
      { group: 'Most asked', sections: [
        { name: 'Reported most often in Adobe interviews', items: ['*LRU Cache', '*Serialize / Deserialize Binary Tree', '*Edit Distance', '*Maximum Subarray', '*Subarray Sum Equals K', '*Implement Queue using Stacks', '*Merge K Sorted Lists', '*Trapping Rain Water', '*Number of Islands', '*Longest Substring Without Repeating Characters', 'Allocate Minimum Pages', 'KMP pattern matching'] },
      ] },
      { group: 'Arrays & strings', sections: [
        { name: 'Warm-ups (online test and first round)', items: ['Two Sum', 'Best Time to Buy and Sell Stock', 'Valid Parentheses', 'String to Integer (atoi)', 'Climbing Stairs', 'House Robber I'] },
        { name: 'Core', items: ['*3Sum', '*Container With Most Water', '*Group Anagrams', '*Product of Array Except Self', '*Rotate Image', 'Sliding Window Maximum', '*Minimum Window Substring', 'Count of Smaller Numbers After Self'] },
      ] },
      { group: 'Linked lists', sections: [
        { name: 'Pointer work', items: ['*Reverse Linked List', '*Swap Nodes in Pairs', '*Merge Two Sorted Lists', '*Intersection of Two Linked Lists', 'Reverse Nodes in k-Group', 'Copy List with Random Pointer'] },
      ] },
      { group: 'Trees & graphs', sections: [
        { name: 'Trees and BSTs', items: ['*Level Order Traversal', '*Lowest Common Ancestor', '*Validate BST', 'Kth Smallest Element in a BST', 'Construct Tree from Preorder + Inorder'] },
        { name: 'Graphs', items: ['*Course Schedule I', '*Word Ladder', 'Network Delay Time', 'Clone Graph'] },
      ] },
      { group: 'Binary search, heaps & DP', sections: [
        { name: 'Binary search', items: ['*Search in Rotated Sorted Array', '*Median of Two Sorted Arrays', 'Koko Eating Bananas'] },
        { name: 'Heaps', items: ['*Kth Largest Element', '*Top K Frequent Elements', 'Find Median from Data Stream'] },
        { name: 'Dynamic programming', items: ['*Decode Ways', '*Longest Increasing Subsequence', '*Coin Change', 'Longest Common Subsequence', 'Word Break'] },
      ] },
      { group: 'File-system style structures', sections: [
        { name: 'Adobe likes structures from its own products: paths, documents, rendering', items: ['*Implement Trie', '*Design File System | insertPath / pathExists on absolute paths, the way Adobe phrases it', 'Simplify Path', 'Longest Absolute File Path', 'Design In-Memory File System'] },
        { name: 'Final revision', items: ['*Re-solve your 5 weakest problems out loud, timed, with one follow-up each'] },
      ] },
    ],
    lld: [
      { group: 'Low level design (design patterns expected)', sections: [
        { name: 'Write full code: 45 min timed + 15 min review', items: [
          '*Elevator System | ElevatorController → Elevator, Request, Direction · scheduling strategy · trap: two requests for the same floor at once',
          '*LRU Cache | HashMap + doubly linked list, O(1) get/put · follow-up: thread-safe version',
          '*Pub-Sub / Message Queue | Topic → Subscriber, offsets per consumer · producer-consumer with a blocking queue · trap: slow consumers',
          '*Movie Ticket Booking | The order flow from creating a booking to paying · seat lock with expiry · trap: two users, same seat',
        ] },
        { name: 'Sketch only: 15 min each (entities, patterns, trade-offs; no code)', items: [
          '*Score Board | One board for cricket, football and more · Strategy per sport, Observer for live updates',
          '*Document Editor with Undo / Redo | Photoshop- or Acrobat-style edits · Command pattern with undo and redo stacks',
          'PDF Keyword Search | Index words across many PDFs · inverted index, pluggable text extractors',
          'Logging Framework | Levels, appenders, formatters · Chain of Responsibility · thread safety',
          'Dependency Manager | Packages with versions · build order with a topological sort · trap: cycles',
          'Parking Lot | Floors, spots, tickets · trap: two cars, one spot',
        ] },
        { name: 'Concepts they probe', items: [
          '*SOLID with a real example from your code',
          '*Producer-consumer: blocking queue, wait/notify',
          'REST API design and contracts: versioning, idempotency, error codes',
          'Thread safety: locks vs atomics vs immutable objects',
        ] },
      ] },
    ],
    hld: [
      { group: 'High level design (experienced hires; up to 2 rounds for senior and staff)', sections: [
        { name: 'Reported designs: 45 min each, out loud', items: [
          '*Collaborative Editor | Google Docs / Adobe cloud documents · OT or CRDTs, presence, version history',
          '*Video Streaming | Netflix-like · transcoding pipeline, adaptive bitrate, CDN · plus SQL vs NoSQL for the catalogue',
          '*Chat App | WhatsApp · connection servers, fan-out, delivery receipts, offline sync',
          '*Notification System | Push, email, in-app · queue per channel, retries, idempotency',
          '*Cloud File Storage | Creative Cloud file sync · chunked uploads, metadata apart from blobs, conflict handling',
        ] },
        { name: 'Also reported', items: [
          'Single Sign-On (SSO) | One login across Adobe apps · OAuth 2.0 / OIDC, token refresh, session revocation',
          'Distributed Job Scheduler | "Orchestration platform": rendering and export jobs · queue + workers, retries, priorities',
          'Distributed Rate Limiter | Per user and per API key across servers',
          'URL Shortener | Base62 IDs, cache in front of the DB',
        ] },
        { name: 'Concepts to revise (no practice link)', items: [
          '*SQL vs NoSQL: how you would model a catalogue in each',
          '*Caching and CDNs for large media files',
          'Queues and async processing for slow jobs (renders, exports)',
          'Auth: sessions vs tokens, OAuth flows',
        ] },
      ] },
    ],
    practice: {
      'Elevator System': 'elevator', 'LRU Cache': 'lru-cache', 'Pub-Sub / Message Queue': 'pub-sub', 'Movie Ticket Booking': 'bookmyshow',
      'Logging Framework': 'logging-framework', 'Parking Lot': 'parking-lot',
      'Collaborative Editor': 'collaborative-editor', 'Video Streaming': 'video-streaming', 'Chat App': 'chat-app', 'Notification System': 'notification-system',
      'Cloud File Storage': 'cloud-storage', 'Distributed Job Scheduler': 'job-scheduler', 'Distributed Rate Limiter': 'distributed-rate-limiter', 'URL Shortener': 'url-shortener',
    },
    patterns: {
      'Elevator System': [['Strategy', 'SchedulingStrategy (Nearest, SCAN / LOOK)', 'Swap how requests are assigned without touching the controller'], ['State', 'Elevator: IDLE → MOVING_UP / MOVING_DOWN → DOORS_OPEN', 'Each state decides what a new request does'], ['Observer', 'Floor displays listen to elevator position', 'Displays update without the elevator knowing about them']],
      'LRU Cache': [['Decorator', 'SynchronizedCache wraps LRUCache', 'Add thread safety without changing the core'], ['Strategy', 'EvictionPolicy (LRU, LFU)', 'Swap the eviction rule']],
      'Pub-Sub / Message Queue': [['Observer', 'Topic notifies Subscribers', 'The core of publish-subscribe'], ['Singleton', 'Broker', 'One broker owning the topics'], ['Strategy', 'DeliveryStrategy (at-least-once, at-most-once)', 'Swap delivery guarantees']],
      'Movie Ticket Booking': [['State', 'Booking: PENDING → CONFIRMED / CANCELLED / EXPIRED', 'Only valid lifecycle moves'], ['Strategy', 'PricingStrategy (weekday, weekend, premium seats)', 'Change pricing without touching booking code'], ['Factory', 'PaymentFactory', 'Create UPI / card / wallet payments']],
      'Score Board': [['Strategy', 'ScoringRules per sport (CricketRules, FootballRules)', 'One board, many sports'], ['Observer', 'Scoreboard displays subscribe to MatchEvents', 'Live updates to every screen'], ['Factory', 'MatchFactory.create(sport)', 'Build the right match and rules']],
      'Document Editor with Undo / Redo': [['Command', 'EditCommand (InsertText, ApplyFilter) with execute / undo', 'Undo and redo as two stacks of commands'], ['Memento', 'DocumentSnapshot', 'Restore a heavy state cheaply'], ['Composite', 'Document → Layer / Group / Shape', 'Treat one element and a group the same']],
      'PDF Keyword Search': [['Strategy', 'TextExtractor (PlainPdf, ScannedPdf with OCR)', 'Plug in how text is pulled out'], ['Builder', 'SearchQuery.builder().words(..).filters(..)', 'Queries with many optional parts'], ['Iterator', 'ResultIterator', 'Page through matches lazily']],
      'Dependency Manager': [['Composite', 'Package → dependencies', 'A package and its dependency tree are walked the same way'], ['Strategy', 'VersionResolver (latest, pinned)', 'Swap how versions are picked']],
    },
    premium: ['Design File System', 'Design In-Memory File System'],
    links: {
      'LRU Cache': [LC('lru-cache')],
      'Serialize / Deserialize Binary Tree': [LC('serialize-and-deserialize-binary-tree')],
      'Edit Distance': [LC('edit-distance')],
      'Maximum Subarray': [LC('maximum-subarray')],
      'Subarray Sum Equals K': [LC('subarray-sum-equals-k')],
      'Implement Queue using Stacks': [LC('implement-queue-using-stacks')],
      'Merge K Sorted Lists': [LC('merge-k-sorted-lists')],
      'Trapping Rain Water': [LC('trapping-rain-water')],
      'Number of Islands': [LC('number-of-islands')],
      'Longest Substring Without Repeating Characters': [LC('longest-substring-without-repeating-characters')],
      'Allocate Minimum Pages': [L('LeetCode (same idea)', 'https://leetcode.com/problems/split-array-largest-sum/')],
      'KMP pattern matching': [LC('find-the-index-of-the-first-occurrence-in-a-string')],
      'Two Sum': [LC('two-sum')],
      'Best Time to Buy and Sell Stock': [LC('best-time-to-buy-and-sell-stock')],
      'Valid Parentheses': [LC('valid-parentheses')],
      'String to Integer (atoi)': [LC('string-to-integer-atoi')],
      'Climbing Stairs': [LC('climbing-stairs')],
      'House Robber I': [LC('house-robber')],
      '3Sum': [LC('3sum')],
      'Container With Most Water': [LC('container-with-most-water')],
      'Group Anagrams': [LC('group-anagrams')],
      'Product of Array Except Self': [LC('product-of-array-except-self')],
      'Rotate Image': [LC('rotate-image')],
      'Sliding Window Maximum': [LC('sliding-window-maximum')],
      'Minimum Window Substring': [LC('minimum-window-substring')],
      'Count of Smaller Numbers After Self': [LC('count-of-smaller-numbers-after-self')],
      'Reverse Linked List': [LC('reverse-linked-list')],
      'Swap Nodes in Pairs': [LC('swap-nodes-in-pairs')],
      'Merge Two Sorted Lists': [LC('merge-two-sorted-lists')],
      'Intersection of Two Linked Lists': [LC('intersection-of-two-linked-lists')],
      'Reverse Nodes in k-Group': [LC('reverse-nodes-in-k-group')],
      'Copy List with Random Pointer': [LC('copy-list-with-random-pointer')],
      'Level Order Traversal': [LC('binary-tree-level-order-traversal')],
      'Lowest Common Ancestor': [LC('lowest-common-ancestor-of-a-binary-tree')],
      'Validate BST': [LC('validate-binary-search-tree')],
      'Kth Smallest Element in a BST': [LC('kth-smallest-element-in-a-bst')],
      'Construct Tree from Preorder + Inorder': [LC('construct-binary-tree-from-preorder-and-inorder-traversal')],
      'Course Schedule I': [LC('course-schedule')],
      'Word Ladder': [LC('word-ladder')],
      'Network Delay Time': [LC('network-delay-time')],
      'Clone Graph': [LC('clone-graph')],
      'Search in Rotated Sorted Array': [LC('search-in-rotated-sorted-array')],
      'Median of Two Sorted Arrays': [LC('median-of-two-sorted-arrays')],
      'Koko Eating Bananas': [LC('koko-eating-bananas')],
      'Kth Largest Element': [LC('kth-largest-element-in-an-array')],
      'Top K Frequent Elements': [LC('top-k-frequent-elements')],
      'Find Median from Data Stream': [LC('find-median-from-data-stream')],
      'Decode Ways': [LC('decode-ways')],
      'Longest Increasing Subsequence': [LC('longest-increasing-subsequence')],
      'Coin Change': [LC('coin-change')],
      'Longest Common Subsequence': [LC('longest-common-subsequence')],
      'Word Break': [LC('word-break')],
      'Implement Trie': [LC('implement-trie-prefix-tree')],
      'Design File System': [LC('design-file-system')],
      'Simplify Path': [LC('simplify-path')],
      'Longest Absolute File Path': [LC('longest-absolute-file-path')],
      'Design In-Memory File System': [LC('design-in-memory-file-system')],
    },
    lp: [
      { group: 'Behavioural & manager round', sections: [
        { key: 'adobe-project', name: 'Your project, in depth', gist: 'Explain your best project end to end: the problem, the architecture, the part that was yours, and the trade-offs.', look: 'Clear ownership, a diagram you can draw from memory, one hard trade-off and the numbers that show it worked.',
          items: ['*Walk me through the most complex project you have built.', '*What was the hardest technical problem in it, and how did you solve it?', 'What would you design differently if you built it again?'] },
        { key: 'adobe-initiative', name: 'Initiative', gist: 'Improve things without being asked.', look: 'Something you started on your own, why it mattered, and the measurable result.',
          items: ['*Tell me about a time you took the initiative to improve a process.', 'Describe a time you noticed a problem before anyone asked you to fix it.'] },
        { key: 'adobe-delivery', name: 'Delivering under constraints', gist: 'Ship what matters when time or people are short, by cutting scope wisely and keeping quality.', look: 'The constraint in numbers, what you cut and why, and what you delivered.',
          items: ['*Tell me about delivering a project with far fewer people or far less time than planned.', 'Describe a time you missed a deadline. What did you learn?'] },
        { key: 'adobe-people', name: 'Working with people', gist: 'Handle conflict, difficult managers and low morale with respect and a plan.', look: 'A real conflict, how you listened, what you did, and how the relationship ended up.',
          items: ['*Tell me about a disagreement with a teammate or manager and how you resolved it.', 'How would you handle a very technical manager whose team is disengaged?', 'Describe a time you helped a struggling teammate.'] },
        { key: 'adobe-motivation', name: 'Motivation', gist: 'Know why Adobe and this team, and where you see the product going.', look: 'A specific answer tied to Adobe products, such as Creative Cloud, Acrobat or Firefly, and how you would contribute.',
          items: ['*Why Adobe, and why this team?', '*Where do you think Adobe should place its next big bets, and how would you contribute?'] },
      ] },
    ],
  };

    /* ---------- Flipkart: a machine coding round (working code in about 90 minutes), problem-solving DSA rounds,
     high level design for SDE 2 and above, and a hiring manager round. Draft from commonly reported interviews. ---------- */
  const FLIPKART = {
    key: 'flipkart', name: 'Flipkart',
    lpLabel: 'Hiring manager round',
    blurb: 'Famous for the machine coding round: about 90 minutes to build a working, extensible program, then a review. Then problem-solving DSA rounds (two problems in an hour), high level design for SDE 2 and above, and a hiring manager round on your projects.',
    tips: [
      'Practise machine coding against a timer: working code first, then clean classes. An unfinished but beautiful design usually fails.',
      'Keep it in memory (no database) unless asked, and write a small demo that runs the main flows.',
      'In DSA rounds, say the brute force, then optimise, then code. Two problems in an hour means about 25 minutes each.',
      'SDE 2 and above: expect a full high level design round on a commerce system (catalogue, cart, orders, inventory).',
    ],
    dsa: [
      { group: 'Most asked', sections: [
        { name: 'Reported most often in Flipkart problem-solving rounds', items: ['*Number of Islands', '*Merge Intervals', '*LRU Cache', '*Trapping Rain Water', '*Longest Increasing Subsequence', '*Course Schedule II', '*Sliding Window Maximum', '*Top K Frequent Elements', 'Rotting Oranges', 'Word Break'] },
      ] },
      { group: 'Arrays, strings & hashing', sections: [
        { name: 'Core', items: ['*Two Sum', '*3Sum', '*Longest Substring Without Repeating Characters', '*Subarray Sum Equals K', 'Minimum Window Substring', 'Next Permutation', 'Product of Array Except Self'] },
      ] },
      { group: 'Trees, graphs & heaps', sections: [
        { name: 'Trees', items: ['*Lowest Common Ancestor', '*Binary Tree Right Side View', 'Diameter of Binary Tree', 'Serialize / Deserialize Binary Tree'] },
        { name: 'Graphs', items: ['*Course Schedule', '*Network Delay Time', 'Cheapest Flights Within K Stops', 'Accounts Merge'] },
        { name: 'Heaps', items: ['*Merge K Sorted Lists', '*Find Median from Data Stream', 'Kth Largest Element'] },
      ] },
      { group: 'Binary search & DP', sections: [
        { name: 'Binary search', items: ['*Search in Rotated Sorted Array', '*Koko Eating Bananas', 'Allocate Minimum Pages'] },
        { name: 'Dynamic programming', items: ['*Coin Change', '*Edit Distance', 'Longest Common Subsequence', 'Partition Equal Subset Sum', 'Burst Balloons'] },
      ] },
    ],
    lld: [
      { group: 'Machine coding round (about 90 minutes, working code)', sections: [
        { name: 'Reported machine coding problems', items: [
          '*Splitwise | Users, groups, expenses split equally / exactly / by percent · balances simplified · trap: rounding paise',
          '*Snake and Ladder | Board, players, dice · configurable board · trap: a snake at the end of a ladder',
          '*Parking Lot | Floors, spot sizes, tickets, fees · trap: two cars, one spot',
          '*Cab Booking | Riders, drivers, nearest-driver matching, trip states · trap: one driver matched twice',
          '*Shopping Cart & Checkout | Cart, coupons, inventory reservation · Strategy for discounts',
          'Library Management | Members, books, issue and return, fines',
          'Meeting Room Scheduler | Book rooms for time slots · trap: overlapping bookings',
          'Vending Machine | State pattern: idle → has money → dispensing',
        ] },
        { name: 'What the reviewers check', items: [
          '*It runs: a demo in main() covering every requirement',
          '*Extensible: adding a new split type or vehicle type touches one class',
          'Separation: models, services and a thin driver, no logic in main()',
          'Edge cases handled with clear errors, not silent nulls',
        ] },
      ] },
    ],
    hld: [
      { group: 'High level design (SDE 2 and above)', sections: [
        { name: 'Reported designs', items: [
          '*Flash Sale (Big Billion Days) | Millions at 12:00 · queue in front, atomic stock, no overselling',
          '*E-commerce Product Search | Inverted index, filters, ranking · stock and price updates',
          '*Shopping Cart & Checkout | Cart service, order saga, inventory reservation, payments',
          'Notification System | Order and delivery updates on SMS, push and email',
          'Recommendation System | "Similar products" and "frequently bought together"',
          'URL Shortener | Base62 IDs, cache in front of the DB',
        ] },
      ] },
    ],
    practice: {
      'Splitwise': 'splitwise', 'Snake and Ladder': 'snake-ladder', 'Parking Lot': 'parking-lot', 'Cab Booking': 'cab-booking', 'Shopping Cart & Checkout': 'shopping-cart',
      'Library Management': 'library-management', 'Meeting Room Scheduler': 'meeting-scheduler', 'Vending Machine': 'vending-machine',
      'Notification System': 'notification-system', 'URL Shortener': 'url-shortener',
    },
    links: {
      'Number of Islands': [LC('number-of-islands')], 'Merge Intervals': [LC('merge-intervals')], 'LRU Cache': [LC('lru-cache')], 'Trapping Rain Water': [LC('trapping-rain-water')],
      'Longest Increasing Subsequence': [LC('longest-increasing-subsequence')], 'Course Schedule II': [LC('course-schedule-ii')], 'Sliding Window Maximum': [LC('sliding-window-maximum')],
      'Top K Frequent Elements': [LC('top-k-frequent-elements')], 'Rotting Oranges': [LC('rotting-oranges')], 'Word Break': [LC('word-break')],
      'Two Sum': [LC('two-sum')], '3Sum': [LC('3sum')], 'Longest Substring Without Repeating Characters': [LC('longest-substring-without-repeating-characters')],
      'Subarray Sum Equals K': [LC('subarray-sum-equals-k')], 'Minimum Window Substring': [LC('minimum-window-substring')], 'Next Permutation': [LC('next-permutation')],
      'Product of Array Except Self': [LC('product-of-array-except-self')], 'Lowest Common Ancestor': [LC('lowest-common-ancestor-of-a-binary-tree')],
      'Binary Tree Right Side View': [LC('binary-tree-right-side-view')], 'Diameter of Binary Tree': [LC('diameter-of-binary-tree')],
      'Serialize / Deserialize Binary Tree': [LC('serialize-and-deserialize-binary-tree')], 'Course Schedule': [LC('course-schedule')], 'Network Delay Time': [LC('network-delay-time')],
      'Cheapest Flights Within K Stops': [LC('cheapest-flights-within-k-stops')], 'Accounts Merge': [LC('accounts-merge')], 'Merge K Sorted Lists': [LC('merge-k-sorted-lists')],
      'Find Median from Data Stream': [LC('find-median-from-data-stream')], 'Kth Largest Element': [LC('kth-largest-element-in-an-array')],
      'Search in Rotated Sorted Array': [LC('search-in-rotated-sorted-array')], 'Koko Eating Bananas': [LC('koko-eating-bananas')],
      'Allocate Minimum Pages': [L('LeetCode (same idea)', 'https://leetcode.com/problems/split-array-largest-sum/')], 'Coin Change': [LC('coin-change')],
      'Edit Distance': [LC('edit-distance')], 'Longest Common Subsequence': [LC('longest-common-subsequence')], 'Partition Equal Subset Sum': [LC('partition-equal-subset-sum')],
      'Burst Balloons': [LC('burst-balloons')],
    },
    lp: [
      { group: 'Hiring manager round', sections: [
        { key: 'flipkart-project', name: 'Your project, in depth', gist: 'Walk through your best project: the problem, the design, your part and the numbers.', look: 'Clear ownership, one hard trade-off and a measurable result.',
          items: ['*Walk me through the most complex system you have built.', '*What broke in production, and what did you change after?', 'What would you build differently now?'] },
        { key: 'flipkart-ownership', name: 'Ownership and speed', gist: 'Flipkart moves fast around big sale days. Show you own outcomes and ship under pressure.', look: 'A tight deadline, what you cut, and what you shipped.',
          items: ['*Tell me about shipping something important under a hard deadline.', 'Describe a time you fixed something nobody asked you to.'] },
        { key: 'flipkart-motivation', name: 'Motivation', gist: 'Why Flipkart, this team and this role.', look: 'A specific reason tied to Flipkart\'s products or scale.',
          items: ['*Why Flipkart?', 'Where do you see yourself in two years?'] },
      ] },
    ],
  };

  /* ---------- Microsoft: an online assessment, then three or four interviews that are mostly DSA, a design round
     for experienced hires, and an "as appropriate" final round with a senior manager. Draft from commonly reported interviews. ---------- */
  const MICROSOFT = {
    key: 'microsoft', name: 'Microsoft',
    lpLabel: 'Behavioural & AA round',
    blurb: 'An online assessment, then three or four rounds that are mostly DSA (arrays, strings, linked lists, trees), a design round for experienced hires, and a final "as appropriate" (AA) round with a senior manager that mixes design, projects and behaviour.',
    tips: [
      'Do every ⭐ first. Microsoft favours classic problems done cleanly: linked lists, trees and strings come up a lot.',
      'Talk through edge cases and test your code by hand: interviewers watch how you verify, not just whether it compiles.',
      'With 3+ years, expect LLD or HLD in at least one round, often an object-oriented design asked in code.',
      'The AA round decides the offer: prepare your project story and why Microsoft.',
    ],
    dsa: [
      { group: 'Most asked', sections: [
        { name: 'Reported most often in Microsoft interviews', items: ['*Reverse Linked List', '*LRU Cache', '*Lowest Common Ancestor', '*Merge Intervals', '*Number of Islands', '*Longest Palindromic Substring', '*Valid Parentheses', '*Spiral Matrix', 'Serialize / Deserialize Binary Tree', 'Copy List with Random Pointer'] },
      ] },
      { group: 'Arrays & strings', sections: [
        { name: 'Core', items: ['*Two Sum', '*Rotate Image', '*Group Anagrams', '*String to Integer (atoi)', 'Reverse Words in a String', 'Maximum Subarray', 'Set Matrix Zeroes', 'First Missing Positive'] },
      ] },
      { group: 'Linked lists & trees', sections: [
        { name: 'Linked lists', items: ['*Merge Two Sorted Lists', '*Linked List Cycle II', '*Add Two Numbers', 'Reverse Nodes in k-Group', 'Intersection of Two Linked Lists'] },
        { name: 'Trees', items: ['*Level Order Traversal', '*Validate BST', '*Binary Tree Zigzag Level Order Traversal', 'Construct Tree from Preorder + Inorder', 'Populating Next Right Pointers'] },
      ] },
      { group: 'Graphs, DP & design', sections: [
        { name: 'Graphs', items: ['*Course Schedule', '*Clone Graph', 'Word Search', 'Word Ladder'] },
        { name: 'Dynamic programming', items: ['*Climbing Stairs', '*Coin Change', '*Longest Increasing Subsequence', 'Edit Distance', 'Maximal Square'] },
        { name: 'Data structure design', items: ['*Min Stack', '*Implement Trie', 'Design Hit Counter', 'Insert Delete GetRandom O(1)'] },
      ] },
    ],
    lld: [
      { group: 'Object-oriented design (often asked in code)', sections: [
        { name: 'Reported problems', items: [
          '*Elevator System | Controller, elevators, requests · scheduling strategy',
          '*Parking Lot | Floors, spot sizes, tickets · trap: two cars, one spot',
          '*LRU Cache | HashMap + doubly linked list · follow-up: thread-safe',
          'File System (Unix find) | Files and directories · filters combined with AND / OR',
          'Chess | Board, pieces, moves · validate moves per piece',
          'Meeting Room Scheduler | Rooms, bookings, conflicts',
        ] },
      ] },
    ],
    hld: [
      { group: 'High level design (experienced hires)', sections: [
        { name: 'Reported designs', items: [
          '*Collaborative Editor | Office / Teams documents · OT or CRDTs, presence',
          '*Chat App | Teams chat · connections, fan-out, offline sync',
          '*Cloud File Storage | OneDrive · chunked upload, sync conflicts',
          'Notification System | Teams and Outlook notifications',
          'URL Shortener | Base62 IDs, caching',
          'Distributed Rate Limiter | Per tenant across servers',
        ] },
      ] },
    ],
    practice: {
      'Elevator System': 'elevator', 'Parking Lot': 'parking-lot', 'LRU Cache': 'lru-cache', 'File System (Unix find)': 'file-system', 'Chess': 'chess', 'Meeting Room Scheduler': 'meeting-scheduler',
      'Collaborative Editor': 'collaborative-editor', 'Chat App': 'chat-app', 'Cloud File Storage': 'cloud-storage', 'Notification System': 'notification-system',
      'URL Shortener': 'url-shortener', 'Distributed Rate Limiter': 'distributed-rate-limiter',
    },
    links: {
      'Reverse Linked List': [LC('reverse-linked-list')], 'LRU Cache': [LC('lru-cache')], 'Lowest Common Ancestor': [LC('lowest-common-ancestor-of-a-binary-tree')],
      'Merge Intervals': [LC('merge-intervals')], 'Number of Islands': [LC('number-of-islands')], 'Longest Palindromic Substring': [LC('longest-palindromic-substring')],
      'Valid Parentheses': [LC('valid-parentheses')], 'Spiral Matrix': [LC('spiral-matrix')], 'Serialize / Deserialize Binary Tree': [LC('serialize-and-deserialize-binary-tree')],
      'Copy List with Random Pointer': [LC('copy-list-with-random-pointer')], 'Two Sum': [LC('two-sum')], 'Rotate Image': [LC('rotate-image')], 'Group Anagrams': [LC('group-anagrams')],
      'String to Integer (atoi)': [LC('string-to-integer-atoi')], 'Reverse Words in a String': [LC('reverse-words-in-a-string')], 'Maximum Subarray': [LC('maximum-subarray')],
      'Set Matrix Zeroes': [LC('set-matrix-zeroes')], 'First Missing Positive': [LC('first-missing-positive')], 'Merge Two Sorted Lists': [LC('merge-two-sorted-lists')],
      'Linked List Cycle II': [LC('linked-list-cycle-ii')], 'Add Two Numbers': [LC('add-two-numbers')], 'Reverse Nodes in k-Group': [LC('reverse-nodes-in-k-group')],
      'Intersection of Two Linked Lists': [LC('intersection-of-two-linked-lists')], 'Level Order Traversal': [LC('binary-tree-level-order-traversal')],
      'Validate BST': [LC('validate-binary-search-tree')], 'Binary Tree Zigzag Level Order Traversal': [LC('binary-tree-zigzag-level-order-traversal')],
      'Construct Tree from Preorder + Inorder': [LC('construct-binary-tree-from-preorder-and-inorder-traversal')], 'Populating Next Right Pointers': [LC('populating-next-right-pointers-in-each-node')],
      'Course Schedule': [LC('course-schedule')], 'Clone Graph': [LC('clone-graph')], 'Word Search': [LC('word-search')], 'Word Ladder': [LC('word-ladder')],
      'Climbing Stairs': [LC('climbing-stairs')], 'Coin Change': [LC('coin-change')], 'Longest Increasing Subsequence': [LC('longest-increasing-subsequence')],
      'Edit Distance': [LC('edit-distance')], 'Maximal Square': [LC('maximal-square')], 'Min Stack': [LC('min-stack')], 'Implement Trie': [LC('implement-trie-prefix-tree')],
      'Design Hit Counter': [LC('design-hit-counter')], 'Insert Delete GetRandom O(1)': [LC('insert-delete-getrandom-o1')],
    },
    premium: ['Design Hit Counter'],
    lp: [
      { group: 'Behavioural & AA round', sections: [
        { key: 'microsoft-growth', name: 'Growth mindset', gist: 'Microsoft hires for learning: show you seek feedback and change.', look: 'A real mistake, what you learned and what you do differently now.',
          items: ['*Tell me about a time you failed and what you learned.', '*Describe feedback that changed how you work.'] },
        { key: 'microsoft-collab', name: 'Collaboration', gist: 'Work across teams and disagree well.', look: 'A disagreement, how you listened, and the outcome for the customer.',
          items: ['*Tell me about a conflict with another team and how you resolved it.', 'Describe a time you helped someone else succeed.'] },
        { key: 'microsoft-motivation', name: 'Motivation and impact', gist: 'Why Microsoft, and the impact you want to have.', look: 'A specific product or team and how your experience fits.',
          items: ['*Why Microsoft, and why this team?', 'What is the project you are proudest of, and why?'] },
      ] },
    ],
  };

  /* ---------- Uber: a phone screen, then two coding rounds, a system design round and a collaboration & leadership round;
     some teams add a "depth" round in your specialty. Draft from commonly reported interviews. ---------- */
  const UBER = {
    key: 'uber', name: 'Uber',
    lpLabel: 'Collaboration & leadership',
    blurb: 'A coding phone screen, then two coding rounds (often graphs, heaps, intervals and design-flavoured problems), a system design round built around real-time and geo problems, and a collaboration & leadership round. Code quality and test cases matter as much as the algorithm.',
    tips: [
      'Do every ⭐ first. Graphs, heaps and interval problems come up a lot, often wrapped in a ride or map story.',
      'Write production-style code: clear names, small functions and your own test cases at the end.',
      'System design is usually about Uber itself: matching, location tracking, surge, payments. Know geo indexes (geohash, quadtree, H3).',
      'In the leadership round, bring stories with data: what you measured before and after.',
    ],
    dsa: [
      { group: 'Most asked', sections: [
        { name: 'Reported most often in Uber coding rounds', items: ['*Merge Intervals', '*Meeting Rooms II', '*Number of Islands', '*Top K Frequent Elements', '*Course Schedule II', '*LRU Cache', '*Word Search', '*Cheapest Flights Within K Stops', 'Evaluate Division', 'Bus Routes'] },
      ] },
      { group: 'Arrays, intervals & heaps', sections: [
        { name: 'Intervals and scheduling', items: ['*Insert Interval', '*Non-overlapping Intervals', 'Employee Free Time', 'Car Pooling'] },
        { name: 'Heaps', items: ['*K Closest Points to Origin', '*Merge K Sorted Lists', 'Find Median from Data Stream', 'Task Scheduler'] },
      ] },
      { group: 'Graphs & search', sections: [
        { name: 'Graphs', items: ['*Network Delay Time', '*Rotting Oranges', '*Accounts Merge', 'Alien Dictionary', 'Shortest Path in Binary Matrix'] },
        { name: 'Binary search', items: ['*Search in Rotated Sorted Array', 'Koko Eating Bananas', 'Time Based Key-Value Store'] },
      ] },
      { group: 'Strings & DP', sections: [
        { name: 'Core', items: ['*Longest Substring Without Repeating Characters', '*Minimum Window Substring', '*Word Break', 'Decode Ways', 'Coin Change'] },
      ] },
    ],
    lld: [
      { group: 'Low level design and machine coding', sections: [
        { name: 'Reported problems', items: [
          '*Cab Booking | Riders, drivers, matching, trip states, fare strategy · trap: one driver matched twice',
          '*Rate Limiter | Token bucket per user · thread-safe',
          '*Food Delivery | Orders, restaurants, partners, assignment · Uber Eats style',
          'Parking Lot | Floors, spots, tickets',
          'Logging Framework | Levels, appenders, async writes',
        ] },
      ] },
    ],
    hld: [
      { group: 'System design', sections: [
        { name: 'Reported designs', items: [
          '*Ride Hailing | Driver location ingestion, geo index, matching, trip state machine',
          '*Food Delivery Platform | Orders, partner assignment, ETAs',
          '*Payment System | Idempotency, ledger, retries with the payment provider',
          'Notification System | Trip updates on push and SMS',
          'Distributed Rate Limiter | Per rider and per API key',
          'Unique ID Generator | Trip and order IDs at scale',
        ] },
      ] },
    ],
    practice: {
      'Cab Booking': 'cab-booking', 'Rate Limiter': 'rate-limiter', 'Food Delivery': 'food-delivery', 'Parking Lot': 'parking-lot', 'Logging Framework': 'logging-framework',
      'Ride Hailing': 'ride-hailing', 'Food Delivery Platform': 'food-delivery-platform', 'Payment System': 'payment-system', 'Notification System': 'notification-system',
      'Distributed Rate Limiter': 'distributed-rate-limiter', 'Unique ID Generator': 'unique-id-generator',
    },
    links: {
      'Merge Intervals': [LC('merge-intervals')], 'Meeting Rooms II': [LC('meeting-rooms-ii')], 'Number of Islands': [LC('number-of-islands')], 'Top K Frequent Elements': [LC('top-k-frequent-elements')],
      'Course Schedule II': [LC('course-schedule-ii')], 'LRU Cache': [LC('lru-cache')], 'Word Search': [LC('word-search')], 'Cheapest Flights Within K Stops': [LC('cheapest-flights-within-k-stops')],
      'Evaluate Division': [LC('evaluate-division')], 'Bus Routes': [LC('bus-routes')], 'Insert Interval': [LC('insert-interval')], 'Non-overlapping Intervals': [LC('non-overlapping-intervals')],
      'Employee Free Time': [LC('employee-free-time')], 'Car Pooling': [LC('car-pooling')], 'K Closest Points to Origin': [LC('k-closest-points-to-origin')],
      'Merge K Sorted Lists': [LC('merge-k-sorted-lists')], 'Find Median from Data Stream': [LC('find-median-from-data-stream')], 'Task Scheduler': [LC('task-scheduler')],
      'Network Delay Time': [LC('network-delay-time')], 'Rotting Oranges': [LC('rotting-oranges')], 'Accounts Merge': [LC('accounts-merge')], 'Alien Dictionary': [LC('alien-dictionary')],
      'Shortest Path in Binary Matrix': [LC('shortest-path-in-binary-matrix')], 'Search in Rotated Sorted Array': [LC('search-in-rotated-sorted-array')],
      'Koko Eating Bananas': [LC('koko-eating-bananas')], 'Time Based Key-Value Store': [LC('time-based-key-value-store')],
      'Longest Substring Without Repeating Characters': [LC('longest-substring-without-repeating-characters')], 'Minimum Window Substring': [LC('minimum-window-substring')],
      'Word Break': [LC('word-break')], 'Decode Ways': [LC('decode-ways')], 'Coin Change': [LC('coin-change')],
    },
    premium: ['Meeting Rooms II', 'Employee Free Time', 'Alien Dictionary'],
    lp: [
      { group: 'Collaboration & leadership', sections: [
        { key: 'uber-impact', name: 'Impact with data', gist: 'Show what you changed and how you measured it.', look: 'A before-and-after number and your part in it.',
          items: ['*Tell me about the project with the biggest impact you have shipped.', '*How did you decide what to build first?'] },
        { key: 'uber-conflict', name: 'Disagree and decide', gist: 'Push back with data, then commit.', look: 'A real disagreement, the data you brought, the decision and what happened.',
          items: ['*Tell me about a time you disagreed with a technical decision.', 'Describe a time you changed your mind.'] },
        { key: 'uber-motivation', name: 'Motivation', gist: 'Why Uber, and which problem you want to work on.', look: 'A specific product area (matching, maps, payments, Eats) and why it excites you.',
          items: ['*Why Uber?', 'Which Uber product would you improve, and how?'] },
      ] },
    ],
  };
  const LIST = [AMAZON, GOOGLE, ADOBE, FLIPKART, MICROSOFT, UBER];
  const TRACKS = [['dsa', 'DSA'], ['lld', 'LLD'], ['hld', 'HLD'], ['lp', 'Leadership principles']];

  /* The lesson on this site that teaches an item: the company's own pick first, else the build's match
     (assets/gen/xlinks.js, from the topics' practice problems and names). { href, name } or null. */
  function lesson(co, track, name) {
    const X = window.YTBXL, own = (co.site || {})[name];
    if (own) { const k = (own.match(/^dsa\/([\w-]+)/) || [])[1]; return { href: own, name: (X && k && X.names[k]) || '' }; }
    const k = X && (X[track] || {})[X.norm(name)];
    if (!k) return null;
    if (track === 'dsa') return { href: `dsa/${k}/`, name: X.names[k] };
    const [t, key] = k.includes(':') ? k.split(':') : [track, k]; // "hld:api-design": a lesson in the other track
    return { href: `${t}/${key}/`, name: X.names[t + ':' + key] };
  }

  // DSA questions that have a coding-round mock interview on this site (any company's list)
  const DSA_PRACTICE = { 'Two Sum': 'two-sum', 'Valid Parentheses': 'valid-parentheses', 'Longest Substring Without Repeating Characters': 'longest-substring',
    'Merge Intervals': 'merge-intervals', 'Number of Islands': 'number-of-islands', 'Top K Frequent Elements': 'top-k-frequent', 'Coin Change': 'coin-change',
    'Product of Array Except Self': 'product-except-self', 'Search in Rotated Sorted Array': 'search-rotated-array', 'Course Schedule I': 'course-schedule',
    'Course Schedule': 'course-schedule', 'Kth Largest Element': 'kth-largest', 'Kth Largest Element in an Array': 'kth-largest', 'Daily Temperatures': 'daily-temperatures' };

  /* Flatten one company's track into groups → sections → items with stable ids. */
  function items(co, track) {
    return (co[track] || []).map((g) => ({
      group: g.group,
      sections: g.sections.map((s) => ({
        name: s.name, key: s.key || '', gist: s.gist || '', look: s.look || '',
        items: s.items.map((raw) => {
          const star = raw.startsWith('*'), body = star ? raw.slice(1) : raw;
          const [name, hint] = body.split(' | ');
          const p = (co.practice || {})[name] || (track === 'dsa' ? DSA_PRACTICE[name] : null);
          return {
            id: `${track}:${name}`, name, hint: hint || '', star,
            links: (co.links || {})[name] || [], premium: (co.premium || []).includes(name), site: lesson(co, track, name), track,
            practice: p ? { slug: p.replace(/^~/, ''), closest: p.startsWith('~') } : null,
            patterns: (co.patterns || {})[name] || [],
          };
        }),
      })),
    }));
  }

  // the behavioural track's name differs per company (Amazon: Leadership principles, Google: Googleyness & leadership, ...)
  const label = (co, t) => (t === 'lp' && co.lpLabel) || (TRACKS.find(([k]) => k === t) || [])[1] || t;
  window.YTBCompanies = { list: LIST, tracks: TRACKS, label, get: (k) => LIST.find((c) => c.key === k) || null, items };
})();
