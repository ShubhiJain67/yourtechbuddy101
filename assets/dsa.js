/* DSA topics: data + step-by-step visualizers. Used by dsa/index.html and the search palette.
   Each visualizer is a generator over an array that yields frames { a, mark: {index: class}, note }. */
(function () {
  const O = (best, avg, worst, space, stable, inPlace) => ({ best, avg, worst, space, stable, inPlace });

  const T = [
    /* ---------- Sorting ---------- */
    { key: 'bubble-sort', name: 'Bubble Sort', cat: 'Sorting', viz: 'bubble', videos: { hi: 'LqCjI9_Uc3w', en: 'euL-Dk2PPgw' },
      code: 'https://github.com/ShubhiJain67/YouTube/blob/master/Sorting/BubbleSort.java',
      intent: 'Walk the array again and again, swapping neighbours that are out of order, until a pass makes no swaps.',
      when: 'Teaching, tiny arrays, or data that is already almost sorted (with the early-exit check it finishes in one pass).',
      cx: O('O(n)', 'O(n²)', 'O(n²)', 'O(1)', true, true),
      practice: { title: 'Bubble sort with early exit', ask: 'Sort {5, 2, 9, 1, 5, 6} with bubble sort, but stop as soon as a full pass makes no swaps. Print the sorted array and how many passes ran.', expect: ['sorted: [1, 2, 5, 5, 6, 9]', 'passes: 4'] } },
    { key: 'selection-sort', name: 'Selection Sort', cat: 'Sorting', viz: 'selection', videos: { hi: 'dT-ewRrj3yc', en: 'f1VldLH6lsg' },
      code: 'https://github.com/ShubhiJain67/YouTube/blob/master/Sorting/SelectionSort.java',
      intent: 'Find the smallest element in the unsorted part and swap it to the front. Repeat for the rest.',
      when: 'When writes are expensive: it does at most n − 1 swaps, fewer than any other simple sort.',
      cx: O('O(n²)', 'O(n²)', 'O(n²)', 'O(1)', false, true),
      practice: { title: 'Selection sort, descending', ask: 'Change selection sort so it sorts {5, 2, 9, 1, 5, 6} from largest to smallest by selecting the maximum each round.', expect: ['[9, 6, 5, 5, 2, 1]'] } },
    { key: 'insertion-sort', name: 'Insertion Sort', cat: 'Sorting', viz: 'insertion', videos: { hi: 'beTywE4oUvc', en: '4154gxLtGtA' },
      code: 'https://github.com/ShubhiJain67/YouTube/blob/master/Sorting/InsertionSort.java',
      intent: 'Take the next element and shift it left into its place among the already-sorted elements, like sorting cards in your hand.',
      when: 'Small or nearly sorted arrays. Real libraries use it for short runs inside merge sort and quick sort.',
      cx: O('O(n)', 'O(n²)', 'O(n²)', 'O(1)', true, true),
      practice: { title: 'Count the shifts', ask: 'Run insertion sort on {5, 2, 9, 1, 5, 6} and count how many times an element is shifted one place to the right.', expect: ['sorted: [1, 2, 5, 5, 6, 9]', 'shifts: 6'] } },
    { key: 'merge-sort', name: 'Merge Sort', cat: 'Sorting', viz: 'mergeSort', videos: { hi: 'nqmMbnexrNA', en: 'K82waOHhZpk' },
      code: 'https://github.com/ShubhiJain67/YouTube/blob/master/Sorting/MergeSort.java',
      intent: 'Split the array in half, sort each half, then merge the two sorted halves. Divide and conquer.',
      when: 'You need guaranteed O(n log n) and a stable sort, or you are sorting linked lists or data too big for memory.',
      cx: O('O(n log n)', 'O(n log n)', 'O(n log n)', 'O(n)', true, false),
      practice: { title: 'Count inversions', ask: 'An inversion is a pair i < j with a[i] > a[j]. Use merge sort to count the inversions in {5, 2, 9, 1, 5, 6} in O(n log n).', expect: ['inversions: 6'] } },
    { key: 'quick-sort', name: 'Quick Sort', cat: 'Sorting', viz: 'quick', videos: { hi: 'SDTCghBEBTM', en: 'DSPWt95Lri8' },
      code: 'https://github.com/ShubhiJain67/YouTube/blob/master/Sorting/QuickSort.java',
      intent: 'Pick a pivot, partition so smaller elements go left and larger go right, then sort both sides the same way.',
      when: 'General-purpose in-memory sorting. Fast in practice; pick a random pivot to avoid the O(n²) worst case.',
      cx: O('O(n log n)', 'O(n log n)', 'O(n²)', 'O(log n)', false, true),
      practice: { title: 'Kth smallest with quickselect', ask: 'Find the 3rd smallest element of {5, 2, 9, 1, 5, 6} without fully sorting: partition, then recurse only into the side that holds index k − 1.', expect: ['3rd smallest: 5'] } },
    { key: 'heap-sort', name: 'Heap Sort', cat: 'Sorting', viz: 'heap', videos: { hi: 'ituRbhZb0wc', en: 'OHM6H1P5pAQ' },
      intent: 'Build a max-heap, then repeatedly swap the root (the largest) to the end and fix the heap for the rest.',
      when: 'You need O(n log n) worst case with O(1) extra space. Heaps also power priority queues and top-K problems.',
      cx: O('O(n log n)', 'O(n log n)', 'O(n log n)', 'O(1)', false, true), java: "import java.util.*;\n\n// Heap sort: build a max-heap, then keep moving the largest value to the end.\npublic class Main {\n    static void heapSort(int[] a) {\n        int n = a.length;\n        for (int i = n / 2 - 1; i >= 0; i--) siftDown(a, i, n);   // build the heap bottom-up: O(n)\n        for (int end = n - 1; end > 0; end--) {\n            swap(a, 0, end);          // the root is the largest: put it in its final place\n            siftDown(a, 0, end);      // fix the heap for the part that is still unsorted\n        }\n    }\n\n    static void siftDown(int[] a, int i, int size) {\n        while (true) {\n            int big = i, l = 2 * i + 1, r = 2 * i + 2;\n            if (l < size && a[l] > a[big]) big = l;\n            if (r < size && a[r] > a[big]) big = r;\n            if (big == i) return;\n            swap(a, i, big);\n            i = big;\n        }\n    }\n\n    static void swap(int[] a, int i, int j) { int t = a[i]; a[i] = a[j]; a[j] = t; }\n\n    public static void main(String[] args) {\n        int[] a = {5, 2, 9, 1, 5, 6};\n        heapSort(a);\n        System.out.println(Arrays.toString(a));\n        int[] b = {3, -1, 0, 3, 8, 2, 7};\n        heapSort(b);\n        System.out.println(Arrays.toString(b));\n    }\n}\n",
      practice: { title: 'Top 3 largest', ask: 'Print the 3 largest numbers of {5, 2, 9, 1, 5, 6} in descending order using a min-heap of size 3 (PriorityQueue).', expect: ['[9, 6, 5]'] } },
    { key: 'counting-sort', name: 'Counting Sort', cat: 'Sorting', viz: 'counting', videos: { hi: 'fO9Hi6AtpjQ', en: '49ijczGRR2Y' },
      code: 'https://github.com/ShubhiJain67/YouTube/blob/master/Sorting/CountingSort.java',
      intent: 'Count how many times each value appears, then write the values back in order. No comparisons at all.',
      when: 'Integers or keys in a small known range, like ages, grades or characters.',
      cx: O('O(n + k)', 'O(n + k)', 'O(n + k)', 'O(n + k)', true, false),
      practice: { title: 'Sort the letters of a word', ask: 'Use counting sort over the 26 lowercase letters to sort the characters of "banana".', expect: ['aaabnn'] } },
    { key: 'sorting-compared', name: 'All Sorts Compared', cat: 'Sorting', viz: null, videos: { hi: 'oxAYBeLG51I', en: 'zzSiKWvXi8A' },
      code: 'https://github.com/ShubhiJain67/YouTube/',
      intent: 'Every sort side by side: time, space, stability and when to reach for each one.',
      when: 'Interviews love "which sort would you use and why". Stability, memory and the shape of the data decide it.',
      cx: null,
      practice: { title: 'Stable sort by age', ask: 'Sort (Asha,25), (Bob,22), (Chen,25), (Dev,22) by age so people with the same age keep their original order. Which of the sorts on this page could you use?', expect: ['Bob 22', 'Dev 22', 'Asha 25', 'Chen 25'] } },

    /* ---------- Building blocks ---------- */
    { key: 'merge-algorithm', name: "Merge Pattern: Two Sorted Arrays", cat: "Two pointers", viz: 'merge', videos: { hi: '1esTEh7ZN74', en: 'UbDFG7IDWAY' },
      code: 'https://github.com/ShubhiJain67/YouTube/blob/master/Algorithms/Merge.java',
      intent: 'Combine two sorted arrays into one sorted array by repeatedly taking the smaller front element.',
      when: 'The heart of merge sort, and of problems like merging sorted lists, intervals or log files.',
      cx: O('O(n + m)', 'O(n + m)', 'O(n + m)', 'O(n + m)', true, false),
      practice: { title: 'Merge three sorted arrays', ask: 'Merge {1, 4, 7}, {2, 5, 8} and {3, 6, 9} into one sorted array in a single pass with three pointers.', expect: ['[1, 2, 3, 4, 5, 6, 7, 8, 9]'] } },
    { key: 'partition', name: 'Partition Algorithm', cat: "Two pointers", viz: 'partition', videos: { hi: 'lRv4MTkBx6A', en: 'e8X8jYxZxSw' },
      code: 'https://github.com/ShubhiJain67/YouTube/blob/master/Algorithms/Partition.java',
      intent: 'Rearrange around a pivot so everything smaller sits on its left and everything larger on its right, in one pass.',
      when: 'The heart of quick sort and quickselect, and of "move all X to one side" problems.',
      cx: O('O(n)', 'O(n)', 'O(n)', 'O(1)', false, true),
      practice: { title: 'Negatives to the left', ask: 'Rearrange {3, -1, 4, -5, 9, -2} in place so every negative number comes before every positive one, in one pass.', expect: ['first 3 are negative: true'] } },

    /* ---------- Problems ---------- */
    { key: 'sort-012', name: "Dutch National Flag (3-way Partition)", cat: "Two pointers", viz: 'dutch', videos: { en: 'd50nGwy_WCc' },
      code: 'https://github.com/ShubhiJain67/YouTube/blob/master/GeeksForGeeks/SortArrayOf0s1s2s.java',
      intent: 'Sort an array of only 0s, 1s and 2s in one pass with three pointers (the Dutch national flag algorithm).',
      when: 'Any three-way split: low / middle / high, or partitioning around a pivot that appears many times.',
      cx: O('O(n)', 'O(n)', 'O(n)', 'O(1)', false, true),
      practice: { title: 'Evens before odds', ask: 'Rearrange {12, 7, 4, 9, 10, 3} in place so all even numbers come first, using two pointers in one pass.', expect: ['evens then odds: true'] } },
    { key: 'merge-without-extra-space', name: 'Merge Without Extra Space', cat: "Two pointers", viz: 'gap', videos: { en: 'HjoA15ocpT4' },
      code: 'https://github.com/ShubhiJain67/YouTube/blob/master/GeeksForGeeks/MergeWithoutExtraSpace.java',
      intent: 'Merge two sorted arrays in place so the first holds the smallest values, using the shrinking-gap method.',
      when: 'Memory is tight and you must merge without a third array.',
      cx: O('O((n+m) log(n+m))', 'O((n+m) log(n+m))', 'O((n+m) log(n+m))', 'O(1)', false, true),
      practice: { title: 'Merge in place', ask: 'Given a = {1, 4, 7, 8, 10} and b = {2, 3, 9}, rearrange without a third array so a holds the 5 smallest and b the rest, both sorted.', expect: ['a: [1, 2, 3, 4, 7]', 'b: [8, 9, 10]'] } },
    { key: 'merge-two-sorted-lists', name: 'Merge Two Sorted Lists', cat: "Linked lists", viz: 'merge', videos: { en: 'g05Kn8FxVGc' },
      code: 'https://github.com/ShubhiJain67/LeetCode/blob/master/Easy/251_MergeTwoSortedLists.java',
      intent: 'Splice two sorted linked lists into one by always linking the smaller head next (LeetCode 21).',
      when: 'Linked-list merging, and the building block of merge K sorted lists.',
      cx: O('O(n + m)', 'O(n + m)', 'O(n + m)', 'O(1)', true, true),
      practice: { title: 'Merge K sorted lists', ask: 'Merge the lists [1, 4, 5], [1, 3, 4] and [2, 6] into one sorted list. Try a min-heap of the current heads.', expect: ['[1, 1, 2, 3, 4, 4, 5, 6]'] } },

    /* ---------- Graphs: follows the Graph DSA playlist order (videos coming soon). Final order is set by PLAYLIST_ORDER below. ---------- */
    { key: 'bfs', name: "BFS & Shortest Path (Unweighted)", cat: 'Graphs', viz: 'bfs', graph: true, weighted: false, videos: {}, code: null,
      intent: "Explore level by level from a start node using a queue. In an unweighted graph it finds the fewest hops to every node.",
      when: "Shortest path when every edge costs the same: grids, word ladders, \u201cminimum moves\u201d, rotting oranges, multi-source spread.",
      cx: { time: 'O(V + E)', space: 'O(V)', graph: 'Any, unweighted' }, py: "from collections import deque\n\n# Breadth-first search: visit nodes level by level from a start node.\n# Also gives the shortest number of edges (hops) to every node in an unweighted graph.\n\n\ndef build_graph(n, edges):\n    adj = [[] for _ in range(n)]\n    for u, v in edges:          # undirected: store both directions\n        adj[u].append(v)\n        adj[v].append(u)\n    return adj\n\n\ndef bfs(adj, start):\n    dist = [-1] * len(adj)      # -1 = not visited yet\n    dist[start] = 0\n    queue = deque([start])\n    order = []\n    while queue:\n        u = queue.popleft()     # take from the front\n        order.append(chr(ord(\"A\") + u))\n        for v in adj[u]:\n            if dist[v] == -1:   # mark when queued, not when popped\n                dist[v] = dist[u] + 1\n                queue.append(v) # add to the back\n    return order, dist\n\n\n# A=0 B=1 C=2 D=3 E=4 F=5 G=6\nedges = [(0, 1), (0, 2), (1, 2), (1, 3), (2, 4), (3, 4), (3, 5), (4, 5), (5, 6)]\norder, dist = bfs(build_graph(7, edges), 0)\nprint(\"Visit order:\", \" \".join(order))\nprint(\"Hops from A:\", dist)\n", java: "import java.util.*;\n\n// Breadth-first search: visit nodes level by level from a start node.\n// Also gives the shortest number of edges (hops) to every node in an unweighted graph.\nclass Main {\n    static List<List<Integer>> graph(int n, int[][] edges) {\n        List<List<Integer>> adj = new ArrayList<>();\n        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());\n        for (int[] e : edges) { adj.get(e[0]).add(e[1]); adj.get(e[1]).add(e[0]); } // undirected\n        return adj;\n    }\n\n    static int[] bfs(List<List<Integer>> adj, int start) {\n        int[] dist = new int[adj.size()];\n        Arrays.fill(dist, -1);                 // -1 = not visited yet\n        Deque<Integer> queue = new ArrayDeque<>();\n        dist[start] = 0;\n        queue.add(start);\n        while (!queue.isEmpty()) {\n            int u = queue.poll();\n            System.out.print((char) ('A' + u) + \" \");\n            for (int v : adj.get(u)) {\n                if (dist[v] == -1) {           // mark when queued, not when popped\n                    dist[v] = dist[u] + 1;\n                    queue.add(v);\n                }\n            }\n        }\n        System.out.println();\n        return dist;\n    }\n\n    public static void main(String[] args) {\n        // A=0 B=1 C=2 D=3 E=4 F=5 G=6\n        int[][] edges = {{0,1},{0,2},{1,2},{1,3},{2,4},{3,4},{3,5},{4,5},{5,6}};\n        System.out.print(\"Visit order: \");\n        int[] dist = bfs(graph(7, edges), 0);\n        System.out.println(\"Hops from A: \" + Arrays.toString(dist));\n    }\n}\n",
      practice: { title: "Count connected components", ask: "Given n = 7 and edges 0-1, 1-2, 3-4, count how many separate groups of nodes there are using BFS (start a new BFS from every unvisited node).", expect: ["components: 4"] } },
    { key: 'dfs', name: "DFS (Depth-First Search)", cat: 'Graphs', viz: 'dfs', graph: true, weighted: false, videos: {}, code: null,
      intent: "Go as deep as possible along one path, then backtrack. Recursion or an explicit stack does the bookkeeping.",
      when: "Exploring every path or region: islands, flood fill, cycle checks, topological order, connected components, backtracking.",
      cx: { time: 'O(V + E)', space: 'O(V)', graph: 'Any' }, py: "# Depth-first search: go as deep as possible along one path, then backtrack.\n# Shown both recursively and with an explicit stack.\n\n\ndef build_graph(n, edges):\n    adj = [[] for _ in range(n)]\n    for u, v in edges:          # undirected: store both directions\n        adj[u].append(v)\n        adj[v].append(u)\n    return adj\n\n\ndef dfs(adj, u, seen, order):\n    seen[u] = True\n    order.append(chr(ord(\"A\") + u))\n    for v in adj[u]:\n        if not seen[v]:\n            dfs(adj, v, seen, order)    # the call stack remembers where to come back to\n\n\ndef dfs_iterative(adj, start):\n    visited = [False] * len(adj)\n    stack = [start]\n    order = []\n    while stack:\n        u = stack.pop()                 # take from the top\n        if visited[u]:\n            continue                    # pushed twice, already done\n        visited[u] = True\n        order.append(chr(ord(\"A\") + u))\n        for v in reversed(adj[u]):      # reversed keeps the same order as recursion\n            if not visited[v]:\n                stack.append(v)\n    return order\n\n\n# A=0 B=1 C=2 D=3 E=4 F=5 G=6\nedges = [(0, 1), (0, 2), (1, 2), (1, 3), (2, 4), (3, 4), (3, 5), (4, 5), (5, 6)]\nadj = build_graph(7, edges)\norder = []\ndfs(adj, 0, [False] * 7, order)\nprint(\"Recursive:\", \" \".join(order))\nprint(\"Iterative:\", \" \".join(dfs_iterative(adj, 0)))\n", java: "import java.util.*;\n\n// Depth-first search: go as deep as possible along one path, then backtrack.\n// Shown both recursively and with an explicit stack.\nclass Main {\n    static List<List<Integer>> adj = new ArrayList<>();\n    static boolean[] seen;\n\n    static void dfs(int u) {\n        seen[u] = true;\n        System.out.print((char) ('A' + u) + \" \");\n        for (int v : adj.get(u)) if (!seen[v]) dfs(v);\n    }\n\n    static void dfsIterative(int start) {\n        boolean[] visited = new boolean[adj.size()];\n        Deque<Integer> stack = new ArrayDeque<>();\n        stack.push(start);\n        while (!stack.isEmpty()) {\n            int u = stack.pop();\n            if (visited[u]) continue;\n            visited[u] = true;\n            System.out.print((char) ('A' + u) + \" \");\n            List<Integer> next = adj.get(u);\n            for (int i = next.size() - 1; i >= 0; i--) if (!visited[next.get(i)]) stack.push(next.get(i)); // keep the same order as recursion\n        }\n    }\n\n    public static void main(String[] args) {\n        int n = 7; // A..G\n        int[][] edges = {{0,1},{0,2},{1,2},{1,3},{2,4},{3,4},{3,5},{4,5},{5,6}};\n        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());\n        for (int[] e : edges) { adj.get(e[0]).add(e[1]); adj.get(e[1]).add(e[0]); }\n        seen = new boolean[n];\n        System.out.print(\"Recursive: \");\n        dfs(0);\n        System.out.print(\"\\nIterative: \");\n        dfsIterative(0);\n        System.out.println();\n    }\n}\n",
      practice: { title: "Does a path exist?", ask: "n = 6, edges 0-1, 0-2, 3-5, 5-4, 4-3. Use DFS to check whether you can reach 5 from 0, and 2 from 0.", expect: ["0 -> 5: false", "0 -> 2: true"] } },
    { key: 'topological-sort', name: "Topological Sort (DFS & Kahn's)", cat: 'Graphs', viz: 'topo', graph: true, weighted: false, videos: {}, code: null,
      intent: "Order the nodes of a directed acyclic graph so every edge points forward. Repeatedly take a node with no incoming edges.",
      when: "Ordering with prerequisites: course schedules, build steps, task pipelines. If not every node comes out, there is a cycle. Relaxing edges in this order also gives shortest paths in a DAG, even with negative weights.",
      cx: { time: 'O(V + E)', space: 'O(V)', graph: 'Directed, acyclic' }, py: "from collections import deque\n\n# Topological sort (Kahn's algorithm): repeatedly take a node with no incoming edges.\n# Works only on a directed acyclic graph; if not every node comes out, there is a cycle.\n\n\ndef topo_sort(n, edges):\n    adj = [[] for _ in range(n)]\n    indegree = [0] * n\n    for u, v in edges:\n        adj[u].append(v)\n        indegree[v] += 1\n    queue = deque(i for i in range(n) if indegree[i] == 0)\n    order = []\n    while queue:\n        u = queue.popleft()\n        order.append(u)\n        for v in adj[u]:\n            indegree[v] -= 1\n            if indegree[v] == 0:\n                queue.append(v)\n    return order if len(order) == n else None   # None = the graph has a cycle\n\n\n# A->B, A->C, B->D, C->D, C->E, D->F, E->F, F->G\nedges = [(0, 1), (0, 2), (1, 3), (2, 3), (2, 4), (3, 5), (4, 5), (5, 6)]\nprint(\"Order:\", \" \".join(chr(65 + u) for u in topo_sort(7, edges)))\nprint(\"With a cycle:\", topo_sort(3, [(0, 1), (1, 2), (2, 0)]))\n", java: "import java.util.*;\n\n// Topological sort (Kahn's algorithm): repeatedly take a node with no incoming edges.\n// Works only on a directed acyclic graph; if not every node comes out, there is a cycle.\nclass Main {\n    static List<Integer> topoSort(int n, int[][] edges) {\n        List<List<Integer>> adj = new ArrayList<>();\n        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());\n        int[] indegree = new int[n];\n        for (int[] e : edges) { adj.get(e[0]).add(e[1]); indegree[e[1]]++; }\n\n        Deque<Integer> queue = new ArrayDeque<>();\n        for (int i = 0; i < n; i++) if (indegree[i] == 0) queue.add(i);\n\n        List<Integer> order = new ArrayList<>();\n        while (!queue.isEmpty()) {\n            int u = queue.poll();\n            order.add(u);\n            for (int v : adj.get(u)) if (--indegree[v] == 0) queue.add(v);\n        }\n        return order.size() == n ? order : null; // null = the graph has a cycle\n    }\n\n    public static void main(String[] args) {\n        // A->B, A->C, B->D, C->D, C->E, D->F, E->F, F->G\n        int[][] edges = {{0,1},{0,2},{1,3},{2,3},{2,4},{3,5},{4,5},{5,6}};\n        StringBuilder sb = new StringBuilder(\"Order: \");\n        for (int u : topoSort(7, edges)) sb.append((char) ('A' + u)).append(' ');\n        System.out.println(sb.toString().trim());\n        int[][] withCycle = {{0,1},{1,2},{2,0}};\n        System.out.println(\"With a cycle: \" + topoSort(3, withCycle));\n    }\n}\n",
      practice: { title: "Course Schedule II", ask: "4 courses; to take 1 you need 0, for 2 you need 0, for 3 you need 1 and 2. Print one valid order to take all courses.", expect: ["[0, 1, 2, 3]"] } },
    { key: 'cycle-detection', name: "Cycle Detection (Undirected & Directed)", cat: 'Graphs', viz: 'cycle', graph: true, weighted: false, videos: {}, code: null,
      intent: "Undirected: DFS and remember the parent; reaching a visited node that is not your parent is a cycle. Directed: parent tracking fails, so use three colours: white (new), gray (on the current path), black (finished). Meeting a gray node again is a back edge, which means a cycle.",
      when: "Deadlock and dependency checks, \u201ccan all courses be finished\u201d, validating that a graph is a DAG.",
      cx: { time: 'O(V + E)', space: 'O(V)', graph: 'Directed' }, py: "# Cycle detection in a directed graph with DFS and three colours:\n# WHITE = not visited, GRAY = on the current DFS path, BLACK = finished.\n# Reaching a GRAY node again means we found a back edge, so there is a cycle.\nWHITE, GRAY, BLACK = 0, 1, 2\n\n\ndef has_cycle(n, edges):\n    adj = [[] for _ in range(n)]\n    for u, v in edges:\n        adj[u].append(v)\n    color = [WHITE] * n\n\n    def dfs(u):\n        color[u] = GRAY\n        for v in adj[u]:\n            if color[v] == GRAY:\n                print(f\"Back edge {chr(65 + u)} -> {chr(65 + v)}\")\n                return True\n            if color[v] == WHITE and dfs(v):\n                return True\n        color[u] = BLACK\n        return False\n\n    return any(color[i] == WHITE and dfs(i) for i in range(n))\n\n\ndag = [(0, 1), (0, 2), (1, 3), (2, 3), (2, 4), (3, 5), (4, 5), (5, 6)]\nprint(\"DAG has cycle:\", has_cycle(7, dag))\nwith_back_edge = dag + [(6, 3)]    # G -> D\nprint(\"With G -> D has cycle:\", has_cycle(7, with_back_edge))\n", java: "import java.util.*;\n\n// Cycle detection in a directed graph with DFS and three colours:\n// WHITE = not visited, GRAY = on the current DFS path, BLACK = finished.\n// Reaching a GRAY node again means we found a back edge, so there is a cycle.\nclass Main {\n    static final int WHITE = 0, GRAY = 1, BLACK = 2;\n    static List<List<Integer>> adj = new ArrayList<>();\n    static int[] color;\n\n    static boolean dfs(int u) {\n        color[u] = GRAY;\n        for (int v : adj.get(u)) {\n            if (color[v] == GRAY) {\n                System.out.println(\"Back edge \" + (char) ('A' + u) + \" -> \" + (char) ('A' + v));\n                return true;\n            }\n            if (color[v] == WHITE && dfs(v)) return true;\n        }\n        color[u] = BLACK;\n        return false;\n    }\n\n    static boolean hasCycle(int n, int[][] edges) {\n        adj = new ArrayList<>();\n        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());\n        for (int[] e : edges) adj.get(e[0]).add(e[1]);\n        color = new int[n];\n        for (int i = 0; i < n; i++) if (color[i] == WHITE && dfs(i)) return true;\n        return false;\n    }\n\n    public static void main(String[] args) {\n        int[][] dag = {{0,1},{0,2},{1,3},{2,3},{2,4},{3,5},{4,5},{5,6}};\n        System.out.println(\"DAG has cycle: \" + hasCycle(7, dag));\n        int[][] withBackEdge = {{0,1},{0,2},{1,3},{2,3},{2,4},{3,5},{4,5},{5,6},{6,3}}; // G -> D\n        System.out.println(\"With G -> D has cycle: \" + hasCycle(7, withBackEdge));\n    }\n}\n",
      practice: { title: "Can you finish all courses?", ask: "2 courses. Case 1: course 1 needs course 0. Case 2: course 1 needs 0 and course 0 needs 1. Print whether each is possible.", expect: ["case 1: true", "case 2: false"] } },
    { key: 'union-find', name: "Union-Find (DSU)", cat: 'Graphs', viz: 'dsu', graph: true, weighted: false, videos: {}, code: null,
      intent: "Keep disjoint sets with a parent array. find() returns a set\u2019s root; union() joins two roots. Path compression and union by rank make both nearly O(1).",
      when: "Dynamic connectivity: number of provinces, redundant connection, accounts merge, and the cycle check inside Kruskal\u2019s.",
      cx: { time: '≈ O(1) per operation', space: 'O(V)', graph: 'Undirected' }, py: "# Union-Find (Disjoint Set Union) with path compression and union by rank.\n# find() and union() are almost O(1) each. Used for connected components and cycle checks.\n\n\nclass DSU:\n    def __init__(self, n):\n        self.parent = list(range(n))\n        self.rank = [0] * n\n\n    def find(self, x):\n        if self.parent[x] != x:\n            self.parent[x] = self.find(self.parent[x])   # path compression\n        return self.parent[x]\n\n    def union(self, a, b):\n        ra, rb = self.find(a), self.find(b)\n        if ra == rb:\n            return False                                  # already connected\n        if self.rank[ra] < self.rank[rb]:\n            ra, rb = rb, ra\n        self.parent[rb] = ra                              # attach the shorter tree under the taller one\n        if self.rank[ra] == self.rank[rb]:\n            self.rank[ra] += 1\n        return True\n\n\nn = 7  # A..G\nedges = [(0, 1), (0, 2), (1, 2), (1, 3), (2, 4), (3, 4), (3, 5), (4, 5), (5, 6)]\ndsu = DSU(n)\ncomponents = n\nfor u, v in edges:\n    if dsu.union(u, v):\n        components -= 1\n    else:\n        print(f\"Edge {chr(65 + u)}-{chr(65 + v)} closes a cycle\")\nprint(\"Components:\", components)\nprint(\"A and G connected:\", dsu.find(0) == dsu.find(6))\n", java: "import java.util.*;\n\n// Union-Find (Disjoint Set Union) with path compression and union by rank.\n// find() and union() are almost O(1) each. Used for connected components and cycle checks.\nclass Main {\n    static class DSU {\n        int[] parent, rank;\n        DSU(int n) {\n            parent = new int[n];\n            rank = new int[n];\n            for (int i = 0; i < n; i++) parent[i] = i;\n        }\n        int find(int x) {\n            if (parent[x] != x) parent[x] = find(parent[x]); // path compression\n            return parent[x];\n        }\n        boolean union(int a, int b) {\n            int ra = find(a), rb = find(b);\n            if (ra == rb) return false;                      // already connected\n            if (rank[ra] < rank[rb]) { int t = ra; ra = rb; rb = t; }\n            parent[rb] = ra;                                 // attach the shorter tree under the taller one\n            if (rank[ra] == rank[rb]) rank[ra]++;\n            return true;\n        }\n    }\n\n    public static void main(String[] args) {\n        int n = 7; // A..G\n        int[][] edges = {{0,1},{0,2},{1,2},{1,3},{2,4},{3,4},{3,5},{4,5},{5,6}};\n        DSU dsu = new DSU(n);\n        int components = n;\n        for (int[] e : edges) {\n            if (dsu.union(e[0], e[1])) components--;\n            else System.out.println(\"Edge \" + (char) ('A' + e[0]) + \"-\" + (char) ('A' + e[1]) + \" closes a cycle\");\n        }\n        System.out.println(\"Components: \" + components);\n        System.out.println(\"A and G connected: \" + (dsu.find(0) == dsu.find(6)));\n    }\n}\n",
      practice: { title: "Number of Provinces", ask: "Cities as a matrix: [[1,1,0],[1,1,0],[0,0,1]] where 1 means directly connected. Count the provinces (connected groups) with Union-Find.", expect: ["provinces: 2"] } },
    { key: 'kruskal', name: "Kruskal's MST", cat: 'Graphs', viz: 'kruskal', graph: true, weighted: true, videos: {}, code: null,
      intent: "Build a minimum spanning tree by taking edges from cheapest to costliest, skipping any edge whose ends are already connected (checked with Union-Find).",
      when: "Cheapest way to connect everything: networks, cables, clustering. Natural when you already have an edge list.",
      cx: { time: 'O(E log E)', space: 'O(V)', graph: 'Undirected, weighted' }, py: "# Kruskal's minimum spanning tree: sort edges by weight and add each one\n# unless it would join two nodes that are already connected (checked with Union-Find).\nn = 7  # A..G\nedges = [(0, 1, 4), (0, 2, 2), (1, 2, 1), (1, 3, 5), (2, 4, 8), (3, 4, 2), (3, 5, 6), (4, 5, 3), (5, 6, 1)]\nparent = list(range(n))\n\n\ndef find(x):\n    if parent[x] != x:\n        parent[x] = find(parent[x])\n    return parent[x]\n\n\ntotal = used = 0\nfor u, v, w in sorted(edges, key=lambda e: e[2]):\n    ru, rv = find(u), find(v)\n    if ru == rv:\n        continue                    # would make a cycle\n    parent[ru] = rv\n    total += w\n    print(f\"Take {chr(65 + u)}-{chr(65 + v)} ({w})\")\n    used += 1\n    if used == n - 1:\n        break                       # a tree on n nodes has n-1 edges\nprint(\"MST weight:\", total)\n", java: "import java.util.*;\n\n// Kruskal's minimum spanning tree: sort edges by weight and add each one\n// unless it would join two nodes that are already connected (checked with Union-Find).\nclass Main {\n    static int[] parent;\n    static int find(int x) { return parent[x] == x ? x : (parent[x] = find(parent[x])); }\n\n    public static void main(String[] args) {\n        int n = 7; // A..G\n        int[][] edges = { // {u, v, weight}\n            {0,1,4},{0,2,2},{1,2,1},{1,3,5},{2,4,8},{3,4,2},{3,5,6},{4,5,3},{5,6,1}\n        };\n        Arrays.sort(edges, Comparator.comparingInt(e -> e[2]));\n        parent = new int[n];\n        for (int i = 0; i < n; i++) parent[i] = i;\n\n        int total = 0, used = 0;\n        for (int[] e : edges) {\n            int ru = find(e[0]), rv = find(e[1]);\n            if (ru == rv) continue;            // would make a cycle\n            parent[ru] = rv;\n            total += e[2];\n            System.out.println(\"Take \" + (char) ('A' + e[0]) + \"-\" + (char) ('A' + e[1]) + \" (\" + e[2] + \")\");\n            if (++used == n - 1) break;        // a tree on n nodes has n-1 edges\n        }\n        System.out.println(\"MST weight: \" + total);\n    }\n}\n",
      practice: { title: "Min cost to connect all points", ask: "Points (0,0), (2,2), (3,10), (5,2), (7,0). The cost between two points is their Manhattan distance. Find the minimum total cost to connect all points.", expect: ["20"] } },
    { key: 'prim', name: "Prim's MST", cat: 'Graphs', viz: 'prim', graph: true, weighted: true, videos: {}, code: null,
      intent: "Grow one tree from a start node, always adding the cheapest edge that reaches a node not yet in the tree. A priority queue picks that edge.",
      when: "Minimum spanning tree on dense graphs or adjacency lists. Same answer as Kruskal\u2019s, built outward from one node.",
      cx: { time: 'O(E log V)', space: 'O(V + E)', graph: 'Undirected, weighted' }, py: "import heapq\n\n# Prim's minimum spanning tree: grow one tree from a start node,\n# always adding the cheapest edge that reaches a node not in the tree yet.\nn = 7  # A..G\nedges = [(0, 1, 4), (0, 2, 2), (1, 2, 1), (1, 3, 5), (2, 4, 8), (3, 4, 2), (3, 5, 6), (4, 5, 3), (5, 6, 1)]\nadj = [[] for _ in range(n)]\nfor u, v, w in edges:\n    adj[u].append((v, w))\n    adj[v].append((u, w))\n\nin_tree = [False] * n\nheap = [(0, 0, -1)]                 # (weight, node, from)\ntotal = 0\nwhile heap:\n    w, u, frm = heapq.heappop(heap)\n    if in_tree[u]:\n        continue                    # a cheaper edge already reached u\n    in_tree[u] = True\n    total += w\n    if frm >= 0:\n        print(f\"Take {chr(65 + frm)}-{chr(65 + u)} ({w})\")\n    for v, wt in adj[u]:\n        if not in_tree[v]:\n            heapq.heappush(heap, (wt, v, u))\nprint(\"MST weight:\", total)\n", java: "import java.util.*;\n\n// Prim's minimum spanning tree: grow one tree from a start node,\n// always adding the cheapest edge that reaches a node not in the tree yet.\nclass Main {\n    public static void main(String[] args) {\n        int n = 7; // A..G\n        int[][] edges = {{0,1,4},{0,2,2},{1,2,1},{1,3,5},{2,4,8},{3,4,2},{3,5,6},{4,5,3},{5,6,1}};\n        List<List<int[]>> adj = new ArrayList<>();\n        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());\n        for (int[] e : edges) { adj.get(e[0]).add(new int[]{e[1], e[2]}); adj.get(e[1]).add(new int[]{e[0], e[2]}); }\n\n        boolean[] inTree = new boolean[n];\n        PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[1])); // {node, weight, from}\n        pq.add(new int[]{0, 0, -1});\n        int total = 0;\n        while (!pq.isEmpty()) {\n            int[] cur = pq.poll();\n            int u = cur[0];\n            if (inTree[u]) continue;           // a cheaper edge already reached u\n            inTree[u] = true;\n            total += cur[1];\n            if (cur[2] >= 0) System.out.println(\"Take \" + (char) ('A' + cur[2]) + \"-\" + (char) ('A' + u) + \" (\" + cur[1] + \")\");\n            for (int[] e : adj.get(u)) if (!inTree[e[0]]) pq.add(new int[]{e[0], e[1], u});\n        }\n        System.out.println(\"MST weight: \" + total);\n    }\n}\n",
      practice: { title: "Min cost to connect all points (Prim)", ask: "Points (3,12), (-2,5), (-4,1), Manhattan distance as cost. Solve it with Prim\u2019s this time.", expect: ["18"] } },
    { key: 'dijkstra', name: "Dijkstra's Shortest Path", cat: 'Graphs', viz: 'dijkstra', graph: true, weighted: true, videos: {}, code: null,
      intent: "Shortest distances from one source when weights are not negative. Always settle the closest unsettled node, then relax its edges.",
      when: "Maps and routing, network delay, cheapest path problems with non-negative costs.",
      cx: { time: 'O((V + E) log V)', space: 'O(V)', graph: 'Weighted, no negative edges' }, py: "import heapq\n\n# Dijkstra's shortest paths from one source, for non-negative edge weights.\n# Always settle the closest unsettled node next, then relax its edges.\nn = 7  # A..G\nedges = [(0, 1, 4), (0, 2, 2), (1, 2, 1), (1, 3, 5), (2, 4, 8), (3, 4, 2), (3, 5, 6), (4, 5, 3), (5, 6, 1)]\nadj = [[] for _ in range(n)]\nfor u, v, w in edges:\n    adj[u].append((v, w))\n    adj[v].append((u, w))\n\ndist = [float(\"inf\")] * n\ndist[0] = 0\nheap = [(0, 0)]                     # (distance, node): the smallest pops first\nwhile heap:\n    d, u = heapq.heappop(heap)\n    if d > dist[u]:\n        continue                    # stale entry, u was settled with a shorter distance\n    for v, w in adj[u]:\n        nd = d + w\n        if nd < dist[v]:\n            dist[v] = nd\n            heapq.heappush(heap, (nd, v))\nfor i in range(n):\n    print(f\"A -> {chr(65 + i)}: {dist[i]}\")\n", java: "import java.util.*;\n\n// Dijkstra's shortest paths from one source, for non-negative edge weights.\n// Always settle the closest unsettled node next, then relax its edges.\nclass Main {\n    public static void main(String[] args) {\n        int n = 7; // A..G\n        int[][] edges = {{0,1,4},{0,2,2},{1,2,1},{1,3,5},{2,4,8},{3,4,2},{3,5,6},{4,5,3},{5,6,1}};\n        List<List<int[]>> adj = new ArrayList<>();\n        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());\n        for (int[] e : edges) { adj.get(e[0]).add(new int[]{e[1], e[2]}); adj.get(e[1]).add(new int[]{e[0], e[2]}); }\n\n        int[] dist = new int[n];\n        Arrays.fill(dist, Integer.MAX_VALUE);\n        dist[0] = 0;\n        PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[1])); // {node, distance}\n        pq.add(new int[]{0, 0});\n        while (!pq.isEmpty()) {\n            int[] cur = pq.poll();\n            int u = cur[0];\n            if (cur[1] > dist[u]) continue;    // stale entry, u was settled with a shorter distance\n            for (int[] e : adj.get(u)) {\n                int v = e[0], nd = dist[u] + e[1];\n                if (nd < dist[v]) { dist[v] = nd; pq.add(new int[]{v, nd}); }\n            }\n        }\n        for (int i = 0; i < n; i++) System.out.println(\"A -> \" + (char) ('A' + i) + \": \" + dist[i]);\n    }\n}\n",
      practice: { title: "Network Delay Time", ask: "n = 4, directed edges with times 2\u21921 (1), 2\u21923 (1), 3\u21924 (1). A signal starts at node 2. How long until every node gets it?", expect: ["2"] } },
    { key: 'bellman-ford', name: "Bellman-Ford", cat: 'Graphs', viz: 'bellman', graph: true, weighted: true, videos: {}, code: null,
      intent: "Relax every edge V \u2212 1 times. Slower than Dijkstra but works with negative weights, and one extra pass that still improves something proves a negative cycle.",
      when: "Graphs with negative edges, detecting negative cycles (arbitrage), and \u201cat most K stops\u201d style limits.",
      cx: { time: 'O(V · E)', space: 'O(V)', graph: 'Directed, weights may be negative' }, py: "# Bellman-Ford shortest paths: relax every edge V-1 times.\n# Slower than Dijkstra but handles negative weights, and a V-th pass that still\n# improves something proves there is a negative cycle.\nn = 7  # A..G, directed edges (from, to, weight)\nedges = [(0, 1, 4), (0, 2, 2), (2, 1, -1), (1, 3, 5), (2, 4, 8), (3, 4, -2), (3, 5, 6), (4, 5, 3), (5, 6, 1)]\nINF = float(\"inf\")\ndist = [INF] * n\ndist[0] = 0\nfor _ in range(n - 1):\n    changed = False\n    for u, v, w in edges:\n        if dist[u] != INF and dist[u] + w < dist[v]:\n            dist[v] = dist[u] + w\n            changed = True\n    if not changed:\n        break                       # nothing improved, we are done early\nnegative_cycle = any(dist[u] != INF and dist[u] + w < dist[v] for u, v, w in edges)\nfor i in range(n):\n    print(f\"A -> {chr(65 + i)}: {dist[i]}\")\nprint(\"Negative cycle:\", negative_cycle)\n", java: "import java.util.*;\n\n// Bellman-Ford shortest paths: relax every edge V-1 times.\n// Slower than Dijkstra but handles negative weights, and a V-th pass that still\n// improves something proves there is a negative cycle.\nclass Main {\n    public static void main(String[] args) {\n        int n = 7; // A..G, directed edges {from, to, weight}\n        int[][] edges = {{0,1,4},{0,2,2},{2,1,-1},{1,3,5},{2,4,8},{3,4,-2},{3,5,6},{4,5,3},{5,6,1}};\n        final int INF = Integer.MAX_VALUE;\n        int[] dist = new int[n];\n        Arrays.fill(dist, INF);\n        dist[0] = 0;\n        for (int pass = 1; pass < n; pass++) {\n            boolean changed = false;\n            for (int[] e : edges) {\n                if (dist[e[0]] != INF && dist[e[0]] + e[2] < dist[e[1]]) { dist[e[1]] = dist[e[0]] + e[2]; changed = true; }\n            }\n            if (!changed) break;               // nothing improved, we are done early\n        }\n        boolean negativeCycle = false;\n        for (int[] e : edges) if (dist[e[0]] != INF && dist[e[0]] + e[2] < dist[e[1]]) negativeCycle = true;\n        for (int i = 0; i < n; i++) System.out.println(\"A -> \" + (char) ('A' + i) + \": \" + dist[i]);\n        System.out.println(\"Negative cycle: \" + negativeCycle);\n    }\n}\n",
      practice: { title: "Cheapest flights within K stops", ask: "n = 4, flights 0\u21921 (100), 1\u21922 (100), 2\u21920 (100), 1\u21923 (600), 2\u21923 (200). Cheapest price from 0 to 3 with at most 1 stop? Run Bellman-Ford for K + 1 rounds.", expect: ["700"] } },
    { key: 'bipartite', name: "Bipartite Graphs", cat: 'Graphs', viz: 'bipartite', graph: true, weighted: false, videos: {}, code: null,
      intent: "Try to colour the graph with two colours so every edge joins different colours. BFS does the colouring; a same-colour edge means an odd cycle.",
      when: "Splitting into two groups with no conflicts: teams, matching problems, \u201cis graph bipartite\u201d, possible bipartition.",
      cx: { time: 'O(V + E)', space: 'O(V)', graph: 'Undirected' }, py: "from collections import deque\n\n# Bipartite check: colour nodes with two colours using BFS so every edge joins different colours.\n# If an edge joins two nodes of the same colour, there is an odd cycle and the graph is not bipartite.\n\n\ndef is_bipartite(n, edges):\n    adj = [[] for _ in range(n)]\n    for u, v in edges:\n        adj[u].append(v)\n        adj[v].append(u)\n    color = [-1] * n\n    for s in range(n):               # the graph may have several components\n        if color[s] != -1:\n            continue\n        color[s] = 0\n        queue = deque([s])\n        while queue:\n            u = queue.popleft()\n            for v in adj[u]:\n                if color[v] == -1:\n                    color[v] = 1 - color[u]\n                    queue.append(v)\n                elif color[v] == color[u]:\n                    return False\n    return True\n\n\neven_cycles = [(0, 1), (0, 2), (1, 3), (2, 4), (3, 5), (4, 5), (5, 6)]\nprint(\"Bipartite:\", is_bipartite(7, even_cycles))\ntriangle = [(0, 1), (1, 2), (2, 0)]\nprint(\"Triangle bipartite:\", is_bipartite(3, triangle))\n", java: "import java.util.*;\n\n// Bipartite check: colour nodes with two colours using BFS so every edge joins different colours.\n// If an edge joins two nodes of the same colour, there is an odd cycle and the graph is not bipartite.\nclass Main {\n    static boolean isBipartite(int n, int[][] edges) {\n        List<List<Integer>> adj = new ArrayList<>();\n        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());\n        for (int[] e : edges) { adj.get(e[0]).add(e[1]); adj.get(e[1]).add(e[0]); }\n        int[] color = new int[n];\n        Arrays.fill(color, -1);\n        for (int s = 0; s < n; s++) {          // the graph may have several components\n            if (color[s] != -1) continue;\n            color[s] = 0;\n            Deque<Integer> queue = new ArrayDeque<>(List.of(s));\n            while (!queue.isEmpty()) {\n                int u = queue.poll();\n                for (int v : adj.get(u)) {\n                    if (color[v] == -1) { color[v] = 1 - color[u]; queue.add(v); }\n                    else if (color[v] == color[u]) return false;\n                }\n            }\n        }\n        return true;\n    }\n\n    public static void main(String[] args) {\n        int[][] evenCycles = {{0,1},{0,2},{1,3},{2,4},{3,5},{4,5},{5,6}};\n        System.out.println(\"Bipartite: \" + isBipartite(7, evenCycles));\n        int[][] triangle = {{0,1},{1,2},{2,0}};\n        System.out.println(\"Triangle bipartite: \" + isBipartite(3, triangle));\n    }\n}\n",
      practice: { title: "Is Graph Bipartite?", ask: "Adjacency lists. Graph 1: [[1,2,3],[0,2],[0,1,3],[0,2]]. Graph 2: [[1,3],[0,2],[1,3],[0,2]]. Print whether each is bipartite.", expect: ["graph 1: false", "graph 2: true"] } },

    { key: "graph-basics", name: "Graphs: Terminology & Representation", cat: 'Graphs', viz: null, videos: {}, code: null,
      intent: "Nodes and edges; directed or undirected, weighted or not, cyclic or acyclic, connected or not. Store them as an edge list, an adjacency matrix or an adjacency list, and know what each costs.",
      when: "Every graph question starts here: pick the representation, and remember to create every node (isolated ones too) before adding edges.",
      cx: { time: 'Edge check: O(1) matrix, O(deg) list', space: 'O(V²) matrix, O(V + E) list' }, py: "# Three ways to store the same graph, and the trade-offs between them.\n# Nodes are 0..n-1. Edges: 0-1, 0-2, 1-3, 2-3, 3-4 (undirected). Node 5 has no edges.\nn = 6\nedges = [(0, 1), (0, 2), (1, 3), (2, 3), (3, 4)]\n\n# 1) Edge list: just the pairs. O(E) space, but \"who are 3's neighbours?\" costs O(E).\nprint(\"Edge list:\", [list(e) for e in edges])\n\n# 2) Adjacency matrix: m[u][v] = 1 if there is an edge. O(1) edge check, O(V^2) space.\nm = [[0] * n for _ in range(n)]\nfor u, v in edges:\n    m[u][v] = m[v][u] = 1          # undirected: both ways\nprint(f\"Edge 1-3? {m[1][3] == 1}, edge 1-2? {m[1][2] == 1}\")\n\n# 3) Adjacency list: each node keeps its neighbours. O(V + E) space, the usual choice.\nadj = [[] for _ in range(n)]       # create every node, even isolated ones\nfor u, v in edges:\n    adj[u].append(v)\n    adj[v].append(u)\nfor u in range(n):\n    print(f\"{u} -> {adj[u]}  (degree {len(adj[u])})\")\n\n# Directed: add each edge once, u -> v. Count in-degrees while you build.\narcs = [(0, 1), (0, 2), (1, 3), (2, 3), (3, 4)]\nout = [[] for _ in range(n)]\nindeg = [0] * n\nfor u, v in arcs:\n    out[u].append(v)               # NOT the reverse edge\n    indeg[v] += 1\nfor u in range(n):\n    print(f\"{u} => {out[u]}  (in {indeg[u]}, out {len(out[u])})\")\n\n# Weighted, directed: store (neighbour, weight) pairs.\nw = [[] for _ in range(3)]\nw[0].append((1, 4)); w[0].append((2, 1)); w[2].append((1, 2))\nfor v, cost in w[0]:\n    print(f\"0 -> {v} costs {cost}\")\n", java: "import java.util.*;\n\n// Three ways to store the same graph, and the trade-offs between them.\n// Nodes are 0..n-1. Edges: 0-1, 0-2, 1-3, 2-3, 3-4 (undirected). Node 5 has no edges.\nclass Main {\n    public static void main(String[] args) {\n        int n = 6;\n        int[][] edges = {{0,1},{0,2},{1,3},{2,3},{3,4}};\n\n        // 1) Edge list: just the pairs. O(E) space, but \"who are 3's neighbours?\" costs O(E).\n        System.out.println(\"Edge list: \" + Arrays.deepToString(edges));\n\n        // 2) Adjacency matrix: m[u][v] = 1 if there is an edge. O(1) edge check, O(V^2) space.\n        int[][] m = new int[n][n];\n        for (int[] e : edges) { m[e[0]][e[1]] = 1; m[e[1]][e[0]] = 1; } // undirected: both ways\n        System.out.println(\"Edge 1-3? \" + (m[1][3] == 1) + \", edge 1-2? \" + (m[1][2] == 1));\n\n        // 3) Adjacency list: each node keeps its neighbours. O(V + E) space, the usual choice.\n        List<List<Integer>> adj = new ArrayList<>();\n        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());   // create every node, even isolated ones\n        for (int[] e : edges) { adj.get(e[0]).add(e[1]); adj.get(e[1]).add(e[0]); }\n        for (int u = 0; u < n; u++) System.out.println(u + \" -> \" + adj.get(u) + \"  (degree \" + adj.get(u).size() + \")\");\n\n        // Directed: add each edge once, u -> v. Count in-degrees while you build.\n        int[][] arcs = {{0,1},{0,2},{1,3},{2,3},{3,4}};\n        List<List<Integer>> out = new ArrayList<>();\n        for (int i = 0; i < n; i++) out.add(new ArrayList<>());\n        int[] indeg = new int[n];\n        for (int[] e : arcs) { out.get(e[0]).add(e[1]); indeg[e[1]]++; }  // NOT the reverse edge\n        for (int u = 0; u < n; u++) System.out.println(u + \" => \" + out.get(u) + \"  (in \" + indeg[u] + \", out \" + out.get(u).size() + \")\");\n\n        // Weighted, directed: store {neighbour, weight} pairs.\n        List<List<int[]>> w = new ArrayList<>();\n        for (int i = 0; i < 3; i++) w.add(new ArrayList<>());\n        w.get(0).add(new int[]{1, 4}); w.get(0).add(new int[]{2, 1}); w.get(2).add(new int[]{1, 2});\n        for (int[] e : w.get(0)) System.out.println(\"0 -> \" + e[0] + \" costs \" + e[1]);\n    }\n}\n" },
    { key: "bidirectional-bfs", name: "Bidirectional BFS & State-Space BFS", cat: 'Graphs', viz: null, videos: {}, code: null,
      intent: "Sometimes the graph is not given: each node is a state you build (a lock code, a board, a word) and each move is an edge. Bidirectional BFS searches from the start and the target together and stops when they meet.",
      when: "“Minimum moves” puzzles: open the lock, word ladder, sliding puzzle. Bidirectional BFS when the branching factor is large.",
      cx: { time: 'O(states · moves per state)', space: 'O(states)', graph: 'Implicit, unweighted' }, py: "# State-space BFS: each \"node\" is a lock combination, each move turns one wheel by one.\n# Bidirectional BFS: search from the start and the target at once, always growing the\n# smaller frontier, and stop when the two searches meet.\n\n\ndef neighbours(s):\n    for i in range(4):\n        d = int(s[i])\n        for nd in ((d + 1) % 10, (d + 9) % 10):\n            yield s[:i] + str(nd) + s[i + 1:]\n\n\ndef open_lock(dead, target):\n    if \"0000\" in dead:\n        return -1\n    if target == \"0000\":\n        return 0\n    a, b = {\"0000\"}, {target}\n    seen = a | b\n    steps = 0\n    while a and b:\n        if len(a) > len(b):\n            a, b = b, a             # expand the smaller side\n        grown = set()\n        steps += 1\n        for s in a:\n            for nx in neighbours(s):\n                if nx in b:\n                    return steps    # the two searches met\n                if nx in dead or nx in seen:\n                    continue\n                seen.add(nx)\n                grown.add(nx)\n        a = grown\n    return -1\n\n\nprint(\"moves to 0202:\", open_lock({\"0201\", \"0101\", \"0102\", \"1212\", \"2002\"}, \"0202\"))\nprint(\"moves to 8888 (blocked):\", open_lock({\"8887\", \"8889\", \"8878\", \"8898\", \"8788\", \"8988\", \"7888\", \"9888\"}, \"8888\"))\n", java: "import java.util.*;\n\n// State-space BFS: each \"node\" is a lock combination, each move turns one wheel by one.\n// Bidirectional BFS: search from the start and the target at once, always growing the\n// smaller frontier, and stop when the two searches meet.\nclass Main {\n    static List<String> next(String s) {\n        List<String> out = new ArrayList<>();\n        char[] c = s.toCharArray();\n        for (int i = 0; i < 4; i++) {\n            char orig = c[i];\n            c[i] = (char) ((orig - '0' + 1) % 10 + '0'); out.add(new String(c));\n            c[i] = (char) ((orig - '0' + 9) % 10 + '0'); out.add(new String(c));\n            c[i] = orig;\n        }\n        return out;\n    }\n\n    static int openLock(Set<String> dead, String target) {\n        if (dead.contains(\"0000\")) return -1;\n        if (target.equals(\"0000\")) return 0;\n        Set<String> a = new HashSet<>(List.of(\"0000\")), b = new HashSet<>(List.of(target)), seen = new HashSet<>(a);\n        seen.addAll(b);\n        int steps = 0;\n        while (!a.isEmpty() && !b.isEmpty()) {\n            if (a.size() > b.size()) { Set<String> t = a; a = b; b = t; } // expand the smaller side\n            Set<String> grown = new HashSet<>();\n            steps++;\n            for (String s : a) for (String nx : next(s)) {\n                if (b.contains(nx)) return steps;          // the two searches met\n                if (dead.contains(nx) || !seen.add(nx)) continue;\n                grown.add(nx);\n            }\n            a = grown;\n        }\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        Set<String> dead = new HashSet<>(List.of(\"0201\", \"0101\", \"0102\", \"1212\", \"2002\"));\n        System.out.println(\"moves to 0202: \" + openLock(dead, \"0202\"));\n        System.out.println(\"moves to 8888 (blocked): \" + openLock(new HashSet<>(List.of(\"8887\",\"8889\",\"8878\",\"8898\",\"8788\",\"8988\",\"7888\",\"9888\")), \"8888\"));\n    }\n}\n" },
    { key: "graph-dp", name: "Bitmask BFS & Graph + DP", cat: 'Graphs', viz: null, videos: {}, code: null,
      intent: "Put a bitmask of visited nodes into the BFS state to find the shortest walk that visits everything. On a DAG (or a grid where moves only go uphill), memoised DFS turns into dynamic programming: longest path, number of paths.",
      when: "Visit every node once, longest increasing path in a matrix, counting paths in a DAG, ratio queries like Evaluate Division.",
      cx: { time: 'Bitmask BFS: O(2ⁿ · n²). DAG DP: O(V + E)', space: 'O(2ⁿ · n) / O(V)' }, py: "from collections import deque\nfrom functools import lru_cache\n\n# Two ideas that mix graphs with dynamic programming.\n# 1) Bitmask BFS: the state is (node, set of visited nodes as bits). Shortest walk visiting every node.\n# 2) DP on a DAG: the longest increasing path in a grid. Moves only go to bigger values, so there is\n#    no cycle, and memoised DFS computes each cell once.\n\n\ndef visit_all(graph):\n    n = len(graph)\n    full = (1 << n) - 1\n    q = deque((i, 1 << i) for i in range(n))   # start anywhere\n    seen = set(q)\n    steps = 0\n    while q:\n        for _ in range(len(q)):\n            u, mask = q.popleft()\n            if mask == full:\n                return steps\n            for v in graph[u]:\n                state = (v, mask | (1 << v))\n                if state not in seen:\n                    seen.add(state)\n                    q.append(state)\n        steps += 1\n    return -1\n\n\ngrid = [[9, 9, 4], [6, 6, 8], [2, 1, 1]]\n\n\n@lru_cache(maxsize=None)            # memo: each cell is solved once\ndef longest(r, c):\n    best = 1\n    for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):\n        nr, nc = r + dr, c + dc\n        if 0 <= nr < len(grid) and 0 <= nc < len(grid[0]) and grid[nr][nc] > grid[r][c]:\n            best = max(best, 1 + longest(nr, nc))\n    return best\n\n\nprint(\"visit all nodes in:\", visit_all([[1, 2, 3], [0], [0], [0]]), \"steps\")   # a star: 0 in the middle\nprint(\"longest increasing path:\", max(longest(r, c) for r in range(3) for c in range(3)))\n", java: "import java.util.*;\n\n// Two ideas that mix graphs with dynamic programming.\n// 1) Bitmask BFS: the state is (node, set of visited nodes as bits). Shortest walk visiting every node.\n// 2) DP on a DAG: the longest increasing path in a grid. Moves only go to bigger values, so there is\n//    no cycle, and memoised DFS computes each cell once.\nclass Main {\n    static int visitAll(int[][] graph) {\n        int n = graph.length, all = (1 << n) - 1;\n        boolean[][] seen = new boolean[n][1 << n];\n        Deque<int[]> q = new ArrayDeque<>();\n        for (int i = 0; i < n; i++) { q.add(new int[]{i, 1 << i}); seen[i][1 << i] = true; } // start anywhere\n        for (int steps = 0; !q.isEmpty(); steps++) {\n            for (int k = q.size(); k > 0; k--) {\n                int[] s = q.poll();\n                if (s[1] == all) return steps;\n                for (int v : graph[s[0]]) {\n                    int mask = s[1] | (1 << v);\n                    if (!seen[v][mask]) { seen[v][mask] = true; q.add(new int[]{v, mask}); }\n                }\n            }\n        }\n        return -1;\n    }\n\n    static int[][] grid, memo;\n    static int longest(int r, int c) {\n        if (memo[r][c] > 0) return memo[r][c];\n        int best = 1;\n        int[][] dirs = {{1,0},{-1,0},{0,1},{0,-1}};\n        for (int[] d : dirs) {\n            int nr = r + d[0], nc = c + d[1];\n            if (nr >= 0 && nc >= 0 && nr < grid.length && nc < grid[0].length && grid[nr][nc] > grid[r][c])\n                best = Math.max(best, 1 + longest(nr, nc));\n        }\n        return memo[r][c] = best;\n    }\n\n    public static void main(String[] args) {\n        int[][] g = {{1,2,3},{0},{0},{0}};   // a star: 0 in the middle\n        System.out.println(\"visit all nodes in: \" + visitAll(g) + \" steps\");\n        grid = new int[][]{{9,9,4},{6,6,8},{2,1,1}};\n        memo = new int[3][3];\n        int ans = 0;\n        for (int r = 0; r < 3; r++) for (int c = 0; c < 3; c++) ans = Math.max(ans, longest(r, c));\n        System.out.println(\"longest increasing path: \" + ans);\n    }\n}\n" },
    { key: "eulerian-path", name: "Eulerian Paths (Bonus)", cat: 'Graphs', viz: null, videos: {}, code: null,
      intent: "A path that uses every edge exactly once. Check the degree conditions first, then Hierholzer's algorithm: walk until stuck and add nodes to the answer while backtracking.",
      when: "Reconstruct an itinerary from tickets, arrange pairs end to end, De Bruijn sequences. Rare below SDE3.",
      cx: { time: 'O(E log E) with sorted neighbours', space: 'O(V + E)', graph: 'Directed or undirected' }, py: "import heapq\nfrom collections import defaultdict\n\n# Eulerian path: use every edge exactly once. In a directed graph it exists when every node has\n# in == out, except at most one start (out = in + 1) and one end (in = out + 1).\n# Hierholzer's algorithm: walk until stuck, then add the node to the answer while backtracking.\ntickets = [[\"JFK\", \"SFO\"], [\"JFK\", \"ATL\"], [\"SFO\", \"ATL\"], [\"ATL\", \"JFK\"], [\"ATL\", \"SFO\"]]\ng = defaultdict(list)\nfor a, b in tickets:\n    heapq.heappush(g[a], b)          # take the smallest airport first\nroute = []\n\n\ndef walk(u):\n    while g[u]:\n        walk(heapq.heappop(g[u]))\n    route.append(u)                  # added when stuck, so the route is built backwards\n\n\nwalk(\"JFK\")\nprint(\"itinerary:\", route[::-1])\n", java: "import java.util.*;\n\n// Eulerian path: use every edge exactly once. In a directed graph it exists when every node has\n// in == out, except at most one start (out = in + 1) and one end (in = out + 1).\n// Hierholzer's algorithm: walk until stuck, then add the node to the answer while backtracking.\nclass Main {\n    static Map<String, PriorityQueue<String>> g = new HashMap<>();\n    static LinkedList<String> route = new LinkedList<>();\n\n    static void walk(String u) {\n        PriorityQueue<String> out = g.get(u);\n        while (out != null && !out.isEmpty()) walk(out.poll()); // take the smallest airport first\n        route.addFirst(u);                                       // added when stuck, so build it backwards\n    }\n\n    public static void main(String[] args) {\n        String[][] tickets = {{\"JFK\",\"SFO\"},{\"JFK\",\"ATL\"},{\"SFO\",\"ATL\"},{\"ATL\",\"JFK\"},{\"ATL\",\"SFO\"}};\n        for (String[] t : tickets) g.computeIfAbsent(t[0], k -> new PriorityQueue<>()).add(t[1]);\n        walk(\"JFK\");\n        System.out.println(\"itinerary: \" + route);\n    }\n}\n" },
    { key: "graph-pick-algorithm", name: "How to Spot a Graph Problem & Pick the Algorithm", cat: 'Graphs', viz: null, videos: {}, code: null,
      intent: "Find the hidden graph (grid, words, states, dependencies), then ask: directed? weighted? negative edges? edges arriving over time? all pairs? The answers pick the algorithm.",
      when: "Unweighted shortest path: BFS. Costs 0/1: 0-1 BFS. Non-negative weights: Dijkstra. Negative: Bellman-Ford. All pairs, small graph: Floyd-Warshall. Dependencies: topological sort. Connectivity as edges arrive: DSU. Connect everything cheaply: MST.",
      cx: null },
    { key: "graph-top-problems", name: "Top 10 Graph Interview Problems", cat: 'Graphs', viz: null, videos: {}, code: null,
      intent: "The ten graph problems that come up most, each solved with the pattern from this chapter that fits it.",
      when: "Revision before an interview: spot the pattern in under a minute, then write the template.",
      cx: null },
    { key: "graph-mock-interview", name: "Graph Mock Interview", cat: 'Graphs', viz: null, videos: {}, code: null,
      intent: "Two unseen graph problems, one medium and one hard, solved out loud under time: clarify, brute force, pick the algorithm, code, complexity, follow-ups.",
      when: "The last step of the chapter: practise explaining your choice of algorithm, not just coding it.",
      cx: null },

    /* ---------- Linked lists: new topics for the Linked List DSA (Python) playlist (videos coming soon) ---------- */
    { key: "ll-basics", name: "Linked List Basics", cat: "Linked lists", viz: null, videos: {}, code: null,
      intent: "A chain of nodes, each holding a value and a pointer to the next. Inserting at the head is O(1); reaching the i-th node means walking i steps.",
      when: "Before any list problem: know insert, delete and traverse cold, and when a list beats an array (lots of inserts and deletes, no random access).",
      cx: { time: 'Access O(n), insert at head O(1)', space: 'O(n)' }, java: "// A singly linked list from scratch: each node holds a value and a pointer to the next node.\n// Insert at the head is O(1); reaching index i means walking i nodes, so access is O(n).\nclass Main {\n    static class Node { int val; Node next; Node(int v) { val = v; } }\n    static Node head;\n\n    static void addFirst(int v) { Node n = new Node(v); n.next = head; head = n; }\n    static void addLast(int v) {\n        Node n = new Node(v);\n        if (head == null) { head = n; return; }\n        Node cur = head;\n        while (cur.next != null) cur = cur.next;   // walk to the last node\n        cur.next = n;\n    }\n    static void insertAt(int index, int v) {\n        if (index == 0) { addFirst(v); return; }\n        Node prev = head;\n        for (int i = 0; i < index - 1; i++) prev = prev.next; // stop one before the spot\n        Node n = new Node(v); n.next = prev.next; prev.next = n;\n    }\n    static void remove(int v) {\n        if (head != null && head.val == v) { head = head.next; return; }\n        for (Node cur = head; cur != null && cur.next != null; cur = cur.next)\n            if (cur.next.val == v) { cur.next = cur.next.next; return; } // skip over it\n    }\n    static String show() {\n        StringBuilder sb = new StringBuilder();\n        for (Node cur = head; cur != null; cur = cur.next) sb.append(cur.val).append(\" -> \");\n        return sb.append(\"null\").toString();\n    }\n\n    public static void main(String[] args) {\n        addLast(2); addLast(4); addFirst(1); insertAt(2, 3);\n        System.out.println(show());\n        remove(1); remove(4);\n        System.out.println(show());\n    }\n}\n" },
    { key: "ll-merge-sort", name: "Merge & Sort Linked Lists", cat: "Linked lists", viz: null, videos: {}, code: null,
      intent: "Merge two sorted lists by always taking the smaller head behind a dummy node. Split a list at its middle and merge the sorted halves to sort it in O(n log n).",
      when: "Merge two or k sorted lists, sort a list without extra arrays, add numbers stored digit by digit.",
      cx: { time: 'Merge O(n + m), sort O(n log n)', space: 'O(log n) recursion' }, java: "// Merge two sorted lists with a dummy node, then use it to merge-sort a whole list in O(n log n).\nclass Main {\n    static class Node { int val; Node next; Node(int v, Node n) { val = v; next = n; } }\n\n    static Node merge(Node a, Node b) {\n        Node dummy = new Node(0, null), tail = dummy;\n        while (a != null && b != null) {\n            if (a.val <= b.val) { tail.next = a; a = a.next; } else { tail.next = b; b = b.next; }\n            tail = tail.next;\n        }\n        tail.next = (a != null) ? a : b;   // whatever is left is already sorted\n        return dummy.next;\n    }\n\n    static Node sort(Node head) {\n        if (head == null || head.next == null) return head;\n        Node slow = head, fast = head.next;          // find the middle (fast and slow pointers)\n        while (fast != null && fast.next != null) { slow = slow.next; fast = fast.next.next; }\n        Node right = slow.next; slow.next = null;     // cut into two halves\n        return merge(sort(head), sort(right));\n    }\n\n    static Node of(int... v) { Node h = null; for (int i = v.length - 1; i >= 0; i--) h = new Node(v[i], h); return h; }\n    static String show(Node h) { StringBuilder sb = new StringBuilder(\"[\"); for (; h != null; h = h.next) sb.append(h.val).append(h.next != null ? \", \" : \"\"); return sb.append(\"]\").toString(); }\n\n    public static void main(String[] args) {\n        System.out.println(\"merged: \" + show(merge(of(1, 2, 4), of(1, 3, 4))));\n        System.out.println(\"sorted: \" + show(sort(of(4, 2, 1, 3, -1, 5, 0))));\n    }\n}\n" },
    { key: "ll-combine", name: "Combining List Patterns", cat: "Linked lists", viz: null, videos: {}, code: null,
      intent: "Harder list problems are the basic moves stacked: find the middle, reverse the second half, then compare or weave the two halves.",
      when: "Palindrome list, reorder list, intersection of two lists, odd-even regrouping.",
      cx: { time: 'O(n)', space: 'O(1)' }, java: "// Many list problems are two or three basic moves combined:\n// palindrome = find the middle + reverse the second half + compare;\n// reorder (L0, Ln, L1, Ln-1, ...) = find the middle + reverse + weave the halves.\nclass Main {\n    static class Node { int val; Node next; Node(int v, Node n) { val = v; next = n; } }\n\n    static Node middle(Node h) { Node s = h, f = h; while (f.next != null && f.next.next != null) { s = s.next; f = f.next.next; } return s; }\n    static Node reverse(Node h) { Node prev = null; while (h != null) { Node nx = h.next; h.next = prev; prev = h; h = nx; } return prev; }\n\n    static boolean isPalindrome(Node head) {\n        Node second = reverse(middle(head).next);\n        for (Node a = head, b = second; b != null; a = a.next, b = b.next) if (a.val != b.val) return false;\n        return true;\n    }\n\n    static void reorder(Node head) {\n        Node mid = middle(head), second = reverse(mid.next);\n        mid.next = null;\n        for (Node a = head; second != null; ) {\n            Node an = a.next, bn = second.next;\n            a.next = second; second.next = an;   // weave one from each half\n            a = an; second = bn;\n        }\n    }\n\n    static Node of(int... v) { Node h = null; for (int i = v.length - 1; i >= 0; i--) h = new Node(v[i], h); return h; }\n    static String show(Node h) { StringBuilder sb = new StringBuilder(\"[\"); for (; h != null; h = h.next) sb.append(h.val).append(h.next != null ? \", \" : \"\"); return sb.append(\"]\").toString(); }\n\n    public static void main(String[] args) {\n        System.out.println(\"1 2 2 1 palindrome: \" + isPalindrome(of(1, 2, 2, 1)));\n        System.out.println(\"1 2 3 palindrome: \" + isPalindrome(of(1, 2, 3)));\n        Node h = of(1, 2, 3, 4, 5); reorder(h);\n        System.out.println(\"reordered: \" + show(h));\n    }\n}\n" },
    { key: "ll-random-pointer", name: "Copy a List with Random Pointers", cat: "Linked lists", viz: null, videos: {}, code: null,
      intent: "Put each copy right after its original, set copy.random = original.random.next, then split the lists. No hash map needed.",
      when: "Deep-copying lists with extra pointers, flattening multilevel lists, any structure with shared or cross links.",
      cx: { time: 'O(n)', space: 'O(1) extra' }, java: "// Copy a list where each node also has a random pointer, in O(1) extra space:\n// 1) put each copy right after its original, 2) copy.random = original.random.next, 3) split the two lists.\nclass Main {\n    static class Node { int val; Node next, random; Node(int v) { val = v; } }\n\n    static Node copy(Node head) {\n        for (Node c = head; c != null; c = c.next.next) { Node n = new Node(c.val); n.next = c.next; c.next = n; }\n        for (Node c = head; c != null; c = c.next.next) if (c.random != null) c.next.random = c.random.next;\n        Node dummy = new Node(0), t = dummy;\n        for (Node c = head; c != null; c = c.next) { t.next = c.next; t = t.next; c.next = c.next.next; } // un-weave\n        return dummy.next;\n    }\n\n    public static void main(String[] args) {\n        Node a = new Node(7), b = new Node(13), c = new Node(11);\n        a.next = b; b.next = c; b.random = a; c.random = a;\n        Node k = copy(a);\n        for (Node n = k; n != null; n = n.next)\n            System.out.println(n.val + \" (random: \" + (n.random == null ? \"null\" : n.random.val) + \")\" + (n == a || n == b || n == c ? \" ORIGINAL!\" : \"\"));\n        System.out.println(\"original intact: \" + (a.next == b && b.next == c));\n    }\n}\n" },
    { key: "lru-cache", name: "LRU Cache (HashMap + Doubly Linked List)", cat: "Linked lists", viz: null, videos: {}, code: null,
      intent: "A hash map finds any node in O(1); a doubly linked list keeps the order of use. Touch = move to front; full = drop the back.",
      when: "The most asked design-a-data-structure question. Same idea powers LFU caches, browser history and recently-used lists.",
      cx: { time: 'get and put O(1)', space: 'O(capacity)' }, java: "import java.util.*;\n\n// LRU cache: a HashMap finds a node in O(1); a doubly linked list keeps the order of use.\n// Most recent sits after head; the least recent sits before tail and is evicted when full.\nclass LRUCache {\n    private static class Node { int key, val; Node prev, next; Node(int k, int v) { key = k; val = v; } }\n    private final int capacity;\n    private final Map<Integer, Node> map = new HashMap<>();\n    private final Node head = new Node(0, 0), tail = new Node(0, 0); // sentinels: no null checks\n\n    LRUCache(int capacity) { this.capacity = capacity; head.next = tail; tail.prev = head; }\n\n    private void unlink(Node n) { n.prev.next = n.next; n.next.prev = n.prev; }\n    private void addFront(Node n) { n.next = head.next; n.prev = head; head.next.prev = n; head.next = n; }\n\n    int get(int key) {\n        Node n = map.get(key);\n        if (n == null) return -1;\n        unlink(n); addFront(n);              // just used: move to the front\n        return n.val;\n    }\n\n    void put(int key, int value) {\n        Node n = map.get(key);\n        if (n != null) { n.val = value; unlink(n); addFront(n); return; }\n        if (map.size() == capacity) { Node lru = tail.prev; unlink(lru); map.remove(lru.key); }\n        n = new Node(key, value); map.put(key, n); addFront(n);\n    }\n}\n\nclass Main {\n    public static void main(String[] args) {\n        LRUCache c = new LRUCache(2);\n        c.put(1, 1); c.put(2, 2);\n        System.out.println(c.get(1));   // 1, and 1 is now most recent\n        c.put(3, 3);                    // evicts 2\n        System.out.println(c.get(2));   // -1\n        c.put(4, 4);                    // evicts 1\n        System.out.println(c.get(1) + \" \" + c.get(3) + \" \" + c.get(4)); // -1 3 4\n    }\n}\n" },
    { key: "ll-interview", name: "Top 10 Linked List Interview Problems", cat: "Linked lists", viz: null, videos: {}, code: null,
      intent: "The ten list problems that come up most, each solved with the pattern from this chapter that fits it.",
      when: "Revision before an interview: name the pattern in under a minute, then write the key lines.",
      cx: null },

    /* ---------- Two pointers: new topics for the Two Pointers DSA (Python) playlist (videos coming soon) ---------- */
    { key: "two-pointers-same-direction", name: "Same-Direction Pointers (Read & Write)", cat: "Two pointers", viz: null, videos: {}, code: null,
      intent: "A fast pointer reads every element; a slow pointer marks where the next kept element is written. The array changes in place.",
      when: "Remove duplicates or elements in place, move zeroes, compress arrays with O(1) extra space.",
      cx: { time: 'O(n)', space: 'O(1)' }, java: "import java.util.*;\n\n// Same-direction pointers: a fast \"read\" pointer scans everything, a slow \"write\" pointer marks\n// where the next kept element goes. One pass, O(1) extra space, the array is changed in place.\nclass Main {\n    static int removeDuplicates(int[] a) {             // sorted input; keep one copy of each value\n        int w = 0;\n        for (int r = 0; r < a.length; r++) if (r == 0 || a[r] != a[w - 1]) a[w++] = a[r];\n        return w;\n    }\n    static void moveZeroes(int[] a) {\n        int w = 0;\n        for (int r = 0; r < a.length; r++) if (a[r] != 0) { int t = a[w]; a[w] = a[r]; a[r] = t; w++; }\n    }\n    public static void main(String[] args) {\n        int[] a = {0, 0, 1, 1, 1, 2, 2, 3, 3, 4};\n        int k = removeDuplicates(a);\n        System.out.println(\"unique: \" + k + \" \" + Arrays.toString(Arrays.copyOf(a, k)));\n        int[] b = {0, 1, 0, 3, 12};\n        moveZeroes(b);\n        System.out.println(\"zeroes moved: \" + Arrays.toString(b));\n    }\n}\n" },
    { key: "k-sum", name: "3Sum and K-Sum", cat: "Two pointers", viz: null, videos: {}, code: null,
      intent: "Sort, fix one number, and run two pointers on the rest. Skip equal neighbours so each answer appears once.",
      when: "3Sum, 3Sum closest, 4Sum, counting triplets under a target.",
      cx: { time: 'O(n²) for 3Sum, O(n³) for 4Sum', space: 'O(1) besides the output' }, java: "import java.util.*;\n\n// 3Sum: sort, fix one number, then two pointers on the rest find pairs that sum to -fixed.\n// Skipping equal neighbours keeps every triplet unique. O(n^2) time, no extra set needed.\nclass Main {\n    static List<List<Integer>> threeSum(int[] a) {\n        Arrays.sort(a);\n        List<List<Integer>> out = new ArrayList<>();\n        for (int i = 0; i < a.length - 2; i++) {\n            if (i > 0 && a[i] == a[i - 1]) continue;          // same first number: same triplets\n            int l = i + 1, r = a.length - 1;\n            while (l < r) {\n                int s = a[i] + a[l] + a[r];\n                if (s < 0) l++;\n                else if (s > 0) r--;\n                else {\n                    out.add(List.of(a[i], a[l], a[r]));\n                    while (l < r && a[l] == a[l + 1]) l++;\n                    while (l < r && a[r] == a[r - 1]) r--;\n                    l++; r--;\n                }\n            }\n        }\n        return out;\n    }\n    public static void main(String[] args) {\n        System.out.println(threeSum(new int[]{-1, 0, 1, 2, -1, -4}));\n        System.out.println(threeSum(new int[]{0, 0, 0, 0}));\n    }\n}\n" },
    { key: "trapping-rain-water", name: "Trapping Rain Water", cat: "Two pointers", viz: null, videos: {}, code: null,
      intent: "Water above a bar is min(tallest left, tallest right) minus the bar. Move the side with the smaller max: its answer is already fixed.",
      when: "Trapping rain water, and pairing problems like boats to save people where you match the extremes.",
      cx: { time: 'O(n)', space: 'O(1)' }, java: "// Trapping Rain Water with two pointers: water above a bar = min(tallest on left, tallest on right) - bar.\n// Move the side with the smaller max: that side's answer is already decided. O(n) time, O(1) space.\nclass Main {\n    static int trap(int[] h) {\n        int l = 0, r = h.length - 1, leftMax = 0, rightMax = 0, water = 0;\n        while (l < r) {\n            if (h[l] < h[r]) { leftMax = Math.max(leftMax, h[l]); water += leftMax - h[l]; l++; }\n            else { rightMax = Math.max(rightMax, h[r]); water += rightMax - h[r]; r--; }\n        }\n        return water;\n    }\n    public static void main(String[] args) {\n        System.out.println(\"water: \" + trap(new int[]{0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1}));\n        System.out.println(\"water: \" + trap(new int[]{4, 2, 0, 3, 2, 5}));\n    }\n}\n" },
    { key: "two-pointers-interview", name: "Top 10 Two Pointer Interview Problems", cat: "Two pointers", viz: null, videos: {}, code: null,
      intent: "The ten two pointer problems that come up most.",
      when: "Revision before an interview: is it sorted? pairs? in place?",
      cx: null },

    /* ---------- Sliding window: new topics for the Sliding Window DSA (Python) playlist (videos coming soon) ---------- */
    { key: "sliding-window-shortest", name: "Shortest Valid Window", cat: "Sliding window", viz: null, videos: {}, code: null,
      intent: "Grow the window until it becomes valid, then shrink from the left while it stays valid, recording the best size each time.",
      when: "Minimum size subarray sum, minimum window substring, smallest range that covers a requirement.",
      cx: { time: 'O(n)', space: 'O(alphabet)' }, java: "// Shortest valid window: grow the right edge until the window is valid, then shrink from the left\n// while it stays valid, recording the best length each time. Each index enters and leaves once: O(n).\nclass Main {\n    static int minSubArrayLen(int target, int[] a) {\n        int best = Integer.MAX_VALUE, sum = 0;\n        for (int l = 0, r = 0; r < a.length; r++) {\n            sum += a[r];\n            while (sum >= target) { best = Math.min(best, r - l + 1); sum -= a[l++]; }\n        }\n        return best == Integer.MAX_VALUE ? 0 : best;\n    }\n    static String minWindow(String s, String t) {\n        int[] need = new int[128];\n        for (char c : t.toCharArray()) need[c]++;\n        int missing = t.length(), start = 0, best = Integer.MAX_VALUE;\n        for (int l = 0, r = 0; r < s.length(); r++) {\n            if (need[s.charAt(r)]-- > 0) missing--;\n            while (missing == 0) {                        // valid: try to shrink\n                if (r - l + 1 < best) { best = r - l + 1; start = l; }\n                if (++need[s.charAt(l++)] > 0) missing++;\n            }\n        }\n        return best == Integer.MAX_VALUE ? \"\" : s.substring(start, start + best);\n    }\n    public static void main(String[] args) {\n        System.out.println(\"min length: \" + minSubArrayLen(7, new int[]{2, 3, 1, 2, 4, 3}));\n        System.out.println(\"min window: \" + minWindow(\"ADOBECODEBANC\", \"ABC\"));\n    }\n}\n" },
    { key: "sliding-window-at-most-k", name: "Counting Subarrays with \"At Most K\"", cat: "Sliding window", viz: null, videos: {}, code: null,
      intent: "Counting windows with exactly K of something is awkward; at most K is easy: each right edge adds r − l + 1. Then exactly(K) = atMost(K) − atMost(K − 1).",
      when: "Subarrays with K distinct values, nice subarrays, binary subarrays with a given sum.",
      cx: { time: 'O(n)', space: 'O(n)' }, java: "import java.util.*;\n\n// Counting subarrays with EXACTLY k of something is hard with one window, but \"at most k\" is easy:\n// for each right edge, every start from l to r works, so add (r - l + 1). Then exact(k) = atMost(k) - atMost(k-1).\nclass Main {\n    static int atMost(int[] a, int k) {\n        Map<Integer, Integer> cnt = new HashMap<>();\n        int res = 0;\n        for (int l = 0, r = 0; r < a.length; r++) {\n            if (cnt.merge(a[r], 1, Integer::sum) == 1) k--;     // a new distinct value\n            while (k < 0) { if (cnt.merge(a[l], -1, Integer::sum) == 0) k++; l++; }\n            res += r - l + 1;\n        }\n        return res;\n    }\n    static int exactlyK(int[] a, int k) { return atMost(a, k) - atMost(a, k - 1); }\n    public static void main(String[] args) {\n        System.out.println(\"exactly 2 distinct: \" + exactlyK(new int[]{1, 2, 1, 2, 3}, 2));\n        System.out.println(\"exactly 3 distinct: \" + exactlyK(new int[]{1, 2, 1, 3, 4}, 3));\n    }\n}\n" },
    { key: "sliding-window-interview", name: "Top 10 Sliding Window Interview Problems", cat: "Sliding window", viz: null, videos: {}, code: null,
      intent: "The ten sliding window problems that come up most.",
      when: "Revision before an interview: fixed or variable? longest, shortest or count?",
      cx: null },

    /* ---------- Heaps: new topics for the Heaps DSA (Python) playlist (videos coming soon) ---------- */
    { key: "heap-internals", name: "How a Heap Works (Sift Up, Sift Down, Build)", cat: "Heaps", viz: null, videos: {}, code: null,
      intent: "A heap is an array that behaves like a tree: children of i are 2i+1 and 2i+2. Push sifts up, pop sifts down, both O(log n). Building from an array bottom-up is O(n).",
      when: "When an interviewer asks you to implement a priority queue, or why heapify is linear.",
      cx: { time: 'push/pop O(log n), build O(n)', space: 'O(n)' }, java: "import java.util.*;\n\n// A min-heap in a plain array: children of i are 2i+1 and 2i+2, the parent is (i-1)/2.\n// push sifts up, pop sifts down: both O(log n). Building from an array bottom-up is O(n).\nclass Main {\n    static int[] a = new int[64];\n    static int size = 0;\n\n    static void swap(int i, int j) { int t = a[i]; a[i] = a[j]; a[j] = t; }\n    static void siftUp(int i) { while (i > 0 && a[(i - 1) / 2] > a[i]) { swap(i, (i - 1) / 2); i = (i - 1) / 2; } }\n    static void siftDown(int i, int n) {\n        for (;;) {\n            int l = 2 * i + 1, r = l + 1, m = i;\n            if (l < n && a[l] < a[m]) m = l;\n            if (r < n && a[r] < a[m]) m = r;\n            if (m == i) return;\n            swap(i, m); i = m;\n        }\n    }\n    static void push(int v) { a[size] = v; siftUp(size++); }\n    static int pop() { int top = a[0]; a[0] = a[--size]; siftDown(0, size); return top; }\n\n    static void buildHeap(int[] src) {\n        size = src.length; System.arraycopy(src, 0, a, 0, size);\n        for (int i = size / 2 - 1; i >= 0; i--) siftDown(i, size); // leaves are already heaps\n    }\n\n    public static void main(String[] args) {\n        for (int v : new int[]{5, 3, 8, 1, 9, 2}) push(v);\n        StringBuilder sb = new StringBuilder(\"pops: \");\n        while (size > 0) sb.append(pop()).append(' ');\n        System.out.println(sb.toString().trim());\n        buildHeap(new int[]{7, 4, 6, 1, 3});\n        System.out.println(\"after build, min = \" + a[0] + \", array = \" + Arrays.toString(Arrays.copyOf(a, size)));\n    }\n}\n" },
    { key: "heap-greedy", name: "Heap + Greedy", cat: "Heaps", viz: null, videos: {}, code: null,
      intent: "Keep your current best choices in a heap; when a better use appears or you run out of budget, swap out the worst one.",
      when: "Furthest building with ladders, reorganize string, hiring K workers, best team performance.",
      cx: { time: 'O(n log n)', space: 'O(n)' }, java: "import java.util.*;\n\n// Heap + greedy: keep your best choices in a heap and swap out the worst one when a better use appears.\n// Furthest Building: give ladders to the biggest climbs so far; when out of ladders, pay bricks for the smallest.\n// Reorganize String: always place the most frequent letter that isn't the one you just placed.\nclass Main {\n    static int furthest(int[] h, int bricks, int ladders) {\n        PriorityQueue<Integer> climbs = new PriorityQueue<>(); // climbs currently using a ladder\n        for (int i = 0; i < h.length - 1; i++) {\n            int d = h[i + 1] - h[i];\n            if (d <= 0) continue;\n            climbs.add(d);\n            if (climbs.size() > ladders) bricks -= climbs.poll(); // smallest climb goes to bricks\n            if (bricks < 0) return i;\n        }\n        return h.length - 1;\n    }\n\n    static String reorganize(String s) {\n        int[] cnt = new int[26];\n        for (char c : s.toCharArray()) cnt[c - 'a']++;\n        PriorityQueue<int[]> pq = new PriorityQueue<>((x, y) -> y[1] - x[1]);\n        for (int i = 0; i < 26; i++) if (cnt[i] > 0) pq.add(new int[]{i, cnt[i]});\n        StringBuilder sb = new StringBuilder();\n        int[] held = null;                                   // the letter we just used waits one turn\n        while (!pq.isEmpty()) {\n            int[] cur = pq.poll();\n            sb.append((char) ('a' + cur[0]));\n            if (held != null && held[1] > 0) pq.add(held);\n            cur[1]--; held = cur;\n        }\n        return sb.length() == s.length() ? sb.toString() : \"\";\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"furthest: \" + furthest(new int[]{4, 12, 2, 7, 3, 18, 20, 3, 19}, 10, 2));\n        System.out.println(\"aab -> \" + reorganize(\"aab\") + \", aaab -> \\\"\" + reorganize(\"aaab\") + \"\\\"\");\n    }\n}\n" },
    { key: "heap-interview", name: "Top 10 Heap Interview Problems", cat: "Heaps", viz: null, videos: {}, code: null,
      intent: "The ten heap problems that come up most: what goes in the heap and what the key is.",
      when: "Revision before an interview.",
      cx: null },

    /* ---------- Trees: new topics for the Trees DSA (Python) playlist (videos coming soon) ---------- */
    { key: "tree-basics", name: "Tree Basics", cat: "Trees", viz: null, videos: {}, code: null,
      intent: "Nodes with up to two children. Most tree answers are: solve for the left and right subtrees, then combine at the node.",
      when: "Terminology interviewers use (height, depth, complete, balanced) and building a tree from LeetCode's level-order input.",
      cx: { time: 'O(n) to visit every node', space: 'O(h) recursion' }, java: "import java.util.*;\n\n// A binary tree: each node has up to two children. Build one from a level-order list (null = no child),\n// then measure it: size, height, leaves. Most tree answers are \"solve for the children, combine at the node\".\nclass Main {\n    static class Node { int val; Node left, right; Node(int v) { val = v; } Node(int v, Node l, Node r) { val = v; left = l; right = r; } }\n\n    static Node build(Integer[] v) {                       // the LeetCode input format\n        if (v.length == 0 || v[0] == null) return null;\n        Node root = new Node(v[0]);\n        Deque<Node> q = new ArrayDeque<>(List.of(root));\n        for (int i = 1; i < v.length; ) {\n            Node cur = q.poll();\n            if (i < v.length && v[i] != null) { cur.left = new Node(v[i]); q.add(cur.left); } i++;\n            if (i < v.length && v[i] != null) { cur.right = new Node(v[i]); q.add(cur.right); } i++;\n        }\n        return root;\n    }\n    static int size(Node n) { return n == null ? 0 : 1 + size(n.left) + size(n.right); }\n    static int height(Node n) { return n == null ? 0 : 1 + Math.max(height(n.left), height(n.right)); }\n    static int leaves(Node n) { return n == null ? 0 : n.left == null && n.right == null ? 1 : leaves(n.left) + leaves(n.right); }\n\n    public static void main(String[] args) {\n        Node root = build(new Integer[]{3, 9, 20, null, null, 15, 7});\n        System.out.println(\"size \" + size(root) + \", height \" + height(root) + \", leaves \" + leaves(root));\n    }\n}\n" },
    { key: "tree-paths", name: "Tree Path Problems", cat: "Trees", viz: null, videos: {}, code: null,
      intent: "Carry what you need down as a parameter (remaining sum, path so far) and undo it on the way back up. For any downward path, keep prefix sums in a map.",
      when: "Path sum I, II and III, root-to-leaf numbers, any 'paths that add up to' question.",
      cx: { time: 'O(n)', space: 'O(h)' }, java: "import java.util.*;\n\n// Path problems: carry what you need DOWN as a parameter (the path so far, the remaining sum),\n// and undo it on the way back up (backtracking). Path Sum III counts downward paths with a prefix-sum map.\nclass Main {\n    static class Node { int val; Node left, right; Node(int v) { val = v; } Node(int v, Node l, Node r) { val = v; left = l; right = r; } }\n\n    static void pathSum(Node n, int left, Deque<Integer> path, List<List<Integer>> out) {\n        if (n == null) return;\n        path.addLast(n.val);\n        if (n.left == null && n.right == null && left == n.val) out.add(new ArrayList<>(path));\n        pathSum(n.left, left - n.val, path, out);\n        pathSum(n.right, left - n.val, path, out);\n        path.removeLast();                                    // undo before going back up\n    }\n\n    static int countPaths(Node n, long sum, int target, Map<Long, Integer> seen) {\n        if (n == null) return 0;\n        sum += n.val;\n        int res = seen.getOrDefault(sum - target, 0);         // a path ending here that starts higher up\n        seen.merge(sum, 1, Integer::sum);\n        res += countPaths(n.left, sum, target, seen) + countPaths(n.right, sum, target, seen);\n        seen.merge(sum, -1, Integer::sum);\n        return res;\n    }\n\n    public static void main(String[] args) {\n        Node root = new Node(5, new Node(4, new Node(11, new Node(7), new Node(2)), null),\n                                new Node(8, new Node(13), new Node(4, new Node(5), new Node(1))));\n        List<List<Integer>> out = new ArrayList<>();\n        pathSum(root, 22, new ArrayDeque<>(), out);\n        System.out.println(\"root-to-leaf paths summing to 22: \" + out);\n        Map<Long, Integer> seen = new HashMap<>(); seen.put(0L, 1);\n        System.out.println(\"downward paths summing to 22: \" + countPaths(root, 0, 22, seen));\n    }\n}\n" },
    { key: "tree-views", name: "Tree Views and Vertical Order", cat: "Trees", viz: null, videos: {}, code: null,
      intent: "Give each node a column (left −1, right +1) and walk level by level. Top view = first in each column, bottom view = last.",
      when: "Top, bottom, left and right views, vertical order traversal, width of a tree.",
      cx: { time: 'O(n log n) with a sorted map', space: 'O(n)' }, java: "import java.util.*;\n\n// Views of a tree: give every node a column (left = col-1, right = col+1) and walk level by level.\n// Top view = first node seen in each column, bottom view = last, vertical order = all of them by column.\nclass Main {\n    static class Node { int val; Node left, right; Node(int v) { val = v; } Node(int v, Node l, Node r) { val = v; left = l; right = r; } }\n\n    public static void main(String[] args) {\n        Node root = new Node(1, new Node(2, new Node(4), new Node(5)), new Node(3, new Node(6), new Node(7)));\n        TreeMap<Integer, Integer> top = new TreeMap<>(), bottom = new TreeMap<>();\n        TreeMap<Integer, List<Integer>> vertical = new TreeMap<>();\n        List<Integer> right = new ArrayList<>();\n        Deque<Object[]> q = new ArrayDeque<>();\n        q.add(new Object[]{root, 0});\n        while (!q.isEmpty()) {\n            int n = q.size();\n            for (int i = 0; i < n; i++) {\n                Object[] e = q.poll(); Node node = (Node) e[0]; int col = (int) e[1];\n                top.putIfAbsent(col, node.val);\n                bottom.put(col, node.val);\n                vertical.computeIfAbsent(col, k -> new ArrayList<>()).add(node.val);\n                if (i == n - 1) right.add(node.val);           // last in its level = right side view\n                if (node.left != null) q.add(new Object[]{node.left, col - 1});\n                if (node.right != null) q.add(new Object[]{node.right, col + 1});\n            }\n        }\n        System.out.println(\"top \" + top.values() + \", bottom \" + bottom.values());\n        System.out.println(\"vertical \" + vertical.values() + \", right side \" + right);\n    }\n}\n" },
    { key: "tree-construct", name: "Build a Tree from Traversals", cat: "Trees", viz: null, videos: {}, code: null,
      intent: "Preorder's next value is the root; its position in inorder splits the left and right subtrees. A value-to-index map makes it O(n).",
      when: "Construct from preorder + inorder or postorder + inorder, sorted array to balanced BST.",
      cx: { time: 'O(n)', space: 'O(n)' }, java: "import java.util.*;\n\n// Build a tree from preorder + inorder: preorder's next value is the root; its position in inorder\n// splits the left subtree from the right. A map from value to inorder index makes it O(n).\nclass Main {\n    static class Node { int val; Node left, right; Node(int v) { val = v; } Node(int v, Node l, Node r) { val = v; left = l; right = r; } }\n    static int[] pre; static int next = 0;\n    static Map<Integer, Integer> idx = new HashMap<>();\n\n    static Node build(int lo, int hi) {                       // inorder range [lo, hi]\n        if (lo > hi) return null;\n        Node root = new Node(pre[next++]);\n        int mid = idx.get(root.val);\n        root.left = build(lo, mid - 1);                        // left first: preorder visits it first\n        root.right = build(mid + 1, hi);\n        return root;\n    }\n    static void post(Node n, StringBuilder sb) { if (n == null) return; post(n.left, sb); post(n.right, sb); sb.append(n.val).append(' '); }\n\n    public static void main(String[] args) {\n        pre = new int[]{3, 9, 20, 15, 7};\n        int[] in = {9, 3, 15, 20, 7};\n        for (int i = 0; i < in.length; i++) idx.put(in[i], i);\n        Node root = build(0, in.length - 1);\n        StringBuilder sb = new StringBuilder();\n        post(root, sb);\n        System.out.println(\"postorder of the rebuilt tree: \" + sb.toString().trim());\n    }\n}\n" },
    { key: "tree-parent-map", name: "Tree as a Graph (Parent Map)", cat: "Trees", viz: null, videos: {}, code: null,
      intent: "A tree only points down. Record each node's parent and you can BFS in every direction like an undirected graph.",
      when: "All nodes at distance K, time to infect or burn a tree, anything that moves up as well as down.",
      cx: { time: 'O(n)', space: 'O(n)' }, java: "import java.util.*;\n\n// A tree only points down. Store each node's parent in a map and it becomes an undirected graph,\n// so a BFS can spread in every direction: nodes at distance K, or minutes to burn the whole tree.\nclass Main {\n    static class Node { int val; Node left, right; Node(int v) { val = v; } Node(int v, Node l, Node r) { val = v; left = l; right = r; } }\n\n    public static void main(String[] args) {\n        Node t7 = new Node(7), t4 = new Node(4), t2 = new Node(2, t7, t4), t6 = new Node(6), t5 = new Node(5, t6, t2);\n        Node t0 = new Node(0), t8 = new Node(8), t1 = new Node(1, t0, t8), root = new Node(3, t5, t1);\n        Map<Node, Node> parent = new HashMap<>();\n        Deque<Node> st = new ArrayDeque<>(List.of(root));\n        while (!st.isEmpty()) { Node n = st.pop(); for (Node c : new Node[]{n.left, n.right}) if (c != null) { parent.put(c, n); st.push(c); } }\n\n        Node start = t5;\n        Set<Node> seen = new HashSet<>(List.of(start));\n        Deque<Node> q = new ArrayDeque<>(List.of(start));\n        int dist = 0; List<Integer> atK = new ArrayList<>();\n        while (!q.isEmpty()) {\n            int n = q.size();\n            for (int i = 0; i < n; i++) {\n                Node cur = q.poll();\n                if (dist == 2) atK.add(cur.val);\n                for (Node nb : new Node[]{cur.left, cur.right, parent.get(cur)}) if (nb != null && seen.add(nb)) q.add(nb);\n            }\n            if (!q.isEmpty()) dist++;\n        }\n        Collections.sort(atK);\n        System.out.println(\"distance 2 from 5: \" + atK + \", minutes to burn from 5: \" + dist);\n    }\n}\n" },
    { key: "tree-interview", name: "Top 10 Tree Interview Problems", cat: "Trees", viz: null, videos: {}, code: null,
      intent: "The ten tree problems that come up most.",
      when: "Revision before an interview: DFS or BFS? return a value or pass one down?",
      cx: null },

    /* ---------- Greedy: new topics for the Greedy DSA (Python) playlist (videos coming soon) ---------- */
    { key: "greedy-basics", name: "When Greedy Works", cat: "Greedy", viz: null, videos: {}, code: null,
      intent: "Greedy takes the best-looking choice now and never undoes it. It is right only when swapping an optimal answer's choice for yours never makes it worse.",
      when: "Deciding between greedy and DP: try a small counter-example before you code.",
      cx: { time: 'Usually O(n log n) for the sort', space: 'O(1)' }, java: "// Greedy = take the best-looking choice now and never look back. It's only right when you can argue that\n// swapping any optimal answer's choice for yours never makes it worse (the exchange argument).\n// Coins {1, 5, 10, 25}: greedy is optimal. Coins {1, 3, 4} for 6: greedy gives 4+1+1, but 3+3 is better.\nclass Main {\n    static int greedyCoins(int[] coins, int amount) {           // coins sorted from largest\n        int n = 0;\n        for (int c : coins) { n += amount / c; amount %= c; }\n        return amount == 0 ? n : -1;\n    }\n    static int dpCoins(int[] coins, int amount) {\n        int[] dp = new int[amount + 1];\n        java.util.Arrays.fill(dp, Integer.MAX_VALUE); dp[0] = 0;\n        for (int a = 1; a <= amount; a++) for (int c : coins) if (c <= a && dp[a - c] != Integer.MAX_VALUE) dp[a] = Math.min(dp[a], dp[a - c] + 1);\n        return dp[amount];\n    }\n    public static void main(String[] args) {\n        System.out.println(\"US coins, 63: greedy \" + greedyCoins(new int[]{25, 10, 5, 1}, 63) + \", best \" + dpCoins(new int[]{25, 10, 5, 1}, 63));\n        System.out.println(\"{4,3,1}, 6: greedy \" + greedyCoins(new int[]{4, 3, 1}, 6) + \", best \" + dpCoins(new int[]{4, 3, 1}, 6));\n    }\n}\n" },
    { key: "greedy-sorting", name: "Greedy with Sorting", cat: "Greedy", viz: null, videos: {}, code: null,
      intent: "Sort so the obvious choice comes first, then take choices in that order.",
      when: "Assign cookies, two city scheduling, candy, hand of straights, boats.",
      cx: { time: 'O(n log n)', space: 'O(1)' }, java: "import java.util.*;\n\n// Many greedy answers start with a sort that puts the \"obvious\" choice first.\n// Assign Cookies: smallest cookie that satisfies the least greedy child. Two City Scheduling: sort by\n// how much cheaper city A is than B, send the first half to A.\nclass Main {\n    static int cookies(int[] g, int[] s) {\n        Arrays.sort(g); Arrays.sort(s);\n        int child = 0;\n        for (int i = 0; i < s.length && child < g.length; i++) if (s[i] >= g[child]) child++;\n        return child;\n    }\n    static int twoCity(int[][] costs) {\n        Arrays.sort(costs, (a, b) -> (a[0] - a[1]) - (b[0] - b[1]));   // biggest saving for A first\n        int total = 0, n = costs.length / 2;\n        for (int i = 0; i < costs.length; i++) total += i < n ? costs[i][0] : costs[i][1];\n        return total;\n    }\n    public static void main(String[] args) {\n        System.out.println(\"content children: \" + cookies(new int[]{1, 2, 3}, new int[]{1, 1}) + \", \" + cookies(new int[]{1, 2}, new int[]{1, 2, 3}));\n        System.out.println(\"two city cost: \" + twoCity(new int[][]{{10, 20}, {30, 200}, {400, 50}, {30, 20}}));\n    }\n}\n" },
    { key: "greedy-stack", name: "Greedy with a Stack", cat: "Greedy", viz: null, videos: {}, code: null,
      intent: "Build the answer left to right and pop an earlier choice when a better one arrives and you can still afford to drop it.",
      when: "Remove K digits, remove duplicate letters, smallest subsequence of distinct characters.",
      cx: { time: 'O(n)', space: 'O(n)' }, java: "import java.util.*;\n\n// Greedy with a stack: build the answer left to right and pop a previous choice whenever a better one\n// arrives and you can still afford to drop it. Remove K Digits makes the smallest number this way.\nclass Main {\n    static String removeKdigits(String num, int k) {\n        StringBuilder st = new StringBuilder();\n        for (char c : num.toCharArray()) {\n            while (k > 0 && st.length() > 0 && st.charAt(st.length() - 1) > c) { st.setLength(st.length() - 1); k--; }\n            st.append(c);\n        }\n        st.setLength(st.length() - k);                                   // still need to drop: cut from the end\n        int i = 0; while (i < st.length() - 1 && st.charAt(i) == '0') i++;\n        return st.length() == 0 ? \"0\" : st.substring(i);\n    }\n    static String removeDuplicateLetters(String s) {                   // smallest order, each letter once\n        int[] last = new int[26]; boolean[] used = new boolean[26];\n        for (int i = 0; i < s.length(); i++) last[s.charAt(i) - 'a'] = i;\n        StringBuilder st = new StringBuilder();\n        for (int i = 0; i < s.length(); i++) {\n            char c = s.charAt(i);\n            if (used[c - 'a']) continue;\n            // a bigger letter before us can go if it appears again later\n            while (st.length() > 0 && st.charAt(st.length() - 1) > c && last[st.charAt(st.length() - 1) - 'a'] > i) {\n                used[st.charAt(st.length() - 1) - 'a'] = false;\n                st.setLength(st.length() - 1);\n            }\n            st.append(c); used[c - 'a'] = true;\n        }\n        return st.toString();\n    }\n    public static void main(String[] args) {\n        System.out.println(\"remove k digits: \" + removeKdigits(\"1432219\", 3) + \" \" + removeKdigits(\"10200\", 1) + \" \" + removeKdigits(\"10\", 2));\n        System.out.println(\"remove duplicate letters: \" + removeDuplicateLetters(\"bcabc\") + \" \" + removeDuplicateLetters(\"cbacdcbc\"));\n    }\n}\n" },
    { key: "greedy-interview", name: "Top 10 Greedy Interview Problems", cat: "Greedy", viz: null, videos: {}, code: null,
      intent: "The ten greedy problems that come up most.",
      when: "Revision before an interview: greedy or DP? check a small case first.",
      cx: null },

    /* ---------- Strings: new topics for the Strings DSA (Python) playlist (videos coming soon) ---------- */
    { key: "string-basics", name: "String Basics", cat: "Strings", viz: null, videos: {}, code: null,
      intent: "Strings are immutable, so build them with a list + join (StringBuilder in Java). Characters are numbers: c − 'a' maps a letter to 0..25.",
      when: "Every string question: avoid O(n²) concatenation, count letters with an array, split and reverse words.",
      cx: { time: 'Building: O(n) with join', space: 'O(n)' }, java: "// Strings are immutable: s += c inside a loop copies the whole string every time (O(n^2)).\n// Build with a StringBuilder (in Python: collect parts in a list and \"\".join them).\n// Characters are numbers: c - 'a' turns a lowercase letter into 0..25, handy for counting.\nclass Main {\n    public static void main(String[] args) {\n        String s = \"Hello, World\";\n        StringBuilder sb = new StringBuilder();\n        for (char c : s.toCharArray()) if (Character.isLetter(c)) sb.append(Character.toLowerCase(c));\n        String clean = sb.toString();\n        System.out.println(\"letters only: \" + clean + \", reversed: \" + new StringBuilder(clean).reverse());\n\n        int[] count = new int[26];\n        for (char c : clean.toCharArray()) count[c - 'a']++;\n        StringBuilder freq = new StringBuilder();\n        for (int i = 0; i < 26; i++) if (count[i] > 1) freq.append((char) ('a' + i)).append('=').append(count[i]).append(' ');\n        System.out.println(\"repeated letters: \" + freq.toString().trim());\n\n        String[] words = \"  the sky   is blue \".trim().split(\"\\\\s+\");\n        StringBuilder rev = new StringBuilder();\n        for (int i = words.length - 1; i >= 0; i--) rev.append(words[i]).append(i > 0 ? \" \" : \"\");\n        System.out.println(\"words reversed: \" + rev);\n        System.out.println(\"equals vs ==: \" + \"ab\".equals(new String(\"ab\")) + \" \" + (\"ab\" == new String(\"ab\")));\n    }\n}\n" },
    { key: "char-counting", name: "Character Counting & Anagrams", cat: "Strings", viz: null, videos: {}, code: null,
      intent: "Count characters instead of sorting or comparing pairs: a 26-int array for lowercase letters, a hash map for anything else. Equal counts mean anagrams.",
      when: "Valid anagram, ransom note, first unique character, group anagrams by their counts.",
      cx: { time: 'O(n)', space: 'O(1) for 26 letters' }, java: "import java.util.*;\n\n// Count characters instead of sorting or comparing pairs: a 26-int array for lowercase letters,\n// a HashMap for anything else. Two strings are anagrams when their counts match.\nclass Main {\n    static boolean isAnagram(String a, String b) {\n        if (a.length() != b.length()) return false;\n        int[] cnt = new int[26];\n        for (int i = 0; i < a.length(); i++) { cnt[a.charAt(i) - 'a']++; cnt[b.charAt(i) - 'a']--; }\n        for (int c : cnt) if (c != 0) return false;\n        return true;\n    }\n    static int firstUnique(String s) {\n        int[] cnt = new int[26];\n        for (char c : s.toCharArray()) cnt[c - 'a']++;\n        for (int i = 0; i < s.length(); i++) if (cnt[s.charAt(i) - 'a'] == 1) return i;\n        return -1;\n    }\n    static Collection<List<String>> groupAnagrams(String[] words) {\n        Map<String, List<String>> groups = new LinkedHashMap<>();\n        for (String w : words) {\n            int[] cnt = new int[26];\n            for (char c : w.toCharArray()) cnt[c - 'a']++;\n            groups.computeIfAbsent(Arrays.toString(cnt), k -> new ArrayList<>()).add(w); // counts as the key\n        }\n        return groups.values();\n    }\n    public static void main(String[] args) {\n        System.out.println(\"anagram: \" + isAnagram(\"anagram\", \"nagaram\") + \" \" + isAnagram(\"rat\", \"car\"));\n        System.out.println(\"first unique in leetcode: \" + firstUnique(\"leetcode\"));\n        System.out.println(groupAnagrams(new String[]{\"eat\", \"tea\", \"tan\", \"ate\", \"nat\", \"bat\"}));\n    }\n}\n" },
    { key: "string-parsing", name: "String Parsing and Simulation", cat: "Strings", viz: null, videos: {}, code: null,
      intent: "Walk the string once with an index and handle each case in order. Nested formats use a stack.",
      when: "String to integer, string compression, decode string, comparing versions, basic calculators.",
      cx: { time: 'O(n)', space: 'O(n)' }, java: "import java.util.*;\n\n// Parsing questions are about walking the string once with an index and handling each case in order.\n// Decode String \"3[a2[c]]\" uses two stacks: counts and the text built so far.\nclass Main {\n    static int atoi(String s) {\n        int i = 0, n = s.length(), sign = 1; long v = 0;\n        while (i < n && s.charAt(i) == ' ') i++;\n        if (i < n && (s.charAt(i) == '+' || s.charAt(i) == '-')) sign = s.charAt(i++) == '-' ? -1 : 1;\n        while (i < n && Character.isDigit(s.charAt(i))) {\n            v = v * 10 + (s.charAt(i++) - '0');\n            if (v * sign > Integer.MAX_VALUE) return Integer.MAX_VALUE;   // clamp on overflow\n            if (v * sign < Integer.MIN_VALUE) return Integer.MIN_VALUE;\n        }\n        return (int) (v * sign);\n    }\n    static String decode(String s) {\n        Deque<Integer> counts = new ArrayDeque<>(); Deque<StringBuilder> texts = new ArrayDeque<>();\n        StringBuilder cur = new StringBuilder(); int k = 0;\n        for (char c : s.toCharArray()) {\n            if (Character.isDigit(c)) k = k * 10 + (c - '0');\n            else if (c == '[') { counts.push(k); texts.push(cur); cur = new StringBuilder(); k = 0; }\n            else if (c == ']') { StringBuilder prev = texts.pop(); prev.append(cur.toString().repeat(counts.pop())); cur = prev; }\n            else cur.append(c);\n        }\n        return cur.toString();\n    }\n    public static void main(String[] args) {\n        System.out.println(atoi(\"   -42abc\") + \" \" + atoi(\"91283472332\"));\n        System.out.println(decode(\"3[a2[c]]\") + \" \" + decode(\"2[abc]3[cd]ef\"));\n    }\n}\n" },
    { key: "string-interview", name: "Top 10 String Interview Problems", cat: "Strings", viz: null, videos: {}, code: null,
      intent: "The ten string problems that come up most.",
      when: "Revision before an interview: counting, window, two pointers, stack or trie?",
      cx: null },

    /* ---------- Dynamic programming: new topics for the Dynamic Programming DSA (Python) playlist (videos coming soon) ---------- */
    { key: "dp-1d", name: "1D DP Problems", cat: "Dynamic programming", viz: null, videos: {}, code: null,
      intent: "dp[i] depends on a few earlier answers, so keep only those few variables. Many problems reduce to House Robber or Climbing Stairs.",
      when: "House Robber II, decode ways, delete and earn, choosing questions with cooldowns.",
      cx: { time: 'O(n)', space: 'O(1)' }, java: "// 1D DP: dp[i] depends on a few earlier answers, so keep only those few variables.\n// House Robber II: houses in a circle, so solve [0..n-2] and [1..n-1] and take the better.\n// Decode Ways: ways(i) = ways(i-1) if s[i] is 1-9, plus ways(i-2) if s[i-1..i] is 10-26.\nclass Main {\n    static int robLine(int[] a, int from, int to) {\n        int take = 0, skip = 0;\n        for (int i = from; i <= to; i++) { int t = skip + a[i]; skip = Math.max(skip, take); take = t; }\n        return Math.max(take, skip);\n    }\n    static int robCircle(int[] a) { return a.length == 1 ? a[0] : Math.max(robLine(a, 0, a.length - 2), robLine(a, 1, a.length - 1)); }\n\n    static int decodeWays(String s) {\n        int prev2 = 1, prev1 = s.charAt(0) == '0' ? 0 : 1;    // ways for \"\" and for the first char\n        for (int i = 1; i < s.length(); i++) {\n            int cur = 0, two = Integer.parseInt(s.substring(i - 1, i + 1));\n            if (s.charAt(i) != '0') cur += prev1;\n            if (two >= 10 && two <= 26) cur += prev2;\n            prev2 = prev1; prev1 = cur;\n        }\n        return prev1;\n    }\n    public static void main(String[] args) {\n        System.out.println(\"rob circle [2,3,2]: \" + robCircle(new int[]{2, 3, 2}) + \", [1,2,3,1]: \" + robCircle(new int[]{1, 2, 3, 1}));\n        System.out.println(\"decode 226: \" + decodeWays(\"226\") + \", 06: \" + decodeWays(\"06\"));\n    }\n}\n" },
    { key: "dp-spot", name: "How to Spot a DP Problem", cat: "Dynamic programming", viz: null, videos: {}, code: null,
      intent: "Count ways or find a min/max, where each choice changes what's possible next: that's DP. Write the state in words before you write code.",
      when: "The first minute of any DP interview: name the state, the transition and the base case.",
      cx: null },
    { key: "dp-interview", name: "Top 10 DP Interview Problems", cat: "Dynamic programming", viz: null, videos: {}, code: null,
      intent: "The ten DP problems that come up most.",
      when: "Revision before an interview: state, transition, base case for each.",
      cx: null },

    /* ---------- Getting started: new topics for the Getting Started with DSA (Python) playlist (videos coming soon) ---------- */
    { key: "big-o", name: "Big-O: Time and Space Complexity", cat: "Getting started", viz: null, videos: {}, code: null,
      intent: "How the work grows as the input grows, ignoring constants. Count the loops: one loop is O(n), a nested loop O(n²), halving O(log n).",
      when: "Every interview answer ends with its complexity. The constraints tell you what's allowed: n up to 10⁵ needs about O(n log n).",
      cx: { time: 'Measure of growth', space: 'Includes the recursion stack' }, java: "// Big-O counts how the work grows as the input grows, ignoring constants. Count the steps of a few loops\n// and watch: doubling n doubles O(n), quadruples O(n^2), and adds just one step to O(log n).\nclass Main {\n    static long linear(int n) { long ops = 0; for (int i = 0; i < n; i++) ops++; return ops; }\n    static long quadratic(int n) { long ops = 0; for (int i = 0; i < n; i++) for (int j = 0; j < n; j++) ops++; return ops; }\n    static long logarithmic(int n) { long ops = 0; for (int i = n; i > 1; i /= 2) ops++; return ops; }      // halve each time\n    static long nLogN(int n) { long ops = 0; for (int i = 0; i < n; i++) for (int j = n; j > 1; j /= 2) ops++; return ops; }\n\n    public static void main(String[] args) {\n        System.out.printf(\"%8s %10s %12s %10s %12s%n\", \"n\", \"O(log n)\", \"O(n)\", \"O(n log n)\", \"O(n^2)\");\n        for (int n : new int[]{1_000, 2_000, 4_000})\n            System.out.printf(\"%8d %10d %12d %10d %12d%n\", n, logarithmic(n), linear(n), nLogN(n), quadratic(n));\n        // amortised: an ArrayList doubles its array when full, so n appends copy fewer than 2n elements in total\n        long copies = 0; int cap = 1;\n        for (int size = 0; size < 1_000_000; size++) if (size == cap) { copies += size; cap *= 2; }\n        System.out.println(\"1,000,000 appends copied \" + copies + \" elements (< 2n): O(1) amortised each\");\n    }\n}\n" },
    { key: "python-dsa", name: "Python for DSA", cat: "Getting started", viz: null, videos: {}, code: null,
      intent: "The Python you need: list, dict and set costs, deque, Counter, defaultdict, heapq, bisect, sorting with key=, and lru_cache.",
      when: "Before the Python playlists: write shorter, faster solutions and avoid the classic Python mistakes.",
      cx: null },

    /* ---------- Building blocks: new topics for the Arrays & Hashing DSA (Python) playlist (videos coming soon) ---------- */
    { key: "arrays-interview", name: "Top 10 Arrays & Hashing Interview Problems", cat: "Building blocks", viz: null, videos: {}, code: null,
      intent: "The ten array and hashing problems that come up most.",
      when: "Revision before an interview: map, prefix sum, or in place?",
      cx: null },

    /* ---------- Searching: new topics for the Binary Search DSA (Python) playlist (videos coming soon) ---------- */
    { key: "median-two-sorted", name: "Median of Two Sorted Arrays", cat: "Searching", viz: null, videos: {}, code: null,
      intent: "Binary search how many elements to take from the smaller array so both left halves together hold half of everything, with every left value ≤ every right value.",
      when: "Median of two sorted arrays, k-th element of two arrays, any 'partition two sorted lists' question.",
      cx: { time: 'O(log(min(m, n)))', space: 'O(1)' }, java: "// Median of two sorted arrays in O(log(min(m, n))): binary search how many elements to take from the smaller\n// array so the left halves of both hold exactly half of everything and every left value <= every right value.\nclass Main {\n    static double median(int[] a, int[] b) {\n        if (a.length > b.length) return median(b, a);           // search the smaller array\n        int m = a.length, n = b.length, half = (m + n + 1) / 2, lo = 0, hi = m;\n        while (lo <= hi) {\n            int i = (lo + hi) / 2, j = half - i;                 // i from a, j from b\n            int aL = i == 0 ? Integer.MIN_VALUE : a[i - 1], aR = i == m ? Integer.MAX_VALUE : a[i];\n            int bL = j == 0 ? Integer.MIN_VALUE : b[j - 1], bR = j == n ? Integer.MAX_VALUE : b[j];\n            if (aL <= bR && bL <= aR)\n                return (m + n) % 2 == 1 ? Math.max(aL, bL) : (Math.max(aL, bL) + Math.min(aR, bR)) / 2.0;\n            if (aL > bR) hi = i - 1; else lo = i + 1;            // took too many from a, or too few\n        }\n        throw new IllegalArgumentException();\n    }\n    public static void main(String[] args) {\n        System.out.println(median(new int[]{1, 3}, new int[]{2}));\n        System.out.println(median(new int[]{1, 2}, new int[]{3, 4}));\n        System.out.println(median(new int[]{0, 0}, new int[]{0, 0}));\n    }\n}\n" },
    { key: "binary-search-interview", name: "Top 10 Binary Search Interview Problems", cat: "Searching", viz: null, videos: {}, code: null,
      intent: "The ten binary search problems that come up most.",
      when: "Revision before an interview: what is sorted or monotonic here?",
      cx: null },

    /* ---------- Stacks & queues: new topics for the Stacks & Queues DSA (Python) playlist (videos coming soon) ---------- */
    { key: "stack-queue-basics", name: "Stacks and Queues Basics", cat: "Stacks & queues", viz: null, videos: {}, code: null,
      intent: "A stack is last in, first out; a queue is first in, first out. Two stacks make a queue with O(1) amortised operations.",
      when: "Implementing one with the other, removing adjacent duplicates, any 'undo the last thing' behaviour.",
      cx: { time: 'push/pop O(1)', space: 'O(n)' }, java: "import java.util.*;\n\n// Stack = last in, first out; queue = first in, first out. Use ArrayDeque for both in Java (deque in Python).\n// A queue from two stacks: push onto \"in\"; when \"out\" is empty, pour \"in\" into it. Each element moves once: O(1) amortised.\nclass MyQueue {\n    private final Deque<Integer> in = new ArrayDeque<>(), out = new ArrayDeque<>();\n    void push(int x) { in.push(x); }\n    int pop() { peek(); return out.pop(); }\n    int peek() { if (out.isEmpty()) while (!in.isEmpty()) out.push(in.pop()); return out.peek(); }\n    boolean empty() { return in.isEmpty() && out.isEmpty(); }\n}\n\nclass Main {\n    static String removeAdjacentDuplicates(String s) {     // a stack of characters: pop when the top matches\n        StringBuilder st = new StringBuilder();\n        for (char c : s.toCharArray()) {\n            if (st.length() > 0 && st.charAt(st.length() - 1) == c) st.setLength(st.length() - 1);\n            else st.append(c);\n        }\n        return st.toString();\n    }\n    public static void main(String[] args) {\n        MyQueue q = new MyQueue();\n        q.push(1); q.push(2); q.push(3);\n        System.out.println(\"queue pops: \" + q.pop() + \" \" + q.pop() + \", then peek \" + q.peek());\n        System.out.println(\"abbaca -> \" + removeAdjacentDuplicates(\"abbaca\"));\n    }\n}\n" },
    { key: "largest-rectangle", name: "Largest Rectangle in a Histogram", cat: "Stacks & queues", viz: null, videos: {}, code: null,
      intent: "Keep a stack of increasing bars. When a shorter bar arrives, each taller bar popped knows both its right edge (now) and its left edge (the bar under it).",
      when: "Largest rectangle, maximal rectangle in a binary matrix, sum of subarray minimums.",
      cx: { time: 'O(n)', space: 'O(n)' }, java: "import java.util.*;\n\n// Largest rectangle in a histogram: keep a stack of bars with increasing heights. When a shorter bar arrives,\n// every taller bar popped has found its right edge; its left edge is the bar now under it. O(n).\nclass Main {\n    static int largest(int[] h) {\n        Deque<Integer> st = new ArrayDeque<>();\n        int best = 0;\n        for (int i = 0; i <= h.length; i++) {\n            int cur = i == h.length ? 0 : h[i];                  // a 0 at the end flushes the stack\n            while (!st.isEmpty() && h[st.peek()] > cur) {\n                int height = h[st.pop()], left = st.isEmpty() ? -1 : st.peek();\n                best = Math.max(best, height * (i - left - 1));\n            }\n            st.push(i);\n        }\n        return best;\n    }\n    static int maximalRectangle(char[][] grid) {               // each row is a histogram of 1s above it\n        int[] h = new int[grid[0].length]; int best = 0;\n        for (char[] row : grid) {\n            for (int c = 0; c < h.length; c++) h[c] = row[c] == '1' ? h[c] + 1 : 0;\n            best = Math.max(best, largest(h));\n        }\n        return best;\n    }\n    public static void main(String[] args) {\n        System.out.println(\"histogram: \" + largest(new int[]{2, 1, 5, 6, 2, 3}));\n        char[][] g = {\"10100\".toCharArray(), \"10111\".toCharArray(), \"11111\".toCharArray(), \"10010\".toCharArray()};\n        System.out.println(\"maximal rectangle: \" + maximalRectangle(g));\n    }\n}\n" },
    { key: "stack-simulation", name: "Stack Simulation", cat: "Stacks & queues", viz: null, videos: {}, code: null,
      intent: "When the newest item interacts with the next one, a stack models it: asteroids collide, '..' cancels a folder, fleets merge.",
      when: "Asteroid collision, car fleet, simplify path, calculators with parentheses.",
      cx: { time: 'O(n)', space: 'O(n)' }, java: "import java.util.*;\n\n// Stacks simulate \"the latest thing meets the next thing\": asteroids collide with the last one still flying,\n// and a path's \"..\" cancels the last folder.\nclass Main {\n    static int[] asteroids(int[] a) {\n        Deque<Integer> st = new ArrayDeque<>();\n        for (int x : a) {\n            boolean alive = true;\n            while (alive && x < 0 && !st.isEmpty() && st.peek() > 0) {    // only right-mover then left-mover collide\n                if (st.peek() < -x) st.pop();                               // the one on the stack explodes\n                else { if (st.peek() == -x) st.pop(); alive = false; }      // x explodes (both if equal)\n            }\n            if (alive) st.push(x);\n        }\n        int[] out = new int[st.size()];\n        for (int i = out.length - 1; i >= 0; i--) out[i] = st.pop();\n        return out;\n    }\n    static String simplifyPath(String path) {\n        Deque<String> st = new ArrayDeque<>();\n        for (String part : path.split(\"/\")) {\n            if (part.equals(\"..\")) { if (!st.isEmpty()) st.pollLast(); }\n            else if (!part.isEmpty() && !part.equals(\".\")) st.addLast(part);\n        }\n        return \"/\" + String.join(\"/\", st);\n    }\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(asteroids(new int[]{5, 10, -5})) + \" \" + Arrays.toString(asteroids(new int[]{10, 2, -5})) + \" \" + Arrays.toString(asteroids(new int[]{8, -8})));\n        System.out.println(simplifyPath(\"/a/./b/../../c/\") + \" \" + simplifyPath(\"/home//foo/\"));\n    }\n}\n" },
    { key: "stack-interview", name: "Top 10 Stack Interview Problems", cat: "Stacks & queues", viz: null, videos: {}, code: null,
      intent: "The ten stack problems that come up most.",
      when: "Revision before an interview: matching, monotonic, or simulation?",
      cx: null },

    /* ---------- Recursion & backtracking: new topics for the Recursion & Backtracking DSA (Python) playlist (videos coming soon) ---------- */
    { key: "combinations", name: "Combinations and Combination Sum", cat: "Recursion & backtracking", viz: null, videos: {}, code: null,
      intent: "Choose items in increasing index order so each set appears once. Recurse with i to allow reuse, i + 1 to forbid it, and skip equal neighbours to avoid duplicate sets.",
      when: "Combinations, Combination Sum I, II and III, choosing k of n.",
      cx: { time: 'Exponential (pruned)', space: 'O(target) recursion' }, java: "import java.util.*;\n\n// Combinations: choose items in increasing index order so each set is built once. Combination Sum lets you\n// reuse an item (recurse with i, not i + 1); Combination Sum II sorts and skips equal neighbours at the same depth.\nclass Main {\n    static void sum(int[] c, int start, int left, Deque<Integer> path, List<List<Integer>> out, boolean reuse) {\n        if (left == 0) { out.add(new ArrayList<>(path)); return; }\n        for (int i = start; i < c.length && c[i] <= left; i++) {          // sorted: stop once too big\n            if (!reuse && i > start && c[i] == c[i - 1]) continue;          // same value at this depth: duplicate set\n            path.addLast(c[i]);\n            sum(c, reuse ? i : i + 1, left - c[i], path, out, reuse);\n            path.removeLast();\n        }\n    }\n    static List<List<Integer>> run(int[] c, int target, boolean reuse) {\n        Arrays.sort(c); List<List<Integer>> out = new ArrayList<>();\n        sum(c, 0, target, new ArrayDeque<>(), out, reuse); return out;\n    }\n    public static void main(String[] args) {\n        System.out.println(\"Combination Sum, 7 from {2,3,6,7}: \" + run(new int[]{2, 3, 6, 7}, 7, true));\n        System.out.println(\"Combination Sum II, 8 from {10,1,2,7,6,1,5}: \" + run(new int[]{10, 1, 2, 7, 6, 1, 5}, 8, false));\n    }\n}\n" },
    { key: "backtracking-strings", name: "Backtracking on Strings", cat: "Recursion & backtracking", viz: null, videos: {}, code: null,
      intent: "At each position try every valid next piece, recurse, then undo. Count what's left (open/close brackets) to prune early.",
      when: "Generate parentheses, phone letter combinations, palindrome partitioning, restore IP addresses.",
      cx: { time: 'Exponential (pruned)', space: 'O(n) recursion' }, java: "import java.util.*;\n\n// Backtracking on strings: at each position try every valid next piece, recurse, then undo.\n// Generate Parentheses: add \"(\" while some are left, add \")\" only if it closes an open one.\n// Palindrome Partitioning: cut off a palindromic prefix, partition the rest.\nclass Main {\n    static void parens(int open, int close, StringBuilder sb, List<String> out) {\n        if (open == 0 && close == 0) { out.add(sb.toString()); return; }\n        if (open > 0) { sb.append('('); parens(open - 1, close, sb, out); sb.setLength(sb.length() - 1); }\n        if (close > open) { sb.append(')'); parens(open, close - 1, sb, out); sb.setLength(sb.length() - 1); }\n    }\n    static boolean pal(String s, int i, int j) { while (i < j) if (s.charAt(i++) != s.charAt(j--)) return false; return true; }\n    static void parts(String s, int start, Deque<String> path, List<List<String>> out) {\n        if (start == s.length()) { out.add(new ArrayList<>(path)); return; }\n        for (int end = start; end < s.length(); end++) {\n            if (!pal(s, start, end)) continue;                  // prune: only palindromic pieces\n            path.addLast(s.substring(start, end + 1));\n            parts(s, end + 1, path, out);\n            path.removeLast();\n        }\n    }\n    public static void main(String[] args) {\n        List<String> p = new ArrayList<>(); parens(3, 3, new StringBuilder(), p);\n        System.out.println(\"n=3: \" + p);\n        List<List<String>> out = new ArrayList<>(); parts(\"aab\", 0, new ArrayDeque<>(), out);\n        System.out.println(\"aab: \" + out);\n    }\n}\n" },
    { key: "backtracking-interview", name: "Top 10 Backtracking Interview Problems", cat: "Recursion & backtracking", viz: null, videos: {}, code: null,
      intent: "The ten backtracking problems that come up most.",
      when: "Revision before an interview: what are the choices, and when do you stop?",
      cx: null },

    /* ---------- Design: new topics for the Design a Data Structure (Python) playlist (videos coming soon) ---------- */
    { key: "design-ds-approach", name: "How to Design a Data Structure", cat: "Design", viz: null, videos: {}, code: null,
      intent: "List every operation and the cost it must have, pick a structure for each, and combine two when no single one is fast enough for all of them.",
      when: "The first five minutes of any design-a-data-structure round: HashMap, HashSet, caches, stores and counters.",
      cx: null },
    { key: "randomized-set", name: "Insert, Delete, GetRandom in O(1)", cat: "Design", viz: null, videos: {}, code: null,
      intent: "A list gives random access; a map remembers where each value sits. Delete by moving the last value into the hole.",
      when: "Insert Delete GetRandom O(1) with or without duplicates; any 'O(1) everything' design.",
      cx: { time: 'All operations O(1)', space: 'O(n)' }, java: "import java.util.*;\n\n// Insert, delete and getRandom all in O(1): a list holds the values (random index = random value),\n// a map remembers each value's index. To delete, move the last value into the hole and drop the end.\nclass RandomizedSet {\n    private final List<Integer> vals = new ArrayList<>();\n    private final Map<Integer, Integer> idx = new HashMap<>();\n    private final Random rnd = new Random(7);\n    boolean insert(int v) { if (idx.containsKey(v)) return false; idx.put(v, vals.size()); vals.add(v); return true; }\n    boolean remove(int v) {\n        Integer i = idx.remove(v);\n        if (i == null) return false;\n        int last = vals.remove(vals.size() - 1);\n        if (i < vals.size()) { vals.set(i, last); idx.put(last, i); }   // fill the hole with the last value\n        return true;\n    }\n    int getRandom() { return vals.get(rnd.nextInt(vals.size())); }\n    int size() { return vals.size(); }\n}\n\nclass Main {\n    public static void main(String[] args) {\n        RandomizedSet s = new RandomizedSet();\n        System.out.println(s.insert(1) + \" \" + s.remove(2) + \" \" + s.insert(2) + \" \" + s.remove(1) + \" \" + s.insert(2));\n        System.out.println(\"only 2 left, random = \" + s.getRandom() + \", size = \" + s.size());\n    }\n}\n" },
    { key: "lfu-cache", name: "LFU Cache", cat: "Design", viz: null, videos: {}, code: null,
      intent: "Evict the least frequently used key, oldest first on ties: key → (value, count), count → keys in use order, plus the current minimum count.",
      when: "LFU cache; comparing LRU and LFU in system design discussions.",
      cx: { time: 'get and put O(1)', space: 'O(capacity)' }, java: "import java.util.*;\n\n// LFU cache: evict the least frequently used key, and among ties the least recently used.\n// Keep key -> (value, freq), and freq -> keys in use order (LinkedHashSet). Track the minimum frequency. All O(1).\nclass LFUCache {\n    private final int cap; private int minFreq = 0;\n    private final Map<Integer, int[]> kv = new HashMap<>();                  // key -> {value, freq}\n    private final Map<Integer, LinkedHashSet<Integer>> byFreq = new HashMap<>();\n    LFUCache(int cap) { this.cap = cap; }\n    private void touch(int key) {\n        int[] e = kv.get(key);\n        byFreq.get(e[1]).remove(key);\n        if (e[1] == minFreq && byFreq.get(e[1]).isEmpty()) minFreq++;\n        e[1]++;\n        byFreq.computeIfAbsent(e[1], f -> new LinkedHashSet<>()).add(key);\n    }\n    int get(int key) { if (!kv.containsKey(key)) return -1; touch(key); return kv.get(key)[0]; }\n    void put(int key, int value) {\n        if (cap == 0) return;\n        if (kv.containsKey(key)) { kv.get(key)[0] = value; touch(key); return; }\n        if (kv.size() == cap) {                                             // evict: lowest freq, oldest first\n            int old = byFreq.get(minFreq).iterator().next();\n            byFreq.get(minFreq).remove(old); kv.remove(old);\n        }\n        kv.put(key, new int[]{value, 1}); minFreq = 1;\n        byFreq.computeIfAbsent(1, f -> new LinkedHashSet<>()).add(key);\n    }\n}\n\nclass Main {\n    public static void main(String[] args) {\n        LFUCache c = new LFUCache(2);\n        c.put(1, 1); c.put(2, 2);\n        System.out.print(c.get(1) + \" \");      // 1 (key 1 used twice now)\n        c.put(3, 3);                           // evicts 2\n        System.out.print(c.get(2) + \" \" + c.get(3) + \" \");\n        c.put(4, 4);                           // 1 and 3 both used twice; 1 is older: evicts 1\n        System.out.println(c.get(1) + \" \" + c.get(3) + \" \" + c.get(4));\n    }\n}\n" },
    { key: "time-map", name: "Time-Based Key-Value Store", cat: "Design", viz: null, videos: {}, code: null,
      intent: "Keep each key's (time, value) pairs in time order and binary search for the latest time ≤ the one asked.",
      when: "Time-based key-value store, snapshot array, versioned settings.",
      cx: { time: 'set O(1)*, get O(log n)', space: 'O(n)' }, java: "import java.util.*;\n\n// Time-based key-value store: each key keeps its (timestamp, value) pairs in time order. get(key, t) is a\n// binary search for the latest timestamp <= t. TreeMap.floorEntry does it in one call.\nclass TimeMap {\n    private final Map<String, TreeMap<Integer, String>> m = new HashMap<>();\n    void set(String key, String value, int t) { m.computeIfAbsent(key, k -> new TreeMap<>()).put(t, value); }\n    String get(String key, int t) {\n        TreeMap<Integer, String> tm = m.get(key);\n        if (tm == null) return \"\";\n        Map.Entry<Integer, String> e = tm.floorEntry(t);\n        return e == null ? \"\" : e.getValue();\n    }\n}\n\nclass Main {\n    public static void main(String[] args) {\n        TimeMap tm = new TimeMap();\n        tm.set(\"foo\", \"bar\", 1);\n        System.out.print(tm.get(\"foo\", 1) + \" \" + tm.get(\"foo\", 3) + \" \");\n        tm.set(\"foo\", \"bar2\", 4);\n        System.out.println(tm.get(\"foo\", 4) + \" \" + tm.get(\"foo\", 5) + \" \\\"\" + tm.get(\"foo\", 0) + \"\\\"\");\n    }\n}\n" },
    { key: "hit-counter", name: "Hit Counters and Sliding Time Windows", cat: "Design", viz: null, videos: {}, code: null,
      intent: "Keep timestamps in a queue and drop the ones that fell out of the window before answering.",
      when: "Number of recent calls, hit counters, simple rate limiters, expiring tokens.",
      cx: { time: 'O(1) amortised', space: 'O(events in window)' }, java: "import java.util.*;\n\n// Counting events in a sliding time window: keep timestamps in a queue and drop the ones that fell out\n// of the window before answering. Each timestamp enters and leaves once. The same idea is a simple rate limiter.\nclass RecentCounter {\n    private final Deque<Integer> q = new ArrayDeque<>();\n    int ping(int t) {\n        q.addLast(t);\n        while (q.peekFirst() < t - 3000) q.pollFirst();        // older than 3000 ms\n        return q.size();\n    }\n}\n\nclass Main {\n    public static void main(String[] args) {\n        RecentCounter rc = new RecentCounter();\n        StringBuilder sb = new StringBuilder();\n        for (int t : new int[]{1, 100, 3001, 3002}) sb.append(rc.ping(t)).append(' ');\n        System.out.println(\"calls in the last 3000 ms: \" + sb.toString().trim());\n    }\n}\n" },
    { key: "design-twitter", name: "Design Twitter (News Feed)", cat: "Design", viz: null, videos: {}, code: null,
      intent: "Each user keeps their tweets newest first; the feed is a k-way merge of followed users with a heap, stopping after 10.",
      when: "Design Twitter, merging recent items from many sources, seat or ticket managers with a heap.",
      cx: { time: 'Feed O(f log f) for f followees', space: 'O(tweets + follows)' }, java: "import java.util.*;\n\n// Design Twitter: each user keeps their own tweets newest first; the news feed is a k-way merge of the\n// followed users' lists with a max-heap on time, stopping after 10. No need to merge everything.\nclass Twitter {\n    private int clock = 0;\n    private final Map<Integer, List<int[]>> tweets = new HashMap<>();        // user -> [time, tweetId]\n    private final Map<Integer, Set<Integer>> follows = new HashMap<>();\n    void postTweet(int u, int id) { tweets.computeIfAbsent(u, k -> new ArrayList<>()).add(new int[]{clock++, id}); }\n    void follow(int a, int b) { if (a != b) follows.computeIfAbsent(a, k -> new HashSet<>()).add(b); }\n    void unfollow(int a, int b) { follows.getOrDefault(a, new HashSet<>()).remove(b); }\n    List<Integer> getNewsFeed(int u) {\n        PriorityQueue<int[]> pq = new PriorityQueue<>((x, y) -> y[0] - x[0]);   // {time, id, user, index}\n        Set<Integer> who = new HashSet<>(follows.getOrDefault(u, Set.of())); who.add(u);\n        for (int w : who) { List<int[]> t = tweets.get(w); if (t != null && !t.isEmpty()) { int i = t.size() - 1; pq.add(new int[]{t.get(i)[0], t.get(i)[1], w, i}); } }\n        List<Integer> feed = new ArrayList<>();\n        while (!pq.isEmpty() && feed.size() < 10) {\n            int[] top = pq.poll(); feed.add(top[1]);\n            if (top[3] > 0) { int[] nx = tweets.get(top[2]).get(top[3] - 1); pq.add(new int[]{nx[0], nx[1], top[2], top[3] - 1}); }\n        }\n        return feed;\n    }\n}\n\nclass Main {\n    public static void main(String[] args) {\n        Twitter t = new Twitter();\n        t.postTweet(1, 5); System.out.print(t.getNewsFeed(1) + \" \");\n        t.follow(1, 2); t.postTweet(2, 6); System.out.print(t.getNewsFeed(1) + \" \");\n        t.unfollow(1, 2); System.out.println(t.getNewsFeed(1));\n    }\n}\n" },
    { key: "design-iterators", name: "Designing Iterators", cat: "Design", viz: null, videos: {}, code: null,
      intent: "An iterator keeps just enough state to produce the next item: one cached item to peek, or a stack for nested lists and trees.",
      when: "Peeking iterator, flatten nested list iterator, BST iterator, zigzag iterator.",
      cx: { time: 'next O(1) amortised', space: 'O(depth)' }, java: "import java.util.*;\n\n// Iterators keep just enough state to produce the next item on demand.\n// Peeking iterator: cache one item ahead. BST iterator: a stack of the left path gives inorder in O(h) memory.\nclass Main {\n    static class PeekingIterator implements Iterator<Integer> {\n        private final Iterator<Integer> it; private Integer next;\n        PeekingIterator(Iterator<Integer> it) { this.it = it; next = it.hasNext() ? it.next() : null; }\n        Integer peek() { return next; }\n        public boolean hasNext() { return next != null; }\n        public Integer next() { Integer r = next; next = it.hasNext() ? it.next() : null; return r; }\n    }\n    static class Node { int val; Node left, right; Node(int v, Node l, Node r) { val = v; left = l; right = r; } }\n    static class BSTIterator {\n        private final Deque<Node> st = new ArrayDeque<>();\n        BSTIterator(Node root) { pushLeft(root); }\n        private void pushLeft(Node n) { for (; n != null; n = n.left) st.push(n); }\n        boolean hasNext() { return !st.isEmpty(); }\n        int next() { Node n = st.pop(); pushLeft(n.right); return n.val; }\n    }\n    public static void main(String[] args) {\n        PeekingIterator p = new PeekingIterator(List.of(1, 2, 3).iterator());\n        System.out.println(p.next() + \" peek \" + p.peek() + \" next \" + p.next() + \" \" + p.next() + \" hasNext \" + p.hasNext());\n        BSTIterator b = new BSTIterator(new Node(7, new Node(3, null, null), new Node(15, new Node(9, null, null), new Node(20, null, null))));\n        StringBuilder sb = new StringBuilder(); while (b.hasNext()) sb.append(b.next()).append(' ');\n        System.out.println(\"BST inorder: \" + sb.toString().trim());\n    }\n}\n" },

    /* ---------- Rate limiters (interactive + code) ---------- */
    { key: 'token-bucket', name: "Token Bucket", cat: 'Rate limiters', viz: 'tokenBucket', rl: true, videos: {}, code: null,
      intent: "A bucket holds up to N tokens and refills at a steady rate. Each request spends one token; no token, no entry.",
      when: "The default choice for APIs (AWS, Stripe and most gateways use it): allows short bursts up to the bucket size while holding the average rate.",
      cx: { time: 'O(1)', space: 'O(1): tokens + last refill time', bursts: "Allowed, up to the bucket size" }, java: "// Token bucket: the bucket holds up to CAPACITY tokens and refills at a steady rate.\n// Each request takes one token; with no token left, the request is rejected.\n// Allows short bursts (up to CAPACITY) while keeping the long-run rate fixed.\nclass TokenBucket {\n    private final double capacity, refillPerMs;\n    private double tokens;\n    private long last;\n\n    TokenBucket(int capacity, double tokensPerSecond, long now) {\n        this.capacity = capacity;\n        this.refillPerMs = tokensPerSecond / 1000.0;\n        this.tokens = capacity;                  // start full\n        this.last = now;\n    }\n\n    synchronized boolean allow(long now) {      // synchronized: safe when many threads share one bucket\n        tokens = Math.min(capacity, tokens + (now - last) * refillPerMs); // refill lazily, only when asked\n        last = now;\n        if (tokens >= 1) { tokens -= 1; return true; }\n        return false;\n    }\n}\n\nclass Main {\n    public static void main(String[] args) {\n        double[] seconds = {0.5, 2, 3.5, 6.4, 6.8, 7.2, 7.6, 8, 8.4, 8.8, 9.2, 12, 13, 14, 14.5, 16.5, 17, 19, 21, 22, 22.5, 23};\n        TokenBucket bucket = new TokenBucket(4, 0.5, 0); // 4 tokens, 1 new token every 2 s\n        StringBuilder out = new StringBuilder();\n        int allowed = 0;\n        for (double s : seconds) {\n            boolean ok = bucket.allow(Math.round(s * 1000));\n            if (ok) allowed++;\n            out.append(s).append(ok ? \" ok\" : \" REJECTED\").append('\\n');\n        }\n        System.out.print(out);\n        System.out.println(\"Allowed \" + allowed + \" of \" + seconds.length);\n    }\n}\n",
      practice: { title: "Token bucket for one user", ask: "Capacity 3, refills 1 token per second, starts full. Requests arrive at t = 0, 0, 0, 0, 1, 1, 3 seconds. Print true or false for each.", expect: ["true true true false true false true"] } },
    { key: 'leaky-bucket', name: "Leaky Bucket", cat: 'Rate limiters', viz: 'leakyBucket', rl: true, videos: {}, code: null,
      intent: "Requests wait in a bucket of size N and leak out at a constant rate. A request that finds the bucket full is dropped.",
      when: "When the downstream needs a smooth, steady flow (a payment provider, a slow database, network traffic shaping). Adds waiting time instead of passing bursts through.",
      cx: { time: 'O(1)', space: 'O(N): the waiting queue', bursts: "Smoothed: queued, never passed through at once" }, java: "import java.util.*;\n\n// Leaky bucket (as a queue): requests wait in a bucket of size CAPACITY and are let out\n// at a constant rate, one every INTERVAL. A request that finds the bucket full is rejected.\n// Unlike the token bucket, bursts are not passed through: the output is always smooth.\nclass LeakyBucket {\n    private final int capacity;\n    private final long intervalMs;\n    private final Deque<Long> queue = new ArrayDeque<>(); // when each waiting request will be handled\n    private long lastStart = Long.MIN_VALUE / 2;\n\n    LeakyBucket(int capacity, long intervalMs) { this.capacity = capacity; this.intervalMs = intervalMs; }\n\n    /** Returns the time this request will be handled, or -1 if the bucket is full. */\n    synchronized long offer(long now) {\n        while (!queue.isEmpty() && queue.peekFirst() <= now) queue.pollFirst(); // already leaked out\n        if (queue.size() >= capacity) return -1;\n        long start = Math.max(now, lastStart + intervalMs);  // next free slot at the steady rate\n        lastStart = start;\n        queue.addLast(start);\n        return start;\n    }\n}\n\nclass Main {\n    public static void main(String[] args) {\n        double[] seconds = {0.5, 2, 3.5, 6.4, 6.8, 7.2, 7.6, 8, 8.4, 8.8, 9.2, 12, 13, 14, 14.5, 16.5, 17, 19, 21, 22, 22.5, 23};\n        LeakyBucket bucket = new LeakyBucket(4, 2000); // holds 4, lets one out every 2 s\n        int allowed = 0;\n        for (double s : seconds) {\n            long at = bucket.offer(Math.round(s * 1000));\n            if (at >= 0) allowed++;\n            System.out.println(s + (at >= 0 ? \" ok, handled at \" + at / 1000.0 : \" REJECTED\"));\n        }\n        System.out.println(\"Allowed \" + allowed + \" of \" + seconds.length);\n    }\n}\n",
      practice: { title: "Leaky bucket with a queue", ask: "Bucket holds 2 waiting requests and handles 1 per second. Requests arrive at t = 0, 0.2, 0.4, 0.6, 3. For each, print when it is handled, or rejected.", expect: ["0 -> handled at 0", "0.2 -> handled at 1", "0.4 -> handled at 2", "0.6 -> rejected", "3 -> handled at 3"] } },
    { key: 'fixed-window', name: "Fixed Window Counter", cat: 'Rate limiters', viz: 'fixedWindow', rl: true, videos: {}, code: null,
      intent: "Split time into fixed windows (0\u20138 s, 8\u201316 s\u2026) and count requests in the current one. Reset the counter when a new window starts.",
      when: "Simple quotas where exactness doesn\u2019t matter (\u201c1,000 calls per day\u201d). Cheapest to run, but a burst at the end of one window plus the start of the next lets up to 2\u00d7 the limit through.",
      cx: { time: 'O(1)', space: 'O(1): window start + count', bursts: "Up to 2\u00d7 the limit around a window edge" }, java: "import java.util.*;\n\n// Fixed window counter: split time into windows (e.g. 0-8 s, 8-16 s) and allow LIMIT requests per window.\n// Simple and cheap, but a burst at the end of one window plus the start of the next can let 2 x LIMIT through.\nclass FixedWindowLimiter {\n    private final int limit;\n    private final long windowMs;\n    private long windowStart = -1;\n    private int count;\n\n    FixedWindowLimiter(int limit, long windowMs) { this.limit = limit; this.windowMs = windowMs; }\n\n    synchronized boolean allow(long now) {\n        long start = now / windowMs * windowMs;  // which window are we in?\n        if (start != windowStart) { windowStart = start; count = 0; } // new window: reset the counter\n        if (count < limit) { count++; return true; }\n        return false;\n    }\n}\n\nclass Main {\n    public static void main(String[] args) {\n        double[] seconds = {0.5, 2, 3.5, 6.4, 6.8, 7.2, 7.6, 8, 8.4, 8.8, 9.2, 12, 13, 14, 14.5, 16.5, 17, 19, 21, 22, 22.5, 23};\n        FixedWindowLimiter limiter = new FixedWindowLimiter(4, 8000); // 4 requests per 8 s window\n        int allowed = 0;\n        for (double s : seconds) {\n            boolean ok = limiter.allow(Math.round(s * 1000));\n            if (ok) allowed++;\n            System.out.println(s + (ok ? \" ok\" : \" REJECTED\"));\n        }\n        System.out.println(\"Allowed \" + allowed + \" of \" + seconds.length);\n    }\n}\n",
      practice: { title: "Fixed window quota", ask: "Limit 3 requests per 10-second window (0\u201310, 10\u201320\u2026). Requests at t = 1, 2, 3, 4, 9, 10, 11. Print true or false for each.", expect: ["true true true false false true true"] } },
    { key: 'sliding-window-log', name: "Sliding Window Log", cat: 'Rate limiters', viz: 'slidingLog', rl: true, videos: {}, code: null,
      intent: "Keep a log of the times of allowed requests. Allow a new one only if fewer than N happened in the last window.",
      when: "When the limit must be exact for any window (login attempts, OTP sends, paid API tiers). Costs memory: up to N timestamps per user.",
      cx: { time: 'O(N) worst case to drop old entries', space: 'O(N) timestamps', bursts: "Never more than N in any window" }, java: "import java.util.*;\n\n// Sliding window log: remember the time of every allowed request.\n// A new request is allowed only if fewer than LIMIT requests happened in the last WINDOW.\n// Exact, with no boundary burst, but it stores up to LIMIT timestamps per user.\nclass SlidingLogLimiter {\n    private final int limit;\n    private final long windowMs;\n    private final Deque<Long> log = new ArrayDeque<>();\n\n    SlidingLogLimiter(int limit, long windowMs) { this.limit = limit; this.windowMs = windowMs; }\n\n    synchronized boolean allow(long now) {\n        while (!log.isEmpty() && log.peekFirst() <= now - windowMs) log.pollFirst(); // drop old entries\n        if (log.size() < limit) { log.addLast(now); return true; }\n        return false;\n    }\n}\n\nclass Main {\n    public static void main(String[] args) {\n        double[] seconds = {0.5, 2, 3.5, 6.4, 6.8, 7.2, 7.6, 8, 8.4, 8.8, 9.2, 12, 13, 14, 14.5, 16.5, 17, 19, 21, 22, 22.5, 23};\n        SlidingLogLimiter limiter = new SlidingLogLimiter(4, 8000); // 4 requests in any 8 s\n        int allowed = 0;\n        for (double s : seconds) {\n            boolean ok = limiter.allow(Math.round(s * 1000));\n            if (ok) allowed++;\n            System.out.println(s + (ok ? \" ok\" : \" REJECTED\"));\n        }\n        System.out.println(\"Allowed \" + allowed + \" of \" + seconds.length);\n    }\n}\n",
      practice: { title: "Sliding log for logins", ask: "Allow at most 3 login attempts in any 10 seconds. Attempts at t = 1, 2, 3, 9, 11, 12, 13. Print true or false for each.", expect: ["true true true false true true true"] } },
    { key: 'sliding-window-counter', name: "Sliding Window Counter", cat: 'Rate limiters', viz: 'slidingCounter', rl: true, videos: {}, code: null,
      intent: "Keep just two counters: this window and the previous one. Estimate the last full window as previous \u00d7 overlap + current.",
      when: "Large-scale limiting (Cloudflare-style): almost as smooth as the log with O(1) memory. The estimate assumes the previous window\u2019s requests were evenly spread.",
      cx: { time: 'O(1)', space: 'O(1): two counters', bursts: "Smoothed; small error from the estimate" }, java: "// Sliding window counter: keep only two counters, this window and the previous one.\n// Estimate the last WINDOW as previous * (part of it still inside) + current.\n// Nearly as smooth as the log, with O(1) memory. The estimate assumes the previous window was evenly spread.\nclass SlidingCounterLimiter {\n    private final int limit;\n    private final long windowMs;\n    private long currentStart = 0;\n    private int current, previous;\n\n    SlidingCounterLimiter(int limit, long windowMs) { this.limit = limit; this.windowMs = windowMs; }\n\n    synchronized boolean allow(long now) {\n        long start = now / windowMs * windowMs;\n        if (start != currentStart) {             // moved into a new window\n            previous = (start - currentStart == windowMs) ? current : 0; // older than one window: forget it\n            current = 0;\n            currentStart = start;\n        }\n        double overlap = 1.0 - (double) (now - start) / windowMs; // share of the previous window still in view\n        double estimate = previous * overlap + current;\n        if (estimate < limit) { current++; return true; }\n        return false;\n    }\n}\n\nclass Main {\n    public static void main(String[] args) {\n        double[] seconds = {0.5, 2, 3.5, 6.4, 6.8, 7.2, 7.6, 8, 8.4, 8.8, 9.2, 12, 13, 14, 14.5, 16.5, 17, 19, 21, 22, 22.5, 23};\n        SlidingCounterLimiter limiter = new SlidingCounterLimiter(4, 8000); // about 4 requests in any 8 s\n        int allowed = 0;\n        for (double s : seconds) {\n            boolean ok = limiter.allow(Math.round(s * 1000));\n            if (ok) allowed++;\n            System.out.println(s + (ok ? \" ok\" : \" REJECTED\"));\n        }\n        System.out.println(\"Allowed \" + allowed + \" of \" + seconds.length);\n    }\n}\n",
      practice: { title: "Sliding window counter", ask: "Limit 4 per 10 s. Requests at t = 1, 2, 3, 4 (window 0\u201310), then 13, 14, 15. Use previous \u00d7 overlap + current and allow while the estimate is under 4. Print true or false for each.", expect: ["true true true true true true false"] } },
    /* ---------- Building blocks of everything: searching, array patterns, linked lists, stacks, recursion,
       trees, heaps, more graphs, greedy, DP, strings, bits and math. Patterns and algorithms only, no problems. ---------- */
    { key: "linear-search", name: "Linear Search", cat: "Searching", viz: "linear", videos: {}, code: null,
      intent: "Check every element from left to right until you find the target or run out of elements.",
      when: "Unsorted data, tiny arrays, or a one-off search where sorting first would cost more than it saves.",
      cx: { time: "O(n)", space: "O(1)" },
      practice: { title: "Find every index", ask: "Print every index where 7 appears in {4, 7, 1, 7, 9, 7}, then how many times it appears.", expect: ["indexes: [1, 3, 5]", "count: 3"] },
      java: "public class Main {\n    // returns the first index of target, or -1\n    static int linearSearch(int[] a, int target) {\n        for (int i = 0; i < a.length; i++) {\n            if (a[i] == target) return i;\n        }\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        int[] a = {8, 3, 5, 1, 9, 2};\n        System.out.println(\"index of 9: \" + linearSearch(a, 9));\n        System.out.println(\"index of 4: \" + linearSearch(a, 4));\n    }\n}" },
    { key: "binary-search", name: "Binary Search: the Template", cat: "Searching", viz: "binary", videos: {}, code: null,
      intent: "On sorted data, look at the middle: if it is too small throw away the left half, if too big throw away the right half. Repeat.",
      when: "Any sorted array or any yes/no question that flips once (false, false, true, true). It turns n steps into log n.",
      cx: { time: "O(log n)", space: "O(1)" },
      practice: { title: "Count the steps", ask: "Search for 37 in {2, 5, 8, 12, 16, 23, 37, 56, 72, 91} with binary search. Print the middle index you check at each step and the final index.", expect: ["checked: [4, 7, 5, 6]", "found at: 6"] },
      java: "public class Main {\n    static int binarySearch(int[] a, int target) {\n        int lo = 0, hi = a.length - 1;\n        while (lo <= hi) {\n            int mid = lo + (hi - lo) / 2;   // avoids int overflow of (lo + hi)\n            if (a[mid] == target) return mid;\n            if (a[mid] < target) lo = mid + 1;   // target is on the right\n            else hi = mid - 1;                   // target is on the left\n        }\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        int[] a = {1, 3, 5, 7, 9, 11, 13};\n        System.out.println(\"index of 11: \" + binarySearch(a, 11));\n        System.out.println(\"index of 4: \" + binarySearch(a, 4));\n    }\n}" },
    { key: "lower-upper-bound", name: "Lower & Upper Bound", cat: "Searching", viz: "lowerBound", videos: {}, code: null,
      intent: "Lower bound is the first index whose value is at least x; upper bound is the first index whose value is greater than x. Same binary search, one changed comparison.",
      when: "Counting occurrences, finding where to insert, and \"first or last position\" questions on sorted data.",
      cx: { time: "O(log n)", space: "O(1)" },
      practice: { title: "Count with two bounds", ask: "In {1, 2, 2, 2, 3, 5, 5, 8} use lower and upper bound to print the first and last index of 2, and how many 5s there are.", expect: ["first 2: 1, last 2: 3", "count of 5: 2"] },
      java: "public class Main {\n    // first index with a[i] >= x (a.length if none)\n    static int lowerBound(int[] a, int x) {\n        int lo = 0, hi = a.length;\n        while (lo < hi) {\n            int mid = (lo + hi) >>> 1;\n            if (a[mid] < x) lo = mid + 1; else hi = mid;\n        }\n        return lo;\n    }\n    // first index with a[i] > x\n    static int upperBound(int[] a, int x) {\n        int lo = 0, hi = a.length;\n        while (lo < hi) {\n            int mid = (lo + hi) >>> 1;\n            if (a[mid] <= x) lo = mid + 1; else hi = mid;\n        }\n        return lo;\n    }\n\n    public static void main(String[] args) {\n        int[] a = {1, 3, 3, 3, 6, 9};\n        System.out.println(\"lower bound of 3: \" + lowerBound(a, 3));\n        System.out.println(\"upper bound of 3: \" + upperBound(a, 3));\n        System.out.println(\"how many 3s: \" + (upperBound(a, 3) - lowerBound(a, 3)));\n        System.out.println(\"insert 5 at: \" + lowerBound(a, 5));\n    }\n}" },
    { key: "binary-search-answer", name: "Binary Search on the Answer", cat: "Searching", viz: null, videos: {}, code: null,
      intent: "When you can check \"is answer X good enough?\" and the checks flip once from no to yes, binary search over the possible answers instead of the array.",
      when: "\"Minimum largest\", \"smallest speed\", \"least days\" style questions: shipping capacity, eating speed, splitting work fairly.",
      cx: { time: "O(n log range)", space: "O(1)" },
      practice: { title: "Smallest daily capacity", ask: "Packages {3, 2, 2, 4, 1, 4} must ship in order within 3 days. Binary search the smallest daily capacity that works.", expect: ["capacity: 6"] },
      java: "public class Main {\n    // can all jobs be done by `workers` people if nobody does more than `limit` hours (jobs stay in order)?\n    static boolean fits(int[] hours, int workers, int limit) {\n        int used = 1, load = 0;\n        for (int h : hours) {\n            if (load + h > limit) { used++; load = 0; }\n            load += h;\n        }\n        return used <= workers;\n    }\n\n    public static void main(String[] args) {\n        int[] hours = {7, 2, 5, 10, 8};\n        int workers = 2;\n        int lo = 0, hi = 0;\n        for (int h : hours) { lo = Math.max(lo, h); hi += h; }   // the answer lies in [max job, sum of jobs]\n        while (lo < hi) {\n            int mid = (lo + hi) / 2;\n            if (fits(hours, workers, mid)) hi = mid;   // works: try smaller\n            else lo = mid + 1;                         // too small: go bigger\n        }\n        System.out.println(\"smallest max load: \" + lo);\n    }\n}" },
    { key: "two-pointers", name: "Two Pointers: Opposite Ends", cat: "Two pointers", viz: "twoPointers", videos: {}, code: null,
      intent: "Keep one index at each end (or two moving the same way) and move the one that brings you closer to the goal. Each step rules out a whole row of pairs.",
      when: "Sorted arrays and pair or triplet sums, reversing, removing duplicates in place, and comparing from both ends.",
      cx: { time: "O(n)", space: "O(1)" },
      practice: { title: "Remove duplicates in place", ask: "Use a slow and a fast pointer to remove duplicates from the sorted array {1, 1, 2, 3, 3, 3, 4} in place. Print the new length and the first part.", expect: ["length: 4", "[1, 2, 3, 4]"] },
      java: "public class Main {\n    public static void main(String[] args) {\n        // sorted array: is there a pair adding up to target?\n        int[] a = {1, 3, 4, 6, 8, 11};\n        int target = 10;\n        int left = 0, right = a.length - 1;\n        while (left < right) {\n            int sum = a[left] + a[right];\n            if (sum == target) {\n                System.out.println(\"pair: \" + a[left] + \" + \" + a[right]);\n                break;\n            }\n            if (sum < target) left++;   // need a bigger sum\n            else right--;               // need a smaller sum\n        }\n    }\n}" },
    { key: "sliding-window-fixed", name: "Sliding Window: Fixed Size", cat: "Sliding window", viz: "windowFixed", videos: {}, code: null,
      intent: "For every block of k neighbours, add the element that enters on the right and subtract the one that leaves on the left, instead of re-adding all k.",
      when: "\"Every subarray of size k\" questions: best average, maximum sum, counting something in each window.",
      cx: { time: "O(n)", space: "O(1)" },
      practice: { title: "Best average of 4", ask: "Find the largest average of any 4 neighbouring numbers in {1, 12, -5, -6, 50, 3}. Print it with two decimals.", expect: ["best average: 12.75"] },
      java: "public class Main {\n    public static void main(String[] args) {\n        int[] a = {2, 1, 5, 1, 3, 2};\n        int k = 3;\n        int window = 0;\n        for (int i = 0; i < k; i++) window += a[i];   // first window\n        int best = window;\n        for (int i = k; i < a.length; i++) {\n            window += a[i] - a[i - k];   // add the new one, drop the old one\n            best = Math.max(best, window);\n        }\n        System.out.println(\"max sum of \" + k + \": \" + best);\n    }\n}" },
    { key: "sliding-window-variable", name: "Variable Window: Longest Valid Window", cat: "Sliding window", viz: "windowVar", videos: {}, code: null,
      intent: "Grow the window with the right pointer; while it breaks the rule, shrink it from the left. Both pointers only move forward.",
      when: "\"Longest or shortest subarray or substring that...\" questions: at most k distinct, no repeats, sum at least S.",
      cx: { time: "O(n)", space: "O(k)" },
      practice: { title: "Longest without repeats", ask: "Find the length of the longest substring of \"abcabcbb\" with no repeated letter.", expect: ["length: 3"] },
      java: "public class Main {\n    public static void main(String[] args) {\n        // shortest subarray with sum >= 7\n        int[] a = {2, 3, 1, 2, 4, 3};\n        int target = 7, left = 0, sum = 0, best = Integer.MAX_VALUE;\n        for (int right = 0; right < a.length; right++) {\n            sum += a[right];                 // grow\n            while (sum >= target) {          // valid: try to shrink\n                best = Math.min(best, right - left + 1);\n                sum -= a[left++];\n            }\n        }\n        System.out.println(\"shortest length: \" + best);\n    }\n}" },
    { key: "prefix-sum", name: "Prefix Sum", cat: "Building blocks", viz: "prefix", videos: {}, code: null,
      intent: "Store running totals once, then the sum of any range i..j is prefix[j + 1] - prefix[i], in constant time.",
      when: "Many range-sum queries, \"subarray sums to k\" (with a hash map), and 2D versions for matrix regions.",
      cx: { time: "O(n) build, O(1) per query", space: "O(n)" },
      practice: { title: "Subarrays that sum to k", ask: "Count the subarrays of {1, 2, 3, -1, 1, 2} whose sum is 3, using prefix sums and a hash map.", expect: ["count: 4"] },
      java: "public class Main {\n    public static void main(String[] args) {\n        int[] a = {3, 1, 4, 1, 5, 9, 2};\n        int[] prefix = new int[a.length + 1];\n        for (int i = 0; i < a.length; i++) prefix[i + 1] = prefix[i] + a[i];\n\n        // sum of a[2..5] without looping again\n        int i = 2, j = 5;\n        System.out.println(\"sum of a[2..5]: \" + (prefix[j + 1] - prefix[i]));\n        System.out.println(\"sum of everything: \" + prefix[a.length]);\n    }\n}" },
    { key: "kadane", name: "Kadane's Algorithm", cat: "Building blocks", viz: "kadane", videos: {}, code: null,
      intent: "Walk once, keeping the best sum of a subarray that ends here: either extend the previous one or start fresh at this element.",
      when: "Maximum subarray sum, and the idea behind many \"best run ending here\" dynamic programming solutions.",
      cx: { time: "O(n)", space: "O(1)" },
      practice: { title: "Which subarray?", ask: "Find the maximum subarray sum of {-2, 1, -3, 4, -1, 2, 1, -5, 4} and print its start and end index.", expect: ["max sum: 6", "from 3 to 6"] },
      java: "public class Main {\n    public static void main(String[] args) {\n        int[] a = {5, -9, 6, -2, 3};\n        int endingHere = a[0], best = a[0];\n        for (int i = 1; i < a.length; i++) {\n            endingHere = Math.max(a[i], endingHere + a[i]);   // extend, or start again here\n            best = Math.max(best, endingHere);\n        }\n        System.out.println(\"max subarray sum: \" + best);\n    }\n}" },
    { key: "hashing", name: "Arrays & Hash Maps (Frequency Map)", cat: "Building blocks", viz: null, videos: {}, code: null,
      intent: "Use a HashMap or HashSet to remember what you have seen, so \"have I seen X?\" and \"how many X?\" cost O(1) instead of another loop.",
      when: "Counting, duplicates, anagrams, \"pair with sum k\" on unsorted data, and caching results.",
      cx: { time: "O(n)", space: "O(n)" },
      practice: { title: "Most frequent word", ask: "In \"the cat and the hat and the bat\" find the most frequent word and how often it appears.", expect: ["the: 3"] },
      java: "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] a = {4, 7, 1, 7, 4, 4};\n        Map<Integer, Integer> count = new HashMap<>();\n        for (int x : a) count.merge(x, 1, Integer::sum);\n        System.out.println(\"counts: \" + new TreeMap<>(count));\n\n        // pair with sum 8 in one pass: remember what we have seen\n        Set<Integer> seen = new HashSet<>();\n        for (int x : new int[]{5, 2, 9, 6}) {\n            if (seen.contains(8 - x)) System.out.println(\"pair: \" + (8 - x) + \" + \" + x);\n            seen.add(x);\n        }\n    }\n}" },
    { key: "fast-slow-pointers", name: "Fast & Slow Pointers", cat: "Linked lists", viz: null, videos: {}, code: null,
      intent: "Move one pointer one step and another two steps. If there is a loop they meet; when the fast one reaches the end, the slow one is in the middle.",
      when: "Cycle detection, finding the middle node, and the start of a cycle, all with O(1) extra space.",
      cx: { time: "O(n)", space: "O(1)" },
      practice: { title: "Where does the loop start?", ask: "Build 1 -> 2 -> 3 -> 4 -> 5 and point 5 back to 3. Use fast and slow pointers to print the value where the loop starts.", expect: ["loop starts at: 3"] },
      java: "public class Main {\n    static class Node { int val; Node next; Node(int v) { val = v; } }\n\n    public static void main(String[] args) {\n        Node head = new Node(1);\n        Node cur = head;\n        for (int v = 2; v <= 5; v++) { cur.next = new Node(v); cur = cur.next; }\n\n        // middle: when fast reaches the end, slow is halfway\n        Node slow = head, fast = head;\n        while (fast != null && fast.next != null) { slow = slow.next; fast = fast.next.next; }\n        System.out.println(\"middle: \" + slow.val);\n\n        // make a loop 5 -> 2 and detect it\n        cur.next = head.next;\n        slow = head; fast = head;\n        boolean loop = false;\n        while (fast != null && fast.next != null) {\n            slow = slow.next; fast = fast.next.next;\n            if (slow == fast) { loop = true; break; }\n        }\n        System.out.println(\"has loop: \" + loop);\n    }\n}" },
    { key: "reverse-linked-list", name: "Reverse a Linked List", cat: "Linked lists", viz: null, videos: {}, code: null,
      intent: "Walk the list once with three references: previous, current and next. Point each node back at the previous one.",
      when: "The building block for reversing in groups, checking palindromes, and adding numbers stored as lists.",
      cx: { time: "O(n)", space: "O(1)" },
      practice: { title: "Reverse the middle", ask: "Reverse only positions 2 to 4 of 1 -> 2 -> 3 -> 4 -> 5 (counting from 1) and print the list.", expect: ["1 -> 4 -> 3 -> 2 -> 5"] },
      java: "public class Main {\n    static class Node { int val; Node next; Node(int v) { val = v; } }\n\n    static Node reverse(Node head) {\n        Node prev = null, cur = head;\n        while (cur != null) {\n            Node next = cur.next;   // remember the rest\n            cur.next = prev;        // flip the arrow\n            prev = cur;\n            cur = next;\n        }\n        return prev;   // the old tail is the new head\n    }\n\n    static void print(Node n) {\n        StringBuilder sb = new StringBuilder();\n        for (; n != null; n = n.next) sb.append(n.val).append(n.next != null ? \" -> \" : \"\");\n        System.out.println(sb);\n    }\n\n    public static void main(String[] args) {\n        Node head = new Node(1); head.next = new Node(2); head.next.next = new Node(3); head.next.next.next = new Node(4);\n        print(head);\n        print(reverse(head));\n    }\n}" },
    { key: "monotonic-stack", name: "Monotonic Stack: Next Greater Element", cat: "Stacks & queues", viz: "monoStack", videos: {}, code: null,
      intent: "Keep a stack whose values only go down (or only up). When a new value breaks the order, everything it pops has just found its \"next greater\" element.",
      when: "Next greater or smaller element, stock span, daily temperatures, largest rectangle in a histogram.",
      cx: { time: "O(n)", space: "O(n)" },
      practice: { title: "Days until warmer", ask: "For temperatures {73, 74, 75, 71, 69, 72, 76, 73}, print how many days each one waits for a warmer day (0 if never).", expect: ["[1, 1, 4, 2, 1, 1, 0, 0]"] },
      java: "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] a = {4, 5, 2, 10, 8};\n        int[] nextGreater = new int[a.length];\n        Arrays.fill(nextGreater, -1);\n        Deque<Integer> stack = new ArrayDeque<>();   // indexes, values decreasing\n        for (int i = 0; i < a.length; i++) {\n            while (!stack.isEmpty() && a[stack.peek()] < a[i]) {\n                nextGreater[stack.pop()] = a[i];     // a[i] is the answer for everything it pops\n            }\n            stack.push(i);\n        }\n        System.out.println(\"next greater: \" + Arrays.toString(nextGreater));\n    }\n}" },
    { key: "monotonic-deque", name: "Sliding Window Maximum (Monotonic Deque)", cat: "Sliding window", viz: null, videos: {}, code: null,
      intent: "Keep indexes in a double-ended queue with values in decreasing order. The front is always the maximum of the current window; drop it when it slides out.",
      when: "Maximum or minimum of every sliding window in O(n), and DP speed-ups that need \"best in the last k\".",
      cx: { time: "O(n)", space: "O(k)" },
      practice: { title: "Window minimums", ask: "Print the minimum of every window of size 3 in {4, 2, 12, 3, 8, 1, 7}.", expect: ["[2, 2, 3, 1, 1]"] },
      java: "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] a = {1, 3, -1, -3, 5, 3, 6, 7};\n        int k = 3;\n        Deque<Integer> dq = new ArrayDeque<>();   // indexes, values decreasing from front to back\n        List<Integer> maxes = new ArrayList<>();\n        for (int i = 0; i < a.length; i++) {\n            if (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.pollFirst();      // slid out of the window\n            while (!dq.isEmpty() && a[dq.peekLast()] <= a[i]) dq.pollLast();  // can never be the max again\n            dq.offerLast(i);\n            if (i >= k - 1) maxes.add(a[dq.peekFirst()]);\n        }\n        System.out.println(\"window maxes: \" + maxes);\n    }\n}" },
    { key: "recursion-basics", name: "Recursion: Think in Smaller Problems", cat: "Recursion & backtracking", viz: null, videos: {}, code: null,
      intent: "A function that solves a problem by calling itself on a smaller version, with a base case that stops it. Trust that the smaller call works.",
      when: "Anything defined in terms of itself: trees, divide and conquer, backtracking, and top-down dynamic programming.",
      cx: { time: "Depends on the calls (often O(n))", space: "O(depth) call stack" },
      practice: { title: "Sum of digits", ask: "Write a recursive function that returns the sum of the digits of 98765, and one that prints \"hello\" reversed.", expect: ["sum of digits: 35", "olleh"] },
      java: "public class Main {\n    static long factorial(int n) {\n        if (n <= 1) return 1;            // base case stops the calls\n        return n * factorial(n - 1);     // smaller version of the same problem\n    }\n\n    static int power(int base, int exp) {\n        if (exp == 0) return 1;\n        return base * power(base, exp - 1);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"5! = \" + factorial(5));\n        System.out.println(\"2^10 = \" + power(2, 10));\n    }\n}" },
    { key: "subsets", name: "Subsets: Pick or Skip", cat: "Recursion & backtracking", viz: null, videos: {}, code: null,
      intent: "For each element make two choices, take it or leave it, and recurse on the rest. The leaves of this choice tree are all 2^n subsets.",
      when: "Generating subsets or combinations, and as the brute force that dynamic programming later speeds up.",
      cx: { time: "O(n · 2^n)", space: "O(n)" },
      practice: { title: "Subsets that sum to 6", ask: "Print every subset of {1, 2, 3, 4, 5} whose sum is 6, in pick-or-skip order.", expect: ["[1, 2, 3]", "[1, 5]", "[2, 4]"] },
      java: "import java.util.*;\n\npublic class Main {\n    static void subsets(int[] a, int i, List<Integer> cur) {\n        if (i == a.length) { System.out.println(cur); return; }\n        cur.add(a[i]);              // pick a[i]\n        subsets(a, i + 1, cur);\n        cur.remove(cur.size() - 1); // undo the choice\n        subsets(a, i + 1, cur);     // skip a[i]\n    }\n\n    public static void main(String[] args) {\n        subsets(new int[]{1, 2, 3}, 0, new ArrayList<>());\n    }\n}" },
    { key: "permutations", name: "Permutations", cat: "Recursion & backtracking", viz: null, videos: {}, code: null,
      intent: "Fill positions one at a time; at each position try every element that is not used yet, recurse, then undo.",
      when: "Every ordering of items: arrangements, schedules, and the brute force behind \"try every order\" questions.",
      cx: { time: "O(n · n!)", space: "O(n)" },
      practice: { title: "Count arrangements", ask: "Generate every permutation of \"abcd\" and print how many there are and the 10th one (counting from 1, in the order your recursion produces them, swapping in place is not needed).", expect: ["count: 24", "10th: bcda"] },
      java: "import java.util.*;\n\npublic class Main {\n    static void permute(int[] a, boolean[] used, List<Integer> cur) {\n        if (cur.size() == a.length) { System.out.println(cur); return; }\n        for (int i = 0; i < a.length; i++) {\n            if (used[i]) continue;\n            used[i] = true; cur.add(a[i]);         // choose\n            permute(a, used, cur);                  // explore\n            used[i] = false; cur.remove(cur.size() - 1);   // un-choose\n        }\n    }\n\n    public static void main(String[] args) {\n        int[] a = {1, 2, 3};\n        permute(a, new boolean[a.length], new ArrayList<>());\n    }\n}" },
    { key: "backtracking", name: "Backtracking on Boards: N-Queens, Word Search, Sudoku", cat: "Recursion & backtracking", viz: null, videos: {}, code: null,
      intent: "Build a solution step by step and abandon a path the moment it cannot lead to a valid answer, instead of finishing it first.",
      when: "Constraint puzzles and searches: combination sum, N-Queens, Sudoku, word search, placing items under rules.",
      cx: { time: "Exponential in the worst case, far less with good pruning", space: "O(depth)" },
      practice: { title: "Combination sum", ask: "Using numbers from {2, 3, 5} as many times as you like, print every combination (in non-decreasing order) that adds up to 8.", expect: ["[2, 2, 2, 2]", "[2, 3, 3]", "[3, 5]"] },
      java: "import java.util.*;\n\npublic class Main {\n    // pick k numbers from 1..9 that add up to target (each number once)\n    static void search(int start, int k, int target, List<Integer> cur) {\n        if (cur.size() == k && target == 0) { System.out.println(cur); return; }\n        if (cur.size() == k || target <= 0) return;            // prune: this path can't work\n        for (int x = start; x <= 9; x++) {\n            if (x > target) break;                              // prune: numbers only get bigger\n            cur.add(x);\n            search(x + 1, k, target - x, cur);\n            cur.remove(cur.size() - 1);\n        }\n    }\n\n    public static void main(String[] args) {\n        search(1, 3, 9, new ArrayList<>());\n    }\n}" },
    { key: "tree-traversals", name: "Tree Traversals (DFS)", cat: "Trees", viz: null, videos: {}, code: null,
      intent: "Visit every node depth first. Preorder handles a node before its children, inorder between them, postorder after them.",
      when: "Copying or printing trees (pre), sorted order of a BST (in), and anything that needs children answered first, like deleting or sizes (post).",
      cx: { time: "O(n)", space: "O(height)" },
      practice: { title: "All three orders", ask: "For the tree with root 1, children 2 and 3, and 4 and 5 as children of 2, print the preorder, inorder and postorder.", expect: ["pre: [1, 2, 4, 5, 3]", "in: [4, 2, 5, 1, 3]", "post: [4, 5, 2, 3, 1]"] },
      java: "import java.util.*;\n\npublic class Main {\n    static class Node { int val; Node left, right; Node(int v) { val = v; } }\n\n    static void inorder(Node n, List<Integer> out) {\n        if (n == null) return;\n        inorder(n.left, out);\n        out.add(n.val);        // between the two children\n        inorder(n.right, out);\n    }\n\n    public static void main(String[] args) {\n        // a binary search tree:      8\n        //                          /   \\\n        //                         3     10\n        //                        / \\      \\\n        //                       1   6      14\n        Node root = new Node(8);\n        root.left = new Node(3); root.right = new Node(10);\n        root.left.left = new Node(1); root.left.right = new Node(6);\n        root.right.right = new Node(14);\n        List<Integer> out = new ArrayList<>();\n        inorder(root, out);\n        System.out.println(\"inorder (sorted for a BST): \" + out);\n    }\n}" },
    { key: "level-order", name: "Level Order Traversal (BFS)", cat: "Trees", viz: null, videos: {}, code: null,
      intent: "Visit the tree level by level with a queue. Take the queue size first, so you know exactly which nodes belong to the current level.",
      when: "Anything per level: right side view, average per level, zigzag order, minimum depth, connecting nodes on the same level.",
      cx: { time: "O(n)", space: "O(width)" },
      practice: { title: "Right side view", ask: "For the tree with root 1, children 2 and 3, 5 as the right child of 2 and 4 as the right child of 3, print the last node of each level.", expect: ["[1, 3, 4]"] },
      java: "import java.util.*;\n\npublic class Main {\n    static class Node { int val; Node left, right; Node(int v) { val = v; } }\n\n    public static void main(String[] args) {\n        Node root = new Node(3);\n        root.left = new Node(9); root.right = new Node(20);\n        root.right.left = new Node(15); root.right.right = new Node(7);\n\n        Queue<Node> q = new ArrayDeque<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            int size = q.size();                 // everything in the queue now is one level\n            List<Integer> level = new ArrayList<>();\n            for (int i = 0; i < size; i++) {\n                Node n = q.poll();\n                level.add(n.val);\n                if (n.left != null) q.add(n.left);\n                if (n.right != null) q.add(n.right);\n            }\n            System.out.println(level);\n        }\n    }\n}" },
    { key: "bst-operations", name: "BST: Search, Insert, Delete", cat: "Trees", viz: null, videos: {}, code: null,
      intent: "Smaller keys go left, larger go right. Search, insert and delete walk one path from the root, so they cost O(height).",
      when: "Ordered data with fast lookups: floor and ceiling, k-th smallest, range queries. Java's TreeMap is a balanced one.",
      cx: { time: "O(height): O(log n) balanced, O(n) worst", space: "O(height)" },
      practice: { title: "Floor and ceiling", ask: "Insert 50, 30, 70, 20, 40, 60, 80 into a BST. Print the largest key at most 65 and the smallest key at least 65.", expect: ["floor of 65: 60", "ceiling of 65: 70"] },
      java: "public class Main {\n    static class Node { int val; Node left, right; Node(int v) { val = v; } }\n\n    static Node insert(Node n, int key) {\n        if (n == null) return new Node(key);\n        if (key < n.val) n.left = insert(n.left, key);\n        else if (key > n.val) n.right = insert(n.right, key);\n        return n;\n    }\n\n    static boolean contains(Node n, int key) {\n        while (n != null) {\n            if (key == n.val) return true;\n            n = key < n.val ? n.left : n.right;   // one path down, never both\n        }\n        return false;\n    }\n\n    public static void main(String[] args) {\n        Node root = null;\n        for (int k : new int[]{8, 3, 10, 1, 6, 14}) root = insert(root, k);\n        System.out.println(\"has 6: \" + contains(root, 6));\n        System.out.println(\"has 7: \" + contains(root, 7));\n    }\n}" },
    { key: "tree-dfs-values", name: "DFS Returning Values (Height, Diameter, Balanced)", cat: "Trees", viz: null, videos: {}, code: null,
      intent: "Let each call return something about its subtree (height, size, sum) and combine the left and right answers at the parent, updating a global best on the way.",
      when: "Height, diameter, balanced check, maximum path sum, lowest common ancestor: most \"tree\" interview questions.",
      cx: { time: "O(n)", space: "O(height)" },
      practice: { title: "Is it balanced?", ask: "Root 1 with left child 2 and right child 3; 2 has left child 4; 4 has left child 5. Print the height (in nodes) and whether every node's subtrees differ in height by at most 1.", expect: ["height: 4", "balanced: false"] },
      java: "public class Main {\n    static class Node { int val; Node left, right; Node(int v) { val = v; } }\n\n    static int diameter = 0;\n\n    // returns the height; updates the longest path seen through any node\n    static int height(Node n) {\n        if (n == null) return 0;\n        int l = height(n.left), r = height(n.right);\n        diameter = Math.max(diameter, l + r);   // path through n, in edges\n        return 1 + Math.max(l, r);\n    }\n\n    public static void main(String[] args) {\n        Node root = new Node(1);\n        root.left = new Node(2); root.right = new Node(3);\n        root.left.left = new Node(4); root.left.right = new Node(5);\n        System.out.println(\"height: \" + height(root));\n        System.out.println(\"diameter (edges): \" + diameter);\n    }\n}" },
    { key: "heap-operations", name: "Heap Basics & Priority Queues", cat: "Heaps", viz: null, videos: {}, code: null,
      intent: "A complete binary tree stored in an array where every parent is smaller (min-heap) than its children. Add and remove-min fix one path, so both cost O(log n).",
      when: "Always needing the current smallest or largest: scheduling, Dijkstra, merging sorted lists, running medians.",
      cx: { time: "O(log n) add and remove, O(1) peek", space: "O(n)" },
      practice: { title: "Merge sorted lists", ask: "Merge {1, 4, 7}, {2, 5, 8} and {0, 9} into one sorted list using a min-heap that holds one element from each list.", expect: ["[0, 1, 2, 4, 5, 7, 8, 9]"] },
      java: "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        PriorityQueue<Integer> minHeap = new PriorityQueue<>();\n        for (int x : new int[]{5, 1, 8, 3, 2}) minHeap.add(x);\n        System.out.println(\"smallest: \" + minHeap.peek());\n\n        StringBuilder order = new StringBuilder();\n        while (!minHeap.isEmpty()) order.append(minHeap.poll()).append(' ');   // always the current smallest\n        System.out.println(\"removed in order: \" + order.toString().trim());\n\n        PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Comparator.reverseOrder());\n        maxHeap.addAll(List.of(5, 1, 8, 3, 2));\n        System.out.println(\"largest: \" + maxHeap.peek());\n    }\n}" },
    { key: "top-k", name: "Top K with a Heap", cat: "Heaps", viz: null, videos: {}, code: null,
      intent: "Keep a min-heap of size k. Push each element; if the heap grows past k, pop the smallest. What is left are the k largest.",
      when: "K largest or smallest, k most frequent, k closest points, without sorting everything.",
      cx: { time: "O(n log k)", space: "O(k)" },
      practice: { title: "K most frequent", ask: "Print the 2 most frequent numbers in {1, 1, 1, 2, 2, 3, 4, 4, 4, 4}, most frequent first.", expect: ["[4, 1]"] },
      java: "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] a = {3, 2, 1, 5, 6, 4};\n        int k = 2;\n        PriorityQueue<Integer> heap = new PriorityQueue<>();   // min-heap of the k largest so far\n        for (int x : a) {\n            heap.add(x);\n            if (heap.size() > k) heap.poll();   // drop the smallest of the k + 1\n        }\n        System.out.println(\"k-th largest (k = \" + k + \"): \" + heap.peek());\n    }\n}" },
    { key: "two-heaps", name: "Two Heaps: Running Median", cat: "Heaps", viz: null, videos: {}, code: null,
      intent: "Keep the smaller half in a max-heap and the larger half in a min-heap, balanced in size. The middle is always at one of the two tops.",
      when: "Running median of a stream, and splitting items into a \"low\" and \"high\" group that stays balanced.",
      cx: { time: "O(log n) per number, O(1) median", space: "O(n)" },
      practice: { title: "Median after each number", ask: "Add 5, 15, 1, 3, 8 one at a time and print the median after each (use .1 decimals).", expect: ["[5.0, 10.0, 5.0, 4.0, 5.0]"] },
      java: "import java.util.*;\n\npublic class Main {\n    static PriorityQueue<Integer> low = new PriorityQueue<>(Comparator.reverseOrder()); // max-heap\n    static PriorityQueue<Integer> high = new PriorityQueue<>();                         // min-heap\n\n    static void add(int x) {\n        low.add(x);\n        high.add(low.poll());                            // keep every low <= every high\n        if (high.size() > low.size()) low.add(high.poll()); // low may have one extra\n    }\n\n    static double median() {\n        return low.size() > high.size() ? low.peek() : (low.peek() + high.peek()) / 2.0;\n    }\n\n    public static void main(String[] args) {\n        for (int x : new int[]{2, 3, 4}) {\n            add(x);\n            System.out.println(\"after \" + x + \": median \" + median());\n        }\n    }\n}" },
    { key: "floyd-warshall", name: "Floyd-Warshall", cat: "Graphs", viz: null, videos: {}, code: null,
      intent: "Shortest paths between every pair of nodes: for each node k, check whether going through k makes the path from i to j shorter.",
      when: "Small graphs (a few hundred nodes) where you need all pairs, or to check reachability between everything.",
      cx: { time: "O(V³)", space: "O(V²)" },
      practice: { title: "Through a hub", ask: "Edges (directed, with weights): A->B 3, B->C 1, A->C 7, C->D 2. Print the shortest distance from A to C and from A to D.", expect: ["A to C: 4", "A to D: 6"] },
      py: "# Floyd-Warshall: shortest paths between every pair of nodes.\n# For each node k, check whether going through k makes any i -> j path shorter. O(V^3).\nINF = float(\"inf\")\nn = 4\nd = [[0 if i == j else INF for j in range(n)] for i in range(n)]\nfor u, v, w in [(0, 1, 5), (0, 3, 10), (1, 2, 3), (2, 3, 1)]:\n    d[u][v] = w\n\nfor k in range(n):                  # allow k as a stop in between\n    for i in range(n):\n        for j in range(n):\n            if d[i][k] + d[k][j] < d[i][j]:\n                d[i][j] = d[i][k] + d[k][j]\n\nprint(\"0 to 3:\", d[0][3])\nprint(\"0 to 2:\", d[0][2])\n", java: "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        final int INF = 1_000_000;\n        int n = 4;\n        int[][] d = new int[n][n];\n        for (int[] row : d) Arrays.fill(row, INF);\n        for (int i = 0; i < n; i++) d[i][i] = 0;\n        int[][] edges = {{0, 1, 5}, {0, 3, 10}, {1, 2, 3}, {2, 3, 1}};\n        for (int[] e : edges) d[e[0]][e[1]] = e[2];\n\n        for (int k = 0; k < n; k++)              // allow k as a stop in between\n            for (int i = 0; i < n; i++)\n                for (int j = 0; j < n; j++)\n                    if (d[i][k] + d[k][j] < d[i][j]) d[i][j] = d[i][k] + d[k][j];\n\n        System.out.println(\"0 to 3: \" + d[0][3]);\n        System.out.println(\"0 to 2: \" + d[0][2]);\n    }\n}" },
    { key: "grid-bfs", name: "Multi-Source BFS & Shortest Path in Grids", cat: "Graphs", viz: null, videos: {}, code: null,
      intent: "Treat each cell as a node with up to four neighbours. Put every starting cell in the queue at once, and BFS spreads from all of them together.",
      when: "Shortest steps in a maze, rotting oranges, distance to the nearest exit or 0, flood fill.",
      cx: { time: "O(rows · cols)", space: "O(rows · cols)" },
      practice: { title: "Rotting oranges", ask: "Grid rows: {2, 1, 1}, {1, 1, 0}, {0, 1, 1}. 2 is rotten, 1 fresh, 0 empty. Each minute rot spreads to up, down, left, right. Print the minutes until no fresh orange is left.", expect: ["minutes: 4"] },
      py: "from collections import deque\n\n# Shortest path in a grid: BFS from the start, one step at a time in 4 directions.\n# 0 = open, 1 = wall. Steps from top-left to bottom-right.\ng = [[0, 0, 1, 0],\n     [1, 0, 1, 0],\n     [0, 0, 0, 0],\n     [0, 1, 1, 0]]\nrows, cols = len(g), len(g[0])\ndist = [[-1] * cols for _ in range(rows)]   # -1 = not reached yet\ndist[0][0] = 0\nq = deque([(0, 0)])\nwhile q:\n    r0, c0 = q.popleft()\n    for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):\n        r, c = r0 + dr, c0 + dc\n        if r < 0 or c < 0 or r >= rows or c >= cols or g[r][c] == 1 or dist[r][c] != -1:\n            continue\n        dist[r][c] = dist[r0][c0] + 1\n        q.append((r, c))\nprint(\"steps to the corner:\", dist[rows - 1][cols - 1])\n", java: "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 0 = open, 1 = wall. Steps from top-left to bottom-right.\n        int[][] g = {\n            {0, 0, 1, 0},\n            {1, 0, 1, 0},\n            {0, 0, 0, 0},\n            {0, 1, 1, 0}};\n        int rows = g.length, cols = g[0].length;\n        int[][] dist = new int[rows][cols];\n        for (int[] r : dist) Arrays.fill(r, -1);\n        Deque<int[]> q = new ArrayDeque<>();\n        q.add(new int[]{0, 0}); dist[0][0] = 0;\n        int[][] dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};\n        while (!q.isEmpty()) {\n            int[] cur = q.poll();\n            for (int[] d : dirs) {\n                int r = cur[0] + d[0], c = cur[1] + d[1];\n                if (r < 0 || c < 0 || r >= rows || c >= cols || g[r][c] == 1 || dist[r][c] != -1) continue;\n                dist[r][c] = dist[cur[0]][cur[1]] + 1;\n                q.add(new int[]{r, c});\n            }\n        }\n        System.out.println(\"steps to the corner: \" + dist[rows - 1][cols - 1]);\n    }\n}" },
    { key: "interval-scheduling", name: "Interval Scheduling", cat: "Greedy", viz: null, videos: {}, code: null,
      intent: "To fit the most non-overlapping intervals, sort by end time and always take the one that finishes first. Finishing early leaves the most room.",
      when: "Meeting rooms, activity selection, minimum arrows or removals to make intervals not overlap.",
      cx: { time: "O(n log n)", space: "O(1)" },
      practice: { title: "Fewest to remove", ask: "Remove the fewest intervals from {[1,2], [2,3], [3,4], [1,3]} so the rest do not overlap (touching at an end is fine). Print how many you remove.", expect: ["remove: 1"] },
      java: "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[][] meetings = {{1, 4}, {3, 5}, {0, 6}, {5, 7}, {8, 9}, {5, 9}};\n        Arrays.sort(meetings, Comparator.comparingInt(m -> m[1]));   // earliest finish first\n        int count = 0, lastEnd = Integer.MIN_VALUE;\n        for (int[] m : meetings) {\n            if (m[0] >= lastEnd) {          // starts after the last one we took ends\n                count++;\n                lastEnd = m[1];\n                System.out.println(\"take \" + Arrays.toString(m));\n            }\n        }\n        System.out.println(\"most meetings: \" + count);\n    }\n}" },
    { key: "merge-intervals", name: "Merge, Insert & Intersect Intervals", cat: "Greedy", viz: null, videos: {}, code: null,
      intent: "Sort by start time, then walk once: if the next interval starts before the current one ends, stretch the current one; otherwise start a new one.",
      when: "Combining overlapping time ranges, inserting an interval, free time between meetings, calendar clashes.",
      cx: { time: "O(n log n)", space: "O(n)" },
      practice: { title: "Free time", ask: "Busy times {[1,3], [2,4], [6,8], [9,10]} within the day 0 to 12. Merge them and print the free slots.", expect: ["[0, 1] [4, 6] [8, 9] [10, 12]"] },
      java: "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[][] a = {{1, 3}, {8, 10}, {2, 6}, {15, 18}};\n        Arrays.sort(a, Comparator.comparingInt(x -> x[0]));\n        List<int[]> merged = new ArrayList<>();\n        for (int[] cur : a) {\n            if (!merged.isEmpty() && cur[0] <= merged.get(merged.size() - 1)[1]) {\n                int[] last = merged.get(merged.size() - 1);\n                last[1] = Math.max(last[1], cur[1]);   // overlaps: stretch it\n            } else merged.add(cur);                     // gap: a new interval\n        }\n        for (int[] m : merged) System.out.print(Arrays.toString(m) + \" \");\n        System.out.println();\n    }\n}" },
    { key: "memoization", name: "DP Intro: Recursion to Memoization", cat: "Dynamic programming", viz: null, videos: {}, code: null,
      intent: "Write the plain recursion, then save each answer the first time you compute it. Every subproblem is solved once, so exponential becomes polynomial.",
      when: "When a recursion keeps solving the same smaller problems again. The quickest way to turn a brute force into DP.",
      cx: { time: "O(number of states × work per state)", space: "O(number of states)" },
      practice: { title: "Climbing stairs", ask: "You can climb 1 or 2 steps at a time. Using memoized recursion, print how many ways there are to climb 10 steps and 40 steps.", expect: ["10 steps: 89", "40 steps: 165580141"] },
      java: "import java.util.*;\n\npublic class Main {\n    static Map<Integer, Long> memo = new HashMap<>();\n\n    static long fib(int n) {\n        if (n <= 1) return n;\n        if (memo.containsKey(n)) return memo.get(n);   // already solved\n        long ans = fib(n - 1) + fib(n - 2);\n        memo.put(n, ans);                              // remember it\n        return ans;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"fib(50) = \" + fib(50));   // instant; plain recursion would take minutes\n    }\n}" },
    { key: "tabulation", name: "Tabulation & Space Optimisation", cat: "Dynamic programming", viz: null, videos: {}, code: null,
      intent: "Fill a table from the smallest subproblems up, so every value you need is already there. No recursion, and often you can keep only the last row.",
      when: "Once you know the recurrence: it avoids stack overflow and makes space optimisation easy.",
      cx: { time: "O(number of states × work per state)", space: "O(states), often O(1) or one row" },
      practice: { title: "House robber", ask: "Houses hold {2, 7, 9, 3, 1}. You cannot rob two neighbours. Fill a table bottom-up and print the most you can take.", expect: ["best: 12"] },
      java: "public class Main {\n    public static void main(String[] args) {\n        // fewest coins to make 11 from {1, 2, 5}\n        int[] coins = {1, 2, 5};\n        int amount = 11;\n        int[] dp = new int[amount + 1];\n        java.util.Arrays.fill(dp, Integer.MAX_VALUE);\n        dp[0] = 0;\n        for (int x = 1; x <= amount; x++)               // small amounts first\n            for (int c : coins)\n                if (c <= x && dp[x - c] != Integer.MAX_VALUE)\n                    dp[x] = Math.min(dp[x], dp[x - c] + 1);\n        System.out.println(\"fewest coins for 11: \" + dp[amount]);\n    }\n}" },
    { key: "knapsack-01", name: "0/1 Knapsack", cat: "Dynamic programming", viz: null, videos: {}, code: null,
      intent: "For each item and each capacity, choose the better of skipping the item or taking it once: dp[c] = max(dp[c], dp[c - weight] + value).",
      when: "Pick-or-skip with a budget: subset sum, equal partition, target sum, budgeted choices.",
      cx: { time: "O(n · capacity)", space: "O(capacity)" },
      practice: { title: "Equal halves", ask: "Can {1, 5, 11, 5} be split into two groups with the same sum? Use a subset-sum (0/1 knapsack) table.", expect: ["can split: true"] },
      java: "public class Main {\n    public static void main(String[] args) {\n        int[] weight = {1, 3, 4, 5};\n        int[] value  = {1, 4, 5, 7};\n        int cap = 7;\n        int[] dp = new int[cap + 1];   // dp[c] = best value with capacity c\n        for (int i = 0; i < weight.length; i++)\n            for (int c = cap; c >= weight[i]; c--)   // backwards so each item is used at most once\n                dp[c] = Math.max(dp[c], dp[c - weight[i]] + value[i]);\n        System.out.println(\"best value: \" + dp[cap]);\n    }\n}" },
    { key: "unbounded-knapsack", name: "Unbounded Knapsack", cat: "Dynamic programming", viz: null, videos: {}, code: null,
      intent: "Same as 0/1 knapsack, but each item can be used again, so loop the capacity forwards and reuse the row you are filling.",
      when: "Coin change (ways or fewest coins), rod cutting, any \"use as many as you like\" budget question.",
      cx: { time: "O(n · capacity)", space: "O(capacity)" },
      practice: { title: "Ways to make change", ask: "How many different ways can you make 5 using coins {1, 2, 5} (order does not matter)?", expect: ["ways: 4"] },
      java: "public class Main {\n    public static void main(String[] args) {\n        // rod cutting: best price for a rod of length 8\n        int[] price = {0, 1, 5, 8, 9, 10, 17, 17, 20};   // price[len]\n        int n = 8;\n        int[] dp = new int[n + 1];\n        for (int len = 1; len <= n; len++)\n            for (int cut = 1; cut <= len; cut++)          // pieces can repeat\n                dp[len] = Math.max(dp[len], price[cut] + dp[len - cut]);\n        System.out.println(\"best price: \" + dp[n]);\n    }\n}" },
    { key: "lcs", name: "DP on Strings: LCS & Edit Distance", cat: "Dynamic programming", viz: null, videos: {}, code: null,
      intent: "Compare two strings with a 2D table: if the characters match, take the diagonal plus one; otherwise take the better of dropping one character from either string.",
      when: "The template for two-sequence DP: edit distance, diff tools, shortest common supersequence, matching DNA.",
      cx: { time: "O(n · m)", space: "O(n · m), or O(m) with one row" },
      practice: { title: "Edit distance", ask: "Using the same kind of 2D table, print the fewest inserts, deletes or replacements to turn \"horse\" into \"ros\".", expect: ["edits: 3"] },
      java: "public class Main {\n    public static void main(String[] args) {\n        String a = \"abcde\", b = \"ace\";\n        int[][] dp = new int[a.length() + 1][b.length() + 1];\n        for (int i = 1; i <= a.length(); i++)\n            for (int j = 1; j <= b.length(); j++)\n                dp[i][j] = a.charAt(i - 1) == b.charAt(j - 1)\n                        ? dp[i - 1][j - 1] + 1                    // match: extend the diagonal\n                        : Math.max(dp[i - 1][j], dp[i][j - 1]);   // drop a char from one side\n        System.out.println(\"LCS length: \" + dp[a.length()][b.length()]);\n    }\n}" },
    { key: "lis", name: "Longest Increasing Subsequence", cat: "Dynamic programming", viz: null, videos: {}, code: null,
      intent: "Keep tails[k] = the smallest possible last value of an increasing subsequence of length k + 1. Binary search where each new number fits.",
      when: "Longest increasing run (not necessarily together), stacking boxes or envelopes, patience sorting.",
      cx: { time: "O(n log n)", space: "O(n)" },
      practice: { title: "LIS length", ask: "Print the length of the longest strictly increasing subsequence of {0, 8, 4, 12, 2, 10, 6, 14, 1, 9}.", expect: ["length: 4"] },
      java: "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] a = {10, 9, 2, 5, 3, 7, 101, 18};\n        List<Integer> tails = new ArrayList<>();\n        for (int x : a) {\n            int i = Collections.binarySearch(tails, x);\n            if (i < 0) i = -(i + 1);                  // where x would be inserted\n            if (i == tails.size()) tails.add(x);      // longer than anything so far\n            else tails.set(i, x);                     // a smaller tail for this length\n        }\n        System.out.println(\"LIS length: \" + tails.size());\n    }\n}" },
    { key: "grid-dp", name: "DP on Grids", cat: "Dynamic programming", viz: null, videos: {}, code: null,
      intent: "Each cell's answer comes from the cells you could have arrived from (usually above and left), so fill the grid row by row.",
      when: "Unique paths, minimum path sum, paths with obstacles, largest square of 1s.",
      cx: { time: "O(rows · cols)", space: "O(cols) with one row" },
      practice: { title: "Cheapest path", ask: "Moving only right or down in grid {1, 3, 1}, {1, 5, 1}, {4, 2, 1}, print the smallest sum from top-left to bottom-right.", expect: ["min path sum: 7"] },
      java: "public class Main {\n    public static void main(String[] args) {\n        // paths from top-left to bottom-right of a 3 x 7 grid, moving right or down\n        int rows = 3, cols = 7;\n        int[][] dp = new int[rows][cols];\n        for (int r = 0; r < rows; r++)\n            for (int c = 0; c < cols; c++)\n                dp[r][c] = (r == 0 || c == 0) ? 1 : dp[r - 1][c] + dp[r][c - 1];   // from above + from the left\n        System.out.println(\"paths: \" + dp[rows - 1][cols - 1]);\n    }\n}" },
    { key: "kmp", name: "KMP Pattern Matching", cat: "Strings", viz: null, videos: {}, code: null,
      intent: "Precompute, for each prefix of the pattern, the longest proper prefix that is also a suffix. On a mismatch you jump using that table instead of starting over.",
      when: "Finding a pattern in text in O(n + m), repeated-substring checks, and the shortest palindrome trick.",
      cx: { time: "O(n + m)", space: "O(m)" },
      practice: { title: "Build the table", ask: "Print the KMP failure (LPS) table for the pattern \"aabaaab\".", expect: ["[0, 1, 0, 1, 2, 2, 3]"] },
      java: "import java.util.*;\n\npublic class Main {\n    static int[] lps(String p) {\n        int[] l = new int[p.length()];\n        for (int i = 1, k = 0; i < p.length(); i++) {\n            while (k > 0 && p.charAt(i) != p.charAt(k)) k = l[k - 1];\n            if (p.charAt(i) == p.charAt(k)) k++;\n            l[i] = k;\n        }\n        return l;\n    }\n\n    public static void main(String[] args) {\n        String text = \"abxabcabcaby\", pat = \"abcaby\";\n        int[] l = lps(pat);\n        for (int i = 0, k = 0; i < text.length(); i++) {\n            while (k > 0 && text.charAt(i) != pat.charAt(k)) k = l[k - 1];   // jump, don't restart\n            if (text.charAt(i) == pat.charAt(k)) k++;\n            if (k == pat.length()) { System.out.println(\"found at \" + (i - k + 1)); k = l[k - 1]; }\n        }\n        System.out.println(\"lps: \" + Arrays.toString(l));\n    }\n}" },
    { key: "rabin-karp", name: "Rabin-Karp (Rolling Hash)", cat: "Strings", viz: null, videos: {}, code: null,
      intent: "Hash each window of the text in O(1) by removing the leaving character and adding the entering one. Only compare characters when the hashes match.",
      when: "Searching for one or many patterns, finding repeated substrings, and comparing substrings fast.",
      cx: { time: "O(n + m) on average", space: "O(1)" },
      practice: { title: "Repeated 10-letter chunk", ask: "In \"AAAAACCCCCAAAAACCCCCCAAAAAGGGTTT\", print every 10-letter substring that appears more than once, in order of first repeat.", expect: ["[AAAAACCCCC, CCCCCAAAAA]"] },
      java: "public class Main {\n    public static void main(String[] args) {\n        String text = \"hello world, hello there\", pat = \"hello\";\n        final long B = 256, M = 1_000_000_007L;\n        int m = pat.length();\n        long hp = 0, ht = 0, power = 1;\n        for (int i = 0; i < m; i++) {\n            hp = (hp * B + pat.charAt(i)) % M;\n            ht = (ht * B + text.charAt(i)) % M;\n            if (i > 0) power = power * B % M;                 // B^(m-1)\n        }\n        for (int i = 0; ; i++) {\n            if (hp == ht && text.regionMatches(i, pat, 0, m)) System.out.println(\"found at \" + i);\n            if (i + m >= text.length()) break;\n            ht = (ht - text.charAt(i) * power % M + M) % M;    // remove the leaving char\n            ht = (ht * B + text.charAt(i + m)) % M;            // add the entering char\n        }\n    }\n}" },
    { key: "trie", name: "Trie (Prefix Tree)", cat: "Strings", viz: null, videos: {}, code: null,
      intent: "A tree where each edge is a letter, so words that share a prefix share a path. Inserting or looking up a word costs O(length), however many words you store.",
      when: "Autocomplete, prefix counts, word search on a board, spell checking, and XOR tricks on bits.",
      cx: { time: "O(length) per word", space: "O(total letters)" },
      practice: { title: "Count by prefix", ask: "Insert \"apple\", \"app\", \"apply\", \"ape\" and \"bat\". Print how many words start with \"ap\" and whether \"appl\" is a whole word.", expect: ["start with ap: 4", "appl is a word: false"] },
      java: "public class Main {\n    static class TrieNode { TrieNode[] next = new TrieNode[26]; boolean end; }\n    static TrieNode root = new TrieNode();\n\n    static void insert(String w) {\n        TrieNode n = root;\n        for (char c : w.toCharArray()) {\n            if (n.next[c - 'a'] == null) n.next[c - 'a'] = new TrieNode();\n            n = n.next[c - 'a'];\n        }\n        n.end = true;\n    }\n\n    static TrieNode walk(String s) {\n        TrieNode n = root;\n        for (char c : s.toCharArray()) { n = n.next[c - 'a']; if (n == null) return null; }\n        return n;\n    }\n\n    public static void main(String[] args) {\n        for (String w : new String[]{\"car\", \"card\", \"care\", \"dog\"}) insert(w);\n        System.out.println(\"has word car: \" + (walk(\"car\") != null && walk(\"car\").end));\n        System.out.println(\"has prefix ca: \" + (walk(\"ca\") != null));\n        System.out.println(\"has word ca: \" + (walk(\"ca\") != null && walk(\"ca\").end));\n    }\n}" },
    { key: "bit-basics", name: "Bit Basics", cat: "Bit manipulation", viz: null, videos: {}, code: null,
      intent: "Check, set, clear and flip bit i with masks: x & (1 << i), x | (1 << i), x & ~(1 << i), x ^ (1 << i). x & (x - 1) removes the lowest set bit.",
      when: "Flags and permissions, counting set bits, powers of two, and compact sets of small numbers.",
      cx: { time: "O(1) per operation", space: "O(1)" },
      practice: { title: "Count and check", ask: "For 29, print its binary form, how many bits are set (using x & (x - 1)), and whether 64 is a power of two.", expect: ["29 in binary: 11101", "set bits: 4", "64 is a power of two: true"] },
      java: "public class Main {\n    public static void main(String[] args) {\n        int x = 0b1010;   // 10\n        System.out.println(\"bit 1 set? \" + ((x & (1 << 1)) != 0));\n        System.out.println(\"set bit 0: \" + (x | 1));\n        System.out.println(\"clear bit 3: \" + (x & ~(1 << 3)));\n        System.out.println(\"flip bit 2: \" + (x ^ (1 << 2)));\n        System.out.println(\"lowest set bit removed: \" + (x & (x - 1)));\n        System.out.println(\"bits set: \" + Integer.bitCount(x));\n    }\n}" },
    { key: "xor-tricks", name: "XOR Tricks", cat: "Bit manipulation", viz: null, videos: {}, code: null,
      intent: "a ^ a = 0 and a ^ 0 = a, and order does not matter. XOR everything together and pairs cancel, leaving what is unpaired.",
      when: "The single number among pairs, a missing number, swapping without a temp, and finding two odd-one-out numbers.",
      cx: { time: "O(n)", space: "O(1)" },
      practice: { title: "Missing number", ask: "{0, 1, 3, 4, 5} has the numbers 0 to 5 with one missing. Find it with XOR only.", expect: ["missing: 2"] },
      java: "public class Main {\n    public static void main(String[] args) {\n        int[] a = {4, 1, 2, 1, 2};\n        int single = 0;\n        for (int x : a) single ^= x;   // pairs cancel out\n        System.out.println(\"appears once: \" + single);\n\n        int p = 7, q = 9;\n        p ^= q; q ^= p; p ^= q;        // swap with no temp variable\n        System.out.println(\"swapped: \" + p + \" \" + q);\n    }\n}" },
    { key: "bitmask-subsets", name: "Bitmasks for Subsets", cat: "Bit manipulation", viz: null, videos: {}, code: null,
      intent: "A number from 0 to 2^n - 1 can stand for a subset: bit i says whether item i is in it. Looping over numbers loops over every subset.",
      when: "Small n (up to about 20): all subsets without recursion, and bitmask DP like the travelling salesman.",
      cx: { time: "O(n · 2^n)", space: "O(1) extra" },
      practice: { title: "Subsets with sum 10", ask: "Using a bitmask loop over {3, 4, 6, 7}, count the subsets whose sum is 10.", expect: ["count: 2"] },
      java: "public class Main {\n    public static void main(String[] args) {\n        char[] items = {'a', 'b', 'c'};\n        int n = items.length;\n        for (int mask = 0; mask < (1 << n); mask++) {\n            StringBuilder s = new StringBuilder(\"{\");\n            for (int i = 0; i < n; i++)\n                if ((mask & (1 << i)) != 0) s.append(items[i]);   // bit i on: item i is in\n            System.out.println(String.format(\"%3s\", Integer.toBinaryString(mask)).replace(' ', '0') + \" -> \" + s + \"}\");\n        }\n    }\n}" },
    { key: "gcd", name: "GCD (Euclid's Algorithm)", cat: "Math", viz: null, videos: {}, code: null,
      intent: "gcd(a, b) = gcd(b, a mod b) until b is 0. It shrinks fast, so it takes O(log) steps. lcm(a, b) = a / gcd(a, b) × b.",
      when: "Simplifying fractions, ratios and LCMs, and many \"can these steps reach X\" questions.",
      cx: { time: "O(log min(a, b))", space: "O(1)" },
      practice: { title: "LCM of many", ask: "Print the GCD and LCM of 12, 18 and 30.", expect: ["gcd: 6", "lcm: 180"] },
      java: "public class Main {\n    static long gcd(long a, long b) {\n        while (b != 0) { long t = a % b; a = b; b = t; }\n        return a;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"gcd(48, 36) = \" + gcd(48, 36));\n        System.out.println(\"lcm(4, 6) = \" + (4 / gcd(4, 6) * 6));   // divide first to avoid overflow\n        System.out.println(\"18/24 simplified = \" + 18 / gcd(18, 24) + \"/\" + 24 / gcd(18, 24));\n    }\n}" },
    { key: "sieve", name: "Sieve of Eratosthenes", cat: "Math", viz: null, videos: {}, code: null,
      intent: "Mark every multiple of each prime as not prime, starting at p × p. What is never marked is prime, for every number up to n at once.",
      when: "Many primality checks up to a limit, counting primes, and smallest-prime-factor tables for fast factorising.",
      cx: { time: "O(n log log n)", space: "O(n)" },
      practice: { title: "Count primes", ask: "Count the primes below 100 and print the largest one.", expect: ["count: 25", "largest: 97"] },
      java: "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int n = 30;\n        boolean[] composite = new boolean[n + 1];\n        for (int p = 2; (long) p * p <= n; p++)\n            if (!composite[p])\n                for (int m = p * p; m <= n; m += p) composite[m] = true;   // smaller multiples were marked already\n        List<Integer> primes = new ArrayList<>();\n        for (int i = 2; i <= n; i++) if (!composite[i]) primes.add(i);\n        System.out.println(\"primes up to 30: \" + primes);\n    }\n}" },
    { key: "fast-power", name: "Fast Exponentiation", cat: "Math", viz: null, videos: {}, code: null,
      intent: "To compute a^n, square a and halve n each step; multiply into the answer when the current bit of n is 1. Only O(log n) multiplications.",
      when: "Big powers modulo 1e9 + 7, modular inverses (a^(p-2) mod p), and matrix powers for fast Fibonacci.",
      cx: { time: "O(log n)", space: "O(1)" },
      practice: { title: "Modular power", ask: "Print 3^200 mod 1,000,000,007 and 2^62 (no mod) using fast exponentiation.", expect: ["3^200 mod p: 136318165", "2^62: 4611686018427387904"] },
      java: "public class Main {\n    static long power(long a, long n, long mod) {\n        long result = 1;\n        a %= mod;\n        while (n > 0) {\n            if ((n & 1) == 1) result = result * a % mod;   // this bit of n is set\n            a = a * a % mod;                               // square\n            n >>= 1;                                       // halve\n        }\n        return result;\n    }\n\n    public static void main(String[] args) {\n        long MOD = 1_000_000_007L;\n        System.out.println(\"2^10 = \" + power(2, 10, Long.MAX_VALUE));\n        System.out.println(\"2^1000 mod p = \" + power(2, 1000, MOD));\n    }\n}" },
    /* ---------- More patterns (Matrix, Advanced and the rest): from the main interview pattern lists ---------- */
    { key: "cyclic-sort", name: "Cyclic Sort", cat: "Building blocks", viz: null, videos: {}, code: null,
      intent: "When the numbers are 1 to n (or 0 to n), each number has a home: index value - 1. Keep swapping the current number into its home until the right one sits here.",
      when: "Arrays holding a range of numbers: find the missing, duplicate or first missing positive number in O(n) time and O(1) space.",
      cx: { time: "O(n)", space: "O(1)" },
      practice: { title: "Find every missing number", ask: "{4, 3, 2, 7, 8, 2, 3, 1} holds numbers from 1 to 8 with some repeated. Cyclic sort it, then print every number that is missing.", expect: ["missing: [5, 6]"] },
      java: "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] a = {3, 1, 5, 4, 2};   // the numbers 1..5 in some order\n        int i = 0;\n        while (i < a.length) {\n            int home = a[i] - 1;              // where a[i] belongs\n            if (a[i] != a[home]) {            // not home yet: swap it there\n                int t = a[i]; a[i] = a[home]; a[home] = t;\n            } else i++;                        // home (or a duplicate): move on\n        }\n        System.out.println(\"sorted: \" + Arrays.toString(a));\n    }\n}" },
    { key: "difference-array", name: "Difference Array: Range Updates", cat: "Building blocks", viz: null, videos: {}, code: null,
      intent: "To add v to every element from l to r, write +v at l and -v at r + 1 in a difference array. After all updates, one prefix sum gives the final array.",
      when: "Many range additions and only the final result matters: bookings, car pooling, counting how many intervals cover each point.",
      cx: { time: "O(1) per update, O(n) to finish", space: "O(n)" },
      practice: { title: "Flight bookings", ask: "5 flights, numbered 1 to 5. Bookings [first, last, seats]: [1, 2, 10], [2, 3, 20], [2, 5, 25]. Print the total seats booked on each flight.", expect: ["[10, 55, 45, 25, 25]"] },
      java: "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int n = 6;\n        int[] diff = new int[n + 1];\n        int[][] updates = {{1, 3, 5}, {2, 5, 2}, {0, 0, 7}};   // add v to every index l..r\n        for (int[] u : updates) {\n            diff[u[0]] += u[2];\n            diff[u[1] + 1] -= u[2];   // stop adding after r\n        }\n        int[] result = new int[n];\n        int run = 0;\n        for (int i = 0; i < n; i++) { run += diff[i]; result[i] = run; }\n        System.out.println(Arrays.toString(result));\n    }\n}" },
    { key: "index-marking", name: "Index as a Hash Key", cat: "Building blocks", viz: null, videos: {}, code: null,
      intent: "When values are in the range 1 to n, use the array itself as the \"seen\" set: mark value v as seen by making a[v - 1] negative. No extra memory needed.",
      when: "O(1) extra space versions of \"find duplicates\", \"find missing\" and \"first missing positive\".",
      cx: { time: "O(n)", space: "O(1)" },
      practice: { title: "All duplicates", ask: "In {4, 3, 2, 7, 8, 2, 3, 1} (values 1 to 8), mark indexes as negative to print every value that appears twice, in the order you find them.", expect: ["[2, 3]"] },
      java: "public class Main {\n    public static void main(String[] args) {\n        int[] a = {1, 3, 4, 2, 2};   // values 1..4, one is repeated\n        for (int x : a) {\n            int v = Math.abs(x);\n            if (a[v - 1] < 0) {                     // already marked: seen before\n                System.out.println(\"duplicate: \" + v);\n                break;\n            }\n            a[v - 1] = -a[v - 1];                   // mark v as seen\n        }\n    }\n}" },
    { key: "prefix-suffix", name: "Prefix & Suffix: Product Except Self", cat: "Building blocks", viz: null, videos: {}, code: null,
      intent: "Make one pass from the left storing \"everything before i\" and one from the right with \"everything after i\". The answer at i combines the two, with no division.",
      when: "Product of array except self, trapping rain water (max from each side), and any \"best to the left and to the right\" question.",
      cx: { time: "O(n)", space: "O(1) besides the output" },
      practice: { title: "Trapped water", ask: "Bars {0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1}. Using the highest bar on each side of every position, print how much rain water is trapped.", expect: ["water: 6"] },
      java: "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] a = {1, 2, 3, 4};\n        int n = a.length;\n        int[] ans = new int[n];\n        ans[0] = 1;\n        for (int i = 1; i < n; i++) ans[i] = ans[i - 1] * a[i - 1];   // product of everything left of i\n        int right = 1;\n        for (int i = n - 1; i >= 0; i--) {\n            ans[i] *= right;                                          // times everything right of i\n            right *= a[i];\n        }\n        System.out.println(\"product except self: \" + Arrays.toString(ans));\n    }\n}" },
    { key: "boyer-moore", name: "Boyer-Moore Majority Vote", cat: "Building blocks", viz: null, videos: {}, code: null,
      intent: "Keep a candidate and a count. Same value: count up; different: count down; at zero, take the current value as the new candidate. A true majority always survives.",
      when: "Find the element that appears more than n / 2 times (or n / 3, with two candidates) in O(n) time and O(1) space.",
      cx: { time: "O(n)", space: "O(1)" },
      practice: { title: "More than a third", ask: "Using two candidates, print every value that appears more than n / 3 times in {3, 2, 3, 1, 1, 1, 2, 1}, smallest first.", expect: ["[1]"] },
      java: "public class Main {\n    public static void main(String[] args) {\n        int[] a = {2, 2, 1, 1, 1, 2, 2};\n        int candidate = 0, count = 0;\n        for (int x : a) {\n            if (count == 0) candidate = x;          // start fresh with this value\n            count += (x == candidate) ? 1 : -1;     // votes for, or cancels one out\n        }\n        System.out.println(\"majority: \" + candidate);\n    }\n}" },
    { key: "modified-binary-search", name: "Rotated Arrays, Peaks & Single Element", cat: "Searching", viz: null, videos: {}, code: null,
      intent: "Even when the array is not fully sorted, one half usually still is. Check which half is sorted, see if the target lies inside it, and throw the other half away.",
      when: "Rotated sorted arrays, finding the minimum or the rotation point, peak elements, and bitonic arrays.",
      cx: { time: "O(log n)", space: "O(1)" },
      practice: { title: "Find the rotation", ask: "{15, 18, 2, 3, 6, 12} is a sorted array that was rotated. Binary search for the index of the smallest value, then print how many times it was rotated.", expect: ["minimum at: 2", "rotations: 2"] },
      java: "public class Main {\n    // search in a rotated sorted array\n    static int search(int[] a, int target) {\n        int lo = 0, hi = a.length - 1;\n        while (lo <= hi) {\n            int mid = (lo + hi) >>> 1;\n            if (a[mid] == target) return mid;\n            if (a[lo] <= a[mid]) {                       // left half is sorted\n                if (a[lo] <= target && target < a[mid]) hi = mid - 1;\n                else lo = mid + 1;\n            } else {                                     // right half is sorted\n                if (a[mid] < target && target <= a[hi]) lo = mid + 1;\n                else hi = mid - 1;\n            }\n        }\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        int[] a = {4, 5, 6, 7, 0, 1, 2};\n        System.out.println(\"index of 0: \" + search(a, 0));\n        System.out.println(\"index of 3: \" + search(a, 3));\n    }\n}" },
    { key: "spiral-traversal", name: "Spiral Traversal", cat: "Matrix", viz: null, videos: {}, code: null,
      intent: "Keep four walls: top, bottom, left and right. Walk along the top row, down the right column, back along the bottom and up the left, moving each wall in as you finish it.",
      when: "Printing or filling a matrix in spiral order, and other layer-by-layer matrix walks.",
      cx: { time: "O(rows · cols)", space: "O(1) besides the output" },
      practice: { title: "Fill a spiral", ask: "Fill a 3 x 3 matrix with 1 to 9 in spiral order and print it row by row.", expect: ["[1, 2, 3]", "[8, 9, 4]", "[7, 6, 5]"] },
      java: "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[][] m = {{1, 2, 3, 4}, {5, 6, 7, 8}, {9, 10, 11, 12}};\n        int top = 0, bottom = m.length - 1, left = 0, right = m[0].length - 1;\n        List<Integer> out = new ArrayList<>();\n        while (top <= bottom && left <= right) {\n            for (int c = left; c <= right; c++) out.add(m[top][c]);\n            top++;\n            for (int r = top; r <= bottom; r++) out.add(m[r][right]);\n            right--;\n            if (top <= bottom) { for (int c = right; c >= left; c--) out.add(m[bottom][c]); bottom--; }\n            if (left <= right) { for (int r = bottom; r >= top; r--) out.add(m[r][left]); left++; }\n        }\n        System.out.println(out);\n    }\n}" },
    { key: "rotate-matrix", name: "Rotate a Matrix in Place", cat: "Matrix", viz: null, videos: {}, code: null,
      intent: "Rotating 90 degrees clockwise is two easy steps: transpose (swap across the diagonal), then reverse each row. No second matrix needed.",
      when: "Rotating images or boards, and other in-place matrix transformations built from transposes and reflections.",
      cx: { time: "O(n²)", space: "O(1)" },
      practice: { title: "Rotate the other way", ask: "Rotate {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}} 90 degrees anticlockwise in place (transpose, then reverse each column) and print it.", expect: ["[3, 6, 9]", "[2, 5, 8]", "[1, 4, 7]"] },
      java: "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[][] m = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};\n        int n = m.length;\n        for (int i = 0; i < n; i++)                 // 1) transpose\n            for (int j = i + 1; j < n; j++) { int t = m[i][j]; m[i][j] = m[j][i]; m[j][i] = t; }\n        for (int[] row : m)                         // 2) reverse each row\n            for (int l = 0, r = n - 1; l < r; l++, r--) { int t = row[l]; row[l] = row[r]; row[r] = t; }\n        for (int[] row : m) System.out.println(Arrays.toString(row));\n    }\n}" },
    { key: "flood-fill", name: "Grids as Graphs (DFS, BFS, Boundary DFS)", cat: "Graphs", viz: null, videos: {}, code: null,
      intent: "Treat the grid as a graph. From each unvisited land cell, run a DFS that marks every connected land cell, so each DFS call from the outer loop is one island.",
      when: "Counting islands or regions, area of the largest island, painting regions. Boundary DFS (start from the edge cells and mark what they reach) solves surrounded regions and Pacific Atlantic.",
      cx: { time: "O(rows · cols)", space: "O(rows · cols) in the worst case for the recursion" },
      practice: { title: "Largest island", ask: "Grid rows: {1, 1, 0, 0}, {1, 0, 0, 1}, {0, 0, 1, 1}, {0, 0, 1, 0}. 1 is land. Print the number of islands and the size of the largest one (up, down, left, right count as connected).", expect: ["islands: 2", "largest: 4"] },
      py: "# Number of islands: every '1' joined up, down, left or right is one island.\n# Each time the scan finds land, DFS \"sinks\" the whole island so it is counted once.\ng = [list(\"11000\"),\n     list(\"11000\"),\n     list(\"00100\"),\n     list(\"00011\")]\n\n\ndef sink(r, c):\n    if r < 0 or c < 0 or r >= len(g) or c >= len(g[0]) or g[r][c] != \"1\":\n        return\n    g[r][c] = \"0\"                  # mark visited by sinking it\n    sink(r + 1, c); sink(r - 1, c); sink(r, c + 1); sink(r, c - 1)\n\n\nislands = 0\nfor r in range(len(g)):\n    for c in range(len(g[0])):\n        if g[r][c] == \"1\":\n            islands += 1\n            sink(r, c)\nprint(\"islands:\", islands)\n", java: "public class Main {\n    static char[][] g = {\n        \"11000\".toCharArray(),\n        \"11000\".toCharArray(),\n        \"00100\".toCharArray(),\n        \"00011\".toCharArray()};\n\n    static void sink(int r, int c) {\n        if (r < 0 || c < 0 || r >= g.length || c >= g[0].length || g[r][c] != '1') return;\n        g[r][c] = '0';                       // mark visited by sinking it\n        sink(r + 1, c); sink(r - 1, c); sink(r, c + 1); sink(r, c - 1);\n    }\n\n    public static void main(String[] args) {\n        int islands = 0;\n        for (int r = 0; r < g.length; r++)\n            for (int c = 0; c < g[0].length; c++)\n                if (g[r][c] == '1') { islands++; sink(r, c); }\n        System.out.println(\"islands: \" + islands);\n    }\n}" },
    { key: "sorted-matrix-search", name: "Binary Search in a 2D Matrix", cat: "Searching", viz: null, videos: {}, code: null,
      intent: "In a matrix sorted along rows and columns, start at the top-right corner. Too big: move left. Too small: move down. Each step removes a whole row or column.",
      when: "Finding a value or counting values in row- and column-sorted matrices, and k-th smallest style questions with binary search on top.",
      cx: { time: "O(rows + cols)", space: "O(1)" },
      practice: { title: "Count the negatives", ask: "Rows and columns of {{4, 3, 2, -1}, {3, 2, 1, -1}, {1, 1, -1, -2}, {-1, -1, -2, -3}} are sorted in decreasing order. Walk the staircase to count the negative numbers.", expect: ["negatives: 8"] },
      java: "public class Main {\n    public static void main(String[] args) {\n        int[][] m = {\n            {1, 4, 7, 11},\n            {2, 5, 8, 12},\n            {3, 6, 9, 16},\n            {10, 13, 14, 17}};\n        int target = 9, r = 0, c = m[0].length - 1;   // start top-right\n        boolean found = false;\n        while (r < m.length && c >= 0) {\n            if (m[r][c] == target) { found = true; break; }\n            if (m[r][c] > target) c--;                 // whole column is too big\n            else r++;                                  // whole row is too small\n        }\n        System.out.println(\"found 9: \" + found + \" at row \" + r + \", col \" + c);\n    }\n}" },
    { key: "dummy-node", name: "Dummy Node & Pointer Surgery", cat: "Linked lists", viz: null, videos: {}, code: null,
      intent: "Put a fake node in front of the head. Now the first real node is handled exactly like every other node, and the answer is simply dummy.next.",
      when: "Merging lists, removing nodes (including the head), partitioning a list, and building a new list as you go.",
      cx: { time: "O(n)", space: "O(1)" },
      practice: { title: "Remove a value everywhere", ask: "Remove every 6 from 6 -> 1 -> 6 -> 3 -> 6 -> 4 using a dummy node, and print the list.", expect: ["1 -> 3 -> 4"] },
      java: "public class Main {\n    static class Node { int val; Node next; Node(int v, Node n) { val = v; next = n; } }\n\n    static Node merge(Node a, Node b) {\n        Node dummy = new Node(0, null), tail = dummy;   // no special case for the first node\n        while (a != null && b != null) {\n            if (a.val <= b.val) { tail.next = a; a = a.next; }\n            else { tail.next = b; b = b.next; }\n            tail = tail.next;\n        }\n        tail.next = (a != null) ? a : b;\n        return dummy.next;\n    }\n\n    public static void main(String[] args) {\n        Node a = new Node(1, new Node(4, new Node(6, null)));\n        Node b = new Node(2, new Node(3, new Node(7, null)));\n        StringBuilder sb = new StringBuilder();\n        for (Node n = merge(a, b); n != null; n = n.next) sb.append(n.val).append(n.next != null ? \" -> \" : \"\");\n        System.out.println(sb);\n    }\n}" },
    { key: "reverse-k-group", name: "Reverse in K-Groups, Swap Pairs & Rotate", cat: "Linked lists", viz: null, videos: {}, code: null,
      intent: "Reverse the list k nodes at a time: check k nodes exist, reverse just that block, then reconnect the block's new head and tail to the rest.",
      when: "Reversing a sublist, reversing in groups of k, swapping pairs, and rotating a list.",
      cx: { time: "O(n)", space: "O(1)" },
      practice: { title: "Swap every pair", ask: "Swap every two adjacent nodes of 1 -> 2 -> 3 -> 4 -> 5 (groups of 2) and print the list.", expect: ["2 -> 1 -> 4 -> 3 -> 5"] },
      java: "public class Main {\n    static class Node { int val; Node next; Node(int v) { val = v; } }\n\n    static Node reverseK(Node head, int k) {\n        Node check = head;\n        for (int i = 0; i < k; i++) { if (check == null) return head; check = check.next; }  // fewer than k left\n        Node prev = reverseK(check, k), cur = head;      // the rest, already reversed\n        for (int i = 0; i < k; i++) {                    // reverse this block onto it\n            Node next = cur.next; cur.next = prev; prev = cur; cur = next;\n        }\n        return prev;\n    }\n\n    public static void main(String[] args) {\n        Node head = new Node(1), cur = head;\n        for (int v = 2; v <= 8; v++) { cur.next = new Node(v); cur = cur.next; }\n        StringBuilder sb = new StringBuilder();\n        for (Node n = reverseK(head, 3); n != null; n = n.next) sb.append(n.val).append(n.next != null ? \" -> \" : \"\");\n        System.out.println(sb);\n    }\n}" },
    { key: "stack-matching", name: "Matching & Parsing with a Stack", cat: "Stacks & queues", viz: null, videos: {}, code: null,
      intent: "Push openers; on a closer, the top of the stack must be its partner. The same last-in-first-out idea evaluates expressions and decodes nested strings.",
      when: "Balanced brackets, evaluating expressions (postfix, calculators), undo history, decoding nested strings like 3[a2[c]].",
      cx: { time: "O(n)", space: "O(n)" },
      practice: { title: "Evaluate postfix", ask: "Evaluate the postfix expression \"2 1 + 3 *\" with a stack, then \"4 13 5 / +\" (integer division).", expect: ["9", "6"] },
      java: "import java.util.*;\n\npublic class Main {\n    static boolean balanced(String s) {\n        Deque<Character> st = new ArrayDeque<>();\n        for (char c : s.toCharArray()) {\n            if (c == '(' || c == '[' || c == '{') st.push(c);\n            else {\n                if (st.isEmpty()) return false;\n                char open = st.pop();\n                if ((c == ')' && open != '(') || (c == ']' && open != '[') || (c == '}' && open != '{')) return false;\n            }\n        }\n        return st.isEmpty();   // nothing left open\n    }\n\n    public static void main(String[] args) {\n        for (String s : new String[]{\"([]{})\", \"([)]\", \"((\"}) System.out.println(s + \" -> \" + balanced(s));\n    }\n}" },
    { key: "min-stack", name: "Min Stack & Stack Design", cat: "Stacks & queues", viz: null, videos: {}, code: null,
      intent: "Next to every value, also store the minimum of the stack at that moment. Popping restores the old minimum automatically, so getMin is O(1).",
      when: "Stacks or queues that must report their min or max instantly, and the \"augment each element with extra state\" idea in general.",
      cx: { time: "O(1) for every operation", space: "O(n)" },
      practice: { title: "Max stack", ask: "Make a stack that also returns its maximum in O(1). Push 5, 1, 7, pop, push 3, then print the maximum.", expect: ["max: 5"] },
      java: "import java.util.*;\n\npublic class Main {\n    static Deque<int[]> st = new ArrayDeque<>();   // {value, min so far}\n\n    static void push(int x) { st.push(new int[]{x, st.isEmpty() ? x : Math.min(x, st.peek()[1])}); }\n    static void pop() { st.pop(); }\n    static int min() { return st.peek()[1]; }\n\n    public static void main(String[] args) {\n        push(5); push(3); push(8); push(1);\n        System.out.println(\"min: \" + min());\n        pop();\n        System.out.println(\"after pop, min: \" + min());\n    }\n}" },
    { key: "k-way-merge", name: "K-way Merge", cat: "Heaps", viz: null, videos: {}, code: null,
      intent: "Put the first element of each of the k sorted lists into a min-heap. Repeatedly take the smallest and push the next element from the same list.",
      when: "Merging k sorted lists or files, the k-th smallest across sorted lists, and smallest range covering k lists.",
      cx: { time: "O(n log k)", space: "O(k)" },
      practice: { title: "Kth smallest across lists", ask: "Lists {2, 6, 8}, {3, 6, 7} and {1, 3, 4}. Using a min-heap with one element from each list, print the 5th smallest number overall.", expect: ["5th smallest: 4"] },
      java: "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[][] lists = {{1, 4, 7}, {2, 5, 8}, {3, 6, 9, 10}};\n        PriorityQueue<int[]> heap = new PriorityQueue<>(Comparator.comparingInt(x -> x[0]));  // {value, list, index}\n        for (int i = 0; i < lists.length; i++) heap.add(new int[]{lists[i][0], i, 0});\n        List<Integer> merged = new ArrayList<>();\n        while (!heap.isEmpty()) {\n            int[] top = heap.poll();\n            merged.add(top[0]);\n            int li = top[1], next = top[2] + 1;\n            if (next < lists[li].length) heap.add(new int[]{lists[li][next], li, next});   // refill from the same list\n        }\n        System.out.println(merged);\n    }\n}" },
    { key: "heap-scheduling", name: "Scheduling with a Heap", cat: "Heaps", viz: null, videos: {}, code: null,
      intent: "Sort tasks by start time and keep a min-heap of the times when busy resources free up. If the earliest one is free, reuse it; otherwise add a new one.",
      when: "Minimum meeting rooms, CPU or task scheduling, car pooling capacity, and \"how many machines do we need\".",
      cx: { time: "O(n log n)", space: "O(n)" },
      practice: { title: "How many rooms?", ask: "Meetings [start, end): [0, 30], [5, 10], [15, 20], [25, 35], [5, 12]. Print the fewest rooms needed so no two overlapping meetings share a room.", expect: ["rooms: 3"] },
      java: "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[][] jobs = {{1, 4}, {2, 3}, {3, 6}, {5, 7}, {6, 8}};    // [start, end)\n        Arrays.sort(jobs, Comparator.comparingInt(j -> j[0]));\n        PriorityQueue<Integer> freeAt = new PriorityQueue<>();      // when each machine is free again\n        for (int[] j : jobs) {\n            if (!freeAt.isEmpty() && freeAt.peek() <= j[0]) freeAt.poll();   // reuse the machine that frees up first\n            freeAt.add(j[1]);\n        }\n        System.out.println(\"machines needed: \" + freeAt.size());\n    }\n}" },
    { key: "sweep-line", name: "Sweep Line", cat: "Greedy", viz: null, videos: {}, code: null,
      intent: "Turn every interval into two events: +1 at the start and -1 at the end. Sort the events and sweep left to right, keeping a running count.",
      when: "Maximum overlap at any moment, minimum rooms, car pooling, skyline style questions, and population over time.",
      cx: { time: "O(n log n)", space: "O(n)" },
      practice: { title: "Busiest year", ask: "People lived [birth, death): [1950, 1961], [1960, 1971], [1970, 1981]. With +1 and -1 events, print the earliest year with the most people alive.", expect: ["year: 1960"] },
      java: "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[][] trips = {{2, 1, 5}, {3, 3, 7}, {1, 6, 9}};   // {passengers, from, to}\n        TreeMap<Integer, Integer> events = new TreeMap<>();\n        for (int[] t : trips) {\n            events.merge(t[1], t[0], Integer::sum);     // passengers get on\n            events.merge(t[2], -t[0], Integer::sum);    // and get off\n        }\n        int inCar = 0, peak = 0;\n        for (int change : events.values()) { inCar += change; peak = Math.max(peak, inCar); }\n        System.out.println(\"most passengers at once: \" + peak);\n    }\n}" },
    { key: "greedy-choice", name: "Greedy Choice: Jump Game, Gas Station", cat: "Greedy", viz: null, videos: {}, code: null,
      intent: "Make the best local choice at each step and prove it never hurts: keep the farthest point you can reach, or reset your start when the running balance goes negative.",
      when: "Jump game, gas station, partition labels, assign cookies, and other one-pass \"best so far\" questions.",
      cx: { time: "O(n)", space: "O(1)" },
      practice: { title: "Gas station", ask: "gas = {1, 2, 3, 4, 5}, cost = {3, 4, 5, 1, 2}. Station i gives gas[i] and the road to the next costs cost[i]. Print the station to start from to go all the way round (or -1).", expect: ["start at: 3"] },
      java: "public class Main {\n    public static void main(String[] args) {\n        int[] jump = {2, 3, 1, 1, 4};   // from i you can jump up to jump[i] steps\n        int farthest = 0;\n        boolean canReachEnd = true;\n        for (int i = 0; i < jump.length; i++) {\n            if (i > farthest) { canReachEnd = false; break; }    // stuck before i\n            farthest = Math.max(farthest, i + jump[i]);          // best reach so far\n        }\n        System.out.println(\"can reach the end: \" + canReachEnd);\n    }\n}" },
    { key: "lca", name: "Lowest Common Ancestor", cat: "Trees", viz: null, videos: {}, code: null,
      intent: "Ask each subtree whether it contains p or q. The first node where both sides answer yes (or the node itself is one of them) is the lowest common ancestor.",
      when: "Distance between two nodes, \"how are these related\" questions, and paths between nodes. In a BST you can just walk down by comparing values.",
      cx: { time: "O(n), O(height) in a BST", space: "O(height)" },
      practice: { title: "LCA in a BST", ask: "BST with root 6; 2 and 8 as its children; 0 and 4 under 2; 7 and 9 under 8; 3 and 5 under 4. Walking down by value, print the LCA of 3 and 5, and of 2 and 9.", expect: ["lca(3, 5): 4", "lca(2, 9): 6"] },
      java: "public class Main {\n    static class Node { int val; Node left, right; Node(int v) { val = v; } Node(int v, Node l, Node r) { val = v; left = l; right = r; } }\n\n    static Node lca(Node n, int p, int q) {\n        if (n == null || n.val == p || n.val == q) return n;\n        Node l = lca(n.left, p, q), r = lca(n.right, p, q);\n        if (l != null && r != null) return n;   // p and q are on different sides\n        return l != null ? l : r;\n    }\n\n    public static void main(String[] args) {\n        //        3\n        //      /   \\\n        //     5     1\n        //    / \\   / \\\n        //   6   2 0   8\n        Node root = new Node(3, new Node(5, new Node(6), new Node(2)), new Node(1, new Node(0), new Node(8)));\n        System.out.println(\"lca(6, 2): \" + lca(root, 6, 2).val);\n        System.out.println(\"lca(6, 8): \" + lca(root, 6, 8).val);\n    }\n}" },
    { key: "serialize-tree", name: "Serialize and Deserialize a Tree", cat: "Trees", viz: null, videos: {}, code: null,
      intent: "Write the tree as a preorder list with a marker (#) for every missing child. Reading the list back in the same order rebuilds exactly the same tree.",
      when: "Saving or sending trees, comparing subtrees by their string form, and cloning structures.",
      cx: { time: "O(n)", space: "O(n)" },
      practice: { title: "Write it out", ask: "Serialize the tree with root 1, left child 2, right child 3, and 4 and 5 as the children of 3, as a comma-separated preorder string with # for empty children.", expect: ["1,2,#,#,3,4,#,#,5,#,#"] },
      java: "import java.util.*;\n\npublic class Main {\n    static class Node { int val; Node left, right; Node(int v) { val = v; } Node(int v, Node l, Node r) { val = v; left = l; right = r; } }\n\n    static void write(Node n, StringBuilder sb) {\n        if (n == null) { sb.append(\"#,\"); return; }\n        sb.append(n.val).append(',');\n        write(n.left, sb); write(n.right, sb);\n    }\n\n    static Node read(Deque<String> q) {\n        String s = q.poll();\n        if (s.equals(\"#\")) return null;\n        Node n = new Node(Integer.parseInt(s));\n        n.left = read(q); n.right = read(q);   // same order as we wrote it\n        return n;\n    }\n\n    public static void main(String[] args) {\n        Node root = new Node(1, new Node(2), new Node(3, new Node(4), null));\n        StringBuilder sb = new StringBuilder();\n        write(root, sb);\n        System.out.println(\"serialized: \" + sb);\n        Node copy = read(new ArrayDeque<>(Arrays.asList(sb.toString().split(\",\"))));\n        StringBuilder again = new StringBuilder();\n        write(copy, again);\n        System.out.println(\"same after round trip: \" + again.toString().equals(sb.toString()));\n    }\n}" },
    { key: "validate-bst", name: "BST Problems: Validate, Kth Smallest", cat: "Trees", viz: null, videos: {}, code: null,
      intent: "Pass down the allowed range (low, high). Going left lowers the upper bound to the parent; going right raises the lower bound. Every node must fit its range.",
      when: "Checking a BST, and any tree question where constraints flow from ancestors down to children.",
      cx: { time: "O(n)", space: "O(height)" },
      practice: { title: "Spot the bad node", ask: "Root 5, left 1, right 4, and 4 has children 3 and 6. Is it a valid BST? Print the answer and the first node (in preorder) that breaks its bounds.", expect: ["valid: false", "breaks at: 4"] },
      java: "public class Main {\n    static class Node { int val; Node left, right; Node(int v) { val = v; } Node(int v, Node l, Node r) { val = v; left = l; right = r; } }\n\n    static boolean valid(Node n, long low, long high) {\n        if (n == null) return true;\n        if (n.val <= low || n.val >= high) return false;            // outside what its ancestors allow\n        return valid(n.left, low, n.val) && valid(n.right, n.val, high);\n    }\n\n    public static void main(String[] args) {\n        Node good = new Node(8, new Node(3, new Node(1), new Node(6)), new Node(10));\n        Node bad = new Node(8, new Node(3, new Node(1), new Node(9)), new Node(10));   // 9 is left of 8\n        System.out.println(\"good tree: \" + valid(good, Long.MIN_VALUE, Long.MAX_VALUE));\n        System.out.println(\"bad tree: \" + valid(bad, Long.MIN_VALUE, Long.MAX_VALUE));\n    }\n}" },
    { key: "palindrome-dp", name: "Palindromic Subsequence DP", cat: "Dynamic programming", viz: null, videos: {}, code: null,
      intent: "dp[i][j] is the answer for s[i..j]. If the two ends match, take dp[i + 1][j - 1] + 2; otherwise the better of dropping one end. Fill shorter ranges first.",
      when: "Longest palindromic subsequence, fewest insertions or deletions to make a palindrome, counting palindromic substrings.",
      cx: { time: "O(n²)", space: "O(n²)" },
      practice: { title: "Make it a palindrome", ask: "Print the fewest characters you must insert into \"mbadm\" to make it a palindrome (length minus the longest palindromic subsequence).", expect: ["insertions: 2"] },
      java: "public class Main {\n    public static void main(String[] args) {\n        String s = \"bbbab\";\n        int n = s.length();\n        int[][] dp = new int[n][n];\n        for (int i = n - 1; i >= 0; i--) {\n            dp[i][i] = 1;                                   // one letter is a palindrome\n            for (int j = i + 1; j < n; j++)\n                dp[i][j] = s.charAt(i) == s.charAt(j)\n                        ? dp[i + 1][j - 1] + 2                // both ends match\n                        : Math.max(dp[i + 1][j], dp[i][j - 1]);\n        }\n        System.out.println(\"longest palindromic subsequence: \" + dp[0][n - 1]);\n    }\n}" },
    { key: "interval-dp", name: "Interval DP (Matrix Chain)", cat: "Dynamic programming", viz: null, videos: {}, code: null,
      intent: "dp[i][j] is the best answer for the range i..j. Try every split point k in between, combine dp[i][k] and dp[k + 1][j], and fill short ranges before long ones.",
      when: "Matrix chain multiplication, burst balloons, minimum cost to cut a stick, merging stones, optimal BSTs.",
      cx: { time: "O(n³)", space: "O(n²)" },
      practice: { title: "Cut a stick", ask: "A stick of length 7 must be cut at positions {1, 3, 4, 5}. Each cut costs the current length of the piece being cut. Print the cheapest total cost.", expect: ["min cost: 16"] },
      java: "public class Main {\n    public static void main(String[] args) {\n        // matrices A1 (10x30), A2 (30x5), A3 (5x60): dims = {10, 30, 5, 60}\n        int[] d = {10, 30, 5, 60};\n        int n = d.length - 1;\n        long[][] dp = new long[n][n];\n        for (int len = 2; len <= n; len++)                 // short ranges first\n            for (int i = 0; i + len - 1 < n; i++) {\n                int j = i + len - 1;\n                dp[i][j] = Long.MAX_VALUE;\n                for (int k = i; k < j; k++)                // split between k and k + 1\n                    dp[i][j] = Math.min(dp[i][j], dp[i][k] + dp[k + 1][j] + (long) d[i] * d[k + 1] * d[j + 1]);\n            }\n        System.out.println(\"fewest multiplications: \" + dp[0][n - 1]);\n    }\n}" },
    { key: "state-machine-dp", name: "State Machine DP (Stocks)", cat: "Dynamic programming", viz: null, videos: {}, code: null,
      intent: "Track the best result for each state you can be in each day, such as holding a stock or not, and move between states with buy, sell or rest.",
      when: "The buy-and-sell-stock family (cooldown, fees, at most k trades) and anything with a small set of modes per step.",
      cx: { time: "O(n × states)", space: "O(states)" },
      practice: { title: "With a cooldown", ask: "Prices {1, 2, 3, 0, 2}. You may trade many times, but after selling you must wait one day before buying again. Print the best profit.", expect: ["profit: 3"] },
      java: "public class Main {\n    public static void main(String[] args) {\n        int[] prices = {1, 3, 2, 8, 4, 9};\n        int fee = 2;\n        int cash = 0, hold = -prices[0];    // best money if we hold no stock / hold one stock\n        for (int i = 1; i < prices.length; i++) {\n            int newCash = Math.max(cash, hold + prices[i] - fee);   // rest, or sell today\n            int newHold = Math.max(hold, cash - prices[i]);         // rest, or buy today\n            cash = newCash; hold = newHold;\n        }\n        System.out.println(\"best profit with a fee of 2: \" + cash);\n    }\n}" },
    { key: "tree-dp", name: "DP on Trees", cat: "Dynamic programming", viz: null, videos: {}, code: null,
      intent: "Solve each subtree once with a post-order DFS that returns a small answer for each state of the node (for example, taken or skipped), then combine the children at the parent.",
      when: "House robber on a tree, maximum path sum, minimum cameras, and independent sets in trees.",
      cx: { time: "O(n)", space: "O(height)" },
      practice: { title: "Robbing a tree of houses", ask: "Houses form a tree: root 3, children 2 and 3; 2 has a right child 3; the second 3 has a right child 1. You cannot rob a house and its direct parent. Print the most you can rob.", expect: ["best: 7"] },
      java: "public class Main {\n    static class Node { int val; Node left, right; Node(int v) { val = v; } Node(int v, Node l, Node r) { val = v; left = l; right = r; } }\n\n    // returns {best if n is skipped, best if n is taken}\n    static int[] rob(Node n) {\n        if (n == null) return new int[]{0, 0};\n        int[] l = rob(n.left), r = rob(n.right);\n        int skip = Math.max(l[0], l[1]) + Math.max(r[0], r[1]);   // children are free to choose\n        int take = n.val + l[0] + r[0];                           // children must be skipped\n        return new int[]{skip, take};\n    }\n\n    public static void main(String[] args) {\n        Node root = new Node(3, new Node(4, new Node(1), new Node(3)), new Node(5, null, new Node(1)));\n        int[] a = rob(root);\n        System.out.println(\"most money: \" + Math.max(a[0], a[1]));\n    }\n}" },
    { key: "partition-dp", name: "Partition DP (Word Break)", cat: "Dynamic programming", viz: null, videos: {}, code: null,
      intent: "dp[i] answers the question for the first i characters. For each i, try every last piece s[j..i) that is valid and look up dp[j].",
      when: "Word break, palindrome partitioning, decode ways, and splitting arrays into valid groups.",
      cx: { time: "O(n²) checks", space: "O(n)" },
      practice: { title: "Decode ways", ask: "Letters are encoded as A = 1 ... Z = 26. Print how many ways \"226\" and \"11106\" can be decoded.", expect: ["226: 3", "11106: 2"] },
      java: "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String s = \"applepenapple\";\n        Set<String> dict = Set.of(\"apple\", \"pen\");\n        boolean[] dp = new boolean[s.length() + 1];   // dp[i]: first i letters can be split\n        dp[0] = true;\n        for (int i = 1; i <= s.length(); i++)\n            for (int j = 0; j < i && !dp[i]; j++)\n                if (dp[j] && dict.contains(s.substring(j, i))) dp[i] = true;   // last word is s[j..i)\n        System.out.println(\"can split: \" + dp[s.length()]);\n    }\n}" },
    { key: "expand-center", name: "Palindromes: Expand Around Center", cat: "Strings", viz: null, videos: {}, code: null,
      intent: "Every palindrome has a center: a letter (odd length) or a gap between two letters (even length). Grow outwards from each of the 2n - 1 centers while the ends match.",
      when: "Longest palindromic substring and counting palindromic substrings, in O(n²) time and O(1) space.",
      cx: { time: "O(n²)", space: "O(1)" },
      practice: { title: "Count palindromes", ask: "Count every palindromic substring of \"aaa\" and of \"abc\" (each position counts separately).", expect: ["aaa: 6", "abc: 3"] },
      java: "public class Main {\n    static int expand(String s, int l, int r) {\n        while (l >= 0 && r < s.length() && s.charAt(l) == s.charAt(r)) { l--; r++; }\n        return r - l - 1;   // length of the palindrome found\n    }\n\n    public static void main(String[] args) {\n        String s = \"forgeeksskeegfor\";\n        int bestStart = 0, bestLen = 0;\n        for (int i = 0; i < s.length(); i++) {\n            int len = Math.max(expand(s, i, i), expand(s, i, i + 1));   // odd and even centres\n            if (len > bestLen) { bestLen = len; bestStart = i - (len - 1) / 2; }\n        }\n        System.out.println(\"longest palindrome: \" + s.substring(bestStart, bestStart + bestLen));\n    }\n}" },
    { key: "anagram-window", name: "Anagram & Permutation Windows", cat: "Sliding window", viz: null, videos: {}, code: null,
      intent: "Compare 26-letter counts instead of sorting. Slide a window the length of the pattern over the text, updating counts in O(1) as letters enter and leave.",
      when: "Finding all anagrams of a pattern, permutation in a string, grouping anagrams, and minimum window substring.",
      cx: { time: "O(n)", space: "O(1) (26 letters)" },
      practice: { title: "Group anagrams", ask: "Group {\"eat\", \"tea\", \"tan\", \"ate\", \"nat\", \"bat\"} by their letter counts and print how many groups there are and the size of the largest group.", expect: ["groups: 3", "largest: 3"] },
      java: "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String s = \"cbaebabacd\", p = \"abc\";\n        int[] need = new int[26], have = new int[26];\n        for (char c : p.toCharArray()) need[c - 'a']++;\n        List<Integer> starts = new ArrayList<>();\n        for (int i = 0; i < s.length(); i++) {\n            have[s.charAt(i) - 'a']++;                                    // letter enters the window\n            if (i >= p.length()) have[s.charAt(i - p.length()) - 'a']--; // letter leaves\n            if (Arrays.equals(need, have)) starts.add(i - p.length() + 1);\n        }\n        System.out.println(\"anagrams of abc start at: \" + starts);\n    }\n}" },
    { key: "fenwick-tree", name: "Fenwick Tree (Binary Indexed Tree)", cat: "Advanced", viz: null, videos: {}, code: null,
      intent: "An array where index i stores the sum of a block whose size is its lowest set bit. Updating and asking for a prefix sum each touch only O(log n) cells.",
      when: "Prefix sums that change: point updates with range-sum queries, counting inversions, and \"how many smaller numbers after me\".",
      cx: { time: "O(log n) per update or query", space: "O(n)" },
      practice: { title: "Smaller numbers after self", ask: "For {5, 2, 6, 1}, print how many smaller numbers are to the right of each element (process right to left with a Fenwick tree over values).", expect: ["[2, 1, 1, 0]"] },
      java: "public class Main {\n    static int[] tree;\n\n    static void add(int i, int delta) {          // 1-indexed\n        for (; i < tree.length; i += i & -i) tree[i] += delta;\n    }\n    static int prefix(int i) {                   // sum of positions 1..i\n        int s = 0;\n        for (; i > 0; i -= i & -i) s += tree[i];\n        return s;\n    }\n\n    public static void main(String[] args) {\n        int[] a = {3, 2, -1, 6, 5, 4, -3, 3};\n        tree = new int[a.length + 1];\n        for (int i = 0; i < a.length; i++) add(i + 1, a[i]);\n        System.out.println(\"sum of positions 2..5: \" + (prefix(5) - prefix(1)));\n        add(3, 10);                               // a[2] goes from -1 to 9\n        System.out.println(\"after update: \" + (prefix(5) - prefix(1)));\n    }\n}" },
    { key: "segment-tree", name: "Segment Tree", cat: "Advanced", viz: null, videos: {}, code: null,
      intent: "A binary tree where each node stores an answer (sum, min, max) for a range of the array. Any range splits into O(log n) stored nodes, and a point update fixes one root-to-leaf path.",
      when: "Range min or max with updates, range updates with lazy propagation, and anything a Fenwick tree cannot do.",
      cx: { time: "O(log n) per query or update", space: "O(n)" },
      practice: { title: "Range maximum", ask: "For {1, 3, 5, 7, 9, 11}, build a max segment tree. Print the max of indexes 1..3, then set index 2 to 20 and print the max of 1..3 again.", expect: ["max(1..3): 7", "after update: 20"] },
      java: "public class Main {\n    static int n;\n    static int[] t;\n\n    static void update(int i, int v) {             // iterative, bottom-up\n        for (t[i += n] = v; i > 1; i >>= 1) t[i >> 1] = Math.min(t[i], t[i ^ 1]);\n    }\n    static int query(int l, int r) {               // min over [l, r)\n        int res = Integer.MAX_VALUE;\n        for (l += n, r += n; l < r; l >>= 1, r >>= 1) {\n            if ((l & 1) == 1) res = Math.min(res, t[l++]);\n            if ((r & 1) == 1) res = Math.min(res, t[--r]);\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        int[] a = {5, 2, 8, 6, 3, 7};\n        n = a.length; t = new int[2 * n];\n        for (int i = 0; i < n; i++) t[n + i] = a[i];\n        for (int i = n - 1; i > 0; i--) t[i] = Math.min(t[2 * i], t[2 * i + 1]);\n        System.out.println(\"min of 2..4: \" + query(2, 5));\n        update(4, 1);\n        System.out.println(\"after setting a[4] = 1: \" + query(2, 5));\n    }\n}" },
    { key: "sparse-table", name: "Sparse Table", cat: "Advanced", viz: null, videos: {}, code: null,
      intent: "Precompute the min of every range whose length is a power of two. Any query range is covered by two overlapping power-of-two ranges, so it is answered in O(1).",
      when: "Many range minimum or maximum (or GCD) queries on data that never changes.",
      cx: { time: "O(n log n) build, O(1) per query", space: "O(n log n)" },
      practice: { title: "Range minimum queries", ask: "Build a sparse table for {2, 4, 3, 1, 6, 7, 8, 9, 1, 7} and print the minimum of indexes 0..4 and of 5..7.", expect: ["min(0..4): 1", "min(5..7): 7"] },
      java: "public class Main {\n    public static void main(String[] args) {\n        int[] a = {7, 2, 3, 0, 5, 10, 3, 12, 18};\n        int n = a.length, LOG = 32 - Integer.numberOfLeadingZeros(n);\n        int[][] sp = new int[LOG][n];\n        sp[0] = a.clone();\n        for (int j = 1; j < LOG; j++)\n            for (int i = 0; i + (1 << j) <= n; i++)\n                sp[j][i] = Math.min(sp[j - 1][i], sp[j - 1][i + (1 << (j - 1))]);   // two halves\n        int l = 4, r = 7;\n        int k = 31 - Integer.numberOfLeadingZeros(r - l + 1);                       // biggest power of two that fits\n        System.out.println(\"min of 4..7: \" + Math.min(sp[k][l], sp[k][r - (1 << k) + 1]));\n    }\n}" },
    { key: "scc", name: "Strongly Connected Components (Bonus)", cat: "Graphs", viz: null, videos: {}, code: null,
      intent: "Groups of nodes in a directed graph where everyone can reach everyone. Kosaraju: DFS once to get finish order, reverse every edge, then DFS again in reverse finish order; each tree is one group.",
      when: "Condensing a directed graph into a DAG, finding cycles of mutual dependency, and 2-SAT.",
      cx: { time: "O(V + E)", space: "O(V + E)" },
      practice: { title: "Count the groups", ask: "Directed edges: 0->1, 1->2, 2->0, 2->3, 3->4, 4->5, 5->3, 6->5. Print how many strongly connected components there are.", expect: ["components: 3"] },
      py: "# Strongly connected components (Kosaraju): DFS once to get a finish order,\n# then DFS on the reversed graph in reverse finish order. Each second DFS finds one component.\nn = 5\nedges = [(1, 0), (0, 2), (2, 1), (0, 3), (3, 4)]\ng = [[] for _ in range(n)]\nrg = [[] for _ in range(n)]          # rg = every edge reversed\nfor u, v in edges:\n    g[u].append(v)\n    rg[v].append(u)\n\nseen = [False] * n\norder = []                           # used as a stack: finished nodes are pushed\n\n\ndef dfs1(u):\n    seen[u] = True\n    for v in g[u]:\n        if not seen[v]:\n            dfs1(v)\n    order.append(u)\n\n\ndef dfs2(u, comp):\n    seen[u] = True\n    comp.append(u)\n    for v in rg[u]:\n        if not seen[v]:\n            dfs2(v, comp)\n\n\nfor i in range(n):\n    if not seen[i]:\n        dfs1(i)\nseen = [False] * n\nwhile order:\n    u = order.pop()\n    if seen[u]:\n        continue\n    comp = []\n    dfs2(u, comp)\n    print(\"component:\", sorted(comp))\n", java: "import java.util.*;\n\npublic class Main {\n    static List<List<Integer>> g = new ArrayList<>(), rg = new ArrayList<>();\n    static boolean[] seen;\n    static Deque<Integer> order = new ArrayDeque<>();\n\n    static void dfs1(int u) { seen[u] = true; for (int v : g.get(u)) if (!seen[v]) dfs1(v); order.push(u); }\n    static void dfs2(int u, List<Integer> comp) { seen[u] = true; comp.add(u); for (int v : rg.get(u)) if (!seen[v]) dfs2(v, comp); }\n\n    public static void main(String[] args) {\n        int n = 5;\n        for (int i = 0; i < n; i++) { g.add(new ArrayList<>()); rg.add(new ArrayList<>()); }\n        int[][] edges = {{1, 0}, {0, 2}, {2, 1}, {0, 3}, {3, 4}};\n        for (int[] e : edges) { g.get(e[0]).add(e[1]); rg.get(e[1]).add(e[0]); }   // rg = every edge reversed\n        seen = new boolean[n];\n        for (int i = 0; i < n; i++) if (!seen[i]) dfs1(i);\n        seen = new boolean[n];\n        while (!order.isEmpty()) {\n            int u = order.pop();\n            if (seen[u]) continue;\n            List<Integer> comp = new ArrayList<>();\n            dfs2(u, comp);\n            Collections.sort(comp);\n            System.out.println(\"component: \" + comp);\n        }\n    }\n}" },
    { key: "bridges", name: "Bridges & Articulation Points (Bonus)", cat: "Graphs", viz: null, videos: {}, code: null,
      intent: "One DFS records when each node was first seen (disc) and the earliest node reachable from its subtree using one back edge (low). Edge u-v is a bridge when low[v] > disc[u].",
      when: "Critical connections in a network, single points of failure, and splitting a graph into biconnected parts.",
      cx: { time: "O(V + E)", space: "O(V)" },
      practice: { title: "Critical connections", ask: "Undirected edges: 0-1, 1-2, 2-0, 1-3, 3-4. Print every bridge (smaller node first), sorted.", expect: ["[[1, 3], [3, 4]]"] },
      py: "# Bridges (Tarjan): an edge u-v is a bridge if v's side of the DFS tree has no back edge\n# reaching u or above. disc = when a node was first visited, low = the earliest disc it can reach.\nn = 6\nedges = [(0, 1), (1, 2), (2, 0), (2, 3), (3, 4), (4, 5), (5, 3)]\ng = [[] for _ in range(n)]\nfor u, v in edges:\n    g[u].append(v)\n    g[v].append(u)\ndisc, low = [0] * n, [0] * n\ntimer = 0\n\n\ndef dfs(u, parent):\n    global timer\n    timer += 1\n    disc[u] = low[u] = timer\n    for v in g[u]:\n        if v == parent:\n            continue\n        if disc[v] == 0:\n            dfs(v, u)\n            low[u] = min(low[u], low[v])\n            if low[v] > disc[u]:\n                print(f\"bridge: {u} - {v}\")   # v's side can't get back above u\n        else:\n            low[u] = min(low[u], disc[v])     # back edge\n\n\ndfs(0, -1)\n", java: "import java.util.*;\n\npublic class Main {\n    static List<List<Integer>> g = new ArrayList<>();\n    static int[] disc, low;\n    static int timer = 0;\n\n    static void dfs(int u, int parent) {\n        disc[u] = low[u] = ++timer;\n        for (int v : g.get(u)) {\n            if (v == parent) continue;\n            if (disc[v] == 0) {\n                dfs(v, u);\n                low[u] = Math.min(low[u], low[v]);\n                if (low[v] > disc[u]) System.out.println(\"bridge: \" + u + \" - \" + v);   // v's side can't get back above u\n            } else low[u] = Math.min(low[u], disc[v]);   // back edge\n        }\n    }\n\n    public static void main(String[] args) {\n        int n = 6;\n        for (int i = 0; i < n; i++) g.add(new ArrayList<>());\n        int[][] edges = {{0, 1}, {1, 2}, {2, 0}, {2, 3}, {3, 4}, {4, 5}, {5, 3}};\n        for (int[] e : edges) { g.get(e[0]).add(e[1]); g.get(e[1]).add(e[0]); }\n        disc = new int[n]; low = new int[n];\n        dfs(0, -1);\n    }\n}" },
    { key: "clone-graph", name: "Clone a Graph", cat: "Advanced", viz: null, videos: {}, code: null,
      intent: "Walk the graph with BFS or DFS and keep a map from each original node to its copy. Create a copy the first time you see a node, then wire up its neighbours to copies.",
      when: "Deep-copying graphs or lists with random pointers, and any structure with cycles or shared nodes.",
      cx: { time: "O(V + E)", space: "O(V)" },
      practice: { title: "Copy with random pointers", ask: "Clone the list 7 -> 13 -> 11 where 13.random = 7 and 11.random = 7 (7.random is null). Print the cloned values and what each random points to.", expect: ["7 (random: null)", "13 (random: 7)", "11 (random: 7)"] },
      java: "import java.util.*;\n\npublic class Main {\n    static class Node { int val; List<Node> nbrs = new ArrayList<>(); Node(int v) { val = v; } }\n\n    static Node cloneGraph(Node start) {\n        Map<Node, Node> copy = new HashMap<>();\n        Deque<Node> q = new ArrayDeque<>();\n        copy.put(start, new Node(start.val)); q.add(start);\n        while (!q.isEmpty()) {\n            Node u = q.poll();\n            for (Node v : u.nbrs) {\n                if (!copy.containsKey(v)) { copy.put(v, new Node(v.val)); q.add(v); }   // first visit: make its copy\n                copy.get(u).nbrs.add(copy.get(v));\n            }\n        }\n        return copy.get(start);\n    }\n\n    public static void main(String[] args) {\n        Node a = new Node(1), b = new Node(2), c = new Node(3);\n        a.nbrs.add(b); b.nbrs.add(c); c.nbrs.add(a);           // a cycle 1 -> 2 -> 3 -> 1\n        Node ca = cloneGraph(a);\n        System.out.println(\"copy of 1 is a new node: \" + (ca != a));\n        System.out.println(\"cycle kept: \" + (ca.nbrs.get(0).nbrs.get(0).nbrs.get(0) == ca));\n    }\n}" },
    { key: "zero-one-bfs", name: "Modified Dijkstra & 0-1 BFS", cat: "Graphs", viz: null, videos: {}, code: null,
      intent: "When plain Dijkstra is not enough, put extra state in the heap: (cost, node, stops used) or the max cost on the path instead of the sum. And when every edge costs 0 or 1, skip the heap: a deque with 0-cost neighbours at the front and 1-cost ones at the back gives the same answer in O(V + E).",
      when: "Grids where some moves are free and some cost one: minimum walls to break, minimum arrows to change, minimum reversed edges.",
      cx: { time: "O(V + E)", space: "O(V)" },
      practice: { title: "Fewest walls to break", ask: "Grid rows: {0, 1, 1}, {1, 1, 0}, {1, 1, 0}. Moving onto a 1 means breaking a wall (cost 1); a 0 is free. Print the fewest walls to break going from top-left to bottom-right.", expect: ["walls: 2"] },
      py: "from collections import deque\n\n# 0-1 BFS: shortest paths when every edge costs 0 or 1.\n# A deque replaces Dijkstra's heap: 0-cost moves go to the front, 1-cost moves to the back. O(V + E).\nn = 5\nedges = [(0, 1, 1), (0, 2, 0), (2, 1, 0), (1, 3, 1), (2, 3, 1), (3, 4, 0)]   # directed (from, to, cost)\ng = [[] for _ in range(n)]\nfor u, v, w in edges:\n    g[u].append((v, w))\n\nINF = float(\"inf\")\ndist = [INF] * n\ndist[0] = 0\ndq = deque([0])\nwhile dq:\n    u = dq.popleft()\n    for v, w in g[u]:\n        if dist[u] + w < dist[v]:\n            dist[v] = dist[u] + w\n            if w == 0:\n                dq.appendleft(v)    # free edges jump the queue\n            else:\n                dq.append(v)\nprint(\"distances:\", dist)\n", java: "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // directed edges {from, to, cost} with cost 0 or 1\n        int n = 5;\n        int[][] edges = {{0, 1, 1}, {0, 2, 0}, {2, 1, 0}, {1, 3, 1}, {2, 3, 1}, {3, 4, 0}};\n        List<List<int[]>> g = new ArrayList<>();\n        for (int i = 0; i < n; i++) g.add(new ArrayList<>());\n        for (int[] e : edges) g.get(e[0]).add(new int[]{e[1], e[2]});\n        int[] dist = new int[n];\n        Arrays.fill(dist, Integer.MAX_VALUE);\n        Deque<Integer> dq = new ArrayDeque<>();\n        dist[0] = 0; dq.add(0);\n        while (!dq.isEmpty()) {\n            int u = dq.pollFirst();\n            for (int[] e : g.get(u)) {\n                int v = e[0], w = e[1];\n                if (dist[u] + w < dist[v]) {\n                    dist[v] = dist[u] + w;\n                    if (w == 0) dq.addFirst(v); else dq.addLast(v);   // free edges jump the queue\n                }\n            }\n        }\n        System.out.println(\"distances: \" + Arrays.toString(dist));\n    }\n}" },
    { key: "bitmask-dp", name: "Bitmask DP (Bonus)", cat: "Dynamic programming", viz: null, videos: {}, code: null,
      intent: "When n is small (up to about 20), let a bitmask say which items are already used. dp[mask][last] stores the best way to reach that exact set, so every subset is solved once.",
      when: "Travelling salesman, assigning tasks to people, visiting every node, and partitioning into equal groups.",
      cx: { time: "O(2^n · n²)", space: "O(2^n · n)" },
      practice: { title: "Cheapest assignment", ask: "Cost of person i doing job j: {{9, 2, 7}, {6, 4, 3}, {5, 8, 1}}. Each person takes exactly one job. Use dp over masks of taken jobs to print the cheapest total.", expect: ["min cost: 9"] },
      java: "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // shortest route that starts at city 0, visits every city once and returns\n        int[][] d = {{0, 10, 15, 20}, {10, 0, 35, 25}, {15, 35, 0, 30}, {20, 25, 30, 0}};\n        int n = d.length, FULL = 1 << n;\n        int[][] dp = new int[FULL][n];\n        for (int[] row : dp) Arrays.fill(row, Integer.MAX_VALUE / 2);\n        dp[1][0] = 0;                                                  // visited {0}, standing at 0\n        for (int mask = 1; mask < FULL; mask++)\n            for (int last = 0; last < n; last++) {\n                if ((mask & (1 << last)) == 0 || dp[mask][last] >= Integer.MAX_VALUE / 2) continue;\n                for (int next = 0; next < n; next++)\n                    if ((mask & (1 << next)) == 0)\n                        dp[mask | (1 << next)][next] = Math.min(dp[mask | (1 << next)][next], dp[mask][last] + d[last][next]);\n            }\n        int best = Integer.MAX_VALUE;\n        for (int last = 0; last < n; last++) best = Math.min(best, dp[FULL - 1][last] + d[last][0]);\n        System.out.println(\"shortest tour: \" + best);\n    }\n}" },
    { key: "digit-dp", name: "Digit DP", cat: "Advanced", viz: null, videos: {}, code: null,
      intent: "Count numbers up to N with some digit property by building them digit by digit, remembering the position, a small state (such as a digit sum) and whether you are still tight against N.",
      when: "\"How many numbers between L and R have ...\" questions: digit sums, no repeated digits, counting a particular digit.",
      cx: { time: "O(digits × states × 10)", space: "O(digits × states)" },
      practice: { title: "Count the ones", ask: "Count how many times the digit 1 is written in all numbers from 1 to 13, and from 1 to 100.", expect: ["up to 13: 6", "up to 100: 21"] },
      java: "import java.util.*;\n\npublic class Main {\n    static char[] digits;\n    static Long[][][] memo;\n\n    // how many numbers in [0, N] have a digit sum equal to target\n    static long count(int pos, int sum, boolean tight, int target) {\n        if (sum > target) return 0;\n        if (pos == digits.length) return sum == target ? 1 : 0;\n        if (!tight && memo[pos][sum][0] != null) return memo[pos][sum][0];\n        int limit = tight ? digits[pos] - '0' : 9;\n        long total = 0;\n        for (int d = 0; d <= limit; d++) total += count(pos + 1, sum + d, tight && d == limit, target);\n        if (!tight) memo[pos][sum][0] = total;\n        return total;\n    }\n\n    public static void main(String[] args) {\n        digits = \"100\".toCharArray();\n        memo = new Long[digits.length][200][1];\n        System.out.println(\"numbers up to 100 with digit sum 5: \" + count(0, 0, true, 5));\n    }\n}" },
    { key: "radix-sort", name: "Radix and Bucket Sort", cat: "Advanced", viz: null, videos: {}, code: null,
      intent: "Sort without comparing: radix sort runs a stable counting sort on each digit from least to most significant; bucket sort spreads values into ranges and sorts each small bucket.",
      when: "Many integers or fixed-length keys, uniformly spread floats, and \"maximum gap\" style questions that need linear time.",
      cx: { time: "O(d · (n + base))", space: "O(n + base)" },
      practice: { title: "Maximum gap", ask: "Sort {3, 6, 9, 1, 20, 15} in linear time (radix or buckets) and print the largest gap between neighbours in sorted order.", expect: ["max gap: 6"] },
      java: "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] a = {170, 45, 75, 90, 802, 24, 2, 66};\n        int max = Arrays.stream(a).max().getAsInt();\n        for (int exp = 1; max / exp > 0; exp *= 10) {          // one stable pass per digit\n            int[] count = new int[10], out = new int[a.length];\n            for (int x : a) count[(x / exp) % 10]++;\n            for (int d = 1; d < 10; d++) count[d] += count[d - 1];\n            for (int i = a.length - 1; i >= 0; i--) out[--count[(a[i] / exp) % 10]] = a[i];   // backwards keeps it stable\n            a = out;\n        }\n        System.out.println(Arrays.toString(a));\n    }\n}" },
    { key: "meet-in-middle", name: "Meet in the Middle", cat: "Advanced", viz: null, videos: {}, code: null,
      intent: "Split the input in two halves, list every subset sum of each half (2^(n/2) each), sort one side and binary search it for each sum on the other side.",
      when: "Subset-sum style searches with n around 30 to 40, where 2^n is too slow but 2^(n/2) is fine.",
      cx: { time: "O(2^(n/2) · n)", space: "O(2^(n/2))" },
      practice: { title: "Closest subset sum", ask: "Split {7, -9, 15, -2} in half, list subset sums of each half, and print the subset sum closest to -5 and how far it is.", expect: ["closest: -4", "difference: 1"] },
      java: "import java.util.*;\n\npublic class Main {\n    static List<Long> sums(int[] a, int from, int to) {\n        List<Long> res = new ArrayList<>();\n        int n = to - from;\n        for (int mask = 0; mask < (1 << n); mask++) {\n            long s = 0;\n            for (int i = 0; i < n; i++) if ((mask & (1 << i)) != 0) s += a[from + i];\n            res.add(s);\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        int[] a = {3, 34, 4, 12, 5, 2};\n        long target = 9;\n        List<Long> left = sums(a, 0, a.length / 2), right = sums(a, a.length / 2, a.length);\n        Collections.sort(right);\n        boolean found = false;\n        for (long s : left)\n            if (Collections.binarySearch(right, target - s) >= 0) { found = true; break; }   // need target - s from the other half\n        System.out.println(\"some subset sums to 9: \" + found);\n    }\n}" },
  ];

  /* ---------------- visualizers ---------------- */
  const sorted = (n, from = 0) => Object.fromEntries(Array.from({ length: n - from }, (_, k) => [from + k, 'done']));
  const V = {
    *bubble(a) {
      const n = a.length;
      for (let end = n - 1; end > 0; end--) {
        let swapped = false;
        for (let i = 0; i < end; i++) {
          yield { a, mark: { [i]: 'cmp', [i + 1]: 'cmp', ...sorted(n, end + 1) }, note: `Compare ${a[i]} and ${a[i + 1]}` };
          if (a[i] > a[i + 1]) { [a[i], a[i + 1]] = [a[i + 1], a[i]]; swapped = true; yield { a, mark: { [i]: 'swap', [i + 1]: 'swap', ...sorted(n, end + 1) }, note: `Swap: ${a[i + 1]} moves right` }; }
        }
        if (!swapped) { yield { a, mark: sorted(n), note: 'No swaps in this pass, so the array is sorted' }; return; }
      }
      yield { a, mark: sorted(n), note: 'Sorted' };
    },
    *selection(a) {
      const n = a.length;
      for (let i = 0; i < n - 1; i++) {
        let m = i;
        for (let j = i + 1; j < n; j++) {
          yield { a, mark: { ...sorted(i, 0), [m]: 'pivot', [j]: 'cmp' }, note: `Smallest so far: ${a[m]}. Check ${a[j]}` };
          if (a[j] < a[m]) m = j;
        }
        if (m !== i) { [a[i], a[m]] = [a[m], a[i]]; yield { a, mark: { ...sorted(i, 0), [i]: 'swap', [m]: 'swap' }, note: `Swap ${a[i]} to position ${i}` }; }
      }
      yield { a, mark: sorted(n), note: 'Sorted' };
    },
    *insertion(a) {
      const n = a.length;
      for (let i = 1; i < n; i++) {
        const key = a[i]; let j = i - 1;
        yield { a, mark: { [i]: 'pivot' }, note: `Insert ${key} into the sorted part on its left` };
        while (j >= 0 && a[j] > key) { a[j + 1] = a[j]; a[j] = key; yield { a, mark: { [j]: 'pivot', [j + 1]: 'swap' }, note: `${a[j + 1]} > ${key}, shift it right` }; j--; }
      }
      yield { a, mark: sorted(n), note: 'Sorted' };
    },
    *mergeSort(a) {
      const n = a.length;
      for (let w = 1; w < n; w *= 2) {
        for (let lo = 0; lo < n - w; lo += 2 * w) {
          const mid = lo + w, hi = Math.min(lo + 2 * w, n), L = a.slice(lo, mid), R = a.slice(mid, hi);
          let i = 0, j = 0, k = lo;
          while (i < L.length || j < R.length) {
            const takeL = j >= R.length || (i < L.length && L[i] <= R[j]);
            a[k] = takeL ? L[i++] : R[j++];
            const mark = {}; for (let x = lo; x < hi; x++) mark[x] = 'range'; mark[k] = 'swap';
            yield { a, mark, note: `Merge [${lo}..${mid - 1}] with [${mid}..${hi - 1}]: place ${a[k]}` };
            k++;
          }
        }
      }
      yield { a, mark: sorted(n), note: 'Sorted' };
    },
    *quick(a) {
      const n = a.length, done = {};
      function* qs(lo, hi) {
        if (lo > hi) return;
        if (lo === hi) { done[lo] = 'done'; return; }
        const p = a[hi]; let i = lo;
        for (let j = lo; j < hi; j++) {
          yield { a, mark: { ...done, [hi]: 'pivot', [i]: 'range', [j]: 'cmp' }, note: `Pivot ${p}. Is ${a[j]} smaller?` };
          if (a[j] < p) { [a[i], a[j]] = [a[j], a[i]]; if (i !== j) yield { a, mark: { ...done, [hi]: 'pivot', [i]: 'swap', [j]: 'swap' }, note: `Yes, swap ${a[i]} to the left side` }; i++; }
        }
        [a[i], a[hi]] = [a[hi], a[i]]; done[i] = 'done';
        yield { a, mark: { ...done }, note: `Pivot ${p} lands at index ${i}` };
        yield* qs(lo, i - 1); yield* qs(i + 1, hi);
      }
      yield* qs(0, n - 1);
      yield { a, mark: sorted(n), note: 'Sorted' };
    },
    *heap(a) {
      const n = a.length;
      function* sift(i, size) {
        while (true) {
          const l = 2 * i + 1, r = l + 1; let m = i;
          if (l < size && a[l] > a[m]) m = l;
          if (r < size && a[r] > a[m]) m = r;
          if (m === i) return;
          [a[i], a[m]] = [a[m], a[i]];
          yield { a, mark: { ...sorted(n, size), [i]: 'swap', [m]: 'swap' }, note: `Sift down: ${a[m]} goes below its child ${a[i]}` };
          i = m;
        }
      }
      for (let i = Math.floor(n / 2) - 1; i >= 0; i--) yield* sift(i, n);
      yield { a, mark: { 0: 'pivot' }, note: `Max-heap built. The largest, ${a[0]}, is at the root` };
      for (let end = n - 1; end > 0; end--) {
        [a[0], a[end]] = [a[end], a[0]];
        yield { a, mark: { ...sorted(n, end), 0: 'swap' }, note: `Move ${a[end]} to the end, then fix the heap` };
        yield* sift(0, end);
      }
      yield { a, mark: sorted(n), note: 'Sorted' };
    },
    *counting(a) {
      const n = a.length, max = Math.max(...a), c = new Array(max + 1).fill(0);
      for (let i = 0; i < n; i++) { c[a[i]]++; yield { a, mark: { [i]: 'cmp' }, note: `Count ${a[i]}: seen ${c[a[i]]} time${c[a[i]] > 1 ? 's' : ''}` }; }
      let k = 0;
      for (let v = 0; v <= max; v++) while (c[v]-- > 0) { a[k] = v; yield { a, mark: { ...sorted(k, 0), [k]: 'swap' }, note: `Write ${v} back at index ${k}` }; k++; }
      yield { a, mark: sorted(n), note: 'Sorted' };
    },
    *merge(a) {
      const n = a.length, h = Math.ceil(n / 2), L = a.slice(0, h).sort((x, y) => x - y), R = a.slice(h).sort((x, y) => x - y);
      a.splice(0, n, ...L, ...R);
      yield { a, mark: Object.fromEntries(a.map((_, k) => [k, k < h ? 'range' : 'pivot'])), note: 'Two sorted halves. Merge them by taking the smaller front each time' };
      let i = 0, j = 0; const out = [];
      while (i < L.length || j < R.length) {
        const takeL = j >= R.length || (i < L.length && L[i] <= R[j]);
        out.push(takeL ? L[i++] : R[j++]);
        a.splice(0, n, ...out, ...L.slice(i), ...R.slice(j));
        const mark = sorted(out.length, 0); for (let x = out.length; x < out.length + L.length - i; x++) mark[x] = 'range'; for (let x = out.length + L.length - i; x < n; x++) mark[x] = 'pivot'; mark[out.length - 1] = 'swap';
        yield { a, mark, note: `Take ${out[out.length - 1]} from the ${takeL ? 'left' : 'right'} array` };
      }
      yield { a, mark: sorted(n), note: 'Merged' };
    },
    *partition(a) {
      const n = a.length, hi = n - 1, p = a[hi]; let i = 0;
      for (let j = 0; j < hi; j++) {
        yield { a, mark: { [hi]: 'pivot', [i]: 'range', [j]: 'cmp' }, note: `Pivot ${p}. Is ${a[j]} smaller?` };
        if (a[j] < p) { [a[i], a[j]] = [a[j], a[i]]; if (i !== j) yield { a, mark: { [hi]: 'pivot', [i]: 'swap', [j]: 'swap' }, note: `Yes, swap ${a[i]} into the smaller side` }; i++; }
      }
      [a[i], a[hi]] = [a[hi], a[i]];
      const mark = {}; for (let x = 0; x < n; x++) mark[x] = x < i ? 'range' : x === i ? 'done' : 'pivot';
      yield { a, mark, note: `Done: smaller on the left, ${p} at index ${i}, larger on the right` };
    },
    *dutch(a) {
      const n = a.length; for (let k = 0; k < n; k++) a[k] = a[k] % 3; // only 0, 1, 2
      let lo = 0, mid = 0, hi = n - 1;
      while (mid <= hi) {
        yield { a, mark: { [lo]: 'range', [mid]: 'cmp', [hi]: 'pivot' }, note: `low=${lo}, mid=${mid}, high=${hi}. Look at ${a[mid]}` };
        if (a[mid] === 0) { [a[lo], a[mid]] = [a[mid], a[lo]]; lo++; mid++; }
        else if (a[mid] === 1) mid++;
        else { [a[mid], a[hi]] = [a[hi], a[mid]]; hi--; }
      }
      yield { a, mark: sorted(n), note: 'Sorted in one pass' };
    },
    *gap(a) {
      const n = a.length, h = Math.ceil(n / 2), A = a.slice(0, h).sort((x, y) => x - y), B = a.slice(h).sort((x, y) => x - y);
      a.splice(0, n, ...A, ...B);
      const base = () => Object.fromEntries(a.map((_, k) => [k, k < h ? 'range' : 'pivot']));
      yield { a, mark: base(), note: `Array 1 is [0..${h - 1}], array 2 is the rest. Both sorted` };
      for (let gap = Math.ceil(n / 2); gap > 0; gap = gap === 1 ? 0 : Math.ceil(gap / 2)) {
        for (let i = 0; i + gap < n; i++) {
          yield { a, mark: { ...base(), [i]: 'cmp', [i + gap]: 'cmp' }, note: `Gap ${gap}: compare ${a[i]} and ${a[i + gap]}` };
          if (a[i] > a[i + gap]) { [a[i], a[i + gap]] = [a[i + gap], a[i]]; yield { a, mark: { ...base(), [i]: 'swap', [i + gap]: 'swap' }, note: 'Out of order, swap' }; }
        }
      }
      yield { a, mark: sorted(n), note: 'Merged in place' };
    },

    /* ---------- searching and array patterns ---------- */
    *linear(a) {
      const n = a.length, target = a[Math.floor(n * 0.7)];
      for (let i = 0; i < n; i++) {
        yield { a, mark: { ...Object.fromEntries(Array.from({ length: i }, (_, k) => [k, 'range'])), [i]: 'cmp' }, note: `Looking for ${target}. Is a[${i}] = ${a[i]} it?` };
        if (a[i] === target) { yield { a, mark: { [i]: 'done' }, note: `Found ${target} at index ${i} after ${i + 1} checks` }; return; }
      }
    },
    *binary(a) {
      a.sort((x, y) => x - y);
      const n = a.length, target = a[Math.floor(n * 0.7)];
      let lo = 0, hi = n - 1;
      const rng = () => Object.fromEntries(Array.from({ length: hi - lo + 1 }, (_, k) => [lo + k, 'range']));
      yield { a, mark: rng(), note: `Sorted. Search for ${target} between index ${lo} and ${hi}` };
      while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        yield { a, mark: { ...rng(), [mid]: 'cmp' }, note: `Middle is a[${mid}] = ${a[mid]}` };
        if (a[mid] === target) { yield { a, mark: { [mid]: 'done' }, note: `Found ${target} at index ${mid}` }; return; }
        if (a[mid] < target) { lo = mid + 1; yield { a, mark: rng(), note: `${a[mid]} < ${target}: throw away the left half` }; }
        else { hi = mid - 1; yield { a, mark: rng(), note: `${a[mid]} > ${target}: throw away the right half` }; }
      }
    },
    *lowerBound(a) {
      a.sort((x, y) => x - y);
      const n = a.length, x = a[Math.floor(n / 2)];
      let lo = 0, hi = n;
      const rng = () => Object.fromEntries(Array.from({ length: Math.max(0, hi - lo) }, (_, k) => [lo + k, 'range']));
      yield { a, mark: rng(), note: `Lower bound of ${x}: the first index with a value of at least ${x}` };
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        yield { a, mark: { ...rng(), [mid]: 'cmp' }, note: `a[${mid}] = ${a[mid]}${a[mid] < x ? ` < ${x}, so the answer is to the right` : ` ≥ ${x}, so the answer is here or to the left`}` };
        if (a[mid] < x) lo = mid + 1; else hi = mid;
      }
      yield { a, mark: { [lo]: 'done' }, note: `Lower bound of ${x} is index ${lo}` };
    },
    *twoPointers(a) {
      a.sort((x, y) => x - y);
      const n = a.length, target = a[1] + a[n - 3];
      let l = 0, r = n - 1;
      while (l < r) {
        const s = a[l] + a[r];
        yield { a, mark: { [l]: 'cmp', [r]: 'cmp' }, note: `Want ${target}. ${a[l]} + ${a[r]} = ${s}` };
        if (s === target) { yield { a, mark: { [l]: 'done', [r]: 'done' }, note: `Found: ${a[l]} + ${a[r]} = ${target}` }; return; }
        if (s < target) { l++; } else { r--; }
        yield { a, mark: { [l]: 'pivot', [r]: 'pivot' }, note: s < target ? 'Too small: move the left pointer right' : 'Too big: move the right pointer left' };
      }
      yield { a, mark: {}, note: 'The pointers met: no pair adds up to the target' };
    },
    *windowFixed(a) {
      const n = a.length, k = 3;
      let sum = a[0] + a[1] + a[2], best = sum, bestAt = 0;
      const win = (i) => ({ [i]: 'range', [i + 1]: 'range', [i + 2]: 'range' });
      yield { a, mark: win(0), note: `First window of ${k}: sum ${sum}` };
      for (let i = 1; i + k <= n; i++) {
        sum += a[i + k - 1] - a[i - 1];
        if (sum > best) { best = sum; bestAt = i; }
        yield { a, mark: { ...win(i), [i + k - 1]: 'swap' }, note: `Slide: add ${a[i + k - 1]}, drop ${a[i - 1]}. Sum ${sum}, best ${best}` };
      }
      yield { a, mark: Object.fromEntries([0, 1, 2].map((d) => [bestAt + d, 'done'])), note: `Best window sum: ${best}` };
    },
    *windowVar(a) {
      const n = a.length, target = Math.round(a.reduce((s, x) => s + x, 0) / 3);
      let l = 0, sum = 0, best = Infinity, bl = 0;
      const win = (r) => Object.fromEntries(Array.from({ length: r - l + 1 }, (_, k) => [l + k, 'range']));
      for (let r = 0; r < n; r++) {
        sum += a[r];
        yield { a, mark: { ...win(r), [r]: 'swap' }, note: `Grow: add ${a[r]}. Window sum ${sum} (need at least ${target})` };
        while (sum >= target) {
          if (r - l + 1 < best) { best = r - l + 1; bl = l; }
          yield { a, mark: { ...win(r), [l]: 'pivot' }, note: `Valid (length ${r - l + 1}). Shrink: drop ${a[l]}` };
          sum -= a[l++];
        }
      }
      yield { a, mark: Object.fromEntries(Array.from({ length: best }, (_, k) => [bl + k, 'done'])), note: `Shortest window with sum ≥ ${target}: length ${best}` };
    },
    *prefix(a) {
      const n = a.length;
      yield { a, mark: { 0: 'done' }, note: `prefix[0] is just ${a[0]}` };
      for (let i = 1; i < n; i++) {
        const before = a[i];
        a[i] += a[i - 1];
        yield { a, mark: { ...Object.fromEntries(Array.from({ length: i }, (_, k) => [k, 'done'])), [i - 1]: 'pivot', [i]: 'swap' }, note: `prefix[${i}] = prefix[${i - 1}] + ${before} = ${a[i]}` };
      }
      yield { a, mark: { 2: 'range', [n - 1]: 'range' }, note: `Now any range sum is one subtraction, e.g. sum of 3..${n - 1} = ${a[n - 1]} - ${a[2]} = ${a[n - 1] - a[2]}` };
    },
    *kadane(a) {
      for (let k = 0; k < a.length; k++) a[k] -= 12;   // add some negatives
      let cur = a[0], best = a[0], start = 0, bs = 0, be = 0;
      yield { a, mark: { 0: 'range' }, note: `Start: best sum ending at 0 is ${cur}` };
      for (let i = 1; i < a.length; i++) {
        if (a[i] > cur + a[i]) { cur = a[i]; start = i; } else cur += a[i];
        if (cur > best) { best = cur; bs = start; be = i; }
        const run = Object.fromEntries(Array.from({ length: i - start + 1 }, (_, k) => [start + k, 'range']));
        yield { a, mark: { ...run, [i]: 'cmp' }, note: start === i ? `${a[i]} alone beats extending: start again here (${cur})` : `Extend the run with ${a[i]}: ${cur}. Best so far ${best}` };
      }
      yield { a, mark: Object.fromEntries(Array.from({ length: be - bs + 1 }, (_, k) => [bs + k, 'done'])), note: `Maximum subarray sum: ${best} (index ${bs} to ${be})` };
    },
    *monoStack(a) {
      const n = a.length, st = [], ans = new Array(n).fill('none');
      for (let i = 0; i < n; i++) {
        const stk = () => Object.fromEntries(st.map((k) => [k, 'pivot']));
        yield { a, mark: { ...stk(), [i]: 'cmp' }, note: `Next is ${a[i]}. The stack holds ${st.map((k) => a[k]).join(', ') || 'nothing'}` };
        while (st.length && a[st[st.length - 1]] < a[i]) {
          const j = st.pop(); ans[j] = a[i];
          yield { a, mark: { ...Object.fromEntries(st.map((k) => [k, 'pivot'])), [j]: 'swap', [i]: 'cmp' }, note: `${a[i]} > ${a[j]}: pop it. Next greater of ${a[j]} is ${a[i]}` };
        }
        st.push(i);
      }
      yield { a, mark: Object.fromEntries(st.map((k) => [k, 'pivot'])), note: `Done. Still on the stack (no greater value after them): ${st.map((k) => a[k]).join(', ')}` };
    },
  };

  /* ---------------- graphs: one sample graph (A–G), drawn as SVG ---------------- */
  const GN = [['A', 60, 150], ['B', 185, 62], ['C', 185, 240], ['D', 335, 62], ['E', 335, 240], ['F', 465, 150], ['G', 575, 150]];
  const GE = {
    und: [[0, 1], [0, 2], [1, 2], [1, 3], [2, 4], [3, 4], [3, 5], [4, 5], [5, 6]],
    bip: [[0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 5], [5, 6]],
    dag: [[0, 1], [0, 2], [1, 3], [2, 3], [2, 4], [3, 5], [4, 5], [5, 6]],
    cyc: [[0, 1], [0, 2], [1, 3], [2, 3], [2, 4], [3, 5], [4, 5], [5, 6], [6, 3]],
  };
  // phones: the same graph stacked top to bottom, so nodes stay big. [name, x, y, label dx, label dy]
  const GN_M = [['A', 170, 50, 0, -34], ['B', 60, 160, -38, 0], ['C', 280, 160, 38, 0], ['D', 60, 290, -38, 0], ['E', 280, 290, 38, 0], ['F', 170, 385, 40, 0], ['G', 170, 470, 40, 0]];
  const W_DEFAULT = [4, 2, 1, 5, 8, 2, 6, 3, 1];          // weights for GE.und (Dijkstra, Prim, Kruskal)
  const BF_EDGES = [[0, 1], [0, 2], [2, 1], [1, 3], [2, 4], [3, 4], [3, 5], [4, 5], [5, 6]]; // directed, for Bellman-Ford
  const BF_DEFAULT = [4, 2, -1, 5, 8, -2, 6, 3, 1];
  const N = (i) => GN[i][0];
  const INF = '∞';

  /* a tiny frame recorder shared by the graph visualizers */
  function rec(edges, directed, w, opt = {}) {
    const nm = {}, em = {}, lab = {}, nodes = opt.nodes || GN;
    const adj = nodes.map(() => []);
    edges.forEach(([u, v], k) => { adj[u].push([v, k]); if (!directed) adj[v].push([u, k]); });
    const g = { nm, em, lab, adj, ds: null, tbl: null, N: (i) => nodes[i][0], n: nodes.length };
    // what the algorithm knows about each node, one row per fact; done(rowIndex, value) colours finished cells green, hi = [row, node] cells that just changed
    g.table = (rows, { done = (r, x) => r === 0 && x !== '' && x !== '–', hi = [] } = {}) => {
      const H = {};
      rows.forEach((row, r) => row.slice(1).forEach((x, i) => { if (done(r, x)) H[`${r},${i + 1}`] = 'ok'; }));
      hi.forEach(([r, i]) => (H[`${r},${i + 1}`] = 'hi'));
      g.tbl = { head: ['', ...nodes.map((x) => x[0])], rows, hi: H };
    };
    const copy = (x) => (x ? JSON.parse(JSON.stringify(x)) : null);
    g.snap = (note, info = '') => ({
      graph: { edges: g.edges || edges, directed: g.directed ?? directed, w: g.w === undefined ? w : g.w, nodes: g.nodes || opt.nodes, hide: g.hide || opt.hide, tree: opt.tree },
      nm: { ...nm }, em: { ...em }, lab: { ...lab }, note, info, ds: copy(g.ds), tbl: copy(g.tbl),
    });
    return g;
  }

  Object.assign(V, {
    *topo() {
      const g = rec(GE.dag, true), indeg = GN.map(() => 0), out = [];
      GE.dag.forEach(([, v]) => indeg[v]++);
      GN.forEach((_, i) => (g.lab[i] = 'in=' + indeg[i]));
      const q = GN.map((_, i) => i).filter((i) => !indeg[i]);
      const snap0 = g.snap;
      g.snap = (note, info, hiNode) => {
        g.ds = [{ kind: 'queue', t: 'Queue (in-degree 0)', v: q.map(N), st: q.map(() => 'q') }, { t: 'Order so far', v: out.map(N) }];
        g.table([['in-degree', ...indeg.map(String)], ['placed', ...GN.map((_, i) => (out.includes(i) ? '✓' : ''))]], { done: (r, x) => r === 1 && x === '✓', hi: hiNode == null ? [] : [[0, hiNode]] });
        return snap0(note, '');
      };
      q.forEach((i) => (g.nm[i] = 'q'));
      yield g.snap('Count incoming edges. Nodes with in-degree 0 can go first: they start in the queue.');
      while (q.length) {
        const u = q.shift(); out.push(u); g.nm[u] = 'done';
        yield g.snap(`Take ${N(u)} from the queue, place it next in the order, and remove its outgoing edges.`);
        for (const [v, k] of g.adj[u]) {
          indeg[v]--; g.lab[v] = 'in=' + indeg[v]; g.em[k] = 'tree';
          if (!indeg[v]) { q.push(v); g.nm[v] = 'q'; }
          yield g.snap(indeg[v] ? `${N(v)}'s in-degree drops to ${indeg[v]}: it still waits on ${indeg[v]} more.` : `${N(v)}'s in-degree drops to 0: queue it.`, '', v);
        }
      }
      yield g.snap(`Topological order: ${out.map(N).join(' → ')}`, '');
    },
    *cycle() {
      const g = rec(GE.cyc, true), color = GN.map(() => 0), path = [];
      const NAME = ['', 'on path', 'done'];
      // keep the picture current on every step: the call stack and each node's colour (white / gray = on the path / black = done)
      const snap0 = g.snap;
      g.snap = (...a) => {
        g.ds = [{ kind: 'stack', t: 'Call stack (the gray path)', v: path.map((u) => `dfs(${N(u)})`), st: path.map((_, i) => (i === path.length - 1 ? 'cur' : 'path')) }];
        g.table([['state', ...color.map((c) => NAME[c])]], { done: (r, x) => x === 'done' });
        return snap0(...a);
      };
      function* go(u) {
        color[u] = 1; path.push(u); g.nm[u] = 'path';
        yield g.snap(`${N(u)} is on the current path (gray).`, '');
        for (const [v, k] of g.adj[u]) {
          g.em[k] = 'cmp';
          yield g.snap(`Follow ${N(u)} → ${N(v)}.`, '');
          if (color[v] === 1) { g.em[k] = 'bad'; g.nm[v] = 'bad'; yield g.snap(`${N(v)} is already on the path: back edge ${N(u)} → ${N(v)}. Cycle found!`, ''); return true; }
          g.em[k] = 'tree';
          if (!color[v] && (yield* go(v))) return true;
        }
        color[u] = 2; g.nm[u] = 'done'; path.pop();
        yield g.snap(`${N(u)} finished (black): no cycle through it. Pop its frame.`, '');
        return false;
      }
      for (let i = 0; i < GN.length; i++) if (!color[i] && (yield* go(i))) return;
      yield g.snap('No back edge anywhere: the graph has no cycle.', '');
    },
    *dsu() {
      const g = rec(GE.und, false), parent = GN.map((_, i) => i), rank = GN.map(() => 0);
      const find = (x) => (parent[x] === x ? x : (parent[x] = find(parent[x])));
      GN.forEach((_, i) => (g.lab[i] = 'p=' + N(i)));
      yield g.snap('Every node starts as its own set (its own parent).', '');
      for (let k = 0; k < GE.und.length; k++) {
        const [a, b] = GE.und[k]; g.em[k] = 'cmp';
        const ra = find(a), rb = find(b);
        GN.forEach((_, i) => (g.lab[i] = 'p=' + N(parent[i])));
        yield g.snap(`Edge ${N(a)}-${N(b)}: find(${N(a)}) = ${N(ra)}, find(${N(b)}) = ${N(rb)}.`, '');
        if (ra === rb) { g.em[k] = 'bad'; yield g.snap(`Same root ${N(ra)}: already connected, so this edge closes a cycle.`, ''); continue; }
        let [hi, lo] = rank[ra] >= rank[rb] ? [ra, rb] : [rb, ra];
        parent[lo] = hi; if (rank[ra] === rank[rb]) rank[hi]++;
        g.em[k] = 'tree'; GN.forEach((_, i) => (g.lab[i] = 'p=' + N(parent[i])));
        yield g.snap(`Union: attach root ${N(lo)} under ${N(hi)} (union by rank).`, '');
      }
      GN.forEach((_, i) => { find(i); g.lab[i] = 'p=' + N(parent[i]); g.nm[i] = 'done'; });
      yield g.snap('One set left: everything is connected. Red edges were the cycle-closing ones.', '');
    },
    *kruskal(w) {
      const g = rec(GE.und, false, w), parent = GN.map((_, i) => i);
      const find = (x) => (parent[x] === x ? x : (parent[x] = find(parent[x])));
      const order = GE.und.map((e, k) => k).sort((a, b) => w[a] - w[b]);
      const list = () => 'Sorted: ' + order.map((k) => `${N(GE.und[k][0])}${N(GE.und[k][1])}=${w[k]}`).join(', ');
      yield g.snap('Sort all edges by weight, cheapest first.', list());
      let total = 0, used = 0;
      for (const k of order) {
        const [a, b] = GE.und[k]; g.em[k] = 'cmp';
        yield g.snap(`Next cheapest: ${N(a)}-${N(b)} (${w[k]}).`, `MST weight so far: ${total}`);
        const ra = find(a), rb = find(b);
        if (ra === rb) { g.em[k] = 'bad'; yield g.snap(`${N(a)} and ${N(b)} are already connected: skip it, it would make a cycle.`, `MST weight so far: ${total}`); continue; }
        parent[ra] = rb; total += w[k]; used++; g.em[k] = 'tree'; g.nm[a] = g.nm[b] = 'done';
        yield g.snap(`Take it.`, `MST weight so far: ${total}`);
        if (used === GN.length - 1) break;
      }
      yield g.snap(`Done: ${GN.length - 1} edges, total weight ${total}.`, '');
    },
    *prim(w) {
      const g = rec(GE.und, false, w), inTree = new Set([0]);
      g.nm[0] = 'done';
      yield g.snap('Start the tree at A.', 'MST weight so far: 0');
      let total = 0;
      while (inTree.size < GN.length) {
        let best = null;
        GE.und.forEach(([a, b], k) => {
          if (inTree.has(a) !== inTree.has(b)) { if (g.em[k] !== 'tree') g.em[k] = 'cmp'; if (best == null || w[k] < w[best]) best = k; }
          else if (g.em[k] === 'cmp') delete g.em[k];
        });
        yield g.snap('Blue edges cross from the tree to the rest. Pick the cheapest.', `MST weight so far: ${total}`);
        const [a, b] = GE.und[best], v = inTree.has(a) ? b : a;
        inTree.add(v); total += w[best]; g.em[best] = 'tree'; g.nm[v] = 'done';
        GE.und.forEach((_, k) => { if (g.em[k] === 'cmp') delete g.em[k]; });
        yield g.snap(`Add ${N(v)} via ${N(a)}-${N(b)} (${w[best]}).`, `MST weight so far: ${total}`);
      }
      yield g.snap(`Done: total weight ${total}.`, '');
    },
    *bellman(w) {
      const g = rec(BF_EDGES, true, w), dist = GN.map(() => Infinity), via = GN.map(() => null);
      dist[0] = 0; GN.forEach((_, i) => (g.lab[i] = i ? INF : '0'));
      yield g.snap('Distance to A is 0, everything else is ∞. Some edges are negative.', '');
      for (let pass = 1; pass < GN.length; pass++) {
        let changed = false;
        for (let k = 0; k < BF_EDGES.length; k++) {
          const [u, v] = BF_EDGES[k];
          if (dist[u] === Infinity) continue;
          const prev = g.em[k]; g.em[k] = 'cmp';
          if (dist[u] + w[k] < dist[v]) {
            if (via[v] != null && via[v] !== k) delete g.em[via[v]];
            dist[v] = dist[u] + w[k]; via[v] = k; g.lab[v] = String(dist[v]); changed = true;
            yield g.snap(`Pass ${pass}: ${N(u)} → ${N(v)} gives ${dist[v]}. Update.`, `Pass ${pass} of ${GN.length - 1}`);
            g.em[k] = 'tree';
          } else { yield g.snap(`Pass ${pass}: ${N(u)} → ${N(v)} doesn't improve ${N(v)}.`, `Pass ${pass} of ${GN.length - 1}`); g.em[k] = prev; if (!g.em[k]) delete g.em[k]; }
        }
        if (!changed) { yield g.snap(`Pass ${pass} changed nothing, so we can stop early.`, ''); break; }
      }
      GN.forEach((_, i) => (g.nm[i] = 'done'));
      yield g.snap('Done. One more pass that still improved something would mean a negative cycle.', '');
    },
    *bipartite() {
      const g = rec(GE.bip, false), color = GN.map(() => -1), q = [0];
      const snap0 = g.snap;
      g.snap = (note, info, hiNode) => {
        g.ds = [{ kind: 'queue', t: 'Queue', v: q.map(N), st: q.map(() => 'q') }];
        g.table([['colour', ...color.map((c) => (c < 0 ? '' : c ? 'orange' : 'blue'))]], { done: () => false, hi: hiNode == null ? [] : [[0, hiNode]] });
        return snap0(note, '');
      };
      color[0] = 0; g.nm[0] = 'c0';
      yield g.snap('Colour A blue and put it in the queue. Every neighbour must get the other colour.', '', 0);
      while (q.length) {
        const u = q.shift();
        for (const [v, k] of g.adj[u]) {
          g.em[k] = 'cmp';
          if (color[v] === -1) { color[v] = 1 - color[u]; g.nm[v] = 'c' + color[v]; q.push(v); g.em[k] = 'tree'; yield g.snap(`${N(v)} gets the opposite colour of ${N(u)} and joins the queue.`, '', v); }
          else if (color[v] === color[u]) { g.em[k] = 'bad'; yield g.snap(`${N(u)} and ${N(v)} have the same colour: not bipartite.`, ''); return; }
          else { g.em[k] = 'tree'; yield g.snap(`${N(u)}-${N(v)} already has different colours. Fine.`); }
        }
      }
      yield g.snap('Every edge joins two different colours: the graph is bipartite.', '');
    },
  });

  /* ---------------- more graph visualizers: every algorithm in the Graphs chapter ---------------- */
  const eIdx = (edges, a, b) => edges.findIndex(([u, v]) => (u === a && v === b) || (u === b && v === a));
  const clr = (o) => Object.keys(o).forEach((k) => delete o[k]);
  const setOf = (mask, N, n) => '{' + Array.from({ length: n }, (_, i) => i).filter((i) => mask >> i & 1).map(N).join(',') + '}';

  /* grids: rows of space-separated values; base(value) gives the cell's look (land, water, wall...) */
  const D4 = [[-1, 0], [1, 0], [0, -1], [0, 1]];
  const D8 = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
  const RC = (r, c) => `(${r},${c})`;
  function gridRec(rows, base) {
    const v = rows.map((r) => r.split(' ')), R = v.length, C = v[0].length;
    const st = v.map((r) => r.map(() => '')), lab = v.map((r) => r.map(() => ''));
    const g = { v, st, lab, R, C, ds: null, in: (r, c) => r >= 0 && c >= 0 && r < R && c < C };
    g.snap = (note, info = '') => ({
      grid: { v: v.map((r) => r.slice()), c: v.map((r, i) => r.map((x, j) => `${base(x)} ${st[i][j]}`.trim())), lab: lab.map((r) => r.slice()) },
      note, info, ds: g.ds ? JSON.parse(JSON.stringify(g.ds)) : null,
    });
    return g;
  }

  const TERMS_W = [4, 2, 1, 5, 8, 2, 6, 3, 1];
  const DAG_W = [3, 1, 4, 2, 6, 1, 5, 2];
  const KS_E = [[0, 1], [1, 2], [2, 4], [0, 3], [3, 4], [1, 4]], KS_W = [1, 1, 1, 4, 1, 6];
  const KS_NODES = [['A', 80, 150], ['B', 240, 62], ['C', 420, 62], ['D', 240, 240], ['E', 560, 150]];
  const FW_E = [[0, 1], [0, 2], [2, 1], [1, 3], [2, 3]], FW_W = [4, 1, 2, 1, 5];
  const FW_NODES = [['A', 120, 150], ['B', 300, 62], ['C', 300, 240], ['D', 480, 150]];
  const BR_E = [[0, 1], [0, 2], [1, 2], [1, 3], [3, 4], [3, 5], [4, 5], [5, 6]];
  const SCC_E = [[0, 1], [1, 2], [2, 0], [2, 3], [3, 4], [4, 5], [5, 3], [5, 6]];
  const EU_E = [[0, 1], [1, 3], [3, 5], [5, 4], [4, 2], [2, 0], [1, 2], [3, 4], [1, 4]];
  const WL_NODES = [['hit', 60, 150], ['hot', 185, 150], ['dot', 320, 62], ['lot', 320, 240], ['dog', 460, 62], ['log', 460, 240], ['cog', 585, 150]];
  const STAR_NODES = [['A', 300, 150], ['B', 140, 62], ['C', 140, 240], ['D', 470, 150]];
  const ISLANDS = ['1 1 0 0 0 1', '1 0 0 1 1 0', '0 0 1 1 0 0', '0 0 0 0 0 1', '1 1 0 0 1 1'];
  const land = (x) => (x === '1' ? 'land' : 'water');

  function* islands(mode) {
    const g = gridRec(ISLANDS, land), seen = g.v.map((r) => r.map(() => false));
    let count = 0;
    const EMPTY = () => [{ kind: mode === 'dfs' ? 'stack' : 'queue', t: mode === 'dfs' ? 'Call stack' : 'Queue', v: [], st: [] }];
    g.ds = EMPTY();
    yield g.snap('1 is land, 0 is water. An island is land joined up, down, left or right. Scan every cell; each unvisited land cell starts a new island.', 'Islands: 0');
    for (let r = 0; r < g.R; r++) for (let c = 0; c < g.C; c++) {
      if (g.v[r][c] !== '1' || seen[r][c]) continue;
      count++;
      const cells = [];
      if (mode === 'dfs') {
        const stack = [];
        const P = () => (g.ds = [{ kind: 'stack', t: 'Call stack', v: stack.map(([a, b]) => `dfs${RC(a, b)}`), st: stack.map((_, i) => (i === stack.length - 1 ? 'cur' : 'path')) }]);
        function* go(a, b) {
          seen[a][b] = true; cells.push([a, b]); stack.push([a, b]);
          if (stack.length > 1) { const [pa, pb] = stack[stack.length - 2]; g.st[pa][pb] = 'path'; }
          g.st[a][b] = 'cur'; g.lab[a][b] = '#' + count; P();
          yield g.snap(cells.length === 1 ? `Scan finds unvisited land at ${RC(a, b)}: island #${count}. DFS from here and mark everything it reaches.` : `Visit ${RC(a, b)}, mark it, then go deeper: up, down, left, right.`, `Islands: ${count}`);
          for (const [dr, dc] of D4) {
            const x = a + dr, y = b + dc;
            if (g.in(x, y) && g.v[x][y] === '1' && !seen[x][y]) { yield* go(x, y); g.st[a][b] = 'cur'; }
          }
          g.st[a][b] = 'done'; stack.pop(); P();
          if (stack.length) { const [pa, pb] = stack[stack.length - 1]; g.st[pa][pb] = 'cur'; }
        }
        yield* go(r, c);
      } else {
        const q = [[r, c]]; seen[r][c] = true; g.st[r][c] = 'q'; g.lab[r][c] = '#' + count;
        const P = () => (g.ds = [{ kind: 'queue', t: 'Queue', v: q.map(([a, b]) => RC(a, b)), st: q.map(() => 'q') }]); P();
        yield g.snap(`Scan finds unvisited land at ${RC(r, c)}: island #${count}. Queue it and mark it visited.`, `Islands: ${count}`);
        while (q.length) {
          const [a, b] = q.shift(); cells.push([a, b]); g.st[a][b] = 'cur';
          const added = [];
          for (const [dr, dc] of D4) {
            const x = a + dr, y = b + dc;
            if (g.in(x, y) && g.v[x][y] === '1' && !seen[x][y]) { seen[x][y] = true; q.push([x, y]); g.st[x][y] = 'q'; g.lab[x][y] = '#' + count; added.push(RC(x, y)); }
          }
          P();
          yield g.snap(`Take ${RC(a, b)} from the queue. ${added.length ? `Land next to it: ${added.join(' ')}. Mark and queue them.` : 'No new land next to it.'}`, `Islands: ${count}`);
          g.st[a][b] = 'done';
        }
      }
      g.ds = EMPTY();
      yield g.snap(`Island #${count} is fully marked (${cells.length} cell${cells.length > 1 ? 's' : ''}). Keep scanning.`, `Islands: ${count}`);
    }
    yield g.snap(`Done: ${count} islands. Every cell is visited at most once, so it is O(rows × cols).`, `Islands: ${count}`);
  }

  Object.assign(V, {
    *graphTerms() {
      const g = rec(GE.und, false), N = g.N, und = GE.und;
      const reset = () => { clr(g.nm); clr(g.em); clr(g.lab); g.w = null; g.edges = und; g.directed = false; };
      reset();
      yield g.snap('A graph is a set of nodes (also called vertices) joined by edges. This one has 7 nodes and 9 edges.', 'V = 7, E = 9');
      const nb = g.adj[3].map(([v]) => v);
      g.nm[3] = 'cur'; g.adj[3].forEach(([v, k]) => { g.nm[v] = 'q'; g.em[k] = 'cmp'; });
      yield g.snap(`Neighbours of D: ${nb.map(N).join(', ')}. The degree of D is ${nb.length}: the number of edges touching it.`, 'Sum of all degrees = 2 × E = 18');
      reset();
      [0, 1, 3, 5, 6].forEach((i) => (g.nm[i] = 'path')); [[0, 1], [1, 3], [3, 5], [5, 6]].forEach(([a, b]) => (g.em[eIdx(und, a, b)] = 'tree'));
      yield g.snap('A path: a walk from node to node along edges, here A → B → D → F → G. Its length is 4 edges.', '');
      reset();
      [1, 3, 4, 2].forEach((i) => (g.nm[i] = 'path')); [[1, 3], [3, 4], [4, 2], [2, 1]].forEach(([a, b]) => (g.em[eIdx(und, a, b)] = 'bad'));
      yield g.snap('A cycle: a path that comes back to where it started without reusing an edge. B → D → E → C → B.', 'A graph with no cycles is acyclic');
      reset();
      GN.forEach((_, i) => (g.nm[i] = 'done'));
      yield g.snap('Connected: every node can reach every other node.', '');
      reset();
      g.edges = und.filter(([a, b]) => !(a === 1 && b === 3) && !(a === 2 && b === 4));
      [0, 1, 2].forEach((i) => (g.nm[i] = 'c0')); [3, 4, 5, 6].forEach((i) => (g.nm[i] = 'c1'));
      yield g.snap('Remove B-D and C-E and the graph falls into 2 connected components: {A, B, C} and {D, E, F, G}.', 'Counting components = run DFS/BFS from every unvisited node');
      reset();
      g.edges = [[0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [5, 6]];
      GN.forEach((_, i) => (g.nm[i] = 'done')); g.edges.forEach((_, k) => (g.em[k] = 'tree'));
      yield g.snap('A tree: connected with no cycles. It always has exactly n − 1 edges (here 6).', '');
      reset();
      g.w = TERMS_W;
      yield g.snap('Weighted: every edge carries a cost (distance, time, price). Shortest path now means cheapest total, not fewest edges.', '');
      reset();
      g.edges = GE.dag; g.directed = true;
      const indeg = GN.map(() => 0), outdeg = GN.map(() => 0);
      GE.dag.forEach(([a, b]) => { outdeg[a]++; indeg[b]++; });
      GN.forEach((_, i) => (g.lab[i] = `${indeg[i]}/${outdeg[i]}`));
      yield g.snap('Directed: each edge has a direction. A → B lets you go from A to B, not back. Each node has an in-degree (edges coming in) and an out-degree (edges going out).', 'Label = in-degree / out-degree');
      yield g.snap('This directed graph has no cycle: it is a DAG (directed acyclic graph), the input for topological sort.', 'Dependencies, build steps and course prerequisites are DAGs');
    },
    *graphRep() {
      const g = rec(GE.und, false), N = g.N, n = GN.length, m = GN.map(() => GN.map(() => 0)), list = GN.map(() => []);
      const T = (hi = {}) => {
        g.tbl = { head: ['', ...GN.map((x) => x[0])], rows: GN.map((x, i) => [x[0], ...m[i].map(String)]), hi };
        g.ds = list.map((l, i) => ({ t: N(i) + ' →', v: l.map(N) }));
      };
      T();
      yield g.snap('Three ways to store a graph. Edge list: just the pairs. Adjacency matrix: an n × n grid. Adjacency list: each node keeps its neighbours.', 'Edge list: ' + GE.und.map(([a, b]) => N(a) + N(b)).join(' '));
      for (let k = 0; k < GE.und.length; k++) {
        const [a, b] = GE.und[k];
        m[a][b] = m[b][a] = 1; list[a].push(b); list[b].push(a);
        clr(g.em); g.em[k] = 'cmp'; clr(g.nm); g.nm[a] = g.nm[b] = 'cur';
        T({ [`${a},${b + 1}`]: 'hi', [`${b},${a + 1}`]: 'hi' });
        yield g.snap(`Edge ${N(a)}-${N(b)}: set matrix[${N(a)}][${N(b)}] and matrix[${N(b)}][${N(a)}] to 1, and add each to the other's list.`, 'Undirected: every edge is stored twice');
      }
      clr(g.em); clr(g.nm); T();
      yield g.snap(`Matrix: ${n * n} cells, O(V²) space, but "is there an edge?" is O(1). List: only ${2 * GE.und.length} entries, O(V + E) space, and looping over neighbours is fast.`, 'Interviews almost always use the adjacency list');
    },
    // the same three structures for a directed graph: each edge is stored once, so the matrix is no longer symmetric
    *graphRepDir() {
      const E = GE.dag, g = rec(E, true), N = g.N, m = GN.map(() => GN.map(() => 0)), list = GN.map(() => []), indeg = GN.map(() => 0);
      const T = (hi = {}) => {
        g.tbl = { head: ['', ...GN.map((x) => x[0])], rows: GN.map((x, i) => [x[0], ...m[i].map(String)]), hi };
        g.ds = list.map((l, i) => ({ t: N(i) + ' →', v: l.map(N) }));
      };
      T();
      yield g.snap('A directed graph: A → B means you can go from A to B, not back. Store it the same three ways, but each edge only once.', 'Edge list: ' + E.map(([a, b]) => N(a) + '→' + N(b)).join(' '));
      for (let k = 0; k < E.length; k++) {
        const [a, b] = E[k];
        m[a][b] = 1; list[a].push(b); indeg[b]++;
        clr(g.em); g.em[k] = 'cmp'; clr(g.nm); g.nm[a] = 'cur'; g.nm[b] = 'q';
        T({ [`${a},${b + 1}`]: 'hi' });
        yield g.snap(`Edge ${N(a)} → ${N(b)}: set only matrix[${N(a)}][${N(b)}] = 1, and add ${N(b)} to ${N(a)}'s list. ${N(b)} does not get ${N(a)}.`, 'Directed: every edge is stored once');
      }
      clr(g.em); clr(g.nm); T();
      yield g.snap(`Row = where you can go (out-edges), column = who points at you (in-edges). The matrix is not mirrored, and the lists hold ${E.length} entries, not ${2 * E.length}.`, 'Out-degree = 1s in a row · in-degree = 1s in a column');
      GN.forEach((_, i) => (g.lab[i] = `${indeg[i]}/${list[i].length}`));
      yield g.snap('In-degree comes for free while you build: indeg[b]++ for every edge a → b. Topological sort, cycle checks and "find the town judge" all start from it.', 'Label = in-degree / out-degree');
    },
    // weighted edges: the matrix holds the cost, and each list entry is a (neighbour, cost) pair
    *graphRepW() {
      const E = GE.und, W = TERMS_W, g = rec(E, false, W), N = g.N, m = GN.map(() => GN.map(() => '·')), list = GN.map(() => []);
      const T = (hi = {}) => {
        g.tbl = { head: ['', ...GN.map((x) => x[0])], rows: GN.map((x, i) => [x[0], ...m[i].map(String)]), hi };
        g.ds = list.map((l, i) => ({ t: N(i) + ' →', v: l.map(([v, c]) => `${N(v)}:${c}`) }));
      };
      T();
      yield g.snap('A weighted graph: every edge has a cost. Dijkstra, Prim, Kruskal and Bellman-Ford all read the graph in this form.', 'Edge list: ' + E.map(([a, b], k) => `${N(a)}${N(b)}=${W[k]}`).join(' '));
      for (let k = 0; k < E.length; k++) {
        const [a, b] = E[k];
        m[a][b] = m[b][a] = W[k]; list[a].push([b, W[k]]); list[b].push([a, W[k]]);
        clr(g.em); g.em[k] = 'cmp'; clr(g.nm); g.nm[a] = g.nm[b] = 'cur';
        T({ [`${a},${b + 1}`]: 'hi', [`${b},${a + 1}`]: 'hi' });
        yield g.snap(`Edge ${N(a)}-${N(b)} costs ${W[k]}: the matrix stores ${W[k]} in both cells, and each list gets the pair (neighbour, ${W[k]}).`, 'Undirected and weighted: the cost goes in both directions');
      }
      clr(g.em); clr(g.nm); T();
      yield g.snap('"·" means no edge. Use infinity (or null), never 0: a 0 would look like a free edge. In Java the list is List<int[]> with {neighbour, cost}; in Python a list of (neighbour, cost) tuples.', 'Weighted adjacency list: node → [(neighbour, cost)]');
    },
    *bfs() {
      const g = rec(GE.und, false), N = g.N, seen = GN.map(() => false), dist = GN.map(() => null), par = GN.map(() => null), q = [0];
      // the queue as a row of boxes (front on the left) and a table of what BFS knows about each node
      const T = ({ out = null, inn = false, hi = {} } = {}) => {
        g.ds = [{ kind: 'queue', t: 'Queue', v: q.map(N), st: q.map((x) => g.nm[x] || 'q'), out, in: inn ? q.length - 1 : -1 }];
        g.tbl = { head: ['', ...GN.map((x) => x[0])], rows: [['visited', ...seen.map((x) => (x ? '✓' : ''))], ['dist', ...dist.map((d) => (d == null ? '–' : d))], ['parent', ...par.map((p) => (p == null ? '–' : N(p)))]],
          hi: { ...Object.fromEntries(seen.map((x, i) => [`0,${i + 1}`, x ? 'ok' : ''])), ...hi } };
      };
      seen[0] = true; dist[0] = 0; g.nm[0] = 'q'; g.lab[0] = 'd=0'; T({ inn: true, hi: { '0,1': 'hi', '1,1': 'hi' } });
      yield g.snap('Start at A: mark it visited, distance 0, and put it in the queue.');
      while (q.length) {
        const u = q.shift(); g.nm[u] = 'cur'; T({ out: N(u) });
        yield g.snap(`Take ${N(u)} out of the front of the queue and look at its neighbours.`);
        for (const [v, k] of g.adj[u]) {
          if (seen[v]) { T({ out: N(u) }); continue; }
          seen[v] = true; dist[v] = dist[u] + 1; par[v] = u; q.push(v); g.nm[v] = 'q'; g.em[k] = 'tree'; g.lab[v] = 'd=' + dist[v];
          T({ out: N(u), inn: true, hi: { [`0,${v + 1}`]: 'hi', [`1,${v + 1}`]: 'hi', [`2,${v + 1}`]: 'hi' } });
          yield g.snap(`${N(v)} is new: mark it visited now (not when it leaves the queue), dist ${dist[v]} = ${N(u)}'s + 1, parent ${N(u)}, and add it to the back.`);
        }
        g.nm[u] = 'done';
      }
      T();
      yield g.snap('The queue is empty: done. Green edges form the BFS tree; dist = fewest hops from A, and parent lets you rebuild any path.');
    },
    *dfs() {
      const g = rec(GE.und, false), N = g.N, seen = GN.map(() => false), par = GN.map(() => null), order = GN.map(() => null), path = [];
      let n = 0;
      // the call stack as a pile of frames (top = the call running now) and what DFS knows about each node
      const S = ({ out = null, inn = false, hi = {} } = {}) => {
        g.ds = [{ kind: 'stack', t: 'Call stack', v: path.map((u) => `dfs(${N(u)})`), st: path.map((u, i) => (i === path.length - 1 ? 'cur' : 'path')), out, in: inn ? path.length - 1 : -1 }];
        g.tbl = { head: ['', ...GN.map((x) => x[0])], rows: [['visited', ...seen.map((x) => (x ? '✓' : ''))], ['order', ...order.map((x) => (x == null ? '–' : x))], ['parent', ...par.map((p) => (p == null ? '–' : N(p)))]],
          hi: { ...Object.fromEntries(seen.map((x, i) => [`0,${i + 1}`, x ? 'ok' : ''])), ...hi } };
      };
      function* go(u, via, from) {
        seen[u] = true; order[u] = ++n; par[u] = from; path.push(u); g.nm[u] = 'path'; if (via != null) g.em[via] = 'tree';
        S({ inn: true, hi: { [`0,${u + 1}`]: 'hi', [`1,${u + 1}`]: 'hi', [`2,${u + 1}`]: 'hi' } });
        yield g.snap(`Call dfs(${N(u)}): mark ${N(u)} visited (number ${n} in DFS order) and push its frame. Then go deeper into its first unvisited neighbour.`);
        for (const [v, k] of g.adj[u]) {
          if (seen[v]) continue;
          yield* go(v, k, u);
          g.nm[u] = 'cur'; S({ out: `dfs(${N(v)})` });
          yield g.snap(`dfs(${N(v)}) returned, so we're back in dfs(${N(u)}): try its next neighbour.`);
          g.nm[u] = 'path';
        }
        g.nm[u] = 'done'; path.pop(); S({ out: `dfs(${N(u)})` });
        yield g.snap(`${N(u)} has no unvisited neighbours left: dfs(${N(u)}) returns and its frame is popped.`);
      }
      yield* go(0, null, null);
      yield g.snap('The stack is empty: done. Green edges form the DFS tree, and "order" is the order DFS reached each node.');
    },
    // the same walk without recursion: an explicit stack of nodes still to visit
    *dfsIter() {
      const g = rec(GE.und, false), N = g.N, seen = GN.map(() => false), par = GN.map(() => null), st = [[0, null, null]];
      const S = ({ out = null, inn = 0, hi = {} } = {}) => {
        g.ds = [{ kind: 'stack', t: 'Stack', v: st.map(([u]) => N(u)), st: st.map(([u]) => (seen[u] ? 'done' : 'q')), out, in: inn ? st.length - inn : -1, many: inn }];
        g.tbl = { head: ['', ...GN.map((x) => x[0])], rows: [['visited', ...seen.map((x) => (x ? '✓' : ''))], ['parent', ...par.map((p) => (p == null ? '–' : N(p)))]],
          hi: { ...Object.fromEntries(seen.map((x, i) => [`0,${i + 1}`, x ? 'ok' : ''])), ...hi } };
      };
      g.nm[0] = 'q'; S({ inn: 1 });
      yield g.snap('Push the start node A. The stack holds nodes we still have to visit; the top is always the next one.');
      while (st.length) {
        const [u, via, from] = st.pop();
        if (seen[u]) { S({ out: N(u) }); yield g.snap(`Pop ${N(u)}: already visited (it was pushed twice), so skip it.`); continue; }
        seen[u] = true; par[u] = from; g.nm[u] = 'cur'; if (via != null) g.em[via] = 'tree';
        S({ out: N(u), hi: { [`0,${u + 1}`]: 'hi', [`1,${u + 1}`]: 'hi' } });
        yield g.snap(`Pop ${N(u)} from the top and mark it visited${from != null ? ` (reached from ${N(from)})` : ''}.`);
        const next = g.adj[u].filter(([v]) => !seen[v]);
        for (const [v, k] of [...next].reverse()) { st.push([v, k, u]); if (!g.nm[v]) g.nm[v] = 'q'; }
        g.nm[u] = 'done';
        S({ inn: next.length });
        yield g.snap(next.length ? `Push its unvisited neighbours ${next.map(([v]) => N(v)).join(', ')} in reverse, so ${N(next[0][0])} ends up on top and is visited next, the same order recursion would take.` : `${N(u)} has no unvisited neighbours: nothing to push.`);
      }
      S();
      yield g.snap('The stack is empty: done. A node can sit on the stack twice; checking "visited" when you pop it keeps the walk correct.');
    },
    *bfsPath() {
      const g = rec(GE.und, false), N = g.N, dist = GN.map(() => null), par = GN.map(() => null), q = [0];
      dist[0] = 0;
      const T = (hi = {}) => {
        g.tbl = { head: ['', ...GN.map((x) => x[0])], rows: [['dist', ...dist.map((d) => (d == null ? '–' : d))], ['parent', ...par.map((p) => (p == null ? '–' : N(p)))]], hi };
        g.ds = [{ kind: 'queue', t: 'Queue', v: q.map(N), st: q.map((x) => g.nm[x] || 'q') }];
      };
      g.nm[0] = 'q'; g.lab[0] = 'd=0'; T();
      yield g.snap('Goal: fewest hops from A to G. Run BFS from A and also store each node\'s parent: the node we first reached it from.');
      while (q.length) {
        const u = q.shift(); g.nm[u] = 'cur'; T();
        yield g.snap(`Take ${N(u)} from the queue.`);
        for (const [v, k] of g.adj[u]) {
          if (dist[v] != null) continue;
          dist[v] = dist[u] + 1; par[v] = u; q.push(v); g.nm[v] = 'q'; g.em[k] = 'tree'; g.lab[v] = 'd=' + dist[v];
          T({ [`0,${v + 1}`]: 'hi', [`1,${v + 1}`]: 'hi' });
          yield g.snap(`${N(v)}: dist ${dist[v]}, parent ${N(u)}.`);
        }
        g.nm[u] = 'done';
      }
      clr(g.nm); clr(g.em); T();
      let v = 6; const back = [v]; g.nm[v] = 'path';
      yield g.snap('BFS is done. Now rebuild the path: start at G and follow the parent row backwards.');
      while (par[v] != null) {
        const p = par[v]; g.em[eIdx(GE.und, p, v)] = 'tree'; g.nm[p] = 'path'; back.push(p);
        T({ [`1,${v + 1}`]: 'hi' });
        yield g.snap(`parent[${N(v)}] = ${N(p)}.`, 'Backwards: ' + back.map(N).join(' ← '));
        v = p;
      }
      back.reverse(); T();
      yield g.snap(`Reverse it: ${back.map(N).join(' → ')}, ${back.length - 1} hops. In an unweighted graph BFS order guarantees this is the shortest.`);
    },
    *gridIslands() { yield* islands('dfs'); },
    *gridIslandsBfs() { yield* islands('bfs'); },
    *gridBoundary() {
      const g = gridRec(['X X X X X', 'X O O X O', 'X X O X O', 'X O X X X', 'X O X X X'], (x) => (x === 'X' ? 'wall' : 'open'));
      const safe = g.v.map((r) => r.map(() => false));
      g.ds = [{ kind: 'stack', t: 'Stack', v: [], st: [] }];
      yield g.snap('Surrounded Regions: flip every O that is fully surrounded by X. Trick: instead of finding the trapped ones, find the O\'s that can reach the border. Those are safe.', '');
      const border = [];
      for (let r = 0; r < g.R; r++) for (let c = 0; c < g.C; c++) if (r === 0 || c === 0 || r === g.R - 1 || c === g.C - 1) border.push([r, c]);
      border.forEach(([r, c]) => { if (!safe[r][c]) g.st[r][c] = 'q'; });
      yield g.snap('Step 1: walk the border cells. Any O on the border starts a DFS.', '');
      border.forEach(([r, c]) => { if (!safe[r][c]) g.st[r][c] = ''; });
      for (const [r, c] of border) {
        if (g.v[r][c] !== 'O' || safe[r][c]) continue;
        const stack = [[r, c]]; safe[r][c] = true;
        while (stack.length) {
          const [a, b] = stack.pop(); g.st[a][b] = 'cur'; g.lab[a][b] = 'safe';
          g.ds = [{ kind: 'stack', t: 'Stack', v: stack.map(([x, y]) => RC(x, y)), st: stack.map(() => 'q'), out: RC(a, b) }];
          yield g.snap(`${RC(a, b)} is an O connected to the border: mark it safe.`, `DFS started at border cell ${RC(r, c)}`);
          g.st[a][b] = 'done';
          for (const [dr, dc] of D4) { const x = a + dr, y = b + dc; if (g.in(x, y) && g.v[x][y] === 'O' && !safe[x][y]) { safe[x][y] = true; stack.push([x, y]); } }
        }
      }
      g.ds = [{ kind: 'stack', t: 'Stack', v: [], st: [] }];
      yield g.snap('Step 2: scan the inside. An O that is not marked safe cannot reach the border, so it is surrounded.', '');
      for (let r = 1; r < g.R - 1; r++) for (let c = 1; c < g.C - 1; c++) {
        if (g.v[r][c] !== 'O' || safe[r][c]) continue;
        g.st[r][c] = 'bad';
        yield g.snap(`${RC(r, c)} is O but not safe: it is captured. Flip it to X.`, '');
        g.v[r][c] = 'X'; g.st[r][c] = '';
      }
      yield g.snap('Done. Only O\'s with a route to the edge survive. Each cell is touched a constant number of times: O(rows × cols).', '');
    },
    *gridMulti() {
      const g = gridRec(['2 1 1 0 1', '1 1 0 1 1', '0 1 1 1 0', '0 0 1 2 1'], (x) => ({ 2: 'rot', 1: 'fresh', 0: 'empty' }[x]));
      const q = [];
      const P = () => (g.ds = [{ kind: 'queue', t: 'Queue (cell · minute)', v: q.map(([a, b, t]) => `${RC(a, b)} ·${t}`), st: q.map(() => 'q') }]);
      let fresh = 0;
      for (let r = 0; r < g.R; r++) for (let c = 0; c < g.C; c++) { if (g.v[r][c] === '2') { q.push([r, c, 0]); g.lab[r][c] = '0'; g.st[r][c] = 'q'; } if (g.v[r][c] === '1') fresh++; }
      P();
      yield g.snap('Rotting Oranges: 2 = rotten, 1 = fresh, 0 = empty. Each minute, rot spreads to fresh neighbours. Put EVERY rotten orange in the queue at once: they all start spreading at minute 0.', `Fresh left: ${fresh}`);
      let last = 0;
      while (q.length) {
        const [a, b, t] = q.shift(); g.st[a][b] = 'cur';
        const hit = [];
        for (const [dr, dc] of D4) {
          const x = a + dr, y = b + dc;
          if (g.in(x, y) && g.v[x][y] === '1') { g.v[x][y] = '2'; fresh--; q.push([x, y, t + 1]); g.lab[x][y] = String(t + 1); g.st[x][y] = 'q'; hit.push(RC(x, y)); last = t + 1; }
        }
        P();
        yield g.snap(`Minute ${t}: ${RC(a, b)} rots ${hit.length ? hit.join(' ') + ` (they turn rotten at minute ${t + 1})` : 'nothing new'}.`, `Fresh left: ${fresh}`);
        g.st[a][b] = 'done';
      }
      P();
      yield g.snap(fresh ? `Some fresh oranges can never be reached: answer -1.` : `No fresh oranges left. Answer: ${last} minutes, the largest minute label.`, 'Multi-source BFS = one BFS with many starting points');
    },
    *gridPath() {
      const g = gridRec(['0 0 0 1 0', '1 1 0 1 0', '0 0 0 0 1', '0 1 1 0 0', '0 0 0 1 0'], (x) => (x === '1' ? 'wall' : 'open'));
      const dist = g.v.map((r) => r.map(() => 0)), par = g.v.map((r) => r.map(() => null)), q = [[0, 0]];
      const P = () => (g.ds = [{ kind: 'queue', t: 'Queue', v: q.map(([a, b]) => RC(a, b)), st: q.map(() => 'q') }]);
      dist[0][0] = 1; g.lab[0][0] = '1'; g.st[0][0] = 'q'; P();
      yield g.snap('Shortest Path in a Binary Matrix: walk on 0s from top-left to bottom-right, moving in 8 directions (diagonals too). Length counts cells. BFS from (0,0).', '');
      while (q.length) {
        const [a, b] = q.shift(); g.st[a][b] = 'cur';
        if (a === g.R - 1 && b === g.C - 1) { P(); yield g.snap(`Reached the bottom-right corner with length ${dist[a][b]}. BFS reaches it first by the shortest route, so stop.`, ''); break; }
        const add = [];
        for (const [dr, dc] of D8) {
          const x = a + dr, y = b + dc;
          if (g.in(x, y) && g.v[x][y] === '0' && !dist[x][y]) { dist[x][y] = dist[a][b] + 1; par[x][y] = [a, b]; g.lab[x][y] = String(dist[x][y]); g.st[x][y] = 'q'; q.push([x, y]); add.push(RC(x, y)); }
        }
        P();
        yield g.snap(`Take ${RC(a, b)} (length ${dist[a][b]}). ${add.length ? 'Open neighbours, including diagonals: ' + add.join(' ') + '.' : 'No new open neighbours.'}`, '');
        g.st[a][b] = 'done';
      }
      for (let r = 0; r < g.R; r++) for (let c = 0; c < g.C; c++) g.st[r][c] = '';
      let cur = [g.R - 1, g.C - 1]; const cells = [];
      while (cur) { cells.push(RC(...cur)); g.st[cur[0]][cur[1]] = 'path'; cur = par[cur[0]][cur[1]]; }
      g.ds = null;
      yield g.snap(`Follow the parents back: ${cells.reverse().join(' → ')}. ${cells.length} cells.`, 'Return -1 if the corner is never reached (or the start is blocked)');
    },
    *cycleUnd() {
      const g = rec(GE.und, false), N = g.N, seen = new Set(), stack = [], par = GN.map(() => null);
      const S = () => {
        g.ds = [{ kind: 'stack', t: 'Call stack', v: stack.map((u) => `dfs(${N(u)})`), st: stack.map((_, i) => (i === stack.length - 1 ? 'cur' : 'path')) }];
        g.table([['visited', ...GN.map((_, i) => (seen.has(i) ? '✓' : ''))], ['parent', ...par.map((x) => (x == null ? '–' : N(x)))]]);
      };
      function* go(u, parent) {
        seen.add(u); stack.push(u); par[u] = parent; g.nm[u] = 'path'; S();
        yield g.snap(`Visit ${N(u)}${parent != null ? ` (we came from ${N(parent)})` : ''}.`);
        for (const [v, k] of g.adj[u]) {
          if (v === parent) { g.em[k] = 'tree'; yield g.snap(`${N(u)} - ${N(v)} is the edge we just came along. Ignore the parent, it is not a cycle.`); continue; }
          if (seen.has(v)) { g.em[k] = 'bad'; g.nm[v] = 'bad'; g.nm[u] = 'bad'; yield g.snap(`${N(v)} is already visited and is not ${N(u)}'s parent: we found another way back. Cycle!`); return true; }
          g.em[k] = 'tree';
          if (yield* go(v, u)) return true;
        }
        g.nm[u] = 'done'; stack.pop(); S();
        return false;
      }
      for (let i = 0; i < GN.length; i++) if (!seen.has(i) && (yield* go(i, null))) {
        yield g.snap('Undirected rule: a visited neighbour that is not your parent means a cycle. (Union-Find works too: an edge whose ends already share a root closes a cycle.)', '');
        return;
      }
      yield g.snap('No cycle found.', '');
    },
    *topoDfs() {
      const g = rec(GE.dag, true), N = g.N, seen = new Set(), st = [];
      const S = () => {
        g.ds = [{ kind: 'stack', t: 'Finished stack', v: st.map(N), st: st.map(() => 'done') }];
        g.table([['visited', ...GN.map((_, i) => (seen.has(i) ? '✓' : ''))], ['finished', ...GN.map((_, i) => (st.includes(i) ? '✓' : ''))]], { done: (r, x) => x === '✓' });
      };
      function* go(u) {
        seen.add(u); g.nm[u] = 'path'; S();
        yield g.snap(`Visit ${N(u)}. Before ${N(u)} can be placed, everything it points to must finish first.`);
        for (const [v, k] of g.adj[u]) {
          if (seen.has(v)) { g.em[k] = 'cmp'; yield g.snap(`${N(u)} → ${N(v)}: ${N(v)} is already visited, nothing to do.`); g.em[k] = 'tree'; continue; }
          g.em[k] = 'tree';
          yield* go(v);
        }
        g.nm[u] = 'done'; st.push(u); S();
        yield g.snap(`${N(u)} is finished: push it. Everything that must come after ${N(u)} is already in the list.`);
      }
      for (let i = 0; i < GN.length; i++) if (!seen.has(i)) yield* go(i);
      const order = [...st].reverse();
      g.ds = [g.ds[0], { t: 'Reversed = topological order', v: order.map(N) }]; // keep the stack in place, add the answer under it
      yield g.snap(`Reverse the finish order: ${order.map(N).join(' → ')}. Every edge now points forward.`, 'Same answer type as Kahn\'s; Kahn\'s also detects cycles easily');
    },
    *dagPath() {
      const g = rec(GE.dag, true, DAG_W), N = g.N, order = [0, 1, 2, 3, 4, 5, 6], dist = GN.map(() => Infinity);
      dist[0] = 0; GN.forEach((_, i) => (g.lab[i] = i ? INF : '0'));
      const P = (i) => (g.ds = [{ t: 'Topological order', v: order.map(N), hi: i == null ? [] : [i] }]);
      P();
      yield g.snap('Shortest path in a DAG: get a topological order first, then relax each node\'s outgoing edges in that order. No heap needed, and negative weights are fine.', 'Order (from Kahn\'s): ' + order.map(N).join(' '));
      for (let i = 0; i < order.length; i++) {
        const u = order[i]; P(i); g.nm[u] = 'cur';
        yield g.snap(dist[u] === Infinity ? `${N(u)} is unreachable, skip it.` : `${N(u)} is next in order. Its distance ${dist[u]} is final: every edge into it has been relaxed already.`);
        for (const [v, k] of g.adj[u]) {
          if (dist[u] === Infinity) break;
          g.em[k] = 'cmp';
          const nd = dist[u] + DAG_W[k];
          if (nd < dist[v]) { dist[v] = nd; g.lab[v] = String(nd); yield g.snap(`${N(u)} → ${N(v)}: ${dist[u]} + ${DAG_W[k]} = ${nd}. Better, update ${N(v)}.`); g.em[k] = 'tree'; }
          else { yield g.snap(`${N(u)} → ${N(v)}: ${nd} is not better than ${dist[v]}.`); delete g.em[k]; }
        }
        g.nm[u] = 'done';
      }
      P();
      yield g.snap('Done in O(V + E). Labels are shortest distances from A. (Flip signs to get the longest path in a DAG.)');
    },
    *dijkstra(w) {
      const g = rec(GE.und, false, w), N = g.N, dist = GN.map(() => Infinity), via = GN.map(() => null), done = new Set(), pq = [[0, 0]];
      dist[0] = 0; GN.forEach((_, i) => (g.lab[i] = i ? INF : '0'));
      const P = () => {
        pq.sort((a, b) => a[0] - b[0] || a[1] - b[1]); g.ds = [{ kind: 'heap', t: 'Min-heap (distance, node)', v: pq.map(([d, u]) => `${d}·${N(u)}`), st: pq.map(() => 'q') }];
        g.table([['dist', ...dist.map((d) => (d === Infinity || d == null ? '∞' : String(d)))], ['settled', ...GN.map((_, i) => (g.nm[i] === 'done' ? '✓' : ''))]], { done: (r, x) => r === 1 && x === '✓' });
      };
      P();
      yield g.snap('Distance to A is 0, everything else is ∞. Push (0, A) into a min-heap.');
      while (pq.length) {
        P(); const [d, u] = pq.shift(); P();
        if (done.has(u)) { yield g.snap(`Pop (${d}, ${N(u)}). ${N(u)} was already settled at ${dist[u]}: this is an old, stale entry. Skip it.`); continue; }
        done.add(u); g.nm[u] = 'cur';
        yield g.snap(`Pop the smallest: (${d}, ${N(u)}). ${N(u)} is settled: with no negative edges, nothing can beat it later.`);
        for (const [v, k] of g.adj[u]) {
          if (done.has(v)) continue;
          const prev = g.em[k]; g.em[k] = 'cmp';
          const nd = dist[u] + w[k];
          if (nd < dist[v]) {
            if (via[v] != null) delete g.em[via[v]];
            dist[v] = nd; via[v] = k; g.lab[v] = String(nd); pq.push([nd, v]); P();
            yield g.snap(`${N(u)} → ${N(v)}: ${dist[u]} + ${w[k]} = ${nd}, shorter. Update ${N(v)} and push (${nd}, ${N(v)}).`);
          } else yield g.snap(`${N(u)} → ${N(v)}: ${dist[u]} + ${w[k]} = ${nd}, not shorter than ${dist[v]}.`);
          g.em[k] = via[v] === k ? 'tree' : prev; if (!g.em[k]) delete g.em[k];
        }
        g.nm[u] = 'done';
      }
      P();
      yield g.snap('Heap is empty. Labels are the shortest distances from A; green edges are the shortest-path tree. O((V + E) log V).');
    },
    *kStops() {
      const g = rec(KS_E, true, KS_W, { nodes: KS_NODES }), N = g.N, K = 1, best = KS_NODES.map(() => Infinity), pq = [[0, 0, 0]];
      const P = () => { pq.sort((a, b) => a[0] - b[0]); g.ds = [{ kind: 'heap', t: 'Min-heap (cost · city · flights)', v: pq.map(([c, u, e]) => `${c}·${N(u)}·${e}`), st: pq.map(() => 'q') }]; };
      P();
      yield g.snap(`Cheapest Flights Within K Stops: A to E with at most K = ${K} stop, so at most ${K + 1} flights. Plain Dijkstra would take A → B → C → E (cost 3), but that is 2 stops.`, 'Fix: keep the number of flights in the heap state');
      while (pq.length) {
        P(); const [c, u, e] = pq.shift(); P(); clr(g.nm); g.nm[u] = 'cur';
        if (u === 4) { g.nm[u] = 'done'; yield g.snap(`Pop (${c}, E, ${e}). E is the destination: the first time we pop it is the cheapest valid way. Answer: ${c}.`); return; }
        if (e >= best[u]) { yield g.snap(`Pop (${c}, ${N(u)}, ${e}). We already left ${N(u)} more cheaply with no more flights. Skip.`); continue; }
        best[u] = e;
        if (e === K + 1) { yield g.snap(`Pop (${c}, ${N(u)}, ${e}). ${N(u)} used all ${K + 1} flights: it cannot fly anywhere else.`); continue; }
        const pushed = [];
        for (const [v, k] of g.adj[u]) { pq.push([c + KS_W[k], v, e + 1]); g.em[k] = 'cmp'; pushed.push(`(${c + KS_W[k]}, ${N(v)}, ${e + 1})`); }
        P();
        yield g.snap(`Pop (${c}, ${N(u)}, ${e}). Fly out: push ${pushed.join(' ')}.`);
        g.adj[u].forEach(([, k]) => delete g.em[k]);
      }
      yield g.snap('Heap empty: no route within K stops. Answer -1.');
    },
    *zeroOne() {
      const g = gridRec(['0 1 0 0 0', '0 1 1 1 0', '0 0 0 1 0', '1 1 0 1 1', '0 0 0 1 0'], (x) => (x === '1' ? 'wall' : 'open'));
      const dist = g.v.map((r) => r.map(() => Infinity)), dq = [[0, 0]];
      const P = () => (g.ds = [{ kind: 'queue', deque: true, t: 'Deque', v: dq.map(([a, b]) => `${RC(a, b)}:${dist[a][b]}`), st: dq.map(() => 'q') }]);
      dist[0][0] = 0; g.lab[0][0] = '0'; g.st[0][0] = 'q'; P();
      yield g.snap('Fewest walls to break from top-left to bottom-right. Stepping onto 0 costs 0, onto 1 (a wall) costs 1. With only 0/1 costs, use a deque instead of a heap.', '0-cost moves go to the FRONT, 1-cost moves to the BACK');
      while (dq.length) {
        const [a, b] = dq.shift();
        if (g.st[a][b] === 'done') continue;
        g.st[a][b] = 'cur';
        const msg = [];
        for (const [dr, dc] of D4) {
          const x = a + dr, y = b + dc;
          if (!g.in(x, y)) continue;
          const w = g.v[x][y] === '1' ? 1 : 0, nd = dist[a][b] + w;
          if (nd < dist[x][y]) {
            dist[x][y] = nd; g.lab[x][y] = String(nd); g.st[x][y] = 'q';
            if (w) dq.push([x, y]); else dq.unshift([x, y]);
            msg.push(`${RC(x, y)} costs ${w} → ${w ? 'back' : 'front'}`);
          }
        }
        P();
        yield g.snap(`Pop ${RC(a, b)} (cost ${dist[a][b]}). ${msg.length ? msg.join('; ') + '.' : 'No improvements.'}`, '');
        g.st[a][b] = 'done';
        if (a === g.R - 1 && b === g.C - 1) break;
      }
      P();
      yield g.snap(`Bottom-right is settled with cost ${dist[g.R - 1][g.C - 1]}: break ${dist[g.R - 1][g.C - 1]} wall${dist[g.R - 1][g.C - 1] === 1 ? '' : 's'}. Same result as Dijkstra, but O(V + E) with no heap.`, '');
    },
    *floyd() {
      const n = 4, g = rec(FW_E, true, FW_W, { nodes: FW_NODES }), N = g.N;
      const d = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 0 : Infinity)));
      FW_E.forEach(([a, b], k) => (d[a][b] = FW_W[k]));
      const s = (x) => (x === Infinity ? INF : String(x));
      const T = (k, hi = {}) => {
        const h = { ...hi };
        if (k != null) for (let i = 0; i < n; i++) { if (!h[`${k},${i + 1}`]) h[`${k},${i + 1}`] = 'kk'; if (!h[`${i},${k + 1}`]) h[`${i},${k + 1}`] = 'kk'; }
        g.tbl = { head: ['from \\ to', ...[0, 1, 2, 3].map(N)], rows: d.map((r, i) => [N(i), ...r.map(s)]), hi: h };
      };
      T();
      yield g.snap('All-pairs shortest paths. Start with a matrix: 0 on the diagonal, the edge weight where there is a direct edge, ∞ elsewhere.', 'dist[i][j] = best way from i to j found so far');
      for (let k = 0; k < n; k++) {
        clr(g.nm); g.nm[k] = 'path'; T(k);
        yield g.snap(`Round k = ${N(k)}: now ${N(k)} may be used as a stopover. For every pair (i, j): is i → ${N(k)} → j shorter than dist[i][j]?`, 'Row and column of k are shaded: they do not change this round');
        let any = false;
        for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
          if (i === k || j === k || i === j) continue;
          if (d[i][k] + d[k][j] < d[i][j]) {
            const old = d[i][j]; d[i][j] = d[i][k] + d[k][j]; any = true;
            clr(g.nm); g.nm[k] = 'path'; g.nm[i] = 'cur'; g.nm[j] = 'cur';
            T(k, { [`${i},${j + 1}`]: 'hi', [`${i},${k + 1}`]: 'src', [`${k},${j + 1}`]: 'src' });
            yield g.snap(`${N(i)} → ${N(k)} → ${N(j)}: ${d[i][k]} + ${d[k][j]} = ${d[i][j]}, beats ${s(old)}. Update dist[${N(i)}][${N(j)}].`);
          }
        }
        if (!any) { T(k); yield g.snap(`Going through ${N(k)} does not improve any pair.`); }
      }
      clr(g.nm); T();
      yield g.snap('Done: the matrix holds every shortest distance. Three nested loops, k on the outside: O(V³) time, O(V²) space.', 'A negative number on the diagonal would mean a negative cycle');
    },
    *biBfs() {
      const g = rec(GE.und, false), N = g.N, side = GN.map(() => -1), par = GN.map(() => null);
      let fa = [0], fb = [6]; side[0] = 0; side[6] = 1; g.nm[0] = 'c0'; g.nm[6] = 'c1';
      const P = () => (g.ds = [{ kind: 'queue', t: 'Frontier from A', v: fa.map(N), st: fa.map(() => 'q') }, { kind: 'queue', t: 'Frontier from G', v: fb.map(N), st: fb.map(() => 'path') }]);
      P();
      yield g.snap('Bidirectional BFS: search from the start A and the goal G at the same time, one level at a time, and stop when the two searches meet.', 'Each search only goes half as deep: about b^(d/2) + b^(d/2) instead of b^d');
      let meet = -1, edge = -1;
      while (fa.length && fb.length && meet < 0) {
        const fromA = fa.length <= fb.length, s = fromA ? 0 : 1, f = fromA ? fa : fb, next = [];
        for (const u of f) {
          for (const [v, k] of g.adj[u]) {
            if (side[v] === s) continue;
            if (side[v] === 1 - s) { meet = v; edge = k; g.em[k] = 'tree'; g.nm[v] = 'path'; g.nm[u] = 'path'; break; }
            side[v] = s; par[v] = u; g.nm[v] = 'c' + s; g.em[k] = 'tree'; next.push(v);
          }
          if (meet >= 0) { meet = [u, meet]; break; }
        }
        if (fromA) fa = next; else fb = next;
        P();
        yield g.snap(meet !== -1 ? `Expanding from ${fromA ? 'A' : 'G'}'s side reaches ${N(meet[1])}, which the other side already found. The searches meet!` : `Expand the smaller frontier (${fromA ? 'from A' : 'from G'}): new nodes ${next.map(N).join(', ') || 'none'}.`);
      }
      if (meet === -1) { yield g.snap('The frontiers never met: no path.'); return; }
      const [u, v] = meet, left = [], right = [];
      for (let x = side[u] === 0 ? u : v; x != null; x = par[x]) left.unshift(x);
      for (let x = side[u] === 0 ? v : u; x != null; x = par[x]) right.push(x);
      clr(g.em); clr(g.nm); const path = [...left, ...right];
      path.forEach((x, i) => { g.nm[x] = 'path'; if (i) g.em[eIdx(GE.und, path[i - 1], x)] = 'tree'; });
      g.ds = null;
      yield g.snap(`Join the two halves: ${path.map(N).join(' → ')} (${path.length - 1} hops).`, 'Use it when both start and goal are known: Word Ladder, Open the Lock');
    },
    *wordLadder() {
      const words = WL_NODES.map((x) => x[0]), diff1 = (a, b) => [...a].filter((ch, i) => ch !== b[i]).length === 1;
      const E = []; words.forEach((a, i) => words.forEach((b, j) => { if (i < j && diff1(a, b)) E.push([i, j]); }));
      const g = rec(E, false, null, { nodes: WL_NODES }), N = g.N, dist = words.map(() => null), par = words.map(() => null), q = [0];
      E.forEach((_, k) => (g.em[k] = 'hid'));
      dist[0] = 0; g.nm[0] = 'q'; g.lab[0] = '1';
      const P = () => (g.ds = [{ kind: 'queue', t: 'Queue', v: q.map(N), st: q.map(() => 'q') }, { t: 'Word list', v: words.slice(1) }]);
      P();
      yield g.snap('Word Ladder: hit → cog, changing one letter at a time, and every word must be in the list. No graph is given: the words are the states, and one-letter changes are the edges.', 'State-space BFS: generate neighbours on the fly');
      while (q.length) {
        const u = q.shift(); g.nm[u] = 'cur';
        const w = words[u], found = [];
        for (let i = 0; i < w.length; i++) for (let c = 97; c <= 122; c++) {
          const t = w.slice(0, i) + String.fromCharCode(c) + w.slice(i + 1), v = words.indexOf(t);
          if (v < 0 || t === w) continue;
          const k = eIdx(E, u, v); if (g.em[k] === 'hid') g.em[k] = '';
          if (dist[v] == null) { dist[v] = dist[u] + 1; par[v] = u; q.push(v); g.nm[v] = 'q'; g.lab[v] = String(dist[v] + 1); g.em[k] = 'tree'; found.push(t); }
        }
        P();
        yield g.snap(`Take "${w}". Try all 26 letters in each of its ${w.length} positions; the ones in the list that are new: ${found.length ? found.join(', ') : 'none'}.`, `Label = words in the ladder so far`);
        g.nm[u] = 'done';
        if (words[u] === 'cog') break;
      }
      clr(g.nm); const path = [];
      for (let x = 6; x != null; x = par[x]) path.unshift(x);
      Object.keys(g.em).forEach((k) => { if (g.em[k] === 'tree') g.em[k] = ''; });
      path.forEach((x, i) => { g.nm[x] = 'path'; if (i) g.em[eIdx(E, path[i - 1], x)] = 'tree'; });
      g.ds = null;
      yield g.snap(`Shortest ladder: ${path.map(N).join(' → ')}, ${path.length} words. Same BFS as before, only the neighbours are generated instead of looked up.`, 'Open the Lock works the same way: each state is a 4-digit code, 8 moves per state');
    },
    *bitmaskBfs() {
      const E = [[0, 1], [0, 2], [0, 3]], n = 4, full = (1 << n) - 1;
      const g = rec(E, false, null, { nodes: STAR_NODES }), N = g.N, seen = new Set(), q = [];
      for (let i = 0; i < n; i++) { q.push([i, 1 << i, 0]); seen.add(i + ':' + (1 << i)); }
      const P = () => (g.ds = [{ kind: 'queue', t: 'Queue (node · visited set)', v: q.slice(0, 8).map(([u, m]) => `${N(u)}·${setOf(m, N, n)}`).concat(q.length > 8 ? [`+${q.length - 8} more`] : []), st: q.slice(0, 9).map(() => 'q') }]);
      P();
      yield g.snap('Shortest Path Visiting All Nodes. Where you stand is not enough: you also need which nodes you have visited. State = (node, bitmask of visited nodes). Start from every node at once.', `${n} nodes → ${n} × 2^${n} = ${n << n} possible states`);
      while (q.length) {
        const [u, m, d] = q.shift();
        clr(g.nm); clr(g.lab); for (let i = 0; i < n; i++) if (m >> i & 1) g.nm[i] = 'done'; g.nm[u] = 'cur';
        g.lab[u] = 'mask ' + m.toString(2).padStart(n, '0');
        if (m === full) { P(); yield g.snap(`State (${N(u)}, ${setOf(m, N, n)}) has every node visited after ${d} moves. BFS found it first, so ${d} is the answer.`, ''); return; }
        const add = [];
        for (const [v] of g.adj[u]) { const nm = m | (1 << v), key = v + ':' + nm; if (!seen.has(key)) { seen.add(key); q.push([v, nm, d + 1]); add.push(`${N(v)}·${setOf(nm, N, n)}`); } }
        P();
        yield g.snap(`(${N(u)}, ${setOf(m, N, n)}) after ${d} move${d === 1 ? '' : 's'}. New states: ${add.join(' ') || 'none (already seen)'}.`, 'Visiting a node again is allowed; repeating a whole state is not');
      }
    },
    *bridges() { yield* tarjan(false); },
    *artPoints() { yield* tarjan(true); },
    *kosaraju() {
      const g = rec(SCC_E, true), N = g.N, seen = new Set(), st = [];
      const S = () => (g.ds = [{ kind: 'stack', t: 'Stack (finish order)', v: st.map(N), st: st.map(() => 'done') }]);
      S();
      yield g.snap('Kosaraju: a strongly connected component (SCC) is a group where every node can reach every other. Pass 1: DFS and push each node when it finishes.', '');
      function* go1(u) {
        seen.add(u); g.nm[u] = 'path';
        yield g.snap(`Pass 1: visit ${N(u)}.`);
        for (const [v, k] of g.adj[u]) if (!seen.has(v)) { g.em[k] = 'cmp'; yield* go1(v); }
        g.nm[u] = 'done'; st.push(u); S();
        yield g.snap(`${N(u)} finished: push it.`);
      }
      for (let i = 0; i < GN.length; i++) if (!seen.has(i)) yield* go1(i);
      g.edges = SCC_E.map(([a, b]) => [b, a]); clr(g.em); clr(g.nm);
      const adjT = GN.map(() => []); g.edges.forEach(([a, b], k) => adjT[a].push([b, k]));
      yield g.snap('Pass 2: reverse every edge (the transpose graph). SCCs stay the same, but the links between them now point backwards, so a DFS cannot leak out of its component.', 'Arrows are reversed now');
      const comp = GN.map(() => -1); let c = 0;
      function* go2(u) {
        comp[u] = c; g.nm[u] = 'c' + (c % 3);
        yield g.snap(`Pass 2: ${N(u)} joins component #${c + 1}.`);
        for (const [v, k] of adjT[u]) if (comp[v] < 0) { g.em[k] = 'tree'; yield* go2(v); }
      }
      while (st.length) {
        const u = st.pop(); S();
        if (comp[u] >= 0) { yield g.snap(`Pop ${N(u)}: already in a component, skip.`); continue; }
        yield g.snap(`Pop ${N(u)} from the top of the stack: start a DFS on the reversed graph.`);
        yield* go2(u); c++;
      }
      const groups = Array.from({ length: c }, (_, i) => GN.map((_, j) => j).filter((j) => comp[j] === i).map(N).join(''));
      yield g.snap(`${c} strongly connected components: ${groups.map((x) => '{' + x.split('').join(', ') + '}').join(', ')}. Two DFS passes: O(V + E).`, 'Tarjan\'s algorithm finds the same in one pass using low-link values');
    },
    *euler() {
      const g = rec(EU_E, false, null, { hide: [6] }), N = g.N, used = EU_E.map(() => false), deg = GN.map(() => 0);
      EU_E.forEach(([a, b]) => { deg[a]++; deg[b]++; });
      for (let i = 0; i < 6; i++) g.lab[i] = 'deg ' + deg[i];
      const odd = [0, 1, 2, 3, 4, 5].filter((i) => deg[i] % 2);
      odd.forEach((i) => (g.nm[i] = 'q'));
      yield g.snap(`An Eulerian path uses every edge exactly once. It exists when 0 or 2 nodes have odd degree (and the graph is connected). Here the odd ones are ${odd.map(N).join(' and ')}: the path must start at one and end at the other.`, '0 odd nodes: a circuit that returns to its start');
      const stack = [odd[0]], circuit = [];
      const S = () => (g.ds = [{ kind: 'stack', t: 'Stack (current walk)', v: stack.map(N), st: stack.map((_, i) => (i === stack.length - 1 ? 'cur' : 'path')) }, { t: 'Circuit (built backwards)', v: circuit.map(N) }]);
      clr(g.nm); g.nm[odd[0]] = 'cur'; S();
      yield g.snap(`Hierholzer's algorithm: start at ${N(odd[0])}. Keep walking along unused edges; when stuck, pop the node into the answer.`);
      while (stack.length) {
        const u = stack[stack.length - 1], nxt = g.adj[u].filter(([, k]) => !used[k]).sort((a, b) => a[0] - b[0])[0];
        clr(g.nm); stack.forEach((x) => (g.nm[x] = 'path')); circuit.forEach((x) => { if (!stack.includes(x)) g.nm[x] = 'done'; });
        if (nxt) {
          const [v, k] = nxt; used[k] = true; g.em[k] = 'cmp'; stack.push(v); g.nm[v] = 'cur'; S();
          yield g.snap(`From ${N(u)} take the unused edge ${N(u)}-${N(v)}. Edges left: ${used.filter((x) => !x).length}.`);
        } else {
          stack.pop(); circuit.push(u); g.nm[u] = 'done'; S();
          if (stack.length) { const k = EU_E.findIndex(([a, b], i) => used[i] && g.em[i] === 'cmp' && ((a === u && b === stack[stack.length - 1]) || (b === u && a === stack[stack.length - 1]))); if (k >= 0) g.em[k] = 'tree'; }
          yield g.snap(`${N(u)} has no unused edges: it is stuck. Pop it onto the circuit.`);
        }
      }
      const path = circuit.slice().reverse();
      EU_E.forEach((_, k) => (g.em[k] = 'tree'));
      g.ds = [{ kind: 'stack', t: 'Stack (current walk)', v: [], st: [] }, { t: 'Eulerian path', v: path.map(N) }];
      yield g.snap(`Reverse the circuit: ${path.map(N).join(' → ')}. All ${EU_E.length} edges used once. O(E).`);
    },
  });

  /* Tarjan's low-link DFS: bridges (low[v] > disc[u]) or articulation points (low[v] >= disc[u], root with 2+ children) */
  function* tarjan(ap) {
    const g = rec(BR_E, false), N = g.N, disc = GN.map(() => 0), low = GN.map(() => 0);
    let time = 0;
    const found = [];
    const T = (hi = {}) => (g.tbl = { head: ['', ...GN.map((x) => x[0])], rows: [['disc', ...disc.map((x) => x || '–')], ['low', ...low.map((x) => x || '–')]], hi });
    const L = (i) => (g.lab[i] = `${disc[i]}/${low[i]}`);
    T();
    yield g.snap(ap
      ? 'Articulation point: a node whose removal disconnects the graph. One DFS gives each node disc (when first seen) and low (earliest disc reachable from its subtree with one back edge).'
      : 'Bridge: an edge whose removal disconnects the graph. One DFS gives each node disc (when first seen) and low (earliest disc reachable from its subtree with one back edge).', 'Label = disc/low');
    function* go(u, parent) {
      disc[u] = low[u] = ++time; L(u); g.nm[u] = 'path'; T({ [`0,${u + 1}`]: 'hi', [`1,${u + 1}`]: 'hi' });
      yield g.snap(`Visit ${N(u)}: disc = low = ${time}.`);
      let kids = 0;
      for (const [v, k] of g.adj[u]) {
        if (v === parent) continue;
        if (disc[v]) {
          if (disc[v] < low[u]) { low[u] = disc[v]; L(u); g.em[k] = 'cmp'; T({ [`1,${u + 1}`]: 'hi' }); yield g.snap(`${N(u)} - ${N(v)} is a back edge to an earlier node: low[${N(u)}] = disc[${N(v)}] = ${disc[v]}.`); }
          continue;
        }
        kids++; g.em[k] = 'tree';
        yield* go(v, u);
        g.nm[u] = ap && found.includes(N(u)) ? 'bad' : 'path';
        const was = low[u]; low[u] = Math.min(low[u], low[v]); L(u); T({ [`1,${u + 1}`]: 'hi' });
        if (!ap) {
          if (low[v] > disc[u]) { g.em[k] = 'bad'; found.push(N(u) + '-' + N(v)); yield g.snap(`Back at ${N(u)}: low[${N(v)}] = ${low[v]} > disc[${N(u)}] = ${disc[u]}. ${N(v)}'s side has no other way back up: ${N(u)}-${N(v)} is a BRIDGE.`); }
          else yield g.snap(`Back at ${N(u)}: low[${N(v)}] = ${low[v]} ≤ disc[${N(u)}] = ${disc[u]}, so ${N(v)}'s side can reach above ${N(u)}. Not a bridge.${low[u] < was ? ` low[${N(u)}] becomes ${low[u]}.` : ''}`);
        } else if (parent != null) {
          if (low[v] >= disc[u]) { if (!found.includes(N(u))) found.push(N(u)); g.nm[u] = 'bad'; yield g.snap(`Back at ${N(u)}: low[${N(v)}] = ${low[v]} ≥ disc[${N(u)}] = ${disc[u]}. ${N(v)}'s side cannot get past ${N(u)}: ${N(u)} is an ARTICULATION POINT.`); }
          else yield g.snap(`Back at ${N(u)}: low[${N(v)}] = ${low[v]} < disc[${N(u)}] = ${disc[u]}. ${N(v)}'s side can go around ${N(u)}.`);
        } else yield g.snap(`Back at the root ${N(u)}.`);
      }
      if (!g.nm[u] || g.nm[u] === 'path') g.nm[u] = 'done';
      if (ap && parent == null) {
        if (kids > 1) { found.push(N(u)); g.nm[u] = 'bad'; }
        yield g.snap(`The root is special: it is an articulation point only if it has 2 or more DFS children. ${N(u)} has ${kids}, so it ${kids > 1 ? 'is' : 'is not'} one.`);
      }
    }
    yield* go(0, null);
    yield g.snap(ap ? `Articulation points: ${found.join(', ')}. One DFS: O(V + E).` : `Bridges: ${found.join(', ')}. One DFS: O(V + E).`, '');
  }

  /* ---------------- dynamic programming visualizers: tables that fill cell by cell ---------------- */
  // dp frame: { top: input strips, tables: [{ title, head, rows: [[rowHeader, ...cells]], c: { 'r,c': cls } }] }
  function dpRec() {
    const g = { top: [], tables: [], ds: null };
    g.snap = (note, info = '') => ({ dp: JSON.parse(JSON.stringify({ top: g.top, tables: g.tables })), note, info, ds: g.ds ? JSON.parse(JSON.stringify(g.ds)) : null });
    return g;
  }
  const strip = (label, items, hi = {}, ptr = {}) => ({ label, items: items.map(String), hi, ptr });
  const show = (x) => (x === Infinity ? INF : x === -Infinity ? '−∞' : x == null ? '' : String(x));

  /* recursion trees for climbing stairs: ways(n) = ways(n - 1) + ways(n - 2) */
  function* stairsTree(memo) {
    const n = 5, T = [];
    const seen = new Set();
    let leaf = 0;
    (function build(k, depth, parent) {
      const id = T.length, node = { k, depth, parent, kids: [], hit: memo && seen.has(k) };
      T.push(node); if (parent != null) T[parent].kids.push(id);
      if (!node.hit && k > 1) { build(k - 1, depth + 1, id); build(k - 2, depth + 1, id); }
      if (memo) seen.add(k);
      node.x = node.kids.length ? (T[node.kids[0]].x + T[node.kids[node.kids.length - 1]].x) / 2 : leaf++;
    })(n, 0, null);
    const maxD = Math.max(...T.map((x) => x.depth));
    const nodes = T.map((x) => [String(x.k), 60 + (x.x / Math.max(1, leaf - 1)) * 525, 40 + (x.depth / maxD) * 230]);
    const edges = T.filter((x) => x.parent != null).map((x) => [x.parent, T.indexOf(x)]);
    const g = rec(edges, false, null, { nodes, tree: true }), memoTbl = {}, path = [];
    g.hide = T.map((_, i) => i);
    edges.forEach((_, k) => (g.em[k] = 'hid'));
    const counts = {};
    let calls = 0;
    const M = () => (g.ds = memo ? [{ t: 'memo', v: Object.keys(memoTbl).sort((a, b) => a - b).map((k) => `${k}→${memoTbl[k]}`) }] : null);
    M();
    yield g.snap(memo
      ? `Same recursion, but before computing ways(k) look it up in a memo table, and store each answer the first time it is computed.`
      : `Climbing stairs: you can take 1 or 2 steps, so ways(n) = ways(n − 1) + ways(n − 2), with ways(0) = ways(1) = 1. Watch the plain recursion for n = ${n}.`, 'Node = the n of the call; label = what it returns');
    function* run(id) {
      const node = T[id]; calls++;
      g.hide = g.hide.filter((x) => x !== id);
      if (node.parent != null) g.em[edges.findIndex(([, b]) => b === id)] = 'cmp';
      path.push(id); path.forEach((p) => (g.nm[p] = 'path')); g.nm[id] = 'cur';
      counts[node.k] = (counts[node.k] || 0) + 1;
      if (node.hit) {
        g.nm[id] = 'c2'; g.lab[id] = '=' + memoTbl[node.k]; path.pop(); M();
        yield g.snap(`ways(${node.k}) is already in the memo: return ${memoTbl[node.k]} at once. Its whole subtree is skipped.`, `Calls so far: ${calls}`);
        return memoTbl[node.k];
      }
      yield g.snap(node.k <= 1 ? `ways(${node.k}) is a base case.` : `Call ways(${node.k}): it needs ways(${node.k - 1}) and ways(${node.k - 2}).`, `Calls so far: ${calls}`);
      let v = 1;
      if (node.k > 1) { v = 0; for (const c of node.kids) { v += yield* run(c); g.nm[id] = 'cur'; } }
      g.lab[id] = '=' + v; path.pop();
      const again = !memo && counts[node.k] > 1 && node.k > 1;
      g.nm[id] = again ? 'bad' : 'done';
      if (memo) memoTbl[node.k] = v; M();
      yield g.snap(again ? `ways(${node.k}) = ${v}, but we already worked this out before. Wasted work!` : `ways(${node.k}) returns ${v}${memo ? ' and is saved in the memo' : ''}.`, `Calls so far: ${calls}`);
      return v;
    }
    const ans = yield* run(0);
    yield g.snap(memo
      ? `ways(${n}) = ${ans} with only ${calls} calls. Each n is computed once: O(n) time, O(n) memo.`
      : `ways(${n}) = ${ans}, but it took ${calls} calls. Red nodes repeat earlier work, and it doubles with every extra step: O(2ⁿ).`, '');
  }

  Object.assign(V, {
    *memoPlain() { yield* stairsTree(false); },
    *memoTree() { yield* stairsTree(true); },
    *tabRob() {
      const a = [2, 7, 9, 3, 1], n = a.length, dp = a.map(() => null), g = dpRec();
      const draw = (c = {}) => { g.tables = [{ title: '', head: ['i', ...a.map((_, i) => i)], rows: [['house', ...a], ['dp', ...dp.map(show)]], c }]; };
      draw();
      yield g.snap('House Robber, bottom-up. dp[i] = most money from houses 0..i. Each house: skip it (keep dp[i − 1]) or rob it (a[i] + dp[i − 2]).', 'Fill from left to right, so the values you need already exist');
      for (let i = 0; i < n; i++) {
        const skip = i ? dp[i - 1] : 0, take = a[i] + (i > 1 ? dp[i - 2] : 0);
        dp[i] = Math.max(skip, take);
        const c = { [`0,${i + 1}`]: 'src', [`1,${i + 1}`]: 'cur' };
        if (i) c[`1,${i}`] = 'src'; if (i > 1) c[`1,${i - 1}`] = 'src';
        draw(c);
        yield g.snap(`dp[${i}] = max(skip = ${skip}, rob = ${a[i]}${i > 1 ? ` + dp[${i - 2}] = ${take}` : ` = ${take}`}) = ${dp[i]}.`);
      }
      draw({ [`1,${n}`]: 'path' });
      yield g.snap(`Answer: dp[${n - 1}] = ${dp[n - 1]}. O(n) time and O(n) space, and no recursion.`, 'dp[i] only ever reads dp[i − 1] and dp[i − 2]...');
    },
    *tabRobO1() {
      const a = [2, 7, 9, 3, 1], n = a.length, g = dpRec();
      let prev2 = 0, prev1 = 0;
      const draw = (i, c = {}) => { g.tables = [{ title: '', head: ['i', ...a.map((_, k) => k)], rows: [['house', ...a]], c }]; g.ds = [{ t: 'prev2 (dp[i − 2])', v: [prev2] }, { t: 'prev1 (dp[i − 1])', v: [prev1] }]; };
      draw(-1);
      yield g.snap('Space optimised: dp[i] only needs the last two answers, so keep two variables instead of the whole table.', 'O(1) space');
      for (let i = 0; i < n; i++) {
        const cur = Math.max(prev1, prev2 + a[i]);
        draw(i, { [`0,${i + 1}`]: 'cur' });
        yield g.snap(`House ${i} (${a[i]}): cur = max(prev1 = ${prev1}, prev2 + ${a[i]} = ${prev2 + a[i]}) = ${cur}. Then shift: prev2 = prev1, prev1 = cur.`);
        prev2 = prev1; prev1 = cur;
      }
      draw(n);
      yield g.snap(`Answer: prev1 = ${prev1}. Same answer, O(1) space. Interviewers often ask for this follow-up.`);
    },
    *minCostStairs() {
      const cost = [1, 100, 1, 1, 1, 100, 1, 1, 100, 1], n = cost.length, dp = cost.map(() => null), g = dpRec();
      const draw = (c = {}) => { g.tables = [{ title: '', head: ['step', ...cost.map((_, i) => i)], rows: [['cost', ...cost], ['dp', ...dp.map(show)]], c }]; };
      draw();
      yield g.snap('Min Cost Climbing Stairs: pay cost[i] to stand on step i, then climb 1 or 2. You may start on step 0 or 1. dp[i] = cost[i] + min(dp[i − 1], dp[i − 2]).', '');
      for (let i = 0; i < n; i++) {
        const c = { [`0,${i + 1}`]: 'src', [`1,${i + 1}`]: 'cur' };
        if (i < 2) { dp[i] = cost[i]; draw(c); yield g.snap(`dp[${i}] = cost[${i}] = ${dp[i]}: you can start here.`); continue; }
        dp[i] = cost[i] + Math.min(dp[i - 1], dp[i - 2]);
        c[`1,${i}`] = c[`1,${i - 1}`] = 'src'; draw(c);
        yield g.snap(`dp[${i}] = ${cost[i]} + min(${dp[i - 1]}, ${dp[i - 2]}) = ${dp[i]}.`);
      }
      const ans = Math.min(dp[n - 1], dp[n - 2]);
      draw({ [`1,${n}`]: dp[n - 1] === ans ? 'path' : 'src', [`1,${n - 1}`]: dp[n - 2] === ans ? 'path' : 'src' });
      yield g.snap(`The top is one step past the end, so the answer is min(dp[${n - 1}], dp[${n - 2}]) = ${ans}.`, 'Only the last two values are used: O(1) space is possible');
    },
    *gridDp() {
      const a = [[1, 3, 1], [1, 5, 1], [4, 2, 1]], R = 3, C = 3, dp = a.map((r) => r.map(() => null)), g = dpRec();
      const draw = (c = {}, cg = {}) => {
        g.tables = [
          { title: 'grid', head: ['', ...a[0].map((_, j) => j)], rows: a.map((r, i) => [i, ...r]), c: cg },
          { title: 'dp = cheapest sum to reach the cell', head: ['', ...a[0].map((_, j) => j)], rows: dp.map((r, i) => [i, ...r.map(show)]), c },
        ];
      };
      draw();
      yield g.snap('Minimum Path Sum: move only right or down. You reach a cell from above or from the left, so dp[r][c] = grid[r][c] + min(dp above, dp left).', 'First row: only from the left. First column: only from above.');
      for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
        const up = r ? dp[r - 1][c] : Infinity, left = c ? dp[r][c - 1] : Infinity;
        dp[r][c] = a[r][c] + (r || c ? Math.min(up, left) : 0);
        const cc = { [`${r},${c + 1}`]: 'cur' }; if (r) cc[`${r - 1},${c + 1}`] = 'src'; if (c) cc[`${r},${c}`] = 'src';
        draw(cc, { [`${r},${c + 1}`]: 'cur' });
        yield g.snap(!r && !c ? `Start: dp[0][0] = ${a[0][0]}.` : `dp[${r}][${c}] = ${a[r][c]} + min(${r ? 'up ' + up : 'no up'}, ${c ? 'left ' + left : 'no left'}) = ${dp[r][c]}.`);
      }
      const path = {}, pg = {};
      for (let r = R - 1, c = C - 1; ;) {
        path[`${r},${c + 1}`] = 'path'; pg[`${r},${c + 1}`] = 'path';
        if (!r && !c) break;
        if (!r) c--; else if (!c) r--; else if (dp[r - 1][c] <= dp[r][c - 1]) r--; else c--;
      }
      draw(path, pg);
      yield g.snap(`Answer: dp[2][2] = ${dp[2][2]}. Walk back to the smaller neighbour each time to recover the path.`, 'O(rows × cols); one row of dp is enough to save space');
    },
    *knap01() {
      const items = [[1, 1], [3, 4], [4, 5], [5, 7]], W = 7, n = items.length;
      const dp = Array.from({ length: n + 1 }, (_, i) => Array.from({ length: W + 1 }, () => (i ? null : 0))), g = dpRec();
      const draw = (c = {}, hi = {}) => {
        g.top = [strip('items (weight, value)', items.map(([w, v]) => `${w}kg, ₹${v}`), hi)];
        g.tables = [{ title: 'dp[i][w] = best value using the first i items with capacity w', head: ['item \\ w', ...Array.from({ length: W + 1 }, (_, w) => w)], rows: dp.map((r, i) => [i ? `+ #${i} (${items[i - 1][0]}kg)` : 'none', ...r.map(show)]), c }];
      };
      draw();
      yield g.snap(`0/1 Knapsack: capacity ${W}. Each item is taken at most once. Row 0 (no items) is all zeros.`, 'Each cell: skip the item (cell above) or take it (value + cell above, weight columns to the left)');
      for (let i = 1; i <= n; i++) for (let w = 0; w <= W; w++) {
        const [wt, val] = items[i - 1], skip = dp[i - 1][w], take = wt <= w ? val + dp[i - 1][w - wt] : -1;
        dp[i][w] = Math.max(skip, take);
        const c = { [`${i},${w + 1}`]: 'cur', [`${i - 1},${w + 1}`]: 'src' }; if (take >= 0) c[`${i - 1},${w - wt + 1}`] = 'src';
        draw(c, { [i - 1]: 'cur' });
        yield g.snap(take < 0 ? `w=${w}: item #${i} weighs ${wt}kg, too heavy. Copy the cell above: ${skip}.` : `w=${w}: skip = ${skip}, take = ${val} + dp[${i - 1}][${w - wt}] = ${take}. Keep ${dp[i][w]}.`);
      }
      const c = {}, chosen = {}; let w = W;
      for (let i = n; i >= 1; i--) { c[`${i},${w + 1}`] = 'path'; if (dp[i][w] !== dp[i - 1][w]) { chosen[i - 1] = 'path'; w -= items[i - 1][0]; } }
      draw(c, chosen);
      yield g.snap(`Best value: ${dp[n][W]}. Trace back: where a cell differs from the one above, that item was taken (highlighted above).`, '1D version: loop w from high to low so each item is used once');
    },
    *coinWays() {
      const coins = [1, 2, 5], A = 5, n = coins.length;
      const dp = Array.from({ length: n + 1 }, (_, i) => Array.from({ length: A + 1 }, (_, a) => (i ? null : a ? 0 : 1))), g = dpRec();
      const draw = (c = {}) => { g.tables = [{ title: 'ways to make amount a with the coins so far', head: ['coins \\ a', ...Array.from({ length: A + 1 }, (_, a) => a)], rows: dp.map((r, i) => [i ? `+ coin ${coins[i - 1]}` : 'none', ...r.map(show)]), c }]; };
      draw();
      yield g.snap(`Coin Change II: how many ways to make ${A} from coins {${coins.join(', ')}}, each usable any number of times? With no coins there is 1 way to make 0 and none for anything else.`, 'Unbounded: taking a coin stays in the SAME row, so it can be taken again');
      for (let i = 1; i <= n; i++) for (let a = 0; a <= A; a++) {
        const coin = coins[i - 1], without = dp[i - 1][a], withc = a >= coin ? dp[i][a - coin] : 0;
        dp[i][a] = without + withc;
        const c = { [`${i},${a + 1}`]: 'cur', [`${i - 1},${a + 1}`]: 'src' }; if (a >= coin) c[`${i},${a - coin + 1}`] = 'src';
        draw(c);
        yield g.snap(a < coin ? `a=${a}: coin ${coin} is too big. Ways without it: ${without}.` : `a=${a}: without coin ${coin}: ${without}; using it once more: dp[same row][${a - coin}] = ${withc}. Total ${dp[i][a]}.`);
      }
      draw({ [`${n},${A + 1}`]: 'path' });
      yield g.snap(`${dp[n][A]} ways to make ${A}. Coins on the outer loop count combinations (1+2 = 2+1); amount on the outer loop would count orderings.`, 'In 1D: dp[a] += dp[a − coin], looping a upwards');
    },
    *lcsDp() {
      const A = 'abcde', B = 'ace', m = A.length, n = B.length;
      const dp = Array.from({ length: m + 1 }, (_, i) => Array.from({ length: n + 1 }, (_, j) => (i && j ? null : 0))), g = dpRec();
      const draw = (c = {}, ha = {}, hb = {}) => {
        g.top = [strip('A', [...A], ha), strip('B', [...B], hb)];
        g.tables = [{ title: 'dp[i][j] = LCS of A[0..i) and B[0..j)', head: ['', '""', ...B], rows: dp.map((r, i) => [i ? A[i - 1] : '""', ...r.map(show)]), c }];
      };
      draw();
      yield g.snap(`Longest Common Subsequence of "${A}" and "${B}". Row 0 and column 0 are empty prefixes: 0.`, 'Match: diagonal + 1. No match: max(up, left)');
      for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) {
        const c = { [`${i},${j + 1}`]: 'cur' };
        if (A[i - 1] === B[j - 1]) { dp[i][j] = dp[i - 1][j - 1] + 1; c[`${i - 1},${j}`] = 'src'; }
        else { dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]); c[`${i - 1},${j + 1}`] = 'src'; c[`${i},${j}`] = 'src'; }
        draw(c, { [i - 1]: 'cur' }, { [j - 1]: 'cur' });
        yield g.snap(A[i - 1] === B[j - 1] ? `'${A[i - 1]}' = '${B[j - 1]}': match! diagonal ${dp[i - 1][j - 1]} + 1 = ${dp[i][j]}.` : `'${A[i - 1]}' ≠ '${B[j - 1]}': max(up ${dp[i - 1][j]}, left ${dp[i][j - 1]}) = ${dp[i][j]}.`);
      }
      const c = {}, ha = {}, hb = {}, out = [];
      for (let i = m, j = n; i && j;) {
        c[`${i},${j + 1}`] = 'path';
        if (A[i - 1] === B[j - 1]) { out.unshift(A[i - 1]); ha[i - 1] = hb[j - 1] = 'path'; i--; j--; }
        else if (dp[i - 1][j] >= dp[i][j - 1]) i--; else j--;
      }
      draw(c, ha, hb);
      yield g.snap(`LCS length ${dp[m][n]}: "${out.join('')}". Walk back from the corner: diagonal on a match, otherwise toward the bigger neighbour.`, 'O(m × n) time and space');
    },
    *editDp() {
      const A = 'horse', B = 'ros', m = A.length, n = B.length;
      const dp = Array.from({ length: m + 1 }, (_, i) => Array.from({ length: n + 1 }, (_, j) => (!i ? j : !j ? i : null))), g = dpRec();
      const draw = (c = {}, ha = {}, hb = {}) => {
        g.top = [strip('A', [...A], ha), strip('B', [...B], hb)];
        g.tables = [{ title: 'dp[i][j] = edits to turn A[0..i) into B[0..j)', head: ['', '""', ...B], rows: dp.map((r, i) => [i ? A[i - 1] : '""', ...r.map(show)]), c }];
      };
      draw();
      yield g.snap(`Edit Distance: fewest inserts, deletes or replaces to turn "${A}" into "${B}". Row 0: insert j letters. Column 0: delete i letters.`, 'Same letters: copy the diagonal. Else 1 + min(replace ↖, delete ↑, insert ←)');
      for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) {
        const c = { [`${i},${j + 1}`]: 'cur' };
        if (A[i - 1] === B[j - 1]) { dp[i][j] = dp[i - 1][j - 1]; c[`${i - 1},${j}`] = 'src'; }
        else { dp[i][j] = 1 + Math.min(dp[i - 1][j - 1], dp[i - 1][j], dp[i][j - 1]); c[`${i - 1},${j}`] = c[`${i - 1},${j + 1}`] = c[`${i},${j}`] = 'src'; }
        draw(c, { [i - 1]: 'cur' }, { [j - 1]: 'cur' });
        yield g.snap(A[i - 1] === B[j - 1] ? `'${A[i - 1]}' = '${B[j - 1]}': no edit needed, copy the diagonal: ${dp[i][j]}.` : `'${A[i - 1]}' ≠ '${B[j - 1]}': 1 + min(replace ${dp[i - 1][j - 1]}, delete ${dp[i - 1][j]}, insert ${dp[i][j - 1]}) = ${dp[i][j]}.`);
      }
      const c = {}, ops = [];
      for (let i = m, j = n; i || j;) {
        c[`${i},${j + 1}`] = 'path';
        if (i && j && A[i - 1] === B[j - 1]) { i--; j--; }
        else if (i && j && dp[i][j] === dp[i - 1][j - 1] + 1) { ops.unshift(`replace ${A[i - 1]}→${B[j - 1]}`); i--; j--; }
        else if (i && dp[i][j] === dp[i - 1][j] + 1) { ops.unshift(`delete ${A[i - 1]}`); i--; }
        else { ops.unshift(`insert ${B[j - 1]}`); j--; }
      }
      c['0,1'] = 'path';
      draw(c);
      yield g.snap(`Answer: ${dp[m][n]} edits: ${ops.join(', ')}.`, 'O(m × n); two rows are enough');
    },
    *lpsDp() {
      const s = 'bbbab', n = s.length, dp = Array.from({ length: n }, () => Array.from({ length: n }, () => null)), g = dpRec();
      const draw = (c = {}, hs = {}) => { g.top = [strip('s', [...s], hs)]; g.tables = [{ title: 'dp[i][j] = longest palindromic subsequence inside s[i..j]', head: ['i \\ j', ...[...s].map((ch, j) => `${j}:${ch}`)], rows: dp.map((r, i) => [`${i}:${s[i]}`, ...r.map(show)]), c }]; };
      draw();
      yield g.snap(`Longest Palindromic Subsequence of "${s}". dp[i][j] covers s[i..j], so fill short ranges first: length 1, then 2, and so on.`, 'Only the upper triangle (i ≤ j) is used');
      for (let len = 1; len <= n; len++) for (let i = 0; i + len - 1 < n; i++) {
        const j = i + len - 1, c = { [`${i},${j + 1}`]: 'cur' };
        let msg;
        if (len === 1) { dp[i][j] = 1; msg = `One letter is a palindrome: dp[${i}][${i}] = 1.`; }
        else if (s[i] === s[j]) { const inner = len === 2 ? 0 : dp[i + 1][j - 1]; dp[i][j] = inner + 2; if (len > 2) c[`${i + 1},${j}`] = 'src'; msg = `s[${i}] = s[${j}] = '${s[i]}': both ends join, inner ${inner} + 2 = ${dp[i][j]}.`; }
        else { dp[i][j] = Math.max(dp[i + 1][j], dp[i][j - 1]); c[`${i + 1},${j + 1}`] = c[`${i},${j}`] = 'src'; msg = `'${s[i]}' ≠ '${s[j]}': drop one end, max(${dp[i + 1][j]}, ${dp[i][j - 1]}) = ${dp[i][j]}.`; }
        draw(c, { [i]: 'cur', [j]: 'cur' });
        yield g.snap(msg, `Length ${len}`);
      }
      draw({ [`0,${n}`]: 'path' });
      yield g.snap(`Answer: dp[0][${n - 1}] = ${dp[0][n - 1]} ("bbbb"). Fewest insertions to make s a palindrome = n − LPS = ${n - dp[0][n - 1]}.`, 'O(n²) time and space');
    },
    *lisN2() {
      const a = [10, 9, 2, 5, 3, 7, 101, 18], n = a.length, dp = a.map(() => null), g = dpRec();
      const draw = (c = {}) => { g.tables = [{ title: '', head: ['i', ...a.map((_, i) => i)], rows: [['a', ...a], ['dp', ...dp.map(show)]], c }]; };
      draw();
      yield g.snap('Longest Increasing Subsequence, O(n²): dp[i] = length of the longest increasing run that ENDS at a[i]. Look at every earlier j with a[j] < a[i].', '');
      for (let i = 0; i < n; i++) {
        const c = { [`0,${i + 1}`]: 'cur', [`1,${i + 1}`]: 'cur' }, from = [];
        let best = 0;
        for (let j = 0; j < i; j++) if (a[j] < a[i]) { from.push(j); c[`1,${j + 1}`] = 'src'; best = Math.max(best, dp[j]); }
        dp[i] = best + 1; draw(c);
        yield g.snap(from.length ? `a[${i}] = ${a[i]} can extend runs ending at ${from.map((j) => a[j]).join(', ')}. Best of those is ${best}, so dp[${i}] = ${dp[i]}.` : `Nothing before ${a[i]} is smaller: dp[${i}] = 1.`);
      }
      const m = Math.max(...dp), c = {};
      dp.forEach((v, i) => { if (v === m) c[`1,${i + 1}`] = 'path'; });
      draw(c);
      yield g.snap(`Answer: the largest dp value, ${m} (for example 2, 3, 7, 18).`, 'The answer can end anywhere, so take the max, not dp[n − 1]');
    },
    *lisTails() {
      const a = [10, 9, 2, 5, 3, 7, 101, 18], g = dpRec(), tails = [];
      const draw = (i, hi = {}) => { g.top = [strip('a', a, i == null ? {} : { [i]: 'cur' })]; g.tables = [{ title: 'tails[k] = smallest last value of an increasing run of length k + 1', head: ['k', ...tails.map((_, k) => k)], rows: [['tails', ...tails]], c: hi }]; };
      draw();
      yield g.snap('O(n log n): keep tails sorted. For each number, binary search the first tail ≥ it. Replace that tail, or append if every tail is smaller.', 'A smaller tail leaves more room to grow later');
      for (let i = 0; i < a.length; i++) {
        const x = a[i]; let lo = 0, hi = tails.length;
        while (lo < hi) { const mid = (lo + hi) >> 1; if (tails[mid] < x) lo = mid + 1; else hi = mid; }
        const app = lo === tails.length, old = tails[lo];
        tails[lo] = x; draw(i, { [`0,${lo + 1}`]: 'cur' });
        yield g.snap(app ? `${x} is bigger than every tail: append. Now a run of length ${tails.length} exists.` : `${x}: first tail ≥ it is ${old} at k=${lo}. Replace it with ${x}, a smaller ending for length ${lo + 1}.`);
      }
      draw(null, Object.fromEntries(tails.map((_, k) => [`0,${k + 1}`, 'path'])));
      yield g.snap(`LIS length = number of tails = ${tails.length}. (tails itself is not always a real subsequence; only its length is guaranteed.)`, 'O(n log n)');
    },
    *wordBreak() {
      const s = 'applepen', dict = ['apple', 'pen'], n = s.length, dp = Array.from({ length: n + 1 }, (_, i) => (i ? null : 'T')), g = dpRec();
      const draw = (c = {}, hs = {}) => { g.top = [strip('s', [...s], hs)]; g.tables = [{ title: 'dp[i] = can the first i letters be split into words?', head: ['i', ...dp.map((_, i) => i)], rows: [['dp', ...dp.map((x) => x || '')]], c }]; g.ds = [{ t: 'Dictionary', v: dict }]; };
      draw();
      yield g.snap(`Word Break: can "${s}" be split into dictionary words? dp[0] = true (the empty prefix). For each i, try every last word s[j..i).`, '');
      for (let i = 1; i <= n; i++) {
        let found = -1;
        for (let j = 0; j < i; j++) if (dp[j] === 'T' && dict.includes(s.slice(j, i))) { found = j; break; }
        dp[i] = found >= 0 ? 'T' : 'F';
        const c = { [`0,${i + 1}`]: found >= 0 ? 'path' : 'cur' }, hs = {};
        if (found >= 0) { c[`0,${found + 1}`] = 'src'; for (let k = found; k < i; k++) hs[k] = 'path'; }
        draw(c, hs);
        yield g.snap(found >= 0 ? `dp[${i}] = true: dp[${found}] is true and "${s.slice(found, i)}" is a word.` : `dp[${i}] = false: no j where dp[j] is true and s[j..${i}) is a word.`);
      }
      draw({ [`0,${n + 1}`]: 'path' });
      yield g.snap(`dp[${n}] = ${dp[n] === 'T'}: "apple" + "pen".`, 'O(n² · word length); a set makes lookups fast');
    },
    *stockCool() {
      const p = [1, 2, 3, 0, 2], n = p.length, hold = [], sold = [], rest = [], g = dpRec();
      const draw = (c = {}) => { g.tables = [{ title: 'best profit on each day for each state', head: ['day', ...p.map((_, i) => i)], rows: [['price', ...p], ['hold', ...p.map((_, i) => show(hold[i]))], ['sold', ...p.map((_, i) => show(sold[i]))], ['rest', ...p.map((_, i) => show(rest[i]))]], c }]; };
      draw();
      yield g.snap('Stock with cooldown. Three states each day: hold (own a share), sold (sold today), rest (no share, free to buy). After selling you must rest a day.', 'hold ← hold or rest − price · sold ← hold + price · rest ← rest or sold');
      for (let i = 0; i < n; i++) {
        const c = { [`0,${i + 1}`]: 'src' };
        if (!i) { hold[0] = -p[0]; sold[0] = -Infinity; rest[0] = 0; c['1,1'] = c['2,1'] = c['3,1'] = 'cur'; draw(c); yield g.snap(`Day 0: buy for ${p[0]} (hold = −${p[0]}), can't have sold yet (−∞), or do nothing (rest = 0).`); continue; }
        hold[i] = Math.max(hold[i - 1], rest[i - 1] - p[i]);
        draw({ ...c, [`1,${i + 1}`]: 'cur', [`1,${i}`]: 'src', [`3,${i}`]: 'src' });
        yield g.snap(`hold[${i}] = max(keep holding ${hold[i - 1]}, buy from rest ${rest[i - 1]} − ${p[i]}) = ${hold[i]}.`);
        sold[i] = hold[i - 1] + p[i];
        draw({ ...c, [`2,${i + 1}`]: 'cur', [`1,${i}`]: 'src' });
        yield g.snap(`sold[${i}] = hold[${i - 1}] + ${p[i]} = ${sold[i]}.`);
        rest[i] = Math.max(rest[i - 1], sold[i - 1]);
        draw({ ...c, [`3,${i + 1}`]: 'cur', [`3,${i}`]: 'src', [`2,${i}`]: 'src' });
        yield g.snap(`rest[${i}] = max(rest ${rest[i - 1]}, cooled down after selling ${show(sold[i - 1])}) = ${rest[i]}.`);
      }
      const ans = Math.max(sold[n - 1], rest[n - 1]);
      draw({ [`2,${n}`]: sold[n - 1] === ans ? 'path' : '', [`3,${n}`]: rest[n - 1] === ans ? 'path' : '' });
      yield g.snap(`Answer: max(sold, rest) on the last day = ${ans} (buy 1, sell 2, rest, buy 0, sell 2).`, 'Every "stocks" variant is this table with different states');
    },
    *mcm() {
      const d = [40, 20, 30, 10, 30], n = d.length - 1, dp = Array.from({ length: n }, () => Array.from({ length: n }, () => null)), g = dpRec();
      const nm = (i) => 'M' + (i + 1);
      const draw = (c = {}) => { g.top = [strip('matrices', Array.from({ length: n }, (_, i) => `${nm(i)}: ${d[i]}×${d[i + 1]}`))]; g.tables = [{ title: 'dp[i][j] = cheapest way to multiply Mi..Mj', head: ['', ...Array.from({ length: n }, (_, j) => nm(j))], rows: dp.map((r, i) => [nm(i), ...r.map(show)]), c }]; };
      for (let i = 0; i < n; i++) dp[i][i] = 0;
      draw();
      yield g.snap('Matrix Chain Multiplication: where to put the brackets so the total multiplications are fewest. One matrix alone costs 0.', 'Try every split k: cost(i..k) + cost(k+1..j) + rows(i) × cols(k) × cols(j)');
      for (let len = 2; len <= n; len++) for (let i = 0; i + len - 1 < n; i++) {
        const j = i + len - 1; let best = Infinity, bk = -1;
        const tries = [];
        for (let k = i; k < j; k++) { const cost = dp[i][k] + dp[k + 1][j] + d[i] * d[k + 1] * d[j + 1]; tries.push(`k=${nm(k)}: ${cost}`); if (cost < best) { best = cost; bk = k; } }
        dp[i][j] = best;
        draw({ [`${i},${j + 1}`]: 'cur', [`${i},${bk + 1}`]: 'src', [`${bk + 1},${j + 1}`]: 'src' });
        yield g.snap(`${nm(i)}..${nm(j)}: best split after ${nm(bk)} → ${best}.`, tries.join(' · '));
      }
      draw({ [`0,${n}`]: 'path' });
      yield g.snap(`Answer: ${dp[0][n - 1]} multiplications. Fill by range length, because a range needs its shorter pieces first.`, 'O(n³) time, O(n²) space. Burst Balloons and cutting sticks are the same pattern');
    },
    *treeRob() {
      const nodes = [['3', 320, 60], ['2', 190, 150], ['3', 450, 150], ['3', 250, 245], ['1', 510, 245]];
      const val = [3, 2, 3, 3, 1], kids = [[1, 2], [3], [4], [], []], E = [[0, 1], [0, 2], [1, 3], [2, 4]];
      const g = rec(E, false, null, { nodes, tree: true }), N = (i) => `node ${i} (${val[i]})`, rob = [], skip = [];
      yield g.snap('House Robber III: you cannot rob a node and its parent. Post-order DFS: each node returns two numbers, (rob it, skip it), so every subtree is solved once.', 'Label = rob / skip');
      function* go(u) {
        g.nm[u] = 'path';
        for (const v of kids[u]) { g.em[eIdx(E, u, v)] = 'cmp'; yield* go(v); }
        g.nm[u] = 'cur';
        rob[u] = val[u] + kids[u].reduce((s, v) => s + skip[v], 0);
        skip[u] = kids[u].reduce((s, v) => s + Math.max(rob[v], skip[v]), 0);
        g.lab[u] = `${rob[u]} / ${skip[u]}`;
        yield g.snap(kids[u].length
          ? `${N(u)}: rob = ${val[u]} + children skipped (${kids[u].map((v) => skip[v]).join(' + ')}) = ${rob[u]}; skip = best of each child (${kids[u].map((v) => Math.max(rob[v], skip[v])).join(' + ')}) = ${skip[u]}.`
          : `${N(u)} is a leaf: rob = ${val[u]}, skip = 0.`);
        g.nm[u] = 'done';
      }
      yield* go(0);
      yield g.snap(`Answer at the root: max(${rob[0]}, ${skip[0]}) = ${Math.max(rob[0], skip[0])}. O(n): each node is visited once.`, 'Same pattern: tree diameter, binary tree cameras, max path sum');
    },
    *bitAssign() {
      const cost = [[9, 2, 7], [6, 4, 3], [5, 8, 1]], n = 3, F = 1 << n, dp = Array(F).fill(Infinity), g = dpRec();
      dp[0] = 0;
      const bits = (m) => m.toString(2).padStart(n, '0');
      const pc = (m) => m.toString(2).split('').filter((x) => x === '1').length;
      const draw = (c = {}) => {
        g.top = [strip('cost[person][job]', cost.map((r, i) => `P${i}: ${r.join(' ')}`))];
        g.tables = [{ title: 'dp[mask] = cheapest cost when the jobs in mask are taken (by persons 0, 1, ...)', head: ['mask', ...Array.from({ length: F }, (_, m) => bits(m))], rows: [['dp', ...dp.map(show)]], c }];
      };
      draw();
      yield g.snap('Assign each person one job, cheapest total. A bitmask of 3 bits says which jobs are taken. If mask has k bits set, person k is next.', `${n} jobs → 2^${n} = ${F} masks`);
      for (let m = 0; m < F; m++) {
        if (dp[m] === Infinity) continue;
        const p = pc(m); if (p === n) continue;
        const c = { [`0,${m + 1}`]: 'cur' }, msg = [];
        for (let j = 0; j < n; j++) if (!(m >> j & 1)) {
          const t = m | (1 << j), v = dp[m] + cost[p][j];
          if (v < dp[t]) { dp[t] = v; c[`0,${t + 1}`] = 'src'; }
          msg.push(`job ${j} → ${bits(t)} = ${v}`);
        }
        draw(c);
        yield g.snap(`mask ${bits(m)} (cost ${dp[m]}): person ${p} tries each free job: ${msg.join(', ')}.`);
      }
      draw({ [`0,${F}`]: 'path' });
      yield g.snap(`All jobs taken: dp[${bits(F - 1)}] = ${dp[F - 1]}. O(2ⁿ · n) instead of trying all n! orders.`, 'Travelling salesman adds "last city" to the state: dp[mask][last]');
    },
  });

  /* draw a dp frame: input strips on top, then one or more tables */
  function drawDP(f) {
    const e = YTB.esc, { top, tables } = f.dp;
    const strips = (top || []).map((s) => { const ptr = s.ptr || {}, has = s.items.some((_, i) => ptr[i]); return `<div class="dps${has ? ' hasptr' : ''}${s.items.length > 9 ? ' many' : ''}"><span>${e(s.label)}</span><div>${s.items.map((x, i) => `<i class="${s.hi[i] || ''}"><small>${i}</small>${e(x)}${ptr[i] ? `<b>${e(ptr[i])}</b>` : ''}</i>`).join('')}</div></div>`; }).join('');
    const tbls = tables.map((t) => `<div class="dpt">${t.title ? `<p>${e(t.title)}</p>` : ''}<div class="dpw"><table class="${t.head.length > 10 ? 'wide' : ''}"><thead><tr>${t.head.map((x) => `<th>${e(String(x))}</th>`).join('')}</tr></thead><tbody>${t.rows.map((row, r) => `<tr>${row.map((x, c) => (c ? `<td class="${t.c[`${r},${c}`] || ''}${x === '' ? ' em' : ''}">${e(String(x))}</td>` : `<th>${e(String(x))}</th>`)).join('')}</tr>`).join('')}</tbody></table></div></div>`).join('');
    return `<div class="dpv">${strips}<div class="dpts">${tbls}</div></div>`;
  }

  /* ---------------- searching & building blocks: arrays drawn as boxes with pointers ---------------- */
  const rangeCls = (n, lo, hi, extra = {}) => { const c = {}; for (let i = 0; i < n; i++) c[i] = i < lo || i > hi ? 'dim' : ''; return { ...c, ...extra }; };

  function* bsGeneric(a, title, intro, decide, finish) {
    const g = dpRec(); let lo = 0, hi = a.length - 1;
    const draw = (c, ptr) => { g.top = [strip(title, a, c, ptr)]; g.tables = []; };
    draw(rangeCls(a.length, lo, hi), { [lo]: 'lo', [hi]: 'hi' });
    yield g.snap(intro.note, intro.info);
    while (lo < hi) {
      const mid = (lo + hi) >> 1, d = decide(a, lo, mid, hi);
      draw(rangeCls(a.length, lo, hi, { [mid]: 'cur', ...(d.also || {}) }), { [lo]: 'lo', [hi]: lo === hi ? 'lo hi' : 'hi', [mid]: mid === lo ? 'lo mid' : 'mid' });
      yield g.snap(d.note, `lo=${lo}, mid=${mid}, hi=${hi}`);
      lo = d.lo ?? lo; hi = d.hi ?? hi;
    }
    draw(rangeCls(a.length, lo, hi, { [lo]: 'path' }), { [lo]: 'lo = hi' });
    yield g.snap(finish(a, lo), 'O(log n)');
  }

  Object.assign(V, {
    *freqMap() {
      const words = 'the cat and the hat and the bat'.split(' '), m = new Map(), g = dpRec();
      const draw = (i) => { g.top = [strip('words', words, i == null ? {} : { [i]: 'cur' })]; g.tables = []; g.ds = [{ t: 'HashMap word → count', v: [...m].map(([k, v]) => `${k}: ${v}`), hi: i == null ? [] : [[...m.keys()].indexOf(words[i])] }]; };
      draw();
      yield g.snap('Count how often each word appears. One pass: for every word, map[word] = map[word] + 1. Each lookup is O(1) on average.', 'Instead of a nested loop counting each word: O(n²) → O(n)');
      for (let i = 0; i < words.length; i++) {
        const w = words[i], had = m.get(w) || 0; m.set(w, had + 1); draw(i);
        yield g.snap(had ? `"${w}" is already in the map: ${had} → ${had + 1}.` : `"${w}" is new: put it in with count 1.`);
      }
      const best = [...m].sort((x, y) => y[1] - x[1])[0];
      g.ds[0].hi = [[...m.keys()].indexOf(best[0])];
      yield g.snap(`Most frequent: "${best[0]}" with ${best[1]}. Read the answer straight from the map.`, 'Same pattern: anagrams, first unique character, majority element');
    },
    *twoSum() {
      const a = [3, 8, 4, 1, 6], target = 10, seen = new Map(), g = dpRec();
      const draw = (i, c = {}) => { g.top = [strip('nums', a, { ...(i == null ? {} : { [i]: 'cur' }), ...c })]; g.tables = []; g.ds = [{ t: 'seen: value → index', v: [...seen].map(([k, v]) => `${k}→${v}`) }]; };
      draw();
      yield g.snap(`Two Sum: find two numbers that add up to ${target}. For each number, ask the map: have I already seen ${target} − x?`, 'One pass, O(n), instead of checking every pair, O(n²)');
      for (let i = 0; i < a.length; i++) {
        const need = target - a[i];
        if (seen.has(need)) { draw(i, { [i]: 'path', [seen.get(need)]: 'path' }); yield g.snap(`${a[i]} needs ${need}, and ${need} was seen at index ${seen.get(need)}. Answer: [${seen.get(need)}, ${i}].`); return; }
        draw(i);
        yield g.snap(`${a[i]} needs ${need}: not seen yet. Remember ${a[i]} → ${i}.`);
        seen.set(a[i], i); draw(i);
      }
    },
    *prefixK() {
      const a = [1, 2, 3, -1, 1, 2], k = 3, m = new Map([[0, 1]]), pre = [], g = dpRec();
      let sum = 0, count = 0;
      const draw = (i, c = {}) => { g.top = []; g.tables = [{ title: '', head: ['i', ...a.map((_, j) => j)], rows: [['nums', ...a], ['prefix', ...a.map((_, j) => (pre[j] ?? ''))]], c }]; g.ds = [{ t: 'map: prefix → times seen', v: [...m].map(([p, v]) => `${p}: ${v}`) }, { t: 'count', v: [count] }]; };
      draw(-1);
      yield g.snap(`Count subarrays with sum ${k}. A subarray i..j sums to k exactly when prefix[j] − prefix[i − 1] = k, so at each j look up how many earlier prefixes equal prefix[j] − k.`, 'Start the map with {0: 1}: the empty prefix');
      for (let j = 0; j < a.length; j++) {
        sum += a[j]; pre[j] = sum;
        const hit = m.get(sum - k) || 0; count += hit;
        draw(j, { [`0,${j + 1}`]: 'src', [`1,${j + 1}`]: 'cur' });
        yield g.snap(`prefix = ${sum}. Need earlier prefix ${sum} − ${k} = ${sum - k}: seen ${hit} time${hit === 1 ? '' : 's'}, so count += ${hit}.`);
        m.set(sum, (m.get(sum) || 0) + 1); draw(j, { [`1,${j + 1}`]: 'cur' });
      }
      draw(-1);
      yield g.snap(`${count} subarrays sum to ${k}. One pass, O(n). Works with negative numbers, where a sliding window would fail.`);
    },
    *productExcept() {
      const a = [1, 2, 3, 4], n = a.length, L = Array(n).fill(null), R = Array(n).fill(null), ans = Array(n).fill(null), g = dpRec();
      const draw = (c = {}) => { g.tables = [{ title: '', head: ['i', ...a.map((_, i) => i)], rows: [['nums', ...a], ['left (before i)', ...L.map(show)], ['right (after i)', ...R.map(show)], ['answer', ...ans.map(show)]], c }]; };
      draw();
      yield g.snap('Product of Array Except Self, without division. answer[i] = (product of everything left of i) × (product of everything right of i).', 'Two passes: left to right, then right to left');
      let p = 1;
      for (let i = 0; i < n; i++) { L[i] = p; draw({ [`1,${i + 1}`]: 'cur', ...(i ? { [`0,${i}`]: 'src', [`1,${i}`]: 'src' } : {}) }); yield g.snap(`left[${i}] = ${i ? `left[${i - 1}] × nums[${i - 1}] = ${p}` : '1 (nothing to the left)'}.`); p *= a[i]; }
      p = 1;
      for (let i = n - 1; i >= 0; i--) { R[i] = p; draw({ [`2,${i + 1}`]: 'cur', ...(i < n - 1 ? { [`0,${i + 2}`]: 'src', [`2,${i + 2}`]: 'src' } : {}) }); yield g.snap(`right[${i}] = ${i < n - 1 ? `right[${i + 1}] × nums[${i + 1}] = ${p}` : '1 (nothing to the right)'}.`); p *= a[i]; }
      for (let i = 0; i < n; i++) { ans[i] = L[i] * R[i]; draw({ [`3,${i + 1}`]: 'cur', [`1,${i + 1}`]: 'src', [`2,${i + 1}`]: 'src' }); yield g.snap(`answer[${i}] = ${L[i]} × ${R[i]} = ${ans[i]}.`); }
      draw(Object.fromEntries(a.map((_, i) => [`3,${i + 1}`, 'path'])));
      yield g.snap('Done in O(n). Follow-up: store left in the answer array and keep right as one running variable for O(1) extra space.');
    },
    *rainWater() {
      const h = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1], n = h.length, L = Array(n).fill(null), R = Array(n).fill(null), W = Array(n).fill(null), g = dpRec();
      const draw = (c = {}) => { g.tables = [{ title: '', head: ['i', ...h.map((_, i) => i)], rows: [['height', ...h], ['max left', ...L.map(show)], ['max right', ...R.map(show)], ['water', ...W.map(show)]], c }]; };
      draw();
      yield g.snap('Trapping Rain Water: water above bar i = min(highest bar on its left, highest on its right) − its own height. Precompute both sides.', 'Prefix max from the left, suffix max from the right');
      for (let i = 0; i < n; i++) { L[i] = Math.max(i ? L[i - 1] : 0, h[i]); }
      draw(Object.fromEntries(h.map((_, i) => [`1,${i + 1}`, 'cur'])));
      yield g.snap('Left pass: max left[i] = max(max left[i − 1], height[i]).');
      for (let i = n - 1; i >= 0; i--) { R[i] = Math.max(i < n - 1 ? R[i + 1] : 0, h[i]); }
      draw(Object.fromEntries(h.map((_, i) => [`2,${i + 1}`, 'cur'])));
      yield g.snap('Right pass: max right[i] = max(max right[i + 1], height[i]).');
      let total = 0;
      for (let i = 0; i < n; i++) {
        W[i] = Math.min(L[i], R[i]) - h[i]; total += W[i];
        if (!W[i]) continue;
        draw({ [`3,${i + 1}`]: 'cur', [`1,${i + 1}`]: 'src', [`2,${i + 1}`]: 'src', [`0,${i + 1}`]: 'src' });
        yield g.snap(`i=${i}: min(${L[i]}, ${R[i]}) − ${h[i]} = ${W[i]} unit${W[i] > 1 ? 's' : ''} of water.`, `Total so far: ${total}`);
      }
      draw(Object.fromEntries(h.map((_, i) => [`3,${i + 1}`, W[i] ? 'path' : ''])));
      yield g.snap(`Total water: ${total}. O(n) time, O(n) space; two pointers can do it in O(1) space.`);
    },
    *diffArray() {
      const n = 5, books = [[1, 2, 10], [2, 3, 20], [2, 5, 25]], diff = Array(n + 2).fill(0), res = Array(n + 1).fill(null), g = dpRec();
      const draw = (c = {}, b = null) => { g.top = [strip('bookings [first, last, seats]', books.map((x) => `[${x.join(', ')}]`), b == null ? {} : { [b]: 'cur' })]; g.tables = [{ title: '', head: ['flight', ...Array.from({ length: n + 1 }, (_, i) => i + 1)], rows: [['diff', ...diff.slice(1, n + 2)], ['seats', ...res.slice(1).map(show), '']], c }]; };
      draw();
      yield g.snap('Corporate Flight Bookings. Adding seats to every flight in a range one by one is slow. Instead write +seats where the range starts and −seats just after it ends.', 'Each update is O(1), whatever the range length');
      for (let b = 0; b < books.length; b++) {
        const [l, r, v] = books[b];
        diff[l] += v; diff[r + 1] -= v;
        draw({ [`0,${l}`]: 'cur', [`0,${r + 1}`]: 'src' }, b);
        yield g.snap(`Booking [${l}, ${r}, ${v}]: diff[${l}] += ${v}, diff[${r + 1}] −= ${v}.`);
      }
      let run = 0;
      for (let i = 1; i <= n; i++) { run += diff[i]; res[i] = run; draw({ [`1,${i}`]: 'cur', [`0,${i}`]: 'src' }); yield g.snap(`Running sum of diff up to flight ${i}: ${run} seats.`); }
      draw(Object.fromEntries(Array.from({ length: n }, (_, i) => [`1,${i + 1}`, 'path'])));
      yield g.snap(`Seats per flight: ${res.slice(1).join(', ')}. O(updates + n) instead of O(updates × n).`, 'The 2D version (add to a rectangle) uses four corner marks');
    },
    *cyclicSort() {
      const a = [4, 3, 2, 7, 8, 2, 3, 1], g = dpRec();
      let i = 0;
      const draw = (c = {}, ptr = {}) => { g.top = [strip('nums', a, c, ptr), strip('home of', a.map((_, k) => k + 1))]; g.tables = []; };
      draw({}, { 0: 'i' });
      yield g.snap('Cyclic Sort: values are 1..n, so value v belongs at index v − 1. At each i, swap a[i] to its home until a[i] is home or its home already holds the same value.', 'Each swap puts one number home for good: O(n) total');
      while (i < a.length) {
        const v = a[i], home = v - 1;
        if (a[home] !== v) {
          draw({ [i]: 'cur', [home]: 'src' }, { [i]: 'i' });
          yield g.snap(`a[${i}] = ${v} belongs at index ${home}, which holds ${a[home]}. Swap them.`);
          [a[i], a[home]] = [a[home], a[i]];
          draw({ [home]: 'path' }, { [i]: 'i' });
          yield g.snap(`${v} is home. Stay at i = ${i} and check the new value ${a[i]}.`);
        } else {
          draw({ [i]: home === i ? 'path' : 'dim' }, { [i]: 'i' });
          yield g.snap(home === i ? `a[${i}] = ${v} is already home. Move on.` : `a[${i}] = ${v} is a duplicate: its home ${home} already holds ${v}. Move on.`);
          i++;
        }
      }
      const miss = a.map((v, k) => (v !== k + 1 ? k : -1)).filter((k) => k >= 0);
      draw(Object.fromEntries(a.map((v, k) => [k, v === k + 1 ? 'path' : 'cur'])));
      yield g.snap(`Now scan: every index whose value is not index + 1 is a missing number: ${miss.map((k) => k + 1).join(', ')}. The values sitting there (${miss.map((k) => a[k]).join(', ')}) are the duplicates.`, 'Missing Number, Find All Duplicates, First Missing Positive');
    },
    *indexMark() {
      const a = [4, 3, 2, 7, 8, 2, 3, 1], g = dpRec(), dup = [];
      const draw = (c = {}, ptr = {}) => { g.top = [strip('nums', a, c, ptr)]; g.tables = []; g.ds = [{ t: 'appears twice', v: dup }]; };
      draw();
      yield g.snap('Values are 1..n, so use the array as its own "seen" set: value v owns index v − 1. Seeing v flips a[v − 1] negative. Already negative means v was seen before.', 'O(n) time, O(1) extra space');
      for (let i = 0; i < a.length; i++) {
        const v = Math.abs(a[i]), k = v - 1;
        if (a[k] < 0) { dup.push(v); draw({ [i]: 'cur', [k]: 'path' }, { [i]: 'i' }); yield g.snap(`Read ${v} (use |a[${i}]|). a[${k}] is already negative: ${v} was seen before. Duplicate!`); }
        else { a[k] = -a[k]; draw({ [i]: 'cur', [k]: 'src' }, { [i]: 'i' }); yield g.snap(`Read ${v}. Flip a[${k}] to ${a[k]} to mark "${v} seen".`); }
      }
      draw(Object.fromEntries(a.map((v, k) => [k, v > 0 ? 'path' : ''])));
      yield g.snap(`Duplicates: ${dup.join(', ')}. Any index still positive was never marked, so index + 1 is missing: ${a.map((v, k) => (v > 0 ? k + 1 : null)).filter(Boolean).join(', ')}.`, 'Restore the signs afterwards if the input must not change');
    },
    *boyerMoore() {
      const a = [2, 2, 1, 1, 1, 2, 2], g = dpRec();
      let cand = null, cnt = 0;
      const draw = (i) => { g.top = [strip('nums', a, i == null ? {} : { [i]: 'cur' })]; g.tables = []; g.ds = [{ t: 'candidate', v: [cand ?? '—'] }, { t: 'count', v: [cnt] }]; };
      draw();
      yield g.snap('Majority Element (appears more than n/2 times). Think of it as a fight: every different value cancels one vote. A true majority cannot be cancelled out.', 'O(n) time, O(1) space');
      for (let i = 0; i < a.length; i++) {
        let msg;
        if (!cnt) { cand = a[i]; cnt = 1; msg = `Count is 0: ${a[i]} becomes the candidate, count 1.`; }
        else if (a[i] === cand) { cnt++; msg = `${a[i]} matches the candidate: count up to ${cnt}.`; }
        else { cnt--; msg = `${a[i]} differs: they cancel, count down to ${cnt}.`; }
        draw(i); yield g.snap(msg);
      }
      draw();
      yield g.snap(`Candidate ${cand} survives. If a majority is not guaranteed, do one more pass to count it.`);
    },
    *boyerMoore3() {
      const a = [3, 2, 3, 1, 1, 1, 2, 1], g = dpRec();
      let c1 = null, n1 = 0, c2 = null, n2 = 0;
      const draw = (i, c = {}) => { g.top = [strip('nums', a, { ...(i == null ? {} : { [i]: 'cur' }), ...c })]; g.tables = []; g.ds = [{ t: 'candidate 1', v: [`${c1 ?? '—'} (${n1})`] }, { t: 'candidate 2', v: [`${c2 ?? '—'} (${n2})`] }]; };
      draw();
      yield g.snap(`More than n/3 times: at most 2 values can qualify, so keep 2 candidates. A value different from both cancels one vote from each.`, `n = ${a.length}, so a winner needs more than ${Math.floor(a.length / 3)}`);
      for (let i = 0; i < a.length; i++) {
        const x = a[i]; let msg;
        if (x === c1) { n1++; msg = `${x} = candidate 1: count up.`; }
        else if (x === c2) { n2++; msg = `${x} = candidate 2: count up.`; }
        else if (!n1) { c1 = x; n1 = 1; msg = `Slot 1 is empty: ${x} takes it.`; }
        else if (!n2) { c2 = x; n2 = 1; msg = `Slot 2 is empty: ${x} takes it.`; }
        else { n1--; n2--; msg = `${x} matches neither: both counts go down.`; }
        draw(i); yield g.snap(msg);
      }
      const res = [c1, c2].filter((c) => c != null && a.filter((x) => x === c).length > a.length / 3).sort((x, y) => x - y);
      draw(null, Object.fromEntries(a.map((x, i) => [i, res.includes(x) ? 'path' : ''])));
      yield g.snap(`Second pass to verify the counts: ${res.join(', ')} appear${res.length === 1 ? 's' : ''} more than n/3 times.`, 'The verify pass is required here: survivors are only candidates');
    },
    *rotMin() {
      yield* bsGeneric([15, 18, 2, 3, 6, 12], 'nums',
        { note: 'Find the minimum of a rotated sorted array. Compare mid with hi: if a[mid] > a[hi], the drop (and the minimum) is to the right of mid.', info: 'Keep hi = mid when mid might be the answer' },
        (a, lo, mid, hi) => (a[mid] > a[hi]
          ? { note: `a[mid] = ${a[mid]} > a[hi] = ${a[hi]}: the right half contains the drop. lo = mid + 1.`, lo: mid + 1, also: { [hi]: 'src' } }
          : { note: `a[mid] = ${a[mid]} ≤ a[hi] = ${a[hi]}: mid..hi is sorted, so the minimum is mid or to its left. hi = mid.`, hi: mid, also: { [hi]: 'src' } }),
        (a, i) => `Minimum ${a[i]} at index ${i}, so the array was rotated ${i} times.`);
    },
    *searchRot() {
      const a = [4, 5, 6, 7, 0, 1, 2], t = 0, g = dpRec();
      let lo = 0, hi = a.length - 1;
      const draw = (c, ptr) => { g.top = [strip('nums', a, c, ptr)]; g.tables = []; };
      draw(rangeCls(a.length, lo, hi), { [lo]: 'lo', [hi]: 'hi' });
      yield g.snap(`Search ${t} in a rotated sorted array. At every step one half is fully sorted. If the target lies inside that sorted half go there, otherwise go to the other half.`, '');
      while (lo <= hi) {
        const mid = (lo + hi) >> 1, c = rangeCls(a.length, lo, hi, { [mid]: 'cur' }), ptr = { [lo]: 'lo', [hi]: 'hi', [mid]: 'mid' };
        if (a[mid] === t) { draw({ ...c, [mid]: 'path' }, ptr); yield g.snap(`a[${mid}] = ${t}. Found at index ${mid}.`, 'O(log n)'); return; }
        let msg;
        if (a[lo] <= a[mid]) {
          for (let k = lo; k <= mid; k++) if (k !== mid) c[k] = 'src';
          if (a[lo] <= t && t < a[mid]) { msg = `Left half ${a[lo]}..${a[mid]} is sorted and holds ${t}: go left.`; hi = mid - 1; }
          else { msg = `Left half ${a[lo]}..${a[mid]} is sorted but ${t} is not in it: go right.`; lo = mid + 1; }
        } else {
          for (let k = mid; k <= hi; k++) if (k !== mid) c[k] = 'src';
          if (a[mid] < t && t <= a[hi]) { msg = `Right half ${a[mid]}..${a[hi]} is sorted and holds ${t}: go right.`; lo = mid + 1; }
          else { msg = `Right half ${a[mid]}..${a[hi]} is sorted but ${t} is not in it: go left.`; hi = mid - 1; }
        }
        draw(c, ptr); yield g.snap(msg, 'Amber = the half that is sorted');
      }
      yield g.snap(`${t} is not in the array: return -1.`);
    },
    *peakBs() {
      yield* bsGeneric([1, 2, 1, 3, 5, 6, 4], 'nums',
        { note: 'Find a peak (bigger than both neighbours). Look at mid and mid + 1: if the slope goes up, a peak must exist on the right.', info: 'The array does not need to be sorted' },
        (a, lo, mid) => (a[mid] < a[mid + 1]
          ? { note: `${a[mid]} < ${a[mid + 1]}: going uphill, so a peak is to the right. lo = mid + 1.`, lo: mid + 1, also: { [mid + 1]: 'src' } }
          : { note: `${a[mid]} > ${a[mid + 1]}: going downhill, so mid or something left of it is a peak. hi = mid.`, hi: mid, also: { [mid + 1]: 'src' } }),
        (a, i) => `Peak ${a[i]} at index ${i}.`);
    },
    *singleBs() {
      yield* bsGeneric([1, 1, 2, 3, 3, 4, 4, 8, 8], 'nums',
        { note: 'Single Element in a Sorted Array: every value appears twice except one. Before the single one, pairs start at even indexes; after it, at odd ones.', info: 'Check pairs from an even mid' },
        (a, lo, mid) => {
          const m = mid % 2 ? mid - 1 : mid;
          return a[m] === a[m + 1]
            ? { note: `Even index ${m}: a[${m}] = a[${m + 1}] = ${a[m]}, the pair is intact, so the single element is further right. lo = ${m + 2}.`, lo: m + 2, also: { [m]: 'src', [m + 1]: 'src' } }
            : { note: `Even index ${m}: a[${m}] = ${a[m]} ≠ a[${m + 1}] = ${a[m + 1]}, the pairing broke at or before ${m}. hi = ${m}.`, hi: m, also: { [m]: 'src' } };
        },
        (a, i) => `The single element is ${a[i]} at index ${i}.`);
    },
    *bsAnswer() {
      const w = [3, 2, 2, 4, 1, 4], D = 3, g = dpRec();
      let lo = Math.max(...w), hi = w.reduce((s, x) => s + x, 0);
      const caps = Array.from({ length: hi - lo + 1 }, (_, i) => lo + i), ok = {};
      const days = (cap) => { let d = 1, load = 0; const which = []; for (const x of w) { if (load + x > cap) { d++; load = 0; } load += x; which.push('d' + d); } return [d, which]; };
      const draw = (c = {}, which = null) => {
        g.top = [strip('packages (day)', w, {}, which ? Object.fromEntries(which.map((x, i) => [i, x])) : {}), strip('capacity', caps, c, Object.fromEntries(caps.map((c2, i) => [i, ok[c2] || ''])))];
        g.tables = [];
      };
      const range = () => Object.fromEntries(caps.map((c2, i) => [i, c2 < lo || c2 > hi ? 'dim' : '']));
      draw(range());
      yield g.snap(`Ship packages in order within ${D} days. Answer is between ${lo} (the heaviest package) and ${hi} (everything in one day). Bigger capacity never makes it worse, so binary search the capacity.`, 'Check(cap): greedily fill each day, count the days');
      while (lo < hi) {
        const mid = (lo + hi) >> 1, [d, which] = days(mid), good = d <= D;
        ok[mid] = good ? 'yes' : 'no';
        draw({ ...range(), [mid - caps[0]]: 'cur' }, which);
        yield g.snap(`Try capacity ${mid}: it takes ${d} days. ${good ? `That fits, so try smaller: hi = ${mid}.` : `Too many, so it must be bigger: lo = ${mid + 1}.`}`, `lo=${lo}, hi=${hi}`);
        if (good) hi = mid; else lo = mid + 1;
        draw(range(), which);
      }
      const [, which] = days(lo); ok[lo] = 'yes';
      draw({ ...range(), [lo - caps[0]]: 'path' }, which);
      yield g.snap(`Smallest capacity that works: ${lo}. O(n log(sum)): a cheap check run log(range) times.`, 'Koko Eating Bananas, split array largest sum, minimum days for bouquets');
    },
    *matrixStair() {
      const M = [[1, 4, 7, 11], [2, 5, 8, 12], [3, 6, 9, 16], [10, 13, 14, 17]], t = 9, g = dpRec();
      let r = 0, c = M[0].length - 1;
      const gone = {};
      const draw = (extra = {}) => { g.tables = [{ title: 'rows and columns sorted ascending', head: ['', ...M[0].map((_, j) => j)], rows: M.map((row, i) => [i, ...row]), c: { ...gone, ...extra } }]; };
      draw({ [`0,${c + 1}`]: 'cur' });
      yield g.snap(`Search ${t}. Start at the top-right corner: everything left of it is smaller, everything below is bigger. So every comparison throws away a whole row or column.`, 'O(rows + cols)');
      while (r < M.length && c >= 0) {
        const v = M[r][c];
        if (v === t) { draw({ [`${r},${c + 1}`]: 'path' }); yield g.snap(`${v} = ${t}: found at (${r}, ${c}).`); return; }
        if (v > t) { for (let i = r; i < M.length; i++) gone[`${i},${c + 1}`] = 'dim'; c--; draw(c >= 0 ? { [`${r},${c + 1}`]: 'cur' } : {}); yield g.snap(`${v} > ${t}: the whole column below is even bigger. Drop it, move left.`); }
        else { for (let j = 0; j <= c; j++) gone[`${r},${j + 1}`] = 'dim'; r++; draw(r < M.length ? { [`${r},${c + 1}`]: 'cur' } : {}); yield g.snap(`${v} < ${t}: the whole row to the left is even smaller. Drop it, move down.`); }
      }
      yield g.snap(`Walked off the matrix: ${t} is not there.`);
    },
    *countNeg() {
      const M = [[4, 3, 2, -1], [3, 2, 1, -1], [1, 1, -1, -2], [-1, -1, -2, -3]], g = dpRec(), mark = {};
      let r = M.length - 1, c = 0, count = 0;
      const draw = (extra = {}) => { g.tables = [{ title: 'rows and columns sorted descending', head: ['', ...M[0].map((_, j) => j)], rows: M.map((row, i) => [i, ...row]), c: { ...mark, ...extra } }]; g.ds = [{ t: 'negatives', v: [count] }]; };
      draw({ [`${r},1`]: 'cur' });
      yield g.snap('Count negatives in a matrix sorted in decreasing order. Start bottom-left. A negative there means everything to its right in that row is negative too.', 'O(rows + cols)');
      while (r >= 0 && c < M[0].length) {
        if (M[r][c] < 0) {
          const k = M[0].length - c; count += k;
          for (let j = c; j < M[0].length; j++) mark[`${r},${j + 1}`] = 'path';
          r--; draw(r >= 0 ? { [`${r},${c + 1}`]: 'cur' } : {});
          yield g.snap(`Negative: the rest of row ${r + 1} from column ${c} is negative too, +${k}. Move up.`);
        } else { c++; draw(c < M[0].length ? { [`${r},${c + 1}`]: 'cur' } : {}); yield g.snap(`Not negative: move right.`); }
      }
      draw();
      yield g.snap(`${count} negatives, checking only ${M.length + M[0].length} cells instead of all ${M.length * M[0].length}.`);
    },
    *medianTwo() {
      const A = [1, 3, 8, 9, 15], B = [7, 11, 18, 19, 21, 25], m = A.length, n = B.length, half = (m + n + 1) >> 1, g = dpRec();
      let lo = 0, hi = m;
      const v = (x) => (x === -Infinity ? '−∞' : x === Infinity ? '∞' : x);
      const draw = (i, j) => {
        g.top = [strip('A (smaller)', A, Object.fromEntries(A.map((_, k) => [k, k < i ? 'lft' : ''])), { [i - 1]: 'maxL', [i]: 'minR' }), strip('B', B, Object.fromEntries(B.map((_, k) => [k, k < j ? 'lft' : ''])), { [j - 1]: 'maxL', [j]: 'minR' })];
        g.tables = [];
      };
      draw(0, 0);
      yield g.snap(`Median of two sorted arrays (${m + n} numbers). Cut A after i items and B after j = ${half} − i items, so the left side holds ${half}. The cut is right when every left value ≤ every right value.`, 'Binary search i over the smaller array: O(log(min(m, n)))');
      while (lo <= hi) {
        const i = (lo + hi) >> 1, j = half - i;
        const aL = i ? A[i - 1] : -Infinity, aR = i < m ? A[i] : Infinity, bL = j ? B[j - 1] : -Infinity, bR = j < n ? B[j] : Infinity;
        draw(i, j);
        g.ds = [{ t: 'A left max / right min', v: [v(aL), v(aR)] }, { t: 'B left max / right min', v: [v(bL), v(bR)] }];
        if (aL <= bR && bL <= aR) {
          const med = (m + n) % 2 ? Math.max(aL, bL) : (Math.max(aL, bL) + Math.min(aR, bR)) / 2;
          yield g.snap(`i = ${i}, j = ${j}: ${v(aL)} ≤ ${v(bR)} and ${v(bL)} ≤ ${v(aR)}. Valid cut! Odd total, so the median is the biggest left value: max(${v(aL)}, ${v(bL)}) = ${med}.`, 'Even total: average of max(left) and min(right)');
          return;
        }
        if (aL > bR) { yield g.snap(`i = ${i}, j = ${j}: A's left max ${v(aL)} > B's right min ${v(bR)}. Too much from A: move the cut left.`); hi = i - 1; }
        else { yield g.snap(`i = ${i}, j = ${j}: B's left max ${v(bL)} > A's right min ${v(aR)}. Too little from A: move the cut right.`); lo = i + 1; }
      }
    },
  });

  /* ---------------- two pointers, sliding window, linked lists, stacks ---------------- */
  const span = (n, lo, hi, cls = 'lft') => { const c = {}; for (let i = Math.max(0, lo); i <= hi && i < n; i++) c[i] = cls; return c; };
  const ptrs = (pairs) => { const p = {}; pairs.forEach(([i, l]) => { if (i == null || i < 0) return; p[i] = p[i] ? p[i] + ' ' + l : l; }); return p; };
  const rowX = (n, x0 = 60, x1 = 585) => Array.from({ length: n }, (_, i) => (n === 1 ? (x0 + x1) / 2 : x0 + (i * (x1 - x0)) / (n - 1)));

  /* linked lists are drawn with the graph drawer: fixed node spots, and arrows rebuilt from next[] every frame */
  function listRec(labels, pos, opt = {}) {
    const nodes = labels.map((l, i) => [String(l), pos[i][0], pos[i][1]]);
    const g = rec([], true, null, { nodes, tree: true });
    g.next = labels.map(() => null);
    g.extra = [];
    g.show = new Set(labels.map((_, i) => i));
    g.frame = (note, info, ptr = {}, cls = {}, ecls = {}) => {
      clr(g.nm); clr(g.lab); clr(g.em);
      g.edges = [];
      g.next.forEach((v, u) => { if (v != null && g.show.has(u) && g.show.has(v)) { const k = g.edges.push([u, v]) - 1; if (ecls[`${u},${v}`]) g.em[k] = ecls[`${u},${v}`]; } });
      g.extra.forEach(([u, v, c]) => { if (g.show.has(u) && g.show.has(v)) { const k = g.edges.push([u, v]) - 1; g.em[k] = c; } });
      Object.assign(g.nm, cls); Object.entries(ptr).forEach(([i, l]) => (g.lab[i] = l));
      g.hide = labels.map((_, i) => i).filter((i) => !g.show.has(i));
      return g.snap(note, info);
    };
    return g;
  }
  const lp = (obj) => { const o = {}; Object.entries(obj).forEach(([l, i]) => { if (i == null || i < 0) return; o[i] = o[i] ? o[i] + ' · ' + l : l; }); return o; };

  Object.assign(V, {
    /* ----- two pointers ----- */
    *removeDups() {
      const a = [1, 1, 2, 3, 3, 3, 4], g = dpRec();
      let w = 1;
      const draw = (r, c = {}) => { g.top = [strip('nums', a, { ...span(a.length, 0, w - 1, 'path'), ...c }, ptrs([[w, 'write'], [r, 'read']]))]; g.tables = []; };
      draw(1);
      yield g.snap('Remove duplicates from a sorted array in place. read scans every element; write is where the next new value goes. Green = the kept part.', 'O(n) time, O(1) space');
      for (let r = 1; r < a.length; r++) {
        if (a[r] !== a[w - 1]) { a[w] = a[r]; draw(r, { [r]: 'cur', [w]: 'src' }); yield g.snap(`a[read] = ${a[r]} is new (≠ ${a[w - 1]}): copy it to a[${w}], move write.`); w++; }
        else { draw(r, { [r]: 'dim' }); yield g.snap(`a[read] = ${a[r]} equals the last kept value: skip it.`); }
      }
      draw(-1);
      yield g.snap(`New length ${w}: ${a.slice(0, w).join(', ')}. Whatever is after index ${w - 1} does not matter.`);
    },
    *moveZeroes() {
      const a = [0, 1, 0, 3, 12], g = dpRec();
      let w = 0;
      const draw = (r, c = {}) => { g.top = [strip('nums', a, { ...span(a.length, 0, w - 1, 'path'), ...c }, ptrs([[w, 'write'], [r, 'read']]))]; g.tables = []; };
      draw(0);
      yield g.snap('Move Zeroes: keep the order of the non-zeros. Every non-zero read is swapped into the write spot.', 'Same read/write pattern');
      for (let r = 0; r < a.length; r++) {
        if (a[r]) { [a[w], a[r]] = [a[r], a[w]]; draw(r, { [r]: 'src', [w]: 'cur' }); yield g.snap(`${a[w]} is non-zero: swap it into position ${w}, move write.`); w++; }
        else { draw(r, { [r]: 'dim' }); yield g.snap('Zero: leave it, it will drift to the back.'); }
      }
      draw(-1);
      yield g.snap(`Done: ${a.join(', ')}.`);
    },
    *threeSum() {
      const a = [-1, 0, 1, 2, -1, -4].sort((x, y) => x - y), n = a.length, g = dpRec(), found = [];
      const draw = (c, p) => { g.top = [strip('sorted', a, c, p)]; g.tables = []; g.ds = [{ t: 'triplets', v: found.map((t) => `[${t.join(',')}]`) }]; };
      draw({}, {});
      yield g.snap('3Sum = 0. Sort first. Fix a[i], then two pointers on the rest look for a pair summing to −a[i].', 'O(n²) instead of O(n³)');
      for (let i = 0; i < n - 2; i++) {
        if (i && a[i] === a[i - 1]) { draw({ [i]: 'dim' }, ptrs([[i, 'i']])); yield g.snap(`a[${i}] = ${a[i]} repeats the previous fixed value: skip it to avoid duplicate triplets.`); continue; }
        let l = i + 1, r = n - 1;
        while (l < r) {
          const s = a[i] + a[l] + a[r], c = { [i]: 'cur', [l]: 'src', [r]: 'src' }, p = ptrs([[i, 'i'], [l, 'l'], [r, 'r']]);
          if (s === 0) {
            found.push([a[i], a[l], a[r]]); draw({ [i]: 'path', [l]: 'path', [r]: 'path' }, p);
            yield g.snap(`${a[i]} + ${a[l]} + ${a[r]} = 0. Found one! Move both pointers and skip repeats.`);
            l++; r--; while (l < r && a[l] === a[l - 1]) l++; while (l < r && a[r] === a[r + 1]) r--;
          } else if (s < 0) { draw(c, p); yield g.snap(`${a[i]} + ${a[l]} + ${a[r]} = ${s} < 0: too small, move l right.`); l++; }
          else { draw(c, p); yield g.snap(`${a[i]} + ${a[l]} + ${a[r]} = ${s} > 0: too big, move r left.`); r--; }
        }
      }
      draw({}, {});
      yield g.snap(`Triplets: ${found.map((t) => `[${t.join(', ')}]`).join(' ')}. 4Sum adds one more fixed loop.`);
    },
    *trapTwo() {
      const h = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1], g = dpRec(), water = h.map(() => '');
      let l = 0, r = h.length - 1, lm = 0, rm = 0, total = 0;
      const draw = (c = {}) => { g.top = [strip('height', h, c, ptrs([[l, 'l'], [r, 'r']])), strip('water', water)]; g.tables = []; g.ds = [{ t: 'leftMax / rightMax', v: [lm, rm] }, { t: 'total', v: [total] }]; };
      draw();
      yield g.snap('Trapping Rain Water with two pointers. Water at a bar = min(max left, max right) − height. Whichever side has the smaller max is already decided, so process that side.', 'O(n) time, O(1) space');
      while (l <= r) {
        if (h[l] <= h[r]) {
          if (h[l] >= lm) { lm = h[l]; water[l] = 0; draw({ [l]: 'cur' }); yield g.snap(`Left side is lower. ${h[l]} is a new leftMax: no water on it.`); }
          else { water[l] = lm - h[l]; total += water[l]; draw({ [l]: 'path' }); yield g.snap(`Left side is lower. leftMax ${lm} − ${h[l]} = ${water[l]} water at ${l}.`); }
          l++;
        } else {
          if (h[r] >= rm) { rm = h[r]; water[r] = 0; draw({ [r]: 'cur' }); yield g.snap(`Right side is lower. ${h[r]} is a new rightMax: no water on it.`); }
          else { water[r] = rm - h[r]; total += water[r]; draw({ [r]: 'path' }); yield g.snap(`Right side is lower. rightMax ${rm} − ${h[r]} = ${water[r]} water at ${r}.`); }
          r--;
        }
      }
      draw();
      yield g.snap(`Total water: ${total}.`);
    },

    /* ----- sliding window ----- */
    *shortestWin() {
      const a = [2, 3, 1, 2, 4, 3], T = 7, g = dpRec();
      let l = 0, sum = 0, best = Infinity, bl = -1;
      const draw = (r, c = {}) => { g.top = [strip('nums', a, { ...span(a.length, l, r), ...c }, ptrs([[l, 'l'], [r, 'r']]))]; g.tables = []; g.ds = [{ t: 'window sum', v: [sum] }, { t: 'shortest so far', v: [best === Infinity ? '—' : best] }]; };
      draw(-1);
      yield g.snap(`Shortest subarray with sum ≥ ${T}. Grow with r until the window is valid, then shrink from l while it stays valid, recording the length.`, 'Each index enters and leaves once: O(n)');
      for (let r = 0; r < a.length; r++) {
        sum += a[r]; draw(r, { [r]: 'cur' });
        yield g.snap(`Add ${a[r]}: sum = ${sum}${sum >= T ? `, valid (≥ ${T}).` : '.'}`);
        while (sum >= T) {
          if (r - l + 1 < best) { best = r - l + 1; bl = l; }
          draw(r, { [l]: 'src' });
          yield g.snap(`Valid, length ${r - l + 1}. Best = ${best}. Try shrinking: drop ${a[l]}.`);
          sum -= a[l]; l++;
        }
      }
      draw(-1, bl >= 0 ? span(a.length, bl, bl + best - 1, 'path') : {});
      yield g.snap(best === Infinity ? 'No window reaches the target: 0.' : `Shortest length: ${best}.`);
    },
    *atMostK() {
      const a = [1, 2, 1, 2, 3], K = 2, g = dpRec(), res = {};
      function* atMost(k) {
        const cnt = new Map(); let l = 0, total = 0;
        const draw = (r, c = {}) => { g.top = [strip('nums', a, { ...span(a.length, l, r), ...c }, ptrs([[l, 'l'], [r, 'r']]))]; g.tables = []; g.ds = [{ t: `atMost(${k}) count`, v: [total] }, { t: 'counts in window', v: [...cnt].map(([x, v]) => `${x}:${v}`) }]; };
        for (let r = 0; r < a.length; r++) {
          cnt.set(a[r], (cnt.get(a[r]) || 0) + 1);
          while (cnt.size > k) { const x = a[l]; cnt.set(x, cnt.get(x) - 1); if (!cnt.get(x)) cnt.delete(x); l++; draw(r, { [r]: 'cur' }); yield g.snap(`More than ${k} distinct: shrink, drop ${x}.`); }
          total += r - l + 1; draw(r, { [r]: 'cur' });
          yield g.snap(`Window ${l}..${r} has ≤ ${k} distinct. Every subarray ending at r and starting in it counts: +${r - l + 1}.`, `atMost(${k}) so far: ${total}`);
        }
        res[k] = total;
      }
      g.top = [strip('nums', a)]; g.tables = [];
      yield g.snap(`Count subarrays with EXACTLY ${K} distinct numbers. "Exactly" is awkward to slide, "at most" is easy: exactly(${K}) = atMost(${K}) − atMost(${K - 1}).`, '');
      yield* atMost(K);
      yield g.snap(`atMost(${K}) = ${res[K]}. Now the same pass with k = ${K - 1}.`);
      yield* atMost(K - 1);
      g.ds = [{ t: 'answer', v: [`${res[K]} − ${res[K - 1]} = ${res[K] - res[K - 1]}`] }];
      yield g.snap(`Exactly ${K} distinct: ${res[K]} − ${res[K - 1]} = ${res[K] - res[K - 1]}.`, 'Same trick: count nice subarrays, binary subarrays with sum');
    },
    *anagramWin() {
      const s = 'cbaebabacd', p = 'abc', k = p.length, g = dpRec(), need = {}, win = {}, out = [];
      for (const ch of p) need[ch] = (need[ch] || 0) + 1;
      const fmt = (o) => Object.keys(o).filter((x) => o[x]).sort().map((x) => `${x}:${o[x]}`);
      const draw = (l, r, c = {}) => { g.top = [strip('s', [...s], { ...span(s.length, l, r), ...c }, ptrs([[l, 'l'], [r, 'r']]))]; g.tables = []; g.ds = [{ t: `need ("${p}")`, v: fmt(need) }, { t: 'window counts', v: fmt(win) }, { t: 'starts found', v: out }]; };
      draw(-1, -1);
      yield g.snap(`Find All Anagrams of "${p}" in "${s}". Slide a window of length ${k}; compare letter counts (26 numbers) instead of sorting.`, 'O(n · 26)');
      for (let r = 0; r < s.length; r++) {
        win[s[r]] = (win[s[r]] || 0) + 1;
        const l = r - k + 1;
        if (l > 0) win[s[l - 1]]--;
        if (l < 0) { draw(0, r, { [r]: 'cur' }); yield g.snap(`Add '${s[r]}'. Window not full yet.`); continue; }
        const ok = Object.keys(need).every((x) => need[x] === (win[x] || 0)) && Object.keys(win).every((x) => !win[x] || need[x]);
        if (ok) out.push(l);
        draw(l, r, ok ? span(s.length, l, r, 'path') : { [r]: 'cur' });
        yield g.snap(`${l > 0 ? `'${s[l - 1]}' leaves, ` : ''}'${s[r]}' enters. "${s.slice(l, r + 1)}": ${ok ? `counts match, anagram at ${l}!` : 'counts differ.'}`);
      }
      draw(-1, -1);
      yield g.snap(`Anagrams start at ${out.join(', ')}.`);
    },
    *dequeMax() {
      const a = [1, 3, -1, -3, 5, 3, 6, 7], k = 3, g = dpRec(), dq = [], out = [];
      const draw = (i, c = {}) => { g.top = [strip('nums', a, { ...span(a.length, i - k + 1, i), ...c }, ptrs([[i, 'i']])), strip('max', out)]; g.tables = []; g.ds = [{ t: 'deque (front → back), values', v: dq.map((j) => `${a[j]} (i${j})`) }]; };
      draw(-1);
      yield g.snap(`Sliding Window Maximum, k = ${k}. The deque keeps indexes whose values go DOWN from front to back. The front is always the window's max.`, 'Each index is pushed and popped once: O(n)');
      for (let i = 0; i < a.length; i++) {
        const popped = [];
        if (dq.length && dq[0] <= i - k) { const j = dq.shift(); draw(i, { [j]: 'dim' }); yield g.snap(`Index ${j} slid out of the window: drop it from the front.`); }
        while (dq.length && a[dq[dq.length - 1]] <= a[i]) popped.push(a[dq.pop()]);
        dq.push(i);
        if (i >= k - 1) out.push(a[dq[0]]);
        draw(i, { [i]: 'cur', [dq[0]]: 'path' });
        yield g.snap(`${popped.length ? `${a[i]} beats ${popped.join(', ')} at the back: they can never be a max again, pop them. ` : ''}Push ${a[i]}.${i >= k - 1 ? ` Window max = front = ${a[dq[0]]}.` : ''}`);
      }
      yield g.snap(`Maximums: ${out.join(', ')}.`);
    },

    /* ----- linked lists ----- */
    *llBasics() {
      const lab = ['5', '3', '7', '9', '1', '∅'], X = rowX(6), g = listRec(lab, X.map((x) => [x, 150]));
      g.show = new Set([1, 2, 4, 5]); g.next[1] = 2; g.next[2] = 4; g.next[4] = 5;
      yield g.frame('A linked list: each node holds a value and a pointer to the next node. head points to the first node; the last points to null (∅).', 'No indexes: nodes can live anywhere in memory', lp({ head: 1 }));
      for (const [i, msg] of [[1, 'cur = head.'], [2, 'cur = cur.next.'], [4, 'cur = cur.next.'], [5, 'cur is null: the end.']]) yield g.frame(`Traverse: ${msg}`, 'Reaching the i-th node takes i steps: O(n)', lp({ head: 1, cur: i }), { [i]: 'cur' });
      g.show.add(0); g.next[0] = 1;
      yield g.frame('Insert 5 at the head: new.next = head, head = new. O(1), nothing else moves.', '', lp({ head: 0 }), { 0: 'path' }, { '0,1': 'tree' });
      g.show.add(3); g.next[3] = 4;
      yield g.frame('Insert 9 after 7. Step 1: new.next = 7.next (set the new node first, or the rest of the list is lost).', '', lp({ head: 0, prev: 2 }), { 3: 'path', 2: 'cur' }, { '3,4': 'tree' });
      g.next[2] = 3;
      yield g.frame('Step 2: 7.next = new. Done in O(1) once you are at 7.', '', lp({ head: 0, prev: 2 }), { 3: 'path' }, { '2,3': 'tree' });
      yield g.frame('Delete 3: stand on the node BEFORE it (5) and skip over it: 5.next = 5.next.next.', '', lp({ head: 0, prev: 0 }), { 1: 'bad' }, { '0,1': 'bad' });
      g.next[0] = 2; g.show.delete(1);
      yield g.frame('3 is unlinked (garbage collected). The list is 5 → 7 → 9 → 1.', 'Search O(n) · insert/delete at a known node O(1)', lp({ head: 0 }));
    },
    *dummyRemove() {
      const vals = [6, 1, 6, 3, 6, 4], lab = ['D', ...vals, '∅'], X = rowX(lab.length), g = listRec(lab, X.map((x) => [x, 150]));
      for (let i = 0; i < lab.length - 1; i++) g.next[i] = i + 1;
      let prev = 0;
      yield g.frame('Remove every 6. A dummy node D sits in front of the head, so removing the first node is no special case.', 'Answer = dummy.next', lp({ dummy: 0, prev: 0 }), { 0: 'path' });
      while (g.next[prev] !== lab.length - 1) {
        const nx = g.next[prev];
        if (vals[nx - 1] === 6) {
          yield g.frame(`prev.next is ${lab[nx]}: remove it by pointing prev past it.`, '', lp({ prev, dummy: 0 }), { [nx]: 'bad', [prev]: 'cur' }, { [`${prev},${nx}`]: 'bad' });
          g.next[prev] = g.next[nx]; g.show.delete(nx);
          yield g.frame(`prev.next = ${lab[g.next[prev]]}. prev stays: the new next might be a 6 too.`, '', lp({ prev, dummy: 0 }), { [prev]: 'cur' }, { [`${prev},${g.next[prev]}`]: 'tree' });
        } else { prev = nx; yield g.frame(`prev.next is ${lab[nx]}: keep it, move prev forward.`, '', lp({ prev, dummy: 0 }), { [prev]: 'cur' }); }
      }
      g.show.delete(0);
      yield g.frame(`Return dummy.next: ${vals.filter((v) => v !== 6).join(' → ')}.`, '', lp({ head: g.next[0] }), Object.fromEntries([...g.show].filter((i) => i < lab.length - 1).map((i) => [i, 'done'])));
    },
    *reverseLL() {
      const lab = ['∅', '1', '2', '3', '4', '5', '∅'], X = rowX(7), g = listRec(lab, X.map((x) => [x, 150]));
      for (let i = 1; i <= 5; i++) g.next[i] = i + 1;
      let prev = 0, cur = 1;
      yield g.frame('Reverse 1 → 2 → 3 → 4 → 5. Three pointers: prev (starts at null), cur, and next (saved before we break the link).', 'O(n) time, O(1) space', lp({ prev, cur }), { [cur]: 'cur' });
      while (cur !== 6) {
        const nx = g.next[cur];
        yield g.frame(`Save next = ${lab[nx] === '∅' ? 'null' : lab[nx]}.`, '', lp({ prev, cur, next: nx }), { [cur]: 'cur' }, { [`${cur},${nx}`]: 'cmp' });
        g.next[cur] = prev;
        yield g.frame(`Point ${lab[cur]} back: ${lab[cur]}.next = prev (${lab[prev] === '∅' ? 'null' : lab[prev]}).`, '', lp({ prev, cur, next: nx }), { [cur]: 'cur' }, { [`${cur},${prev}`]: 'tree' });
        prev = cur; cur = nx;
        yield g.frame('Move on: prev = cur, cur = next.', '', lp({ prev, cur }), { [prev]: 'done', ...(cur !== 6 ? { [cur]: 'cur' } : {}) });
      }
      yield g.frame('cur is null. prev is the new head: 5 → 4 → 3 → 2 → 1.', 'Recursive version: reverse the rest, then head.next.next = head', lp({ head: prev }), Object.fromEntries([1, 2, 3, 4, 5].map((i) => [i, 'done'])));
    },
    *llMiddle() {
      const lab = ['1', '2', '3', '4', '5', '∅'], g = listRec(lab, rowX(6).map((x) => [x, 150]));
      for (let i = 0; i < 5; i++) g.next[i] = i + 1;
      let s = 0, f = 0;
      yield g.frame('Middle of a list in one pass: slow moves 1 step, fast moves 2. When fast reaches the end, slow has gone half as far.', '', lp({ slow: s, fast: f }), { 0: 'cur' });
      while (f !== 5 && g.next[f] !== 5) { s = g.next[s]; f = g.next[g.next[f]]; yield g.frame('slow +1, fast +2.', '', lp({ slow: s, fast: f }), { [s]: 'cur', [f]: 'path' }); }
      yield g.frame(`fast cannot take two more steps. slow is at the middle: ${lab[s]}.`, 'Even length: this gives the second middle', lp({ slow: s, fast: f }), { [s]: 'done' });
    },
    *llCycle() {
      const lab = ['1', '2', '3', '4', '5'], pos = [[60, 150], [190, 150], [320, 150], [450, 70], [450, 230]], g = listRec(lab, pos);
      g.next = [1, 2, 3, 4, 2];
      let s = 0, f = 0;
      yield g.frame('Does the list loop, and where does the loop start? Phase 1: slow +1, fast +2. If there is a loop, fast catches slow inside it.', 'Floyd\'s algorithm, O(1) space', lp({ slow: s, fast: f }));
      do { s = g.next[s]; f = g.next[g.next[f]]; yield g.frame(s === f ? `They meet at ${lab[s]}: there is a cycle.` : 'slow +1, fast +2.', '', lp({ slow: s, fast: f }), s === f ? { [s]: 'bad' } : { [s]: 'cur', [f]: 'path' }); } while (s !== f);
      let p = 0;
      yield g.frame('Phase 2: put one pointer back at the head. Move both 1 step at a time; they meet exactly at the start of the loop.', 'Head-to-start distance = meeting-point-to-start distance (around the loop)', lp({ p, q: s }), { [p]: 'cur', [s]: 'path' });
      while (p !== s) { p = g.next[p]; s = g.next[s]; yield g.frame(p === s ? `Both reach ${lab[p]}: the loop starts here.` : 'Both +1.', '', lp({ p, q: s }), p === s ? { [p]: 'done' } : { [p]: 'cur', [s]: 'path' }); }
    },
    *mergeLL() {
      const lab = ['D', '1', '2', '4', '1', '3', '4'], pos = [[60, 150], [170, 70], [330, 70], [490, 70], [250, 230], [410, 230], [570, 230]], g = listRec(lab, pos);
      g.next = [null, 2, 3, null, 5, 6, null];
      let a = 1, b = 4, tail = 0;
      yield g.frame('Merge two sorted lists (top: 1 → 2 → 4, bottom: 1 → 3 → 4). tail starts at a dummy node; always link the smaller head.', 'O(n + m), no new nodes', lp({ tail, a, b }), { 0: 'path' });
      while (a != null && b != null) {
        const pick = +lab[a] <= +lab[b] ? a : b;
        g.next[tail] = pick;
        yield g.frame(`${lab[a]} vs ${lab[b]}: take ${lab[pick]} from the ${pick === a ? 'top' : 'bottom'} list. tail.next = it.`, '', lp({ tail, a, b }), { [pick]: 'cur', [tail]: 'path' }, { [`${tail},${pick}`]: 'tree' });
        tail = pick; if (pick === a) a = g.next[a]; else b = g.next[b];
      }
      const rest = a != null ? a : b; g.next[tail] = rest;
      yield g.frame(`One list is empty: attach the rest (${lab[rest]} …) in one step.`, '', lp({ tail }), { [rest]: 'cur' }, { [`${tail},${rest}`]: 'tree' });
      g.show.delete(0);
      yield g.frame('Return dummy.next: 1 → 1 → 2 → 3 → 4 → 4.', 'Sort a list = split at the middle, sort both halves, merge: O(n log n)', lp({ head: 1 }), Object.fromEntries([1, 2, 3, 4, 5, 6].map((i) => [i, 'done'])));
    },
    *kGroup() {
      const lab = ['D', '1', '2', '3', '4', '5', '∅'], g = listRec(lab, rowX(7).map((x) => [x, 150])), k = 2;
      for (let i = 0; i < 6; i++) g.next[i] = i + 1;
      let gp = 0;
      yield g.frame(`Reverse in groups of k = ${k} (Swap Pairs). groupPrev starts at a dummy. For each group: check ${k} nodes exist, reverse them, reconnect.`, '', lp({ groupPrev: gp }), { 0: 'path' });
      for (;;) {
        let kth = gp; for (let i = 0; i < k && kth !== 6; i++) kth = g.next[kth];
        if (kth === 6 || kth === gp) { yield g.frame('Fewer than k nodes left: leave them as they are.', '', lp({ groupPrev: gp })); break; }
        const first = g.next[gp], after = g.next[kth];
        yield g.frame(`Group: ${lab[first]} … ${lab[kth]}. Remember what comes after (${lab[after] === '∅' ? 'null' : lab[after]}).`, '', lp({ groupPrev: gp, kth, after }), { [first]: 'cur', [kth]: 'cur' });
        let prev = after, cur = first;
        while (cur !== after) { const nx = g.next[cur]; g.next[cur] = prev; prev = cur; cur = nx; }
        g.next[gp] = kth;
        yield g.frame(`Reversed: ${lab[kth]} → ${lab[first]}, and the tail ${lab[first]} points on to ${lab[after] === '∅' ? 'null' : lab[after]}. groupPrev.next = ${lab[kth]}.`, '', lp({ groupPrev: gp }), { [first]: 'done', [kth]: 'done' }, { [`${gp},${kth}`]: 'tree', [`${kth},${first}`]: 'tree', [`${first},${after}`]: 'tree' });
        gp = first;
      }
      g.show.delete(0);
      yield g.frame('Result: 2 → 1 → 4 → 3 → 5.', 'O(n) time, O(1) space', lp({ head: g.next[0] }));
    },
    *reorderLL() {
      const lab = ['1', '2', '3', '4', '5', '6'], pos = [[100, 70], [300, 70], [500, 70], [560, 230], [380, 230], [200, 230]], g = listRec(lab, pos);
      g.next = [1, 2, 3, 4, 5, null];
      yield g.frame('Reorder List: 1 → 2 → 3 → 4 → 5 → 6 becomes 1 → 6 → 2 → 5 → 3 → 4. Three moves you already know: find the middle, reverse the second half, weave.', '');
      yield g.frame('Step 1: slow/fast pointers find the middle. Cut after 3.', '', lp({ slow: 2 }), { 2: 'cur' }, { '2,3': 'bad' });
      g.next[2] = null;
      yield g.frame('Step 2: reverse 4 → 5 → 6.', '', {}, { 3: 'path', 4: 'path', 5: 'path' });
      g.next[3] = null; g.next[4] = 3; g.next[5] = 4;
      yield g.frame('Now 6 → 5 → 4.', '', lp({ second: 5 }), { 3: 'path', 4: 'path', 5: 'path' });
      const A = [0, 1, 2], B = [5, 4, 3];
      for (let i = 0; i < 3; i++) {
        g.next[A[i]] = B[i]; g.next[B[i]] = i < 2 ? A[i + 1] : null;
        yield g.frame(`Weave: ${lab[A[i]]} → ${lab[B[i]]}${i < 2 ? ` → ${lab[A[i + 1]]}` : ''}.`, '', {}, { [A[i]]: 'done', [B[i]]: 'done' }, { [`${A[i]},${B[i]}`]: 'tree', ...(i < 2 ? { [`${B[i]},${A[i + 1]}`]: 'tree' } : {}) });
      }
      yield g.frame('Done: 1 → 6 → 2 → 5 → 3 → 4. Palindrome List uses the same first two steps, then compares instead of weaving.', 'O(n) time, O(1) space');
    },
    *copyRandom() {
      const vals = ['7', '13', '11', '10', '1'], n = 5, rnd = [null, 0, 4, 2, 0], X = rowX(5, 60, 520);
      const lab = [...vals, ...vals.map((v) => v + "'")], pos = [...X.map((x) => [x, 70]), ...X.map((x) => [x + 65, 230])];
      const g = listRec(lab, pos);
      for (let i = 0; i < n - 1; i++) g.next[i] = i + 1;
      [...Array(n).keys()].forEach((i) => g.show.delete(n + i));
      g.extra = rnd.map((r, i) => (r == null ? null : [i, r, 'rnd'])).filter(Boolean);
      yield g.frame('Copy a list where each node also has a random pointer (dashed). Trick without a hash map: put each copy right after its original.', '');
      for (let i = 0; i < n; i++) { g.show.add(n + i); g.next[n + i] = g.next[i]; g.next[i] = n + i; yield g.frame(`Insert ${lab[n + i]} after ${vals[i]}: ${vals[i]} → ${lab[n + i]} → ${g.next[n + i] == null ? 'null' : vals[g.next[n + i]]}.`, 'Pass 1: interleave', {}, { [n + i]: 'cur' }, { [`${i},${n + i}`]: 'tree' }); }
      for (let i = 0; i < n; i++) {
        if (rnd[i] != null) g.extra.push([n + i, n + rnd[i], 'rnd']);
        yield g.frame(rnd[i] == null ? `${vals[i]}.random is null, so ${lab[n + i]}.random is null.` : `${lab[n + i]}.random = ${vals[i]}.random.next = ${lab[n + rnd[i]]} (the copy sits right after its original).`, 'Pass 2: random pointers', {}, { [n + i]: 'cur', ...(rnd[i] != null ? { [n + rnd[i]]: 'path' } : {}) });
      }
      for (let i = 0; i < n; i++) { g.next[i] = i < n - 1 ? i + 1 : null; g.next[n + i] = i < n - 1 ? n + i + 1 : null; }
      yield g.frame('Pass 3: split them apart. The originals are restored and the copies form their own list.', 'O(n) time, O(1) extra space', {}, Object.fromEntries([...Array(n).keys()].map((i) => [n + i, 'done'])));
    },
    *lruCache() {
      const cap = 2, order = [], map = new Map(), g = rec([], false, null, { nodes: [['H', 60, 150], ['T', 585, 150]], tree: true });
      const ops = [['put', 1, 1], ['put', 2, 2], ['get', 1], ['put', 3, 3], ['get', 2], ['put', 4, 4], ['get', 1], ['get', 3], ['get', 4]];
      const frame = (note, info, hi = null, bad = null) => {
        const keys = ['H', ...order.map((k) => `${k}=${map.get(k)}`), 'T'], X = rowX(keys.length);
        g.nodes = keys.map((l, i) => [l, X[i], 150]); g.edges = keys.slice(1).map((_, i) => [i, i + 1]);
        clr(g.nm); clr(g.lab); clr(g.em);
        g.lab[0] = 'newest'; g.lab[keys.length - 1] = 'oldest';
        if (hi != null) g.nm[order.indexOf(hi) + 1] = 'cur';
        if (bad != null) g.nm[bad] = 'bad';
        g.ds = [{ t: 'HashMap key → node', v: [...map.keys()].map((k) => `${k}→node`) }];
        return g.snap(note, info);
      };
      yield frame(`LRU cache, capacity ${cap}. HashMap: find a node in O(1). Doubly linked list: most recently used next to H, least recently used next to T.`, 'Every operation O(1)');
      for (const [op, k, v] of ops) {
        if (op === 'get') {
          if (!map.has(k)) { yield frame(`get(${k}): not in the map → -1.`, ''); continue; }
          order.splice(order.indexOf(k), 1); order.unshift(k);
          yield frame(`get(${k}) = ${map.get(k)}. Used now, so unlink it and move it to the front.`, '', k);
        } else {
          if (map.has(k)) { map.set(k, v); order.splice(order.indexOf(k), 1); order.unshift(k); yield frame(`put(${k}, ${v}): update and move to front.`, '', k); continue; }
          if (order.length === cap) {
            const old = order[order.length - 1];
            yield frame(`put(${k}, ${v}): full. Evict the least recently used node, ${old}, right before T.`, '', null, order.length);
            order.pop(); map.delete(old);
          }
          map.set(k, v); order.unshift(k);
          yield frame(`put(${k}, ${v}): add it at the front and store it in the map.`, '', k);
        }
      }
    },

    /* ----- stacks & queues ----- */
    *stackBasics() {
      const g = dpRec(), st = [];
      const draw = (c = {}) => { g.top = [strip('stack (bottom → top)', st.length ? st : ['—'], c, st.length ? { [st.length - 1]: 'top' } : {})]; g.tables = []; };
      draw();
      yield g.snap('A stack is Last In, First Out: you only touch the top. push and pop are O(1).', 'Undo, the call stack, matching brackets');
      for (const [op, v] of [['push', 1], ['push', 2], ['push', 3], ['pop'], ['push', 4], ['pop'], ['pop']]) {
        if (op === 'push') { st.push(v); draw({ [st.length - 1]: 'cur' }); yield g.snap(`push(${v}): it goes on top.`); }
        else { const x = st[st.length - 1]; draw({ [st.length - 1]: 'bad' }); yield g.snap(`pop() returns ${x}: the newest item leaves first.`); st.pop(); draw(); }
      }
      yield g.snap('A queue is the opposite: First In, First Out. The next tab builds a queue from two stacks.');
    },
    *queueTwoStacks() {
      const g = dpRec(), inS = [], outS = [];
      const draw = (ci = {}, co = {}) => { g.top = [strip('in stack', inS.length ? inS : ['—'], ci), strip('out stack', outS.length ? outS : ['—'], co)]; g.tables = []; };
      draw();
      yield g.snap('Queue with two stacks: push onto "in". To pop, take from "out"; if "out" is empty, pour all of "in" into it, which reverses the order.', 'Each item moves at most once: O(1) amortised');
      for (const [op, v] of [['push', 1], ['push', 2], ['push', 3], ['pop'], ['push', 4], ['pop'], ['pop'], ['pop']]) {
        if (op === 'push') { inS.push(v); draw({ [inS.length - 1]: 'cur' }); yield g.snap(`push(${v}) onto in.`); continue; }
        if (!outS.length) { while (inS.length) outS.push(inS.pop()); draw({}, Object.fromEntries(outS.map((_, i) => [i, 'src']))); yield g.snap('out is empty: pour in → out. The oldest item is now on top of out.'); }
        const x = outS[outS.length - 1]; draw({}, { [outS.length - 1]: 'bad' }); yield g.snap(`pop() returns ${x}, the oldest item.`); outS.pop(); draw();
      }
    },
    *parenMatch() {
      const s = '{[()()]}(]', g = dpRec(), st = [], pair = { ')': '(', ']': '[', '}': '{' };
      const draw = (i, c = {}) => { g.top = [strip('s', [...s], { ...(i >= 0 ? { [i]: 'cur' } : {}), ...c })]; g.tables = []; g.ds = [{ t: 'stack (bottom → top)', v: st.map((j) => s[j]) }]; };
      draw(-1);
      yield g.snap('Valid brackets: push every opener. A closer must match the opener on top of the stack.', 'The last bracket opened must be the first closed');
      for (let i = 0; i < s.length; i++) {
        const ch = s[i];
        if (!pair[ch]) { st.push(i); draw(i); yield g.snap(`'${ch}' opens: push.`); continue; }
        const top = st.length ? s[st[st.length - 1]] : null;
        if (top === pair[ch]) { const j = st.pop(); draw(i, { [j]: 'path', [i]: 'path' }); yield g.snap(`'${ch}' closes the '${top}' on top: pop.`); }
        else { draw(i, { [i]: 'bad', ...(st.length ? { [st[st.length - 1]]: 'bad' } : {}) }); yield g.snap(`'${ch}' does not match '${top ?? 'nothing'}' on top: invalid from here.`, `"${s.slice(0, 8)}" alone would be valid`); return; }
      }
    },
    *rpnEval() {
      const tok = ['2', '1', '+', '3', '*'], g = dpRec(), st = [];
      const draw = (i) => { g.top = [strip('tokens', tok, i == null ? {} : { [i]: 'cur' })]; g.tables = []; g.ds = [{ t: 'stack', v: st }]; };
      draw();
      yield g.snap('Evaluate postfix "2 1 + 3 *". Numbers are pushed; an operator pops two, applies itself and pushes the result.', 'Careful with order: b = pop(), a = pop(), push(a op b)');
      for (let i = 0; i < tok.length; i++) {
        const t = tok[i];
        if (/\d/.test(t)) { st.push(+t); draw(i); yield g.snap(`${t}: push.`); continue; }
        const b = st.pop(), a = st.pop(), r = t === '+' ? a + b : t === '-' ? a - b : t === '*' ? a * b : Math.trunc(a / b);
        st.push(r); draw(i); yield g.snap(`'${t}': pop ${b} and ${a}, push ${a} ${t} ${b} = ${r}.`);
      }
      yield g.snap(`Result: ${st[0]}.`);
    },
    *minStack() {
      const g = dpRec(), st = [];
      const draw = (c = {}) => { g.top = [strip('stack of (value, min so far)', st.length ? st.map(([v, m]) => `${v}, min ${m}`) : ['—'], c)]; g.tables = []; g.ds = [{ t: 'getMin()', v: [st.length ? st[st.length - 1][1] : '—'] }]; };
      draw();
      yield g.snap('Min Stack: store the minimum next to every value. The top pair always knows the minimum of everything below it.', 'getMin is O(1), and pop restores the old min for free');
      for (const [op, v] of [['push', 5], ['push', 1], ['push', 7], ['pop'], ['push', 3], ['pop'], ['pop']]) {
        if (op === 'push') { const m = st.length ? Math.min(v, st[st.length - 1][1]) : v; st.push([v, m]); draw({ [st.length - 1]: 'cur' }); yield g.snap(`push(${v}): min so far = min(${v}, previous min) = ${m}.`); }
        else { const [x] = st[st.length - 1]; draw({ [st.length - 1]: 'bad' }); yield g.snap(`pop() removes ${x}.`); st.pop(); draw(); yield g.snap(`getMin() is now ${st.length ? st[st.length - 1][1] : '—'}, straight from the new top.`); }
      }
    },
    *histogram() {
      const h = [2, 1, 5, 6, 2, 3], g = dpRec(), st = [];
      let best = 0, bl = -1, br = -1;
      const draw = (i, c = {}) => { g.top = [strip('heights', [...h, '0'], { ...(i >= 0 ? { [i]: 'cur' } : {}), ...c }, i >= 0 ? { [i]: 'i' } : {})]; g.tables = []; g.ds = [{ t: 'stack (indexes, heights rise)', v: st.map((j) => `${h[j]} (i${j})`) }, { t: 'largest area', v: [best] }]; };
      draw(-1);
      yield g.snap('Largest Rectangle in a Histogram. Keep a stack of bars with rising heights. When a lower bar arrives, each taller bar popped knows how far it can stretch: from just after the bar below it to just before i.', 'A 0 at the end flushes the stack');
      for (let i = 0; i <= h.length; i++) {
        const cur = i < h.length ? h[i] : 0;
        while (st.length && h[st[st.length - 1]] >= cur) {
          const j = st.pop(), left = st.length ? st[st.length - 1] + 1 : 0, w = i - left, area = h[j] * w;
          if (area > best) { best = area; bl = left; br = i - 1; }
          draw(i, { ...span(h.length, left, i - 1), [j]: 'src' });
          yield g.snap(`${cur} < ${h[j]}: pop bar ${h[j]}. It spans ${left}..${i - 1} (width ${w}): area ${h[j]} × ${w} = ${area}.`);
        }
        if (i < h.length) { st.push(i); draw(i); yield g.snap(`Push ${h[i]}.`); }
      }
      draw(-1, span(h.length, bl, br, 'path'));
      yield g.snap(`Largest rectangle: ${best}. Every bar is pushed and popped once: O(n).`, 'Maximal Rectangle in a 0/1 matrix runs this once per row');
    },
    *asteroids() {
      const a = [10, 2, -5, 8, -9], g = dpRec(), st = [];
      const draw = (i, c = {}) => { g.top = [strip('asteroids (sign = direction)', a, { ...(i >= 0 ? { [i]: 'cur' } : {}), ...c })]; g.tables = []; g.ds = [{ t: 'stack (survivors)', v: st }]; };
      draw(-1);
      yield g.snap('Asteroid Collision: positive flies right, negative flies left. Only a left-mover hitting a right-mover on top of the stack can collide; the smaller one explodes.', 'Each asteroid is pushed and popped at most once');
      for (let i = 0; i < a.length; i++) {
        const x = a[i]; let alive = true;
        while (alive && x < 0 && st.length && st[st.length - 1] > 0) {
          const top = st[st.length - 1];
          if (top < -x) { st.pop(); draw(i); yield g.snap(`${x} meets ${top}: ${top} is smaller and explodes. Keep checking.`); }
          else if (top === -x) { st.pop(); alive = false; draw(i); yield g.snap(`${x} meets ${top}: same size, both explode.`); }
          else { alive = false; draw(i, { [i]: 'bad' }); yield g.snap(`${x} meets ${top}: ${x} is smaller and explodes.`); }
        }
        if (alive) { st.push(x); draw(i); yield g.snap(`${x} survives: push.`); }
      }
      yield g.snap(`Survivors: [${st.join(', ')}].`, 'Same idea: Simplify Path, Remove Adjacent Duplicates, Car Fleet');
    },
  });

  /* ---------------- trees & heaps ---------------- */
  // spec: [value, leftSpec, rightSpec]; laid out by inorder position (x) and depth (y)
  function mkTree(spec) {
    const val = [], left = [], right = [], depth = [], par = [];
    (function add(s, d, p) {
      if (!s) return -1;
      const id = val.length; val.push(s[0]); left.push(-1); right.push(-1); depth.push(d); par.push(p);
      left[id] = add(s[1], d + 1, id); right[id] = add(s[2], d + 1, id);
      return id;
    })(spec, 0, -1);
    const order = [];
    (function io(i) { if (i < 0) return; io(left[i]); order.push(i); io(right[i]); })(0);
    const n = val.length, maxD = Math.max(...depth), xs = [];
    order.forEach((id, k) => (xs[id] = n === 1 ? 320 : 60 + (k * 525) / (n - 1)));
    const nodes = val.map((v, i) => [String(v), xs[i], 40 + (maxD ? (depth[i] / maxD) * 230 : 0)]);
    const edges = [];
    val.forEach((_, i) => { if (left[i] >= 0) edges.push([i, left[i]]); if (right[i] >= 0) edges.push([i, right[i]]); });
    return { val, left, right, depth, par, nodes, edges, n };
  }
  function treeRec(spec) {
    const T = mkTree(spec), g = rec(T.edges, false, null, { nodes: T.nodes, tree: true });
    g.T = T; g.E = (a, b) => eIdx(T.edges, a, b);
    return g;
  }
  const T1 = [1, [2, [4], [5]], [3, null, [6]]];

  /* heap drawn as a tree (index i has children 2i+1, 2i+2) plus the array underneath */
  function heapRec(cap) {
    const levels = Math.floor(Math.log2(cap)) + 1, nodes = [];
    for (let i = 0; i < cap; i++) {
      const L = Math.floor(Math.log2(i + 1)), p = i - (2 ** L - 1), w = 525 / 2 ** L;
      nodes.push(['', 60 + (p + 0.5) * w, 40 + (L * 230) / Math.max(1, levels - 1)]);
    }
    const edges = []; for (let i = 1; i < cap; i++) edges.push([(i - 1) >> 1, i]);
    const g = rec(edges, false, null, { nodes, tree: true });
    g.frameH = (a, note, info = '', cls = {}, ecls = {}, extra = []) => {
      g.nodes = nodes.map((nd, i) => [i < a.length ? String(a[i]) : '', nd[1], nd[2]]);
      g.hide = nodes.map((_, i) => i).filter((i) => i >= a.length);
      clr(g.nm); clr(g.em); clr(g.lab); Object.assign(g.nm, cls); Object.assign(g.em, ecls);
      for (let i = Math.max(1, a.length); i < cap; i++) g.em[i - 1] = 'hid';
      a.forEach((_, i) => (g.lab[i] = 'i' + i));
      g.ds = [{ t: 'array', v: a, hi: Object.keys(cls).map(Number).filter((i) => cls[i] === 'cur') }, ...extra];
      return g.snap(note, info);
    };
    g.edgeTo = (i) => i - 1;
    return g;
  }

  Object.assign(V, {
    /* ----- trees ----- */
    *treeBasics() {
      const g = treeRec(T1), T = g.T;
      yield g.snap('A binary tree: every node has at most two children. Node 1 is the root (no parent).', 'Here: 6 nodes, 5 edges (always n − 1)');
      clr(g.nm); [3, 4, 5].forEach((i) => (g.nm[i] = 'done'));
      yield g.snap('Leaves have no children: 4, 5 and 6.');
      clr(g.nm); T.val.forEach((_, i) => (g.lab[i] = 'depth ' + T.depth[i]));
      yield g.snap('Depth = edges from the root. Height of the tree = the deepest depth, here 2.', 'Balanced trees have height about log n; a "stick" has height n − 1');
      clr(g.lab); [1, 3, 4].forEach((i) => (g.nm[i] = 'path')); [g.E(1, 3), g.E(1, 4)].forEach((k) => (g.em[k] = 'tree'));
      yield g.snap('Every node is the root of its own subtree: 2 with 4 and 5 is a complete small tree. That is why recursion fits trees so well.');
      clr(g.nm); clr(g.em);
      const size = [];
      function* go(i) {
        if (i < 0) return 0;
        g.nm[i] = 'path';
        const l = yield* go(T.left[i]), r = yield* go(T.right[i]);
        size[i] = 1 + l + r; g.nm[i] = 'done'; g.lab[i] = 'size ' + size[i];
        yield g.snap(`count(${T.val[i]}) = 1 + left ${l} + right ${r} = ${size[i]}.`, 'Solve left, solve right, combine at the node');
        return size[i];
      }
      yield* go(0);
      yield g.snap(`The tree has ${size[0]} nodes. Height, sum, max and mirror all follow this same shape.`);
    },
    *preorder() { yield* traverse('pre'); },
    *inorder() { yield* traverse('in'); },
    *postorder() { yield* traverse('post'); },
    *levelOrder() {
      const g = treeRec([1, [2, null, [5]], [3, null, [4]]]), T = g.T, q = [0], out = [], right = [];
      const P = () => (g.ds = [{ t: 'queue', v: q.map((i) => T.val[i]) }, { t: 'levels', v: out.map((l) => '[' + l.join(',') + ']') }, { t: 'right side view', v: right }]);
      P(); g.nm[0] = 'q';
      yield g.snap('Level order: a queue, and before each level read its size, so you know exactly how many nodes belong to this level.', 'BFS on a tree');
      while (q.length) {
        const size = q.length, lvl = [];
        P();
        yield g.snap(`Queue holds ${size} node${size > 1 ? 's' : ''}: that is the whole next level.`);
        for (let k = 0; k < size; k++) {
          const i = q.shift(); lvl.push(T.val[i]); g.nm[i] = 'cur';
          [T.left[i], T.right[i]].forEach((c) => { if (c >= 0) { q.push(c); g.nm[c] = 'q'; g.em[g.E(i, c)] = 'tree'; } });
          if (k === size - 1) right.push(T.val[i]);
          P();
          yield g.snap(`Take ${T.val[i]}, queue its children.${k === size - 1 ? ` It is the last of its level: visible from the right.` : ''}`);
          g.nm[i] = 'done';
        }
        out.push(lvl);
      }
      P();
      yield g.snap(`Levels: ${out.map((l) => '[' + l.join(', ') + ']').join(' ')}. Right side view: ${right.join(', ')}.`, 'Zigzag order: reverse every other level');
    },
    *treeHeight() {
      const g = treeRec([1, [2, [4, [5]]], [3]]), T = g.T, h = [];
      let bad = -1;
      yield g.snap('Each call returns the height of its subtree (in nodes). A node is balanced if its two children differ by at most 1.', 'Post-order: children first, then the node');
      function* go(i) {
        if (i < 0) return 0;
        g.nm[i] = 'path';
        const l = yield* go(T.left[i]), r = yield* go(T.right[i]);
        h[i] = 1 + Math.max(l, r); g.lab[i] = `h=${h[i]}`;
        const ok = Math.abs(l - r) <= 1; if (!ok && bad < 0) bad = i;
        g.nm[i] = ok ? 'done' : 'bad';
        yield g.snap(`${T.val[i]}: left ${l}, right ${r} → height ${h[i]}. ${ok ? 'Balanced here.' : `Differ by ${Math.abs(l - r)}: NOT balanced.`}`);
        return h[i];
      }
      yield* go(0);
      yield g.snap(`Height ${h[0]}. ${bad >= 0 ? `Not balanced: node ${T.val[bad]} is the first that fails.` : 'Balanced.'} One pass: O(n).`, 'Return -1 as soon as a subtree is unbalanced to stop early');
    },
    *diameter() {
      const g = treeRec(T1), T = g.T;
      let best = 0, at = -1;
      yield g.snap('Diameter: the longest path between any two nodes (in edges). Each call returns its height, and at every node left + right is a candidate path through it.', 'The answer is a global best, not the return value');
      function* go(i) {
        if (i < 0) return 0;
        g.nm[i] = 'path';
        const l = yield* go(T.left[i]), r = yield* go(T.right[i]);
        if (l + r > best) { best = l + r; at = i; }
        g.lab[i] = `h=${1 + Math.max(l, r)}`; g.nm[i] = 'done';
        yield g.snap(`${T.val[i]}: path through it = left ${l} + right ${r} = ${l + r} edges. Best so far ${best}.`);
        return 1 + Math.max(l, r);
      }
      yield* go(0);
      g.nm[at] = 'cur';
      yield g.snap(`Diameter = ${best}, through node ${T.val[at]} (for example 4 → 2 → 1 → 3 → 6).`);
    },
    *pathSum() {
      const g = treeRec([5, [4, [11, [7], [2]]], [8, [13], [4, null, [1]]]]), T = g.T, target = 22, path = [], found = [];
      g.ds = [{ t: 'path', v: [] }];
      yield g.snap(`Root-to-leaf path with sum ${target}. Carry the remaining sum down; add the node to the path on the way in and remove it on the way back.`, 'Backtracking on a tree');
      function* go(i, rem) {
        if (i < 0) return;
        path.push(i); g.nm[i] = 'path'; rem -= T.val[i]; g.lab[i] = `need ${rem}`;
        if (T.par[i] >= 0) g.em[g.E(T.par[i], i)] = 'tree';
        g.ds = [{ t: 'path', v: path.map((p) => T.val[p]) }, { t: 'found', v: found }];
        const leaf = T.left[i] < 0 && T.right[i] < 0;
        if (leaf) {
          const ok = rem === 0; if (ok) found.push(path.map((p) => T.val[p]).join('→'));
          g.ds[1].v = found;
          if (ok) path.forEach((p) => (g.nm[p] = 'done'));
          yield g.snap(leaf && ok ? `Leaf ${T.val[i]} with 0 left: ${path.map((p) => T.val[p]).join(' + ')} = ${target}. Found!` : `Leaf ${T.val[i]}: ${rem} left over, not a match.`);
          if (ok) path.forEach((p) => (g.nm[p] = 'path'));
        } else {
          yield g.snap(`Visit ${T.val[i]}: still need ${rem}.`);
          yield* go(T.left[i], rem); yield* go(T.right[i], rem);
        }
        path.pop(); delete g.nm[i]; delete g.lab[i];
        if (T.par[i] >= 0) delete g.em[g.E(T.par[i], i)];
      }
      yield* go(0, target);
      g.ds = [{ t: 'found', v: found }];
      yield g.snap(`Paths with sum ${target}: ${found.join(', ')}.`, 'Path Sum III (any downward path): prefix sums in a map, like subarray sum = k');
    },
    *verticalOrder() {
      const g = treeRec([1, [2, [4], [5]], [3, [6], [7]]]), T = g.T, col = [], cols = new Map(), q = [[0, 0]];
      const P = () => { const ks = [...cols.keys()].sort((a, b) => a - b); g.tbl = { head: ['column', ...ks], rows: [['nodes', ...ks.map((k) => cols.get(k).join(','))], ['top view', ...ks.map((k) => cols.get(k)[0])], ['bottom view', ...ks.map((k) => cols.get(k).slice(-1)[0])]], hi: {} }; };
      yield g.snap('Give each node a column: root 0, left child −1, right child +1. Walk level by level so higher nodes are listed first in each column.', 'Top view = first in each column, bottom view = last');
      while (q.length) {
        const [i, c] = q.shift(); col[i] = c;
        if (!cols.has(c)) cols.set(c, []); cols.get(c).push(T.val[i]);
        g.nm[i] = 'cur'; g.lab[i] = `col ${c}`; P();
        yield g.snap(`${T.val[i]} is in column ${c}.`);
        g.nm[i] = 'done';
        if (T.left[i] >= 0) q.push([T.left[i], c - 1]);
        if (T.right[i] >= 0) q.push([T.right[i], c + 1]);
      }
      yield g.snap('Read the columns left to right. Note 5 and 6 share column 0 with the root: BFS order puts 1 first.');
    },
    *buildTree() {
      const pre = [3, 9, 20, 15, 7], ino = [9, 3, 15, 20, 7], g = treeRec([3, [9], [20, [15], [7]]]), T = g.T, idx = new Map(ino.map((v, i) => [v, i]));
      const byVal = new Map(T.val.map((v, i) => [v, i])); let p = 0;
      g.hide = T.val.map((_, i) => i); T.edges.forEach((_, k) => (g.em[k] = 'hid'));
      const S = (lo, hi, pi) => { g.ds = [{ t: 'preorder', v: pre, hi: pi == null ? [] : [pi] }, { t: `inorder [${lo}..${hi}]`, v: ino.map((v, i) => (i >= lo && i <= hi ? v : '·')) }]; };
      S(0, 4);
      yield g.snap('Build the tree from preorder and inorder. Preorder\'s next value is always the root of the current part; its spot in inorder splits left from right.', 'A value → index map makes each split O(1): O(n) total');
      function* build(lo, hi, parent) {
        if (lo > hi) return;
        const v = pre[p], at = idx.get(v), id = byVal.get(v); S(lo, hi, p); p++;
        g.hide = g.hide.filter((x) => x !== id); g.nm[id] = 'cur';
        if (parent != null) g.em[g.E(parent, id)] = 'tree';
        yield g.snap(`Next in preorder: ${v} is the root here. In inorder it sits at ${at}: [${ino.slice(lo, at).join(', ') || '—'}] go left, [${ino.slice(at + 1, hi + 1).join(', ') || '—'}] go right.`);
        g.nm[id] = 'done';
        yield* build(lo, at - 1, id); yield* build(at + 1, hi, id);
      }
      yield* build(0, 4, null);
      g.ds = null;
      yield g.snap('Tree rebuilt. Postorder + inorder works the same way, taking roots from the END of postorder.');
    },
    *bstInsert() {
      const keys = [50, 30, 70, 20, 40, 60, 80], g = treeRec([50, [30, [20], [40]], [70, [60], [80]]]), T = g.T, byVal = new Map(T.val.map((v, i) => [v, i]));
      g.hide = T.val.map((_, i) => i); T.edges.forEach((_, k) => (g.em[k] = 'hid'));
      yield g.snap(`Insert ${keys.join(', ')} into a BST: smaller keys go left, larger go right.`, 'Every key in a left subtree < node < every key in the right subtree');
      for (const k of keys) {
        let cur = 0; const id = byVal.get(k), walk = [];
        if (id) { while (cur !== id) { walk.push(T.val[cur]); cur = k < T.val[cur] ? T.left[cur] : T.right[cur]; } }
        g.hide = g.hide.filter((x) => x !== id); clr(g.nm); g.nm[id] = 'cur';
        if (T.par[id] >= 0) g.em[g.E(T.par[id], id)] = '';
        yield g.snap(id ? `${k}: ${walk.map((w) => `${k < w ? '<' : '>'} ${w} go ${k < w ? 'left' : 'right'}`).join(', ')}. Attach it there.` : `${k} becomes the root.`);
      }
      clr(g.nm);
      const q = 65; let cur = 0, floor = null, ceil = null; const path = [];
      while (cur >= 0) { path.push(cur); if (T.val[cur] <= q) { floor = T.val[cur]; cur = T.right[cur]; } else { ceil = T.val[cur]; cur = T.left[cur]; } }
      path.forEach((i) => (g.nm[i] = 'path'));
      yield g.snap(`Search for ${q}: walk ${path.map((i) => T.val[i]).join(' → ')}. On the way, the last key ≤ ${q} is the floor (${floor}) and the last key ≥ ${q} is the ceiling (${ceil}).`, 'O(height): log n if balanced, n if not');
    },
    *bstDelete() {
      const g = treeRec([50, [30, [20], [40, [35]]], [70, [60], [80]]]), T = g.T, by = new Map(T.val.map((v, i) => [v, i]));
      yield g.snap('Delete from a BST. Three cases: a leaf (just remove it), one child (lift the child up), two children (copy in the successor, then delete the successor).');
      const n20 = by.get(20); g.nm[n20] = 'bad';
      yield g.snap('Delete 20: a leaf. Remove it.');
      g.hide = [n20]; delete g.nm[n20];
      const n30 = by.get(30), n35 = by.get(35), n40 = by.get(40);
      g.nm[n30] = 'cur'; g.nm[n40] = 'path'; g.nm[n35] = 'src';
      yield g.snap('Delete 30: with 20 gone it has one child, 40. Lift 40 (with its subtree) into 30\'s place.', 'The subtree keeps its shape');
      g.hide = [n20, n30]; clr(g.nm);
      g.edges = T.edges.filter(([a, b]) => b !== n20 && b !== n30 && a !== n30).concat([[0, n40]]);
      clr(g.em);
      yield g.snap('30 is gone; 50 now points to 40.');
      const n50 = 0; g.nm[n50] = 'cur'; g.nm[by.get(60)] = 'src';
      yield g.snap('Delete 50 (the root, two children). Its successor is the smallest key on the right: go right once, then left all the way: 60.');
      g.nodes = T.nodes.map((nd) => nd.slice()); g.nodes[0][0] = '60';
      g.hide = [n20, n30, by.get(60)]; g.edges = g.edges.filter(([, b]) => b !== by.get(60)); clr(g.nm); g.nm[0] = 'done';
      yield g.snap('Copy 60 into the root and delete the old 60 (it had no left child, so it is an easy case). Still a valid BST.', 'Delete is O(height)');
    },
    *validateBst() {
      const g = treeRec([5, [1], [4, [3], [6]]]), T = g.T;
      let fail = null;
      yield g.snap('Validate a BST: pass each node an allowed range. Going left, the upper bound becomes the parent; going right, the lower bound becomes the parent.', 'Checking only parent vs child is not enough');
      function* go(i, lo, hi) {
        if (i < 0 || fail != null) return;
        const v = T.val[i], ok = v > lo && v < hi;
        g.lab[i] = `(${lo === -Infinity ? '−∞' : lo}, ${hi === Infinity ? '∞' : hi})`; g.nm[i] = ok ? 'done' : 'bad';
        yield g.snap(ok ? `${v} fits in ${g.lab[i]}.` : `${v} must be in ${g.lab[i]} but it is not. Invalid BST!`);
        if (!ok) { fail = v; return; }
        yield* go(T.left[i], lo, v); yield* go(T.right[i], v, hi);
      }
      yield* go(0, -Infinity, Infinity);
      yield g.snap(fail == null ? 'Every node fits: valid.' : `Not a valid BST: ${fail} is on the right of 5, so it must be bigger than 5.`, 'Alternative: an inorder walk must be strictly increasing');
    },
    *kthSmallest() {
      const g = treeRec([50, [30, [20], [40]], [70, [60], [80]]]), T = g.T, k = 3, out = [];
      let ans = null;
      g.ds = [{ t: 'inorder so far', v: [] }];
      yield g.snap(`Kth smallest (k = ${k}): inorder of a BST visits keys in sorted order. Count as you go and stop at the ${k}rd.`, 'O(h + k)');
      function* go(i) {
        if (i < 0 || ans != null) return;
        g.nm[i] = 'path';
        yield* go(T.left[i]); if (ans != null) return;
        out.push(T.val[i]); g.nm[i] = out.length === k ? 'cur' : 'done'; g.ds = [{ t: 'inorder so far', v: out }];
        if (out.length === k) { ans = T.val[i]; yield g.snap(`${T.val[i]} is visit #${k}: the answer.`); return; }
        yield g.snap(`Visit ${T.val[i]} (#${out.length}).`);
        yield* go(T.right[i]);
      }
      yield* go(0);
    },
    *lcaBst() {
      const g = treeRec([6, [2, [0], [4, [3], [5]]], [8, [7], [9]]]), T = g.T;
      for (const [p, q] of [[3, 5], [2, 9]]) {
        clr(g.nm); clr(g.lab);
        let cur = 0;
        T.val.forEach((v, i) => { if (v === p || v === q) g.nm[i] = 'path'; });
        yield g.snap(`LCA of ${p} and ${q} in a BST: walk from the root. Both smaller → go left; both bigger → go right; otherwise they split here.`);
        for (;;) {
          const v = T.val[cur]; g.nm[cur] = 'cur';
          if (p < v && q < v) { yield g.snap(`${p} and ${q} are both < ${v}: go left.`); g.nm[cur] = ''; cur = T.left[cur]; }
          else if (p > v && q > v) { yield g.snap(`${p} and ${q} are both > ${v}: go right.`); g.nm[cur] = ''; cur = T.right[cur]; }
          else { g.nm[cur] = 'done'; yield g.snap(`${p} and ${q} are on different sides of ${v} (or one of them is ${v}). LCA(${p}, ${q}) = ${v}.`, 'O(height)'); break; }
        }
      }
    },
    *lcaTree() {
      const g = treeRec([3, [5, [6], [2, [7], [4]]], [1, [0], [8]]]), T = g.T, p = 6, q = 4;
      T.val.forEach((v, i) => { if (v === p || v === q) g.nm[i] = 'path'; });
      yield g.snap(`LCA in any binary tree (no ordering). Each call answers: does my subtree contain ${p} or ${q}? The first node where both sides say yes is the LCA.`, 'Post-order, O(n)');
      let ans = -1;
      function* go(i) {
        if (i < 0) return null;
        const l = yield* go(T.left[i]), r = yield* go(T.right[i]);
        let res;
        if (T.val[i] === p || T.val[i] === q) res = T.val[i];
        else if (l != null && r != null) { res = T.val[i]; if (ans < 0) ans = i; }
        else res = l ?? r;
        g.lab[i] = res == null ? 'null' : `→ ${res}`;
        if (ans === i) { g.nm[i] = 'done'; yield g.snap(`${T.val[i]}: left found ${l}, right found ${r}. Both sides: ${T.val[i]} is the LCA.`); }
        else if (res != null && g.nm[i] !== 'path') { g.nm[i] = 'q'; yield g.snap(`${T.val[i]} passes up ${res}.`); }
        else if (res != null) yield g.snap(`${T.val[i]} is one of the targets: return itself.`);
        return res;
      }
      yield* go(0);
      yield g.snap(`LCA(${p}, ${q}) = ${T.val[ans]}.`);
    },
    *serialize() {
      const g = treeRec([1, [2], [3, [4], [5]]]), T = g.T, out = [];
      yield g.snap('Serialize: preorder, writing # for every missing child. The # markers are what make the shape unique.');
      function* ser(i) {
        if (i < 0) { out.push('#'); g.ds = [{ t: 'string', v: out }]; yield g.snap('Empty child: write #.'); return; }
        out.push(T.val[i]); g.nm[i] = 'cur'; g.ds = [{ t: 'string', v: out }];
        yield g.snap(`Write ${T.val[i]}.`);
        g.nm[i] = 'done';
        yield* ser(T.left[i]); yield* ser(T.right[i]);
      }
      yield* ser(0);
      clr(g.nm); g.hide = T.val.map((_, i) => i); T.edges.forEach((_, k) => (g.em[k] = 'hid'));
      let p = 0;
      yield g.snap(`"${out.join(',')}". Deserialize: read the tokens in the same order and rebuild.`);
      function* des(parent) {
        const t = out[p++]; g.ds = [{ t: 'reading', v: out, hi: [p - 1] }];
        if (t === '#') { yield g.snap('#: no node here, return null.'); return -1; }
        const id = T.val.indexOf(t); g.hide = g.hide.filter((x) => x !== id); g.nm[id] = 'cur';
        if (parent >= 0) g.em[g.E(parent, id)] = 'tree';
        yield g.snap(`${t}: make the node, then build its left and right from the next tokens.`);
        g.nm[id] = 'done';
        yield* des(id); yield* des(id);
        return id;
      }
      yield* des(-1);
      yield g.snap('Same tree back. Both directions are O(n).');
    },
    *parentMap() {
      const g = treeRec([3, [5, [6], [2, [7], [4]]], [1, [0], [8]]]), T = g.T, target = 1, K = 2;
      yield g.snap(`All nodes at distance ${K} from node ${T.val[target]}. A tree only points down, so first record every node's parent. Then BFS from the target in all three directions.`, 'Turns the tree into an undirected graph');
      T.val.forEach((_, i) => { if (T.par[i] >= 0) g.lab[i] = `parent ${T.val[T.par[i]]}`; });
      yield g.snap('Step 1: one DFS fills the parent map.');
      clr(g.lab);
      const dist = new Map([[target, 0]]); let frontier = [target]; g.nm[target] = 'cur'; g.lab[target] = 'd=0';
      yield g.snap(`Step 2: BFS from ${T.val[target]}. Neighbours = left, right AND parent.`);
      for (let d = 1; d <= K; d++) {
        const next = [];
        for (const u of frontier) for (const v of [T.left[u], T.right[u], T.par[u]]) {
          if (v < 0 || dist.has(v)) continue;
          dist.set(v, d); next.push(v); g.nm[v] = d === K ? 'done' : 'q'; g.lab[v] = 'd=' + d;
          g.em[g.E(u, v)] = 'tree';
        }
        frontier = next;
        yield g.snap(`Distance ${d}: ${next.map((i) => T.val[i]).join(', ')}.`);
      }
      yield g.snap(`Answer: ${frontier.map((i) => T.val[i]).join(', ')}.`, 'Burning tree, infection spread: same trick');
    },

    /* ----- heaps ----- */
    *heapPQ() {
      const g = dpRec(), h = [];
      const push = (x) => { h.push(x); let i = h.length - 1; while (i && h[(i - 1) >> 1] > h[i]) { [h[i], h[(i - 1) >> 1]] = [h[(i - 1) >> 1], h[i]]; i = (i - 1) >> 1; } };
      const pop = () => { const top = h[0], last = h.pop(); if (h.length) { h[0] = last; let i = 0; for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < h.length && h[l] < h[m]) m = l; if (r < h.length && h[r] < h[m]) m = r; if (m === i) break; [h[i], h[m]] = [h[m], h[i]]; i = m; } } return top; };
      const out = [];
      const draw = (hi = {}) => { g.top = [strip('min-heap array', h.length ? h : ['—'], hi), strip('popped', out)]; g.tables = []; };
      draw();
      yield g.snap('A priority queue always hands you the smallest item next. A min-heap does it: peek O(1), push and pop O(log n).', 'Java: PriorityQueue · Python: heapq');
      for (const x of [5, 3, 8, 1, 9, 2]) { push(x); draw({ 0: 'path' }); yield g.snap(`push(${x}). The smallest, ${h[0]}, is always at index 0.`); }
      for (let k = 0; k < 4; k++) { const x = pop(); out.push(x); draw({ 0: 'path' }); yield g.snap(`pop() → ${x}. The next smallest moves to the front.`); }
      yield g.snap(`Popped in order: ${out.join(', ')}. Pushing n items and popping them all is heap sort: O(n log n).`, 'The "How a heap works" topic shows the sift up / sift down inside');
    },
    *siftUp() {
      const g = heapRec(8), a = [2, 5, 3, 9, 6, 4, 8];
      yield g.frameH(a, 'Push 1 into this min-heap. Step 1: put it at the end of the array (the next free spot in the bottom row).', 'Parent of i is (i − 1) / 2');
      a.push(1); let i = a.length - 1;
      yield g.frameH(a, '1 is at the end. It may be smaller than its parent: sift it up.', '', { [i]: 'cur' });
      while (i && a[(i - 1) >> 1] > a[i]) {
        const p = (i - 1) >> 1;
        yield g.frameH(a, `${a[i]} < parent ${a[p]}: swap.`, '', { [i]: 'cur', [p]: 'src' }, { [g.edgeTo(i)]: 'cmp' });
        [a[i], a[p]] = [a[p], a[i]]; i = p;
      }
      yield g.frameH(a, i ? `${a[i]} ≥ its parent: stop.` : `${a[i]} reached the root: stop.`, 'At most one swap per level: O(log n)', { [i]: 'done' });
    },
    *siftDown() {
      const g = heapRec(8), a = [1, 2, 3, 5, 6, 4, 8, 9];
      yield g.frameH(a, 'Pop the min (1). Step 1: move the LAST element to the root, then shrink the array.', 'Children of i are 2i + 1 and 2i + 2', { 0: 'bad' });
      a[0] = a.pop(); let i = 0;
      yield g.frameH(a, `${a[0]} sits at the root and is too big. Sift it down: swap with the SMALLER child.`, '', { 0: 'cur' });
      for (;;) {
        const l = 2 * i + 1, r = l + 1; let m = i;
        if (l < a.length && a[l] < a[m]) m = l; if (r < a.length && a[r] < a[m]) m = r;
        if (m === i) break;
        yield g.frameH(a, `Children ${a[l] ?? '—'} and ${a[r] ?? '—'}: smaller is ${a[m]} < ${a[i]}, swap.`, '', { [i]: 'cur', [m]: 'src' }, { [g.edgeTo(m)]: 'cmp' });
        [a[i], a[m]] = [a[m], a[i]]; i = m;
      }
      yield g.frameH(a, `${a[i]} ${2 * i + 1 < a.length ? 'is ≤ its children' : 'has no children left'}: stop. The new min ${a[0]} is at the root.`, 'O(log n)', { [i]: 'done', 0: i ? 'path' : 'done' });
    },
    *buildHeap() {
      const g = heapRec(8), a = [9, 5, 8, 2, 6, 3, 1, 4];
      yield g.frameH(a, 'Build a heap from an unsorted array in O(n): sift DOWN every non-leaf, starting from the last one and moving back to the root.', 'Leaves (the second half) are already valid heaps');
      for (let s = (a.length >> 1) - 1; s >= 0; s--) {
        let i = s;
        yield g.frameH(a, `Fix the subtree under index ${s} (${a[s]}).`, '', { [s]: 'cur' });
        for (;;) {
          const l = 2 * i + 1, r = l + 1; let m = i;
          if (l < a.length && a[l] < a[m]) m = l; if (r < a.length && a[r] < a[m]) m = r;
          if (m === i) break;
          [a[i], a[m]] = [a[m], a[i]];
          yield g.frameH(a, `Swap ${a[m]} down with ${a[i]}.`, '', { [m]: 'cur', [i]: 'src' }, { [g.edgeTo(m)]: 'cmp' });
          i = m;
        }
      }
      yield g.frameH(a, `Done: a valid min-heap. Most nodes are near the bottom and move very little, so the total is O(n), not O(n log n).`, '', { 0: 'done' });
    },
    *topK() {
      const a = [1, 1, 1, 2, 2, 3, 4, 4, 4, 4], k = 2, g = dpRec(), cnt = new Map();
      a.forEach((x) => cnt.set(x, (cnt.get(x) || 0) + 1));
      const h = [];
      const draw = (c = {}) => { g.top = [strip('nums', a)]; g.tables = []; g.ds = [{ t: 'counts', v: [...cnt].map(([x, c2]) => `${x}×${c2}`) }, { t: `min-heap of size ${k} (count, num)`, v: [...h].sort((x, y) => x[0] - y[0]).map(([c2, x]) => `${c2},${x}`) }]; };
      draw();
      yield g.snap(`Top ${k} most frequent. Count with a map, then keep a MIN-heap of only ${k} entries. Anything weaker than the heap's smallest gets pushed out.`, 'O(n log k) instead of sorting everything');
      for (const [x, c] of cnt) {
        h.push([c, x]); h.sort((p, q) => p[0] - q[0]); draw();
        yield g.snap(`Push (${c}, ${x}).`);
        if (h.length > k) { const [c2, y] = h.shift(); draw(); yield g.snap(`Heap has ${k + 1}: pop the smallest, (${c2}, ${y}). It cannot be in the top ${k}.`); }
      }
      yield g.snap(`Top ${k}: ${h.sort((p, q) => q[0] - p[0]).map(([, x]) => x).join(', ')}.`, 'Kth largest element, k closest points: same shape');
    },
    *kWay() {
      const L = [[2, 6, 8], [3, 6, 7], [1, 3, 4]], g = dpRec(), idx = [0, 0, 0], out = [], K = 5;
      let h = L.map((l, i) => [l[0], i]);
      const draw = () => { g.top = L.map((l, i) => strip(`list ${i}`, l, Object.fromEntries(l.map((_, j) => [j, j < idx[i] ? 'dim' : j === idx[i] ? 'cur' : ''])))).concat([strip('merged', out)]); g.tables = []; g.ds = [{ t: 'min-heap (value, list)', v: [...h].sort((a, b) => a[0] - b[0]).map(([v, i]) => `${v}, L${i}`) }]; };
      draw();
      yield g.snap('K-way merge: put the first element of each list in a min-heap. Pop the smallest, then push the next element from the SAME list.', 'Heap never holds more than k items: O(N log k)');
      while (h.length && out.length < K) {
        h.sort((a, b) => a[0] - b[0]); const [v, i] = h.shift(); out.push(v); idx[i]++;
        if (idx[i] < L[i].length) h.push([L[i][idx[i]], i]);
        draw();
        yield g.snap(`Pop ${v} from list ${i}${idx[i] < L[i].length ? `, push its next value ${L[i][idx[i]]}` : ', that list is empty'}.`, `${out.length} out`);
      }
      yield g.snap(`The ${K}th smallest overall is ${out[K - 1]}.`, 'Merge k Sorted Lists, smallest range covering k lists');
    },
    *twoHeaps() {
      const g = dpRec(), lo = [], hi = [], med = [];
      const draw = () => { g.top = [strip('small half (max-heap)', lo.length ? [...lo].sort((a, b) => b - a) : ['—'], lo.length ? { 0: 'cur' } : {}), strip('large half (min-heap)', hi.length ? [...hi].sort((a, b) => a - b) : ['—'], hi.length ? { 0: 'cur' } : {}), strip('medians', med)]; g.tables = []; };
      draw();
      yield g.snap('Running median: the smaller half lives in a max-heap, the larger half in a min-heap. Keep their sizes equal (or the small side one bigger). The median sits at the tops.', 'add O(log n), median O(1)');
      for (const x of [5, 15, 1, 3, 8]) {
        lo.push(x); hi.push(Math.max(...lo)); lo.splice(lo.indexOf(Math.max(...lo)), 1);
        if (hi.length > lo.length) { const m = Math.min(...hi); hi.splice(hi.indexOf(m), 1); lo.push(m); }
        const m = lo.length > hi.length ? Math.max(...lo) : (Math.max(...lo) + Math.min(...hi)) / 2;
        med.push(Number.isInteger(m) ? m : m.toFixed(1)); draw();
        yield g.snap(`Add ${x}: push to the small side, move its max across, rebalance. Tops ${Math.max(...lo)}${hi.length ? ` and ${Math.min(...hi)}` : ''} → median ${med[med.length - 1]}.`);
      }
      yield g.snap(`Medians after each add: ${med.join(', ')}.`, 'Sliding window median adds lazy deletion');
    },
    *meetingRooms() {
      const m = [[0, 30], [5, 10], [15, 20], [25, 35], [5, 12]].sort((a, b) => a[0] - b[0]), g = dpRec(), ends = [];
      let rooms = 0;
      const draw = (i) => { g.top = [strip('meetings (sorted by start)', m.map(([s, e]) => `${s}–${e}`), i == null ? {} : { [i]: 'cur' })]; g.tables = []; g.ds = [{ t: 'min-heap of end times', v: [...ends].sort((a, b) => a - b) }, { t: 'rooms', v: [rooms] }]; };
      draw();
      yield g.snap('Meeting Rooms II: sort by start time. A min-heap holds the end time of every busy room, so the top is the room that frees up first.', 'O(n log n)');
      for (let i = 0; i < m.length; i++) {
        const [s, e] = m[i]; ends.sort((a, b) => a - b);
        if (ends.length && ends[0] <= s) { const f = ends.shift(); ends.push(e); draw(i); yield g.snap(`${s}–${e}: the earliest room frees at ${f} ≤ ${s}. Reuse it (pop ${f}, push ${e}).`); }
        else { ends.push(e); rooms++; draw(i); yield g.snap(`${s}–${e}: ${ends.length > 1 ? `the earliest room is busy until ${Math.min(...ends.slice(0, -1))}` : 'no rooms yet'}. Open a new room.`); }
      }
      yield g.snap(`${rooms} rooms needed.`, 'Task scheduler, CPU scheduling: same heap of "free at" times');
    },
    *ropes() {
      const g = dpRec(); let h = [4, 3, 2, 6], cost = 0;
      const draw = (c = {}) => { h.sort((a, b) => a - b); g.top = [strip('ropes (min-heap)', h, c)]; g.tables = []; g.ds = [{ t: 'total cost', v: [cost] }]; };
      draw();
      yield g.snap('Connect all ropes; joining two costs their total length. Greedy: always join the two SHORTEST ropes, since early joins get paid again later. A min-heap hands them over.', 'Huffman coding uses the same idea');
      while (h.length > 1) {
        draw({ 0: 'cur', 1: 'cur' });
        const a = h.shift(), b = h.shift(); cost += a + b; h.push(a + b);
        yield g.snap(`Pop ${a} and ${b}, join them for ${a + b}, push ${a + b} back. Total ${cost}.`);
      }
      draw({ 0: 'path' });
      yield g.snap(`Minimum total cost: ${cost}. O(n log n).`, 'Heap + greedy: IPO, furthest building, course schedule III');
    },
  });

  /* pre / in / post-order: the same walk, only where the node is "visited" moves */
  function* traverse(kind) {
    const g = treeRec([1, [2, [4], [5]], [3]]), T = g.T, out = [], stack = [];
    const name = { pre: 'Preorder (node, left, right)', in: 'Inorder (left, node, right)', post: 'Postorder (left, right, node)' }[kind];
    const P = () => (g.ds = [{ t: 'call stack', v: stack.map((i) => T.val[i]) }, { t: 'output', v: out }]);
    P();
    yield g.snap(`${name}. Every traversal walks the same path; the only difference is WHEN the node is written out.`, kind === 'in' ? 'On a BST, inorder gives sorted order' : kind === 'pre' ? 'Copying / serializing a tree' : 'Deleting a tree, evaluating expressions');
    function* go(i) {
      if (i < 0) return;
      stack.push(i); g.nm[i] = 'path'; if (T.par[i] >= 0) g.em[g.E(T.par[i], i)] = 'cmp'; P();
      const visit = function* () { out.push(T.val[i]); g.nm[i] = 'done'; P(); yield g.snap(`Write ${T.val[i]}.`); };
      if (kind === 'pre') yield* visit(); else yield g.snap(`Enter ${T.val[i]}.`);
      yield* go(T.left[i]);
      if (kind === 'in') yield* visit();
      yield* go(T.right[i]);
      if (kind === 'post') yield* visit();
      stack.pop(); P();
    }
    yield* go(0);
    yield g.snap(`${name.split(' ')[0]}: ${out.join(', ')}.`, 'Iterative versions use an explicit stack');
  }

  /* ---------------- recursion & backtracking, greedy, strings ---------------- */
  // lay out any rooted tree (kids[i] = child ids) by leaf order (x) and depth (y)
  function layoutNary(labels, kids, root = 0) {
    const depth = [], xs = []; let leaf = 0;
    (function go(i, d) { depth[i] = d; kids[i].forEach((c) => go(c, d + 1)); xs[i] = kids[i].length ? (xs[kids[i][0]] + xs[kids[i][kids[i].length - 1]]) / 2 : leaf++; })(root, 0);
    const maxD = Math.max(...depth);
    const nodes = labels.map((l, i) => [String(l), 60 + (xs[i] / Math.max(1, leaf - 1)) * 525, 40 + (maxD ? depth[i] / maxD : 0) * 230]);
    const edges = []; kids.forEach((cs, i) => cs.forEach((c) => edges.push([i, c])));
    return { nodes, edges };
  }
  /* a choice tree that appears node by node as the recursion reaches it */
  function* growTree(T, intro, introInfo, visitMsg, leafMsg, done) {
    const { nodes, edges } = layoutNary(T.label, T.kids);
    const g = rec(edges, false, null, { nodes, tree: true }), out = [];
    g.hide = nodes.map((_, i) => i); edges.forEach((_, k) => (g.em[k] = 'hid'));
    const path = [];
    g.ds = [{ t: 'found', v: [] }];
    yield g.snap(intro, introInfo);
    function* go(i) {
      g.hide = g.hide.filter((x) => x !== i); path.push(i);
      const k = edges.findIndex(([, b]) => b === i); if (k >= 0) g.em[k] = 'cmp';
      path.forEach((p) => (g.nm[p] = 'path')); g.nm[i] = 'cur';
      if (!T.kids[i].length) {
        if (T.ok[i]) { out.push(T.res[i]); g.nm[i] = 'done'; } else g.nm[i] = T.pruned[i] ? 'bad' : 'q';
        g.ds = [{ t: 'found', v: out }];
        yield g.snap(leafMsg(i));
      } else {
        yield g.snap(visitMsg(i));
        for (const c of T.kids[i]) { yield* go(c); }
        g.nm[i] = 'q';
      }
      path.pop(); if (k >= 0 && g.em[k] === 'cmp') g.em[k] = '';
    }
    yield* go(0);
    yield g.snap(done(out), '');
  }

  Object.assign(V, {
    /* ----- recursion & backtracking ----- */
    *recDigits() {
      const g = dpRec(), st = [];
      const draw = (c = {}) => { g.top = [strip('call stack (bottom → top)', st.length ? st.map((f) => f.s) : ['—'], c)]; g.tables = []; };
      draw();
      yield g.snap('sumDigits(n) = last digit + sumDigits(n without its last digit). Base case: a single digit is its own sum. Trust the smaller call.', 'Every call waits on the stack until the smaller one returns');
      let n = 98765;
      while (n >= 10) { st.push({ n, s: `sum(${n})` }); draw({ [st.length - 1]: 'cur' }); yield g.snap(`sum(${n}) = ${n % 10} + sum(${Math.floor(n / 10)}). Call deeper.`); n = Math.floor(n / 10); }
      st.push({ n, s: `sum(${n})` }); draw({ [st.length - 1]: 'path' });
      yield g.snap(`sum(${n}) is a base case: return ${n}.`);
      let ret = n; st.pop();
      while (st.length) { const f = st.pop(); ret += f.n % 10; st.push({ n: f.n, s: `sum(${f.n}) = ${ret}` }); draw({ [st.length - 1]: 'path' }); yield g.snap(`Back in sum(${f.n}): ${f.n % 10} + returned value = ${ret}. Return it.`); st.pop(); }
      draw();
      yield g.snap(`sum(98765) = ${ret}. Depth = number of digits, so O(log n) time and stack space.`, 'Every recursion needs: a base case, and a smaller call that moves toward it');
    },
    *subsetsTree() {
      const a = [1, 2, 3], T = { label: [], kids: [], ok: [], res: [], pruned: [] };
      (function build(i, cur) { const id = T.label.length; T.label.push(i === 0 ? '{}' : '{' + cur.join(',') + '}'); T.kids.push([]); T.ok.push(i === a.length); T.res.push('{' + cur.join(',') + '}'); T.pruned.push(false); if (i < a.length) { T.kids[id].push(build(i + 1, [...cur, a[i]])); T.kids[id].push(build(i + 1, cur)); } return id; })(0, []);
      yield* growTree(T, 'Subsets of {1, 2, 3}: at each level decide one element, pick it (left) or skip it (right). Each leaf is one subset.', '2 choices × 3 elements = 2³ = 8 leaves',
        (i) => `At ${T.label[i]}: next, pick or skip the next element.`,
        (i) => `Leaf: ${T.res[i]} is a subset.`,
        (out) => `All ${out.length} subsets. O(2ⁿ · n). With duplicates in the input, sort and skip equal neighbours when skipping.`);
    },
    *permTree() {
      const s = 'abc', T = { label: [], kids: [], ok: [], res: [], pruned: [] };
      (function build(cur, used) { const id = T.label.length; T.label.push(cur || '""'); T.kids.push([]); T.ok.push(cur.length === s.length); T.res.push(cur); T.pruned.push(false); for (let i = 0; i < s.length; i++) if (!used[i]) { used[i] = true; T.kids[id].push(build(cur + s[i], used)); used[i] = false; } return id; })('', []);
      yield* growTree(T, 'Permutations of "abc": fill one position at a time with any letter not used yet, recurse, then un-use it on the way back.', '3 × 2 × 1 = 6 leaves: O(n · n!)',
        (i) => `"${T.label[i] === '""' ? '' : T.label[i]}": try every unused letter next.`,
        (i) => `Leaf: "${T.res[i]}" uses every letter.`,
        (out) => `All ${out.length} permutations: ${out.join(', ')}.`);
    },
    *combSum() {
      const c = [2, 3, 5], target = 8, g = dpRec(), path = [], found = [];
      const draw = (hi = {}) => { g.top = [strip('candidates', c, hi), strip('current pick', path.length ? path : ['—'])]; g.tables = []; g.ds = [{ t: 'remaining', v: [target - path.reduce((a, b) => a + b, 0)] }, { t: 'found', v: found.map((f) => `[${f.join(',')}]`) }]; };
      draw();
      yield g.snap(`Combination Sum: pick from {${c.join(', ')}} (reuse allowed) to make ${target}. Only pick at index ≥ the last pick, so [2,3,3] and [3,2,3] are not both counted.`, 'Recurse with i to allow reuse, i + 1 to forbid it');
      function* go(start, rem) {
        if (rem === 0) { found.push([...path]); draw(); yield g.snap(`Remaining 0: [${path.join(', ')}] works!`); return; }
        for (let i = start; i < c.length; i++) {
          if (c[i] > rem) { draw({ [i]: 'bad' }); yield g.snap(`${c[i]} > remaining ${rem}: prune. Bigger candidates are worse, so stop this loop.`); break; }
          path.push(c[i]); draw({ [i]: 'cur' });
          yield g.snap(`Pick ${c[i]}: remaining ${rem - c[i]}.`);
          yield* go(i, rem - c[i]);
          path.pop(); draw();
        }
      }
      yield* go(0, target);
      yield g.snap(`Combinations: ${found.map((f) => `[${f.join(', ')}]`).join(' ')}.`, 'Sorting the candidates is what makes the early break safe');
    },
    *nQueens() {
      const n = 4, g = gridRec(Array.from({ length: n }, () => Array(n).fill('·').join(' ')), (x) => (x === 'Q' ? 'land' : 'open')), cols = [];
      const attacked = (r, c) => cols.some((cc, rr) => cc === c || Math.abs(cc - c) === r - rr);
      const paint = (r, c, bad) => {
        for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.st[i][j] = ''; g.v[i][j] = cols[i] === j ? 'Q' : '·'; }
        cols.forEach((cc, rr) => (g.st[rr][cc] = 'done'));
        if (r != null) g.st[r][c] = bad ? 'bad' : 'cur';
        g.ds = [{ t: 'queen column per row', v: cols }];
      };
      paint();
      yield g.snap('N-Queens (n = 4): place one queen per row so none share a column or diagonal. Try each column; if a row has no safe column, undo the previous queen.', 'Backtracking: give up on a path as soon as it breaks a rule');
      let sol = null;
      function* place(r) {
        if (r === n) { sol = [...cols]; paint(); yield g.snap(`All ${n} queens placed: a solution! Columns ${cols.join(', ')}.`); return true; }
        for (let c = 0; c < n; c++) {
          if (attacked(r, c)) { paint(r, c, true); yield g.snap(`Row ${r}, column ${c}: attacked by an earlier queen. Skip.`); continue; }
          cols.push(c); paint(r, c); yield g.snap(`Row ${r}, column ${c} is safe: place a queen and go to row ${r + 1}.`);
          if (yield* place(r + 1)) return true;
          cols.pop(); paint(); yield g.snap(`Row ${r + 1} had no safe column. Backtrack: remove the queen from row ${r}, column ${c}.`);
        }
        return false;
      }
      yield* place(0);
      yield g.snap(`Done. Sets for used columns and both diagonals (r − c and r + c) make each check O(1).`, 'Word Search and Sudoku use the same try / recurse / undo');
    },
    *genParens() {
      const n = 3, g = dpRec(), out = [];
      let cur = '';
      const draw = (open, close) => { g.top = [strip('building', cur ? [...cur] : ['—'])]; g.tables = []; g.ds = [{ t: 'open / close used', v: [`${open} / ${close}`] }, { t: 'found', v: out }]; };
      draw(0, 0);
      yield g.snap(`Generate every valid set of ${n} bracket pairs. Add "(" while some are left; add ")" only if it would close an open one. Invalid strings are never built.`, 'Counting what is left prunes early');
      function* go(open, close) {
        if (cur.length === 2 * n) { out.push(cur); draw(open, close); yield g.snap(`"${cur}" is complete.`); return; }
        if (open < n) { cur += '('; draw(open + 1, close); yield g.snap(`Add "(" (${open + 1} of ${n} opened).`); yield* go(open + 1, close); cur = cur.slice(0, -1); }
        if (close < open) { cur += ')'; draw(open, close + 1); yield g.snap(`Add ")": there is an open one to close.`); yield* go(open, close + 1); cur = cur.slice(0, -1); }
      }
      yield* go(0, 0);
      yield g.snap(`${out.length} strings (the Catalan number for n = ${n}).`);
    },

    /* ----- greedy ----- */
    *greedyCoins() {
      const g = dpRec();
      for (const [coins, amt, best] of [[[25, 10, 5, 1], 30, '25 + 5'], [[4, 3, 1], 6, '3 + 3']]) {
        let rem = amt; const used = [];
        g.top = [strip('coins (largest first)', coins)]; g.tables = []; g.ds = [{ t: 'greedy takes', v: [] }];
        yield g.snap(`Make ${amt} with coins {${coins.join(', ')}}, always taking the largest coin that fits.`);
        while (rem) { const c = coins.find((x) => x <= rem); used.push(c); rem -= c; g.top = [strip('coins (largest first)', coins, { [coins.indexOf(c)]: 'cur' })]; g.ds = [{ t: 'greedy takes', v: used }]; yield g.snap(`Take ${c}, ${rem} left.`); }
        const ok = used.length === best.split('+').length;
        yield g.snap(ok ? `Greedy used ${used.length} coins, which is optimal for these coins.` : `Greedy used ${used.length} coins, but ${best} needs only 2. Greedy FAILS here: this needs DP.`, ok ? 'Real-currency coin systems are designed so greedy works' : 'One counter-example is enough to reject a greedy idea');
      }
    },
    *jumpGame() {
      const a = [2, 3, 1, 1, 4], g = dpRec();
      let far = 0;
      const draw = (i) => { g.top = [strip('max jump', a, { ...span(a.length, 0, Math.min(far, a.length - 1), 'lft'), ...(i != null ? { [i]: 'cur' } : {}) }, i != null ? { [i]: 'i' } : {})]; g.tables = []; g.ds = [{ t: 'farthest reachable', v: [far] }]; };
      draw();
      yield g.snap('Jump Game: can you reach the last index? Walk left to right and keep the farthest index reachable so far. If you ever stand beyond it, you are stuck.', 'O(n), no DP needed');
      for (let i = 0; i < a.length; i++) {
        if (i > far) { draw(i); yield g.snap(`Index ${i} is beyond the farthest reachable (${far}): stuck. Answer: false.`); return; }
        far = Math.max(far, i + a[i]); draw(i);
        yield g.snap(`From ${i} you can reach ${i + a[i]}. Farthest = ${far}.${far >= a.length - 1 ? ' That covers the last index!' : ''}`);
        if (far >= a.length - 1) break;
      }
      yield g.snap('Answer: true.', 'Jump Game II (fewest jumps) is BFS by levels on the same idea');
    },
    *gasStation() {
      const gas = [1, 2, 3, 4, 5], cost = [3, 4, 5, 1, 2], g = dpRec();
      let tank = 0, total = 0, start = 0;
      const draw = (i) => { g.tables = [{ title: '', head: ['station', ...gas.map((_, k) => k)], rows: [['gas', ...gas], ['cost', ...cost], ['gain', ...gas.map((x, k) => x - cost[k])]], c: i == null ? {} : { [`2,${i + 1}`]: 'cur', ...(start <= i ? Object.fromEntries(Array.from({ length: i - start + 1 }, (_, k) => [`2,${start + k + 1}`, k + start === i ? 'cur' : 'src'])) : {}) } }]; g.ds = [{ t: 'tank since start', v: [tank] }, { t: 'start candidate', v: [start] }, { t: 'total gain', v: [total] }]; };
      draw();
      yield g.snap('Gas Station: which start lets you drive the full circle? If the tank goes negative between start and i, no station in that stretch can be the start: jump the start to i + 1.', 'If total gain ≥ 0, the surviving start works');
      for (let i = 0; i < gas.length; i++) {
        const d = gas[i] - cost[i]; tank += d; total += d; draw(i);
        if (tank < 0) { yield g.snap(`Station ${i}: gain ${d}, tank ${tank} < 0. Nothing from ${start} to ${i} works. Start over at ${i + 1}.`); start = i + 1; tank = 0; }
        else yield g.snap(`Station ${i}: gain ${d}, tank ${tank}. Still fine.`);
      }
      draw();
      yield g.snap(total >= 0 ? `Total gain ${total} ≥ 0, so start at station ${start}.` : 'Total gain is negative: impossible, -1.', 'One pass, O(n)');
    },
    *cookies() {
      const kids = [1, 2, 3].sort((a, b) => a - b), cook = [3, 1].sort((a, b) => a - b), g = dpRec();
      let i = 0, j = 0, fed = 0;
      const draw = (c1 = {}, c2 = {}) => { g.top = [strip('greed (sorted)', kids, c1, ptrs([[i, 'i']])), strip('cookies (sorted)', cook, c2, ptrs([[j, 'j']]))]; g.tables = []; g.ds = [{ t: 'children fed', v: [fed] }]; };
      draw();
      yield g.snap('Assign Cookies: sort both. Give the smallest cookie that satisfies the least greedy child. Wasting a big cookie on an easy child can only hurt.', 'Sort, then two pointers');
      while (i < kids.length && j < cook.length) {
        if (cook[j] >= kids[i]) { fed++; draw({ [i]: 'path' }, { [j]: 'path' }); yield g.snap(`Cookie ${cook[j]} ≥ greed ${kids[i]}: child fed.`); i++; j++; }
        else { draw({ [i]: 'cur' }, { [j]: 'bad' }); yield g.snap(`Cookie ${cook[j]} < greed ${kids[i]}: too small for anyone left. Throw it away.`); j++; }
      }
      draw();
      yield g.snap(`${fed} children fed.`, 'Boats to Save People, Two City Scheduling: sort first');
    },
    *intervalSched() {
      const iv = [[1, 2], [2, 3], [3, 4], [1, 3]].sort((a, b) => a[1] - b[1]), g = dpRec(), keep = [], drop = [];
      const T = 4;
      const draw = (cur) => {
        const c = {};
        iv.forEach((x, r) => { for (let t = x[0]; t < x[1]; t++) c[`${r},${t + 1}`] = keep.includes(r) ? 'path' : drop.includes(r) ? 'dim' : r === cur ? 'cur' : 'src'; });
        g.tables = [{ title: 'sorted by END time', head: ['interval', ...Array.from({ length: T }, (_, t) => `${t}–${t + 1}`)], rows: iv.map((x) => [`[${x[0]},${x[1]}]`, ...Array(T).fill('')]), c }];
        g.ds = [{ t: 'removed', v: [drop.length] }];
      };
      draw();
      yield g.snap('Non-overlapping intervals: keep as many as possible. Sort by END time and always keep the one that finishes first; it leaves the most room for the rest.', 'Removed = total − kept');
      let end = -Infinity;
      for (let r = 0; r < iv.length; r++) {
        const [s, e] = iv[r];
        if (s >= end) { keep.push(r); end = e; draw(r); yield g.snap(`[${s},${e}] starts at ${s} ≥ last end: keep it. New end ${e}.`); }
        else { drop.push(r); draw(r); yield g.snap(`[${s},${e}] starts before ${end}: it overlaps, remove it.`); }
      }
      yield g.snap(`Remove ${drop.length}.`, 'Same: minimum arrows to burst balloons, max meetings in one room');
    },
    *mergeIntervals() {
      const iv = [[1, 3], [2, 4], [6, 8], [9, 10]], g = dpRec(), merged = [], DAY = 12;
      const draw = (cur) => {
        const c = {};
        iv.forEach((x, r) => { for (let t = x[0]; t < x[1]; t++) c[`${r},${t + 1}`] = r === cur ? 'cur' : 'src'; });
        merged.forEach(([s, e]) => { for (let t = s; t < e; t++) c[`${iv.length},${t + 1}`] = 'path'; });
        g.tables = [{ title: '', head: ['', ...Array.from({ length: DAY }, (_, t) => t)], rows: [...iv.map((x) => [`[${x[0]},${x[1]}]`, ...Array(DAY).fill('')]), ['merged', ...Array(DAY).fill('')]], c }];
        g.ds = [{ t: 'merged', v: merged.map(([s, e]) => `[${s},${e}]`) }];
      };
      draw();
      yield g.snap('Merge intervals: sort by start, walk once. If the next one starts before the current one ends, stretch the current one; otherwise close it and start a new one.', 'O(n log n) for the sort');
      for (let r = 0; r < iv.length; r++) {
        const [s, e] = iv[r], last = merged[merged.length - 1];
        if (last && s <= last[1]) { last[1] = Math.max(last[1], e); draw(r); yield g.snap(`[${s},${e}] overlaps [${last[0]},…]: stretch it to end at ${last[1]}.`); }
        else { merged.push([s, e]); draw(r); yield g.snap(`[${s},${e}] starts after the current one ends: new merged interval.`); }
      }
      const free = []; let t = 0;
      merged.forEach(([s, e]) => { if (s > t) free.push(`[${t},${s}]`); t = e; }); if (t < DAY) free.push(`[${t},${DAY}]`);
      g.ds.push({ t: 'free slots', v: free });
      yield g.snap(`Merged: ${merged.map(([s, e]) => `[${s},${e}]`).join(' ')}. The gaps between them are the free slots: ${free.join(' ')}.`, 'Insert Interval and Interval Intersections are variations of this walk');
    },
    *sweepLine() {
      const people = [[1950, 1961], [1960, 1971], [1970, 1981]], ev = [];
      people.forEach(([b, d]) => { ev.push([b, +1]); ev.push([d, -1]); });
      ev.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
      const g = dpRec(); let cur = 0, best = 0, year = null;
      const draw = (i) => { g.top = [strip('events (year, ±1)', ev.map(([y, d]) => `${y} ${d > 0 ? '+1' : '−1'}`), i == null ? {} : { [i]: 'cur' })]; g.tables = []; g.ds = [{ t: 'alive now', v: [cur] }, { t: 'best', v: [year ? `${best} in ${year}` : '—'] }]; };
      draw();
      yield g.snap('Sweep line: every life becomes a +1 at birth and a −1 at death. Sort the events and keep a running count. At equal years, process deaths (−1) first, because death years are not counted.', 'O(n log n)');
      for (let i = 0; i < ev.length; i++) {
        cur += ev[i][1];
        if (cur > best) { best = cur; year = ev[i][0]; }
        draw(i); yield g.snap(`${ev[i][0]}: ${ev[i][1] > 0 ? 'a birth' : 'a death'}, ${cur} alive.${cur === best && year === ev[i][0] ? ' New maximum!' : ''}`);
      }
      yield g.snap(`Most people alive: ${best}, first in ${year}.`, 'Meeting rooms, car pooling, skyline: the same events');
    },
    *removeKDigits() {
      const s = '1432219', k0 = 3, g = dpRec(), st = [];
      let k = k0;
      const draw = (i, c = {}) => { g.top = [strip('num', [...s], { ...(i != null ? { [i]: 'cur' } : {}), ...c }), strip('stack (answer so far)', st.length ? st : ['—'])]; g.tables = []; g.ds = [{ t: 'removals left', v: [k] }]; };
      draw();
      yield g.snap(`Remove ${k0} digits from ${s} to make the smallest number. A bigger digit before a smaller one should go: pop while the top of the stack is bigger than the new digit and removals are left.`, 'Monotonic stack + greedy');
      for (let i = 0; i < s.length; i++) {
        const popped = [];
        while (k && st.length && st[st.length - 1] > s[i]) { popped.push(st.pop()); k--; }
        st.push(s[i]); draw(i);
        yield g.snap(popped.length ? `${s[i]} is smaller than ${popped.join(', ')} before it: drop ${popped.length === 1 ? 'it' : 'them'}, push ${s[i]}.` : `Push ${s[i]}.`);
      }
      while (k) { st.pop(); k--; }
      draw();
      yield g.snap(`Answer: ${st.join('').replace(/^0+/, '') || '0'}.`, 'Remove Duplicate Letters, Create Maximum Number: same pattern');
    },

    /* ----- strings ----- */
    *stringBasics() {
      const s = 'hello', g = dpRec(), out = [];
      g.top = [strip('s', [...s], {}, Object.fromEntries([...s].map((c, i) => [i, c.charCodeAt(0) - 97])))]; g.tables = [];
      yield g.snap('Characters are numbers. c − \'a\' maps a..z to 0..25 (shown under each letter), perfect for a count array of size 26.', 'Java: s.charAt(i) − \'a\' · Python: ord(c) − ord(\'a\')');
      g.ds = [{ t: 'list being built', v: out }];
      yield g.snap('Strings are immutable: s = s + c copies the whole string each time, O(n²) overall. Build in a list (StringBuilder) and join once.');
      for (let i = s.length - 1; i >= 0; i--) { out.push(s[i]); g.top = [strip('s', [...s], { [i]: 'cur' })]; g.ds = [{ t: 'list being built', v: out }]; yield g.snap(`Append '${s[i]}'.`); }
      yield g.snap(`join → "${out.join('')}". Each append is O(1), so reversing is O(n).`);
    },
    *anagramCount() {
      const a = 'anagram', b = 'nagaram', g = dpRec(), cnt = {};
      const letters = [...new Set([...a, ...b])].sort();
      const draw = (s, i, c = {}) => { g.top = [strip('s', [...a], s === 0 ? { [i]: 'cur' } : {}), strip('t', [...b], s === 1 ? { [i]: 'cur' } : {})]; g.tables = [{ title: 'count[c − \'a\'] (only letters that appear)', head: ['letter', ...letters], rows: [['count', ...letters.map((l) => cnt[l] || 0)]], c }]; };
      draw(-1);
      yield g.snap(`Is "${b}" an anagram of "${a}"? Count letters instead of sorting: +1 for every letter of s, −1 for every letter of t. All zeros means yes.`, 'O(n) with a 26-int array');
      for (let i = 0; i < a.length; i++) { cnt[a[i]] = (cnt[a[i]] || 0) + 1; draw(0, i, { [`0,${letters.indexOf(a[i]) + 1}`]: 'cur' }); yield g.snap(`s[${i}] = '${a[i]}': count +1.`); }
      for (let i = 0; i < b.length; i++) { cnt[b[i]] = (cnt[b[i]] || 0) - 1; draw(1, i, { [`0,${letters.indexOf(b[i]) + 1}`]: cnt[b[i]] < 0 ? 'cur' : 'src' }); yield g.snap(`t[${i}] = '${b[i]}': count −1.`); }
      const ok = letters.every((l) => !cnt[l]);
      draw(-1, -1, Object.fromEntries(letters.map((l, i) => [`0,${i + 1}`, cnt[l] ? 'cur' : 'path'])));
      yield g.snap(ok ? 'Every count is 0: anagram.' : 'Some count is not 0: not an anagram.', 'Group Anagrams: use the count array as the map key');
    },
    *expandCenter() {
      const s = 'abaab', n = s.length, g = dpRec();
      let count = 0, best = '';
      const draw = (l, r, c = {}) => { g.top = [strip('s', [...s], { ...(l <= r && l >= 0 ? span(n, l, r) : {}), ...c }, ptrs([[l, 'l'], [r, 'r']]))]; g.tables = []; g.ds = [{ t: 'palindromes counted', v: [count] }, { t: 'longest', v: [best || '—'] }]; };
      draw(-1, -1);
      yield g.snap(`Every palindrome has a center: a letter (odd length) or a gap between letters (even length). "${s}" has ${2 * n - 1} centers; grow outwards from each while the two ends match.`, 'O(n²) time, O(1) space');
      for (let c = 0; c < 2 * n - 1; c++) {
        let l = c >> 1, r = l + (c & 1);
        if (s[l] !== s[r]) { draw(l, r, { [l]: 'bad', [r]: 'bad' }); yield g.snap(`Center between ${l} and ${r}: '${s[l]}' ≠ '${s[r]}', nothing here.`); continue; }
        while (l >= 0 && r < n && s[l] === s[r]) {
          count++; if (r - l + 1 > best.length) best = s.slice(l, r + 1);
          draw(l, r, span(n, l, r, 'path'));
          yield g.snap(`"${s.slice(l, r + 1)}" is a palindrome. Grow one step out.`);
          l--; r++;
        }
      }
      draw(-1, -1);
      yield g.snap(`${count} palindromic substrings; the longest is "${best}".`, 'Manacher\'s algorithm does it in O(n), rarely needed in interviews');
    },
    *decodeString() {
      const s = '3[a2[c]]', g = dpRec(), nums = [], strs = [];
      let cur = '', k = 0;
      const draw = (i) => { g.top = [strip('s', [...s], { [i]: 'cur' })]; g.tables = []; g.ds = [{ t: 'count stack', v: nums }, { t: 'string stack', v: strs.map((x) => `"${x}"`) }, { t: 'current', v: [`"${cur}"`] }]; };
      draw(-1);
      yield g.snap('Decode "3[a2[c]]". On "[" save the current string and the count on stacks and start fresh. On "]" repeat what you built and glue it to the saved string.', 'Nested formats → a stack');
      for (let i = 0; i < s.length; i++) {
        const ch = s[i]; let msg;
        if (/\d/.test(ch)) { k = k * 10 + +ch; msg = `Digit: count = ${k}.`; }
        else if (ch === '[') { nums.push(k); strs.push(cur); k = 0; cur = ''; msg = 'Open: push the count and the current string, start a fresh one.'; }
        else if (ch === ']') { const t = nums.pop(), prev = strs.pop(); cur = prev + cur.repeat(t); msg = `Close: repeat ×${t} and attach to "${prev}": "${cur}".`; }
        else { cur += ch; msg = `Letter: current = "${cur}".`; }
        draw(i); yield g.snap(msg);
      }
      yield g.snap(`Decoded: "${cur}".`);
    },
    *trieBuild() {
      const words = ['apple', 'app', 'apply', 'ape', 'bat'], label = ['root'], kids = [[]], ch = [{}], end = [false], cnt = [0];
      for (const w of words) { let u = 0; for (const c of w) { if (ch[u][c] == null) { ch[u][c] = label.length; label.push(c); kids.push([]); ch.push({}); end.push(false); cnt.push(0); kids[u].push(ch[u][c]); } u = ch[u][c]; cnt[u]++; } end[u] = true; }
      const { nodes, edges } = layoutNary(label, kids), g = rec(edges, false, null, { nodes, tree: true }), shown = new Set([0]);
      const show = () => { g.hide = nodes.map((_, i) => i).filter((i) => !shown.has(i)); edges.forEach(([a, b], k) => (g.em[k] = shown.has(b) ? (g.em[k] === 'hid' ? '' : g.em[k] || '') : 'hid')); };
      show(); g.lab[0] = '';
      yield g.snap('A trie stores words letter by letter; words with the same prefix share a path. A marked node means "a word ends here".', 'Insert and search cost O(word length)');
      for (const w of words) {
        let u = 0; clr(g.nm); const path = [];
        for (const c of w) { u = ch[u][c]; path.push(u); shown.add(u); }
        show(); path.forEach((p) => (g.nm[p] = 'path')); path.forEach((p) => { if (end[p] && p !== u) g.nm[p] = 'done'; }); g.nm[u] = 'done';
        yield g.snap(`Insert "${w}": walk the letters that exist, create the missing ones, and mark the last node as a word end (green).`);
      }
      clr(g.nm); nodes.forEach((_, i) => { if (end[i]) g.nm[i] = 'done'; });
      const p1 = [ch[0].a, ch[ch[0].a].p];
      p1.forEach((p) => (g.nm[p] = 'cur')); g.lab[p1[1]] = `${cnt[p1[1]]} words below`;
      yield g.snap(`Prefix "ap": walk a → p. ${cnt[p1[1]]} words pass through this node, so ${cnt[p1[1]]} words start with "ap".`, 'Store a pass-through counter on every node');
      clr(g.lab); clr(g.nm); nodes.forEach((_, i) => { if (end[i]) g.nm[i] = 'done'; });
      let u = 0; for (const c of 'appl') u = ch[u][c];
      g.nm[u] = 'cur';
      yield g.snap(`Search "appl": the path exists, but its last node is not marked as a word end. So "appl" is a prefix, not a word.`, 'Autocomplete, word search II, longest common prefix');
    },
    *kmpLps() {
      const p = 'aabaaab', lps = Array(p.length).fill(null), g = dpRec();
      lps[0] = 0;
      let len = 0, i = 1;
      const draw = (c = {}) => { g.tables = [{ title: 'lps[i] = longest proper prefix of p[0..i] that is also its suffix', head: ['i', ...[...p].map((_, k) => k)], rows: [['p', ...p], ['lps', ...lps.map(show)]], c }]; g.ds = [{ t: 'len (current match)', v: [len] }]; };
      draw({ '1,1': 'path' });
      yield g.snap(`KMP failure table for "${p}". lps[0] = 0. len = length of the prefix we are currently matching.`, 'Built in O(m)');
      while (i < p.length) {
        if (p[i] === p[len]) { len++; lps[i] = len; draw({ [`0,${i + 1}`]: 'cur', [`0,${len}`]: 'src', [`1,${i + 1}`]: 'path' }); yield g.snap(`p[${i}] = p[${len - 1}] = '${p[i]}': the match grows. lps[${i}] = ${len}.`); i++; }
        else if (len) { const old = len; len = lps[len - 1]; draw({ [`0,${i + 1}`]: 'cur', [`1,${old}`]: 'src' }); yield g.snap(`p[${i}] ≠ p[${old}]: fall back to len = lps[${old - 1}] = ${len} and try again (don't move i).`); }
        else { lps[i] = 0; draw({ [`0,${i + 1}`]: 'cur', [`1,${i + 1}`]: 'path' }); yield g.snap(`p[${i}] ≠ p[0] and len is 0: lps[${i}] = 0.`); i++; }
      }
      draw();
      yield g.snap(`lps = [${lps.join(', ')}].`);
    },
    *kmpMatch() {
      const t = 'ababcabcabababd', p = 'ababd', lps = [0, 0, 1, 2, 0], g = dpRec();
      let i = 0, j = 0;
      const draw = (c = {}) => { g.top = [strip('text', [...t], { ...span(t.length, i - j, i - 1, 'lft'), ...c }, ptrs([[i, 'i']])), strip('pattern', [...p], span(p.length, 0, j - 1, 'path'), ptrs([[j, 'j']]))]; g.tables = []; g.ds = [{ t: 'lps', v: lps }]; };
      draw();
      yield g.snap(`Find "${p}" in the text. i never moves backwards. On a mismatch, j jumps to lps[j − 1]: that much of the pattern is already known to match.`, 'O(n + m)');
      while (i < t.length) {
        if (t[i] === p[j]) { i++; j++; draw(); yield g.snap(`Match: ${j} character${j > 1 ? 's' : ''} of the pattern matched.`); if (j === p.length) { draw(span(t.length, i - j, i - 1, 'path')); yield g.snap(`Full match at index ${i - j}!`); return; } }
        else if (j) { const old = j; j = lps[j - 1]; draw({ [i]: 'bad' }); yield g.snap(`Mismatch at text[${i}]. j: ${old} → lps[${old - 1}] = ${j}. Text stays where it is.`); }
        else { draw({ [i]: 'bad' }); yield g.snap(`Mismatch with nothing matched: move i on.`); i++; }
      }
    },
    *rabinKarp() {
      const t = 'abcabdcab', p = 'cab', m = p.length, B = 26, M = 101, g = dpRec();
      const val = (c) => c.charCodeAt(0) - 96, hashOf = (s) => [...s].reduce((h, c) => (h * B + val(c)) % M, 0);
      const ph = hashOf(p), pow = B ** (m - 1) % M, found = [];
      let h = hashOf(t.slice(0, m));
      const draw = (i, cls) => { g.top = [strip('text', [...t], span(t.length, i, i + m - 1, cls), ptrs([[i, 'window']]))]; g.tables = []; g.ds = [{ t: `hash("${p}")`, v: [ph] }, { t: 'window hash', v: [h] }, { t: 'found at', v: found }]; };
      draw(0, 'lft');
      yield g.snap(`Rabin-Karp: compare hashes, not strings. hash = Σ letter × 26^k mod ${M}. Sliding the window updates the hash in O(1): remove the left letter, shift, add the right letter.`, 'Only compare letters when the hashes match');
      for (let i = 0; i + m <= t.length; i++) {
        if (i) { h = ((h - val(t[i - 1]) * pow % M + M) * B + val(t[i + m - 1])) % M; }
        const eq = h === ph, real = eq && t.slice(i, i + m) === p;
        if (real) found.push(i);
        draw(i, real ? 'path' : eq ? 'src' : 'lft');
        yield g.snap(eq ? (real ? `Window "${t.slice(i, i + m)}": hash ${h} matches, and the letters match too. Found at ${i}.` : `Hash ${h} matches but the letters differ: a collision. Checking letters catches it.`) : `Window "${t.slice(i, i + m)}": hash ${h} ≠ ${ph}. Skip without comparing letters.`);
      }
      yield g.snap(`"${p}" found at ${found.join(', ')}. Expected O(n + m).`, 'Repeated DNA sequences, longest duplicate substring (with binary search)');
    },
  });

  /* ---------------- matrix, bits, math, advanced, design, big-O ---------------- */
  const bin = (x, w = 4) => (x >>> 0).toString(2).padStart(w, '0').slice(-w).split('');

  Object.assign(V, {
    *bigO() {
      const ns = [1, 10, 100, 1000, 1e6], g = dpRec();
      const fmt = (x) => (x >= 1e15 ? '∞ (never)' : x >= 1e12 ? (x / 1e12).toFixed(0) + ' T' : x >= 1e9 ? (x / 1e9).toFixed(x < 1e10 ? 1 : 0) + ' B' : x >= 1e6 ? (x / 1e6).toFixed(x < 1e7 ? 1 : 0) + ' M' : x >= 1e3 ? (x / 1e3).toFixed(x < 1e4 ? 1 : 0) + ' K' : String(Math.round(x)));
      const rows = [['O(1)', () => 1], ['O(log n)', (n) => Math.max(1, Math.log2(n))], ['O(n)', (n) => n], ['O(n log n)', (n) => n * Math.max(1, Math.log2(n))], ['O(n²)', (n) => n * n], ['O(2ⁿ)', (n) => (n > 60 ? 1e16 : 2 ** n)]];
      let shown = 0;
      const draw = () => { g.tables = [{ title: 'roughly how many steps', head: ['n →', ...ns.map(fmt)], rows: rows.map(([l, f]) => [l, ...ns.map((n, i) => (i < shown ? fmt(f(n)) : ''))]), c: Object.fromEntries(rows.flatMap((r, ri) => ns.map((_, ci) => [`${ri},${ci + 1}`, ci === shown - 1 ? (rows[ri][1](ns[ci]) > 1e8 ? 'cur' : 'src') : '']))) }]; };
      draw();
      yield g.snap('Big-O tells you how the work grows when the input grows. Watch each complexity as n gets bigger.', 'A computer does about 10⁸ simple steps per second');
      const notes = ['n = 1: everything is instant.', 'n = 10: still nothing to worry about.', 'n = 100: 2ⁿ is already hopeless.', 'n = 1,000: n² is a million steps, still fine.', 'n = 1,000,000: n² is 10¹², hours of work. n log n is 20 million: well under a second.'];
      for (shown = 1; shown <= ns.length; shown++) { draw(); yield g.snap(notes[shown - 1], 'Blue = too slow (over ~10⁸ steps)'); }
      yield g.snap('Read the constraints: n ≤ 20 allows 2ⁿ, n ≤ 1,000 allows n², n up to 10⁵–10⁶ needs n log n or better.', 'Drop constants and smaller terms: 3n² + 5n is O(n²)');
    },
    *spiral() {
      const R = 3, C = 4, g = gridRec(Array.from({ length: R }, (_, r) => Array.from({ length: C }, (_, c) => r * C + c + 1).join(' ')), () => 'open'), out = [];
      let top = 0, bot = R - 1, left = 0, right = C - 1;
      const visit = (r, c, side) => { g.st[r][c] = 'cur'; out.push(g.v[r][c]); g.ds = [{ t: 'output', v: out }, { t: 'bounds', v: [`top ${top}`, `bottom ${bot}`, `left ${left}`, `right ${right}`] }]; return g.snap(`${side}: take ${g.v[r][c]}.`); };
      g.ds = [{ t: 'output', v: [] }];
      yield g.snap('Spiral order: walk the outer ring (right, down, left, up), then shrink the four bounds and repeat on the inner ring.', 'Check the bounds again before the left and up walks, for single rows or columns');
      while (top <= bot && left <= right) {
        for (let c = left; c <= right; c++) { yield visit(top, c, 'Top row, left to right'); g.st[top][c] = 'done'; }
        top++;
        for (let r = top; r <= bot; r++) { yield visit(r, right, 'Right column, downwards'); g.st[r][right] = 'done'; }
        right--;
        if (top <= bot) { for (let c = right; c >= left; c--) { yield visit(bot, c, 'Bottom row, right to left'); g.st[bot][c] = 'done'; } bot--; }
        if (left <= right) { for (let r = bot; r >= top; r--) { yield visit(r, left, 'Left column, upwards'); g.st[r][left] = 'done'; } left++; }
      }
      yield g.snap(`Spiral: ${out.join(', ')}. Every cell once: O(rows × cols).`);
    },
    *rotateMatrix() {
      const n = 3, g = gridRec(Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, c) => r * n + c + 1).join(' ')), () => 'open');
      const clear = () => g.st.forEach((row) => row.fill(''));
      yield g.snap('Rotate 90° clockwise in place: first transpose (swap across the diagonal), then reverse each row.', 'O(n²) time, O(1) extra space');
      for (let r = 0; r < n; r++) for (let c = r + 1; c < n; c++) {
        clear(); g.st[r][c] = 'cur'; g.st[c][r] = 'src';
        yield g.snap(`Transpose: swap (${r},${c}) = ${g.v[r][c]} with (${c},${r}) = ${g.v[c][r]}.`);
        [g.v[r][c], g.v[c][r]] = [g.v[c][r], g.v[r][c]];
      }
      clear();
      yield g.snap('Transposed: rows became columns.');
      for (let r = 0; r < n; r++) { clear(); g.v[r].reverse(); g.v[r].forEach((_, c) => (g.st[r][c] = 'path')); yield g.snap(`Reverse row ${r}.`); }
      clear();
      yield g.snap('Rotated 90° clockwise. (Counter-clockwise: transpose, then reverse each column.)');
    },
    *bitBasics() {
      const a = 12, b = 10, g = dpRec();
      const row = (l, x) => [l, ...bin(x), x];
      const head = ['', '8', '4', '2', '1', 'value'];
      const ops = [['a & b', a & b, 'AND: 1 only where both are 1'], ['a | b', a | b, 'OR: 1 where either is 1'], ['a ^ b', a ^ b, 'XOR: 1 where they differ'], ['a << 1', (a << 1) & 15, 'Shift left: × 2 (top bit falls off in 4 bits)'], ['a >> 1', a >> 1, 'Shift right: ÷ 2, rounding down']];
      g.tables = [{ title: '', head, rows: [row('a', a), row('b', b)], c: {} }];
      yield g.snap('Every integer is a row of bits. a = 12 is 1100, b = 10 is 1010.', 'Bit i has value 2^i');
      for (const [l, v, msg] of ops) { g.tables[0].rows.push(row(l, v)); const r = g.tables[0].rows.length - 1; g.tables[0].c = Object.fromEntries([1, 2, 3, 4].map((c) => [`${r},${c}`, 'cur'])); yield g.snap(`${l} = ${v}. ${msg}.`); }
      let x = 13, count = 0;
      g.tables = [{ title: 'count set bits: x & (x − 1) clears the lowest 1', head, rows: [row('x', x)], c: {} }];
      yield g.snap('Trick: x & (x − 1) removes the lowest set bit. Repeat until 0 and count the steps.');
      while (x) { x &= x - 1; count++; g.tables[0].rows.push(row(`step ${count}`, x)); yield g.snap(`x = x & (x − 1) = ${x}.`, `bits counted: ${count}`); }
      yield g.snap(`13 has ${count} set bits. x & (x − 1) == 0 also tests "is x a power of two?".`, 'x & −x keeps only the lowest set bit (used by Fenwick trees)');
    },
    *xorSingle() {
      const a = [4, 1, 2, 1, 2], g = dpRec(); let x = 0;
      const rows = [];
      const draw = (i) => { g.top = [strip('nums', a, i == null ? {} : { [i]: 'cur' })]; g.tables = [{ title: 'running XOR', head: ['', '4', '2', '1', 'value'], rows, c: rows.length ? Object.fromEntries([1, 2, 3].map((c) => [`${rows.length - 1},${c}`, 'cur'])) : {} }]; };
      draw();
      yield g.snap('Single Number: every value appears twice except one. x ^ x = 0 and x ^ 0 = x, and order does not matter, so XOR everything: pairs cancel out.', 'O(n) time, O(1) space');
      for (let i = 0; i < a.length; i++) { x ^= a[i]; rows.push([`^ ${a[i]}`, ...bin(x, 3), x]); draw(i); yield g.snap(`XOR in ${a[i]}: running value ${x}.`); }
      yield g.snap(`Everything paired cancelled. The single number is ${x}.`, 'Missing Number: XOR all indexes and all values');
    },
    *bitSubsets() {
      const items = ['a', 'b', 'c'], n = 3, g = dpRec(), rows = [];
      const draw = (m) => { g.tables = [{ title: 'bit i set = take item i', head: ['mask', 'c', 'b', 'a', 'subset'], rows, c: m == null ? {} : Object.fromEntries([1, 2, 3].map((c) => [`${m},${c}`, rows[m][c] === '1' ? 'cur' : 'src'])) }]; };
      draw();
      yield g.snap('Each number from 0 to 2ⁿ − 1 is a subset: bit i says whether item i is in it. No recursion needed.', '(mask >> i) & 1 tests bit i');
      for (let m = 0; m < 1 << n; m++) { const s = items.filter((_, i) => (m >> i) & 1); rows.push([m, ...bin(m, 3), '{' + s.join(',') + '}']); draw(m); yield g.snap(`mask ${m} = ${bin(m, 3).join('')}: {${s.join(', ')}}.`); }
      yield g.snap(`All ${1 << n} subsets. The same masks are the states in bitmask DP.`);
    },
    *gcd() {
      let a = 48, b = 18; const g = dpRec(), rows = [];
      const draw = () => { g.tables = [{ title: '', head: ['step', 'a', 'b', 'a mod b'], rows, c: rows.length ? { [`${rows.length - 1},3`]: 'cur' } : {} }]; };
      draw();
      yield g.snap(`GCD(${a}, ${b}) by Euclid: gcd(a, b) = gcd(b, a mod b). Anything that divides a and b also divides a mod b.`, 'Stops when b is 0');
      let k = 1;
      while (b) { rows.push([k++, a, b, a % b]); draw(); yield g.snap(`${a} mod ${b} = ${a % b}. Now gcd(${b}, ${a % b}).`); [a, b] = [b, a % b]; }
      rows.push(['done', a, 0, '']); g.tables[0].c = { [`${rows.length - 1},1`]: 'path' };
      yield g.snap(`b is 0, so the GCD is ${a}. O(log min(a, b)) steps. LCM = a × b / GCD.`);
    },
    *sieve() {
      const N = 30, cols = 6, vals = Array.from({ length: N - 1 }, (_, i) => i + 2);
      const rows = [];
      for (let i = 0; i < vals.length; i += cols) { const chunk = vals.slice(i, i + cols).map(String); while (chunk.length < cols) chunk.push('·'); rows.push(chunk.join(' ')); }
      const g = gridRec(rows, (x) => (x === '·' ? 'water' : 'open'));
      const pos = (v) => [Math.floor((v - 2) / cols), (v - 2) % cols];
      const crossed = new Set();
      yield g.snap(`Sieve of Eratosthenes: all primes up to ${N}. Take the next number that is not crossed out: it is prime. Cross out its multiples, starting from its square.`, 'O(n log log n)');
      for (let p = 2; p * p <= N; p++) {
        if (crossed.has(p)) continue;
        const [r, c] = pos(p); g.st[r][c] = 'done';
        yield g.snap(`${p} is prime. Cross out ${p * p}, ${p * p + p}, … (smaller multiples were already crossed by smaller primes).`);
        for (let m = p * p; m <= N; m += p) { if (!crossed.has(m)) { crossed.add(m); const [x, y] = pos(m); g.st[x][y] = 'bad'; } }
        yield g.snap(`Multiples of ${p} crossed out.`);
      }
      vals.forEach((v) => { if (!crossed.has(v)) { const [r, c] = pos(v); g.st[r][c] = 'done'; } });
      yield g.snap(`Stop once p² > ${N}. Everything not crossed out is prime: ${vals.filter((v) => !crossed.has(v)).join(', ')}.`);
    },
    *fastPow() {
      const base0 = 3, e0 = 13, g = dpRec(), rows = [];
      let base = base0, e = e0, res = 1;
      const draw = () => { g.tables = [{ title: `${base0}^${e0}: walk the bits of ${e0} = ${e0.toString(2)}`, head: ['bit', 'base', 'use it?', 'result'], rows, c: rows.length ? { [`${rows.length - 1},3`]: 'cur' } : {} }]; };
      draw();
      yield g.snap(`Fast exponentiation: ${base0}^${e0}. ${e0} = ${e0.toString(2)} in binary, so ${base0}^${e0} = ${base0}^8 × ${base0}^4 × ${base0}^1. Square the base each step; multiply it in when the bit is 1.`, 'O(log e) multiplications instead of e');
      let k = 0;
      while (e) { const bit = e & 1; if (bit) res *= base; rows.push([k++, base, bit ? 'yes' : 'no', res]); draw(); yield g.snap(`Bit ${bit}: ${bit ? `result × ${base} = ${res}` : 'skip'}. Then base = ${base}² = ${base * base}.`); base *= base; e >>= 1; }
      yield g.snap(`${base0}^${e0} = ${res} with ${rows.length} squarings. In interviews, take everything mod 10⁹ + 7 as you go.`, 'The same trick powers matrices (Fibonacci in O(log n))');
    },
    *fenwick() {
      const a = [3, 2, -1, 6, 5, 4, -3, 3], n = a.length, t = Array(n + 1).fill(0), g = dpRec();
      for (let i = 1; i <= n; i++) for (let j = i; j <= n; j += j & -j) t[j] += a[i - 1];
      const draw = (c = {}) => { g.tables = [{ title: 'tree[i] holds the sum of the last (i & −i) values ending at i', head: ['i', ...a.map((_, i) => i + 1)], rows: [['binary', ...a.map((_, i) => (i + 1).toString(2))], ['covers', ...a.map((_, i) => { const k = i + 1, l = k - (k & -k) + 1; return l === k ? `${k}` : `${l}..${k}`; })], ['a', ...a], ['tree', ...t.slice(1)]], c }]; };
      draw();
      yield g.snap('Fenwick tree (Binary Indexed Tree): prefix sums and point updates, both O(log n). Index i covers a block whose size is its lowest set bit.', 'i & −i = lowest set bit');
      let i = 6, sum = 0; const path = [];
      while (i > 0) { sum += t[i]; path.push(i); draw(Object.fromEntries(path.map((p) => [`3,${p}`, p === i ? 'cur' : 'src']))); yield g.snap(`prefix(6): add tree[${i}] (covers ${i - (i & -i) + 1}..${i}) = ${t[i]}. Sum ${sum}. Then i −= i & −i → ${i - (i & -i)}.`); i -= i & -i; }
      yield g.snap(`prefix(6) = ${sum} in ${path.length} steps instead of 6.`);
      i = 3; const d = 2; const up = [];
      while (i <= n) { t[i] += d; up.push(i); draw(Object.fromEntries(up.map((p) => [`3,${p}`, p === i ? 'cur' : 'path']))); yield g.snap(`update(3, +${d}): tree[${i}] += ${d}. Then i += i & −i → ${i + (i & -i)}.`); i += i & -i; }
      yield g.snap('Every block that contains index 3 was updated. Range sum l..r = prefix(r) − prefix(l − 1).', 'Count of smaller numbers after self, range sum queries');
    },
    *segTree() {
      const a = [2, 1, 5, 3, 4], L = [], Rr = [], S = [], kids = [];
      (function build(l, r) { const id = L.length; L.push(l); Rr.push(r); S.push(0); kids.push([]); if (l === r) S[id] = a[l]; else { const m = (l + r) >> 1, x = build(l, m), y = build(m + 1, r); kids[id] = [x, y]; S[id] = S[x] + S[y]; } return id; })(0, a.length - 1);
      const { nodes, edges } = layoutNary(S.map(String), kids), g = rec(edges, false, null, { nodes, tree: true });
      S.forEach((_, i) => (g.lab[i] = L[i] === Rr[i] ? `[${L[i]}]` : `[${L[i]}..${Rr[i]}]`));
      g.ds = [{ t: 'array', v: a }];
      yield g.snap('Segment tree: each node stores the sum of a range; the leaves are the array. Built bottom-up in O(n).', 'Label = the range it covers; number = its sum');
      const ql = 1, qr = 3; let total = 0;
      yield g.snap(`Query sum of [${ql}..${qr}]. At each node: fully inside → use its sum; fully outside → skip; overlapping → ask both children.`);
      function* q(i) {
        if (Rr[i] < ql || L[i] > qr) { g.nm[i] = 'bad'; yield g.snap(`[${L[i]}..${Rr[i]}] is outside: skip.`); return; }
        if (ql <= L[i] && Rr[i] <= qr) { total += S[i]; g.nm[i] = 'done'; g.ds = [{ t: 'array', v: a }, { t: 'sum so far', v: [total] }]; yield g.snap(`[${L[i]}..${Rr[i]}] is fully inside: take ${S[i]}. Sum ${total}.`); return; }
        g.nm[i] = 'path'; yield g.snap(`[${L[i]}..${Rr[i]}] partly overlaps: go to both children.`);
        for (const c of kids[i]) yield* q(c);
      }
      yield* q(0);
      yield g.snap(`Sum of [${ql}..${qr}] = ${total}. Any range touches O(log n) nodes; an update changes one leaf and its ancestors.`, 'Swap sum for min or max to answer range-min queries');
    },
    *cloneGraph() {
      const pos = [[90, 70], [250, 70], [250, 230], [90, 230]], E = [[0, 1], [1, 2], [2, 3], [3, 0]];
      const nodes = [...pos.map((p, i) => [String(i + 1), p[0], p[1]]), ...pos.map((p, i) => [`${i + 1}'`, p[0] + 310, p[1]])];
      const g = rec(E.concat(E.map(([a, b]) => [a + 4, b + 4])), false, null, { nodes });
      const made = new Set(), map = [];
      const show = () => { g.hide = [4, 5, 6, 7].filter((i) => !made.has(i - 4)); g.ds = [{ t: 'map original → copy', v: map }]; };
      E.forEach((_, k) => (g.em[k + 4] = 'hid')); show();
      yield g.snap('Clone Graph: BFS the original, and keep a map from each original node to its copy. Make a copy the first time you see a node; wire edges between copies.', 'The map also works as the "visited" set');
      const q = [0]; made.add(0); map.push("1→1'"); show(); g.nm[4] = 'cur';
      yield g.snap("Copy 1 → 1'. Queue 1.");
      while (q.length) {
        const u = q.shift(); clr(g.nm); g.nm[u] = 'cur';
        for (const [v] of g.adj[u]) {
          const isNew = !made.has(v);
          if (isNew) { made.add(v); map.push(`${v + 1}→${v + 1}'`); q.push(v); g.nm[v + 4] = 'path'; }
          const ck = E.findIndex(([a, b]) => (a === u && b === v) || (a === v && b === u)) + 4;
          if (g.em[ck] === 'hid') g.em[ck] = 'tree';
          show();
          yield g.snap(`Edge ${u + 1}-${v + 1}: ${isNew ? `${v + 1} is new, copy it and queue it. ` : `${v + 1}' already exists (found in the map). `}Connect ${u + 1}' and ${v + 1}'.`);
        }
      }
      clr(g.nm);
      yield g.snap('Every node copied once, every edge wired once: O(V + E).', 'Copy List with Random Pointer is the same map trick');
    },
    *radixSort() {
      let a = [170, 45, 75, 90, 802, 24, 2, 66]; const g = dpRec();
      g.top = [strip('array', a)]; g.tables = [];
      yield g.snap('Radix sort: sort by the last digit, then the tens, then the hundreds. Each pass is a stable bucket sort, so earlier passes stay in order on ties.', 'O(d · (n + 10)): no comparisons');
      for (let exp = 1; exp <= 100; exp *= 10) {
        const b = Array.from({ length: 10 }, () => []);
        a.forEach((x) => b[Math.floor(x / exp) % 10].push(x));
        g.top = [strip('array', a, {}, Object.fromEntries(a.map((x, i) => [i, String(Math.floor(x / exp) % 10)])))];
        g.ds = b.map((x, d) => ({ t: `digit ${d}`, v: x })).filter((x) => x.v.length);
        yield g.snap(`Pass on the ${exp === 1 ? 'ones' : exp === 10 ? 'tens' : 'hundreds'} digit (shown under each number): drop each number into its bucket, keeping order.`);
        a = b.flat(); g.top = [strip('array', a, Object.fromEntries(a.map((_, i) => [i, 'src'])))];
        yield g.snap('Read the buckets back from 0 to 9.');
      }
      g.ds = null; g.top = [strip('array', a, Object.fromEntries(a.map((_, i) => [i, 'path'])))];
      yield g.snap(`Sorted: ${a.join(', ')}.`, 'Bucket sort spreads values into ranges instead of digits');
    },
    *randomizedSet() {
      const g = dpRec(), arr = [], map = new Map();
      const draw = (c = {}) => { g.top = [strip('array', arr.length ? arr : ['—'], c)]; g.tables = []; g.ds = [{ t: 'map value → index', v: [...map].map(([k, v]) => `${k}→${v}`) }]; };
      draw();
      yield g.snap('Insert, Delete, GetRandom all in O(1). An array gives random access; a map gives each value\'s index. Delete swaps the value with the LAST element and pops, so nothing shifts.', '');
      for (const v of [10, 20, 30, 40]) { map.set(v, arr.length); arr.push(v); draw({ [arr.length - 1]: 'cur' }); yield g.snap(`insert(${v}): append at index ${arr.length - 1}, store ${v} → ${arr.length - 1}.`); }
      const del = 20, i = map.get(del), last = arr[arr.length - 1];
      draw({ [i]: 'bad', [arr.length - 1]: 'src' });
      yield g.snap(`remove(${del}): it is at index ${i}. Move the last value (${last}) into that slot.`);
      arr[i] = last; map.set(last, i); arr.pop(); map.delete(del);
      draw({ [i]: 'path' });
      yield g.snap(`${last} now sits at ${i} (map updated); pop the end and delete ${del} from the map. O(1).`);
      const r = 1; draw({ [r]: 'cur' });
      yield g.snap(`getRandom(): pick a random index, e.g. ${r} → ${arr[r]}. Every value is equally likely.`);
    },
    *timeMap() {
      const g = dpRec(), ts = [1, 4, 7, 10], vals = ['bar', 'bar2', 'bar3', 'bar4'];
      g.top = [strip('timestamps for "foo"', ts), strip('values', vals)]; g.tables = [];
      yield g.snap('Time-Based Key-Value Store: set() appends (timestamps only increase, so each key\'s list stays sorted). get(key, t) wants the latest value set at or before t: binary search.', 'set O(1), get O(log n)');
      for (const q of [8, 3, 0]) {
        let lo = 0, hi = ts.length - 1, ans = -1;
        while (lo <= hi) {
          const m = (lo + hi) >> 1;
          g.top = [strip('timestamps for "foo"', ts, rangeCls(ts.length, lo, hi, { [m]: 'cur' }), { [lo]: 'lo', [hi]: lo === hi ? 'lo hi' : 'hi', [m]: 'mid' }), strip('values', vals)];
          if (ts[m] <= q) { ans = m; yield g.snap(`get(foo, ${q}): ${ts[m]} ≤ ${q}, a candidate. Look right for a later one.`); lo = m + 1; }
          else { yield g.snap(`get(foo, ${q}): ${ts[m]} > ${q}, too late. Look left.`); hi = m - 1; }
        }
        g.top = [strip('timestamps for "foo"', ts, ans >= 0 ? { [ans]: 'path' } : {}), strip('values', vals, ans >= 0 ? { [ans]: 'path' } : {})];
        yield g.snap(ans >= 0 ? `get(foo, ${q}) = "${vals[ans]}" (set at ${ts[ans]}).` : `get(foo, ${q}) = "": nothing was set that early.`);
      }
    },
    *hitCounter() {
      const g = dpRec(), q = [], W = 300;
      const draw = (c = {}) => { g.top = [strip('queue of hit times', q.length ? q : ['—'], c)]; g.tables = []; };
      draw();
      yield g.snap(`Hit counter: how many hits in the last ${W} seconds? Keep hit times in a queue; before answering, drop hits older than t − ${W - 1} from the front.`, 'Bucketed version: an array of 300 (time, count) slots for O(1) memory');
      for (const t of [1, 2, 3, 300]) { q.push(t); draw({ [q.length - 1]: 'cur' }); yield g.snap(`hit(${t}).`); }
      for (const t of [300, 301, 302]) {
        const gone = [];
        while (q.length && q[0] <= t - W) gone.push(q.shift());
        draw();
        yield g.snap(`getHits(${t}): ${gone.length ? `drop ${gone.join(', ')} (older than ${t - W + 1}). ` : ''}${q.length} hits in the window.`);
      }
    },
  });

  /* draw one graph frame as SVG */
  function drawGraph(f) {
    const { edges, directed, w, nodes, hide, tree } = f.graph, narrow = window.innerWidth < 640, R = tree && narrow ? 16 : 21;
    const side = (pts) => {
      const xs = pts.map((p) => p[1]), ys = pts.map((p) => p[2]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
      return pts.map(([n, x, y]) => [n, 50 + (y1 > y0 ? (y - y0) / (y1 - y0) : 0.5) * 240, 50 + (x1 > x0 ? (x - x0) / (x1 - x0) : 0.5) * 420, 0, -36]);
    };
    const upright = (pts) => {
      const xs = pts.map((p) => p[1]), ys = pts.map((p) => p[2]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
      const sy = y1 > y0 ? Math.min(330 / (y1 - y0), 1.25) : 0;
      return pts.map(([n, x, y]) => [n, 26 + (x1 > x0 ? (x - x0) / (x1 - x0) : 0.5) * 288, 40 + (y - y0) * sy, 0, 27]);
    };
    const P = nodes ? (narrow ? (tree ? upright(nodes) : side(nodes)) : nodes) : narrow ? GN_M : GN;
    const midY = P.reduce((s, p) => s + p[2], 0) / P.length, off = (i) => hide && hide.includes(i);
    const line = ([u, v], k) => {
      const [, x1, y1] = P[u], [, x2, y2] = P[v], dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
      const cls0 = f.em[k] || '';
      const blocked = tree && Math.abs(dy) < 4 && P.some((p, i) => i !== u && i !== v && !off(i) && Math.abs(p[2] - y1) < 4 && p[1] > Math.min(x1, x2) + 2 && p[1] < Math.max(x1, x2) - 2);
      if (cls0 === 'rnd' || blocked) {
        const bend = (cls0 === 'rnd' && y1 > midY + 1 ? 1 : -1) * Math.min(75, 28 + L * 0.2), cx = (x1 + x2) / 2, cy = (y1 + y2) / 2 + bend;
        const toC = (x, y, r) => { const ddx = cx - x, ddy = cy - y, d = Math.hypot(ddx, ddy) || 1; return [x + (ddx / d) * r, y + (ddy / d) * r]; };
        const [sx, sy] = toC(x1, y1, R), [ex, ey] = toC(x2, y2, R + (directed ? 6 : 0));
        return `<g class="ge ${cls0}"><path d="M${sx} ${sy} Q${cx} ${cy} ${ex} ${ey}" ${directed && cls0 !== 'hid' ? `marker-end="url(#ga-${['cmp', 'tree', 'bad'].includes(cls0) ? cls0 : 'n'})"` : ''}/></g>`;
      }
      const sx = x1 + ux * R, sy = y1 + uy * R, ex = x2 - ux * (R + (directed ? 6 : 0)), ey = y2 - uy * (R + (directed ? 6 : 0));
      const cls = f.em[k] || '', mx = (x1 + x2) / 2 - uy * 13, my = (y1 + y2) / 2 + ux * 13;
      return `<g class="ge ${cls}"><line x1="${sx}" y1="${sy}" x2="${ex}" y2="${ey}" ${directed && cls !== 'hid' ? `marker-end="url(#ga-${['cmp', 'tree', 'bad'].includes(cls) ? cls : 'n'})"` : ''}/>${w && w[k] != null ? `<text x="${mx}" y="${my}">${w[k]}</text>` : ''}</g>`;
    };
    const marker = (c) => `<marker id="ga-${c}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" class="gm ${c}"/></marker>`;
    const labAt = (i, x, y) => (narrow ? [x + P[i][3], y + P[i][4]] : [x, y < 120 ? y - 36 : y + 37]);
    return `<svg class="gsvg" viewBox="${narrow ? (tree ? `0 0 340 ${Math.round(Math.max(...P.map((p) => p[2])) + 62)}` : '0 0 340 505') : '0 0 640 300'}" role="img" aria-label="Graph"><defs>${['n', 'cmp', 'tree', 'bad'].map(marker).join('')}</defs>
      ${edges.map(line).join('')}
      ${P.map(([n, x, y], i) => { if (hide && hide.includes(i)) return ''; const [lx, ly] = labAt(i, x, y); return `<g class="gn ${f.nm[i] || ''}"><circle cx="${x}" cy="${y}" r="${R}"/><text class="n${n.length > 2 || R < 20 ? ' sm' : ''}" x="${x}" y="${y}">${n}</text>${f.lab[i] != null ? `<text class="lab" x="${lx}" y="${ly}">${f.lab[i]}</text>` : ''}</g>`; }).join('')}</svg>`;
  }

  /* one grid frame: cells with a look (land, wall...), a state (current, queued, done...) and a small label */
  function drawGrid(f) {
    const { v, c, lab } = f.grid;
    return `<div class="ggrid" style="--cols:${v[0].length}">${v.map((row, r) => row.map((x, j) => `<div class="gc ${c[r][j]}"><b>${YTB.esc(x)}</b>${lab[r][j] ? `<i>${YTB.esc(lab[r][j])}</i>` : ''}</div>`).join('')).join('')}</div>`;
  }
  /* what the algorithm is holding right now: queue, stack, heap, lists, and a table (dist, parent, matrix) */
  // a queue: boxes in a row, front on the left; what just left shows as a faded box past the front
  // a heap is drawn the same way, sorted, smallest first ("min" = what pops next); a deque takes items in at both ends
  const drawQueue = (p, e) => {
    const heap = p.kind === 'heap', first = heap ? 'min' : 'front', last = heap ? '' : 'back';
    return `<div class="vq${heap ? ' heap' : ''}"><span class="vq-t">${e(p.t)}</span><div class="vq-row">
      ${p.deque ? '<span class="vq-in">in / out</span><span class="vq-arr" aria-hidden="true">⇄</span>' : ''}
      ${p.out ? `<i class="vq-out gone" title="just left the front">${e(p.out)}</i><span class="vq-arr" aria-hidden="true">←</span>` : ''}
      <div class="vq-box">${p.v.length ? p.v.map((x, i) => `<i class="${p.st && p.st[i] || ''}${i === p.in ? ' new' : ''}">${e(String(x))}${i === 0 ? `<small>${first}</small>` : ''}${i === p.v.length - 1 && i && last ? `<small>${last}</small>` : ''}</i>`).join('') : '<em>empty</em>'}</div>
      ${heap ? '<span class="vq-in">pop takes the smallest</span>' : p.deque ? '<span class="vq-arr" aria-hidden="true">⇄</span><span class="vq-in">in</span>' : '<span class="vq-arr" aria-hidden="true">←</span><span class="vq-in">in</span>'}</div></div>`;
  };
  // a stack: boxes piled up, top at the top; what was just popped floats above it
  // rows = the tallest this stack gets in the whole run: the box is that tall from the start and fills from the bottom,
  // so the base never moves and every push lands on top
  const drawStack = (p, e, rows, wide) => `<div class="vst"${wide ? ` style="min-width:${wide}px"` : ''}><div class="vst-h"><span class="vq-t">${e(p.t)}</span>
      ${p.out ? `<i class="vst-out gone">${e(p.out)} <small>popped</small></i>` : ''}</div>
      <div class="vst-box"${rows ? ` style="--rows:${rows}"` : ''}>${p.v.length ? p.v.map((x, i) => [i, x]).reverse().map(([i, x]) => `<i class="${p.st && p.st[i] || ''}${p.in >= 0 && i >= p.in ? ' new' : ''}">${e(String(x))}${i === p.v.length - 1 ? '<small>top</small>' : ''}</i>`).join('') : '<em>empty</em>'}</div></div>`;
  function drawDS(f, rows = [], wides = []) {
    const e = YTB.esc;
    const pics = (f.ds || []).filter((p) => p.kind), rest = (f.ds || []).filter((p) => !p.kind);
    const ds = rest, short = ds.length && ds.every((p) => p.t.length <= 4);
    // one fixed layout for every visualiser: stacks stand on the left (they grow upwards), everything else
    // (queues, heaps, lists, the table) goes in one column to their right, always in the same order
    let h = pics.map((p, i) => (p.kind === 'stack' ? drawStack(p, e, rows[i], wides[i]) : '')).join('') + '<div class="vds-col">';
    h += pics.map((p) => (p.kind === 'stack' ? '' : drawQueue(p, e))).join('');
    if (f.tbl) h += `<div class="vtbl"><table><thead><tr>${f.tbl.head.map((x) => `<th>${e(String(x))}</th>`).join('')}</tr></thead><tbody>${f.tbl.rows.map((row, r) => `<tr>${row.map((x, c) => (c ? `<td class="${(f.tbl.hi || {})[`${r},${c}`] || ''}">${e(String(x))}</td>` : `<th>${e(String(x))}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>`;
    h += ds.length ? `<div class="vds-l${short ? ' short' : ''}">${ds.map((p) => `<div class="vds-r"><span class="vds-t">${e(p.t)}</span><span class="vds-v">${p.v.length ? p.v.map((x, i) => `<i class="${(p.hi || []).includes(i) ? 'hi' : ''}">${e(String(x))}</i>`).join('') : '<em>empty</em>'}</span></div>`).join('')}</div>` : '';
    h += '</div>';
    return h;
  }

  /* ---------------- rate limiters: a timeline of requests, limit 4 per 8 s ---------------- */
  const RL_DEFAULT = [0.5, 2, 3.5, 6.4, 6.8, 7.2, 7.6, 8, 8.4, 8.8, 9.2, 12, 13, 14, 14.5, 16.5, 17, 19, 21, 22, 22.5, 23];
  const RL = { cap: 4, win: 8, rate: 0.5, iv: 2 };
  function rlPattern() {                          // random bursts + quiet gaps
    const out = []; let t = Math.random() * 1.5;
    while (t < 23.5) {
      if (Math.random() < 0.35) { const n = 3 + Math.floor(Math.random() * 4); for (let i = 0; i < n && t < 23.5; i++) { out.push(+t.toFixed(1)); t += 0.4; } }
      else { out.push(+t.toFixed(1)); t += 0.8 + Math.random() * 2.2; }
    }
    return out;
  }
  const fmt = (x) => (Math.round(x * 10) / 10).toString();
  function* rlRun(kind, times) {
    const reqs = times.map((t) => ({ t, s: null, out: null }));
    let tokens = RL.cap, last = 0, lastStart = -1e9, ws = -1, wc = 0, cs = 0, cur = 0, prev = 0;
    const q = [], log = [], counts = {};
    const snap = (t, note, info, extra = {}) => ({ rl: { kind, t, reqs: reqs.map((r) => ({ ...r })), counts: { ...counts }, ...extra }, note, info });
    yield snap(0, 'Requests arrive over 24 seconds. The limit is about 4 per 8 seconds. Press Play.', '', kind === 'token' ? { level: tokens } : kind === 'leaky' ? { queue: [] } : { log: [] });
    for (const r of reqs) {
      const t = r.t; let ok, note, info = '', extra = {};
      if (kind === 'token') {
        tokens = Math.min(RL.cap, tokens + (t - last) * RL.rate); last = t;
        const had = tokens; ok = tokens >= 1; if (ok) tokens -= 1;
        note = ok ? `t=${fmt(t)}s: ${had.toFixed(2)} tokens in the bucket, take one. Allowed.` : `t=${fmt(t)}s: only ${had.toFixed(2)} tokens, not a whole one. Rejected.`;
        info = `Bucket refills 1 token every 2 s, up to 4`; extra = { level: tokens };
      } else if (kind === 'leaky') {
        while (q.length && q[0] <= t) q.shift();
        ok = q.length < RL.cap;
        if (ok) { const s = Math.max(t, lastStart + RL.iv); lastStart = s; q.push(s); r.out = s; note = `t=${fmt(t)}s: room in the bucket. Queued, handled at ${fmt(s)}s.`; }
        else note = `t=${fmt(t)}s: bucket already holds 4 waiting requests. Rejected.`;
        info = 'Lets one request out every 2 s'; extra = { queue: q.slice() };
      } else if (kind === 'fixed') {
        const s = Math.floor(t / RL.win) * RL.win; if (s !== ws) { ws = s; wc = 0; }
        ok = wc < RL.cap; if (ok) wc++; counts[s] = wc;
        note = ok ? `t=${fmt(t)}s: window ${s}–${s + RL.win}s has used ${wc} of 4. Allowed.` : `t=${fmt(t)}s: window ${s}–${s + RL.win}s is full. Rejected.`;
        const inLast = reqs.filter((x) => x.s === 'ok' && x.t > t - RL.win).length + (ok ? 1 : 0);
        info = inLast > RL.cap ? `Careful: ${inLast} allowed in the last 8 s, across the window edge` : '';
      } else if (kind === 'log') {
        while (log.length && log[0] <= t - RL.win) log.shift();
        ok = log.length < RL.cap; if (ok) log.push(t);
        note = ok ? `t=${fmt(t)}s: ${log.length - 1} requests in the last 8 s. Allowed and logged.` : `t=${fmt(t)}s: already 4 requests in the last 8 s. Rejected.`;
        info = 'Log: ' + (log.map(fmt).join(', ') || 'empty'); extra = { log: log.slice() };
      } else {
        const s = Math.floor(t / RL.win) * RL.win;
        if (s !== cs) { prev = s - cs === RL.win ? cur : 0; cur = 0; cs = s; }
        const ov = 1 - (t - s) / RL.win, est = prev * ov + cur;
        ok = est < RL.cap; if (ok) cur++; counts[s] = cur; if (s - RL.win >= 0) counts[s - RL.win] = counts[s - RL.win] ?? prev;
        note = `t=${fmt(t)}s: estimate = previous ${prev} × ${ov.toFixed(2)} + current ${ok ? cur - 1 : cur} = ${est.toFixed(2)}. ${ok ? 'Under 4: allowed.' : 'Not under 4: rejected.'}`;
        info = 'Only two counters per user';
      }
      r.s = ok ? 'ok' : 'bad';
      yield snap(t, note, info, extra);
    }
    const n = reqs.filter((x) => x.s === 'ok').length;
    yield snap(24, `Done: ${n} of ${reqs.length} requests allowed.`, '', kind === 'token' ? { level: tokens } : kind === 'leaky' ? { queue: [] } : {});
  }
  Object.assign(V, {
    *tokenBucket(p) { yield* rlRun('token', p); },
    *leakyBucket(p) { yield* rlRun('leaky', p); },
    *fixedWindow(p) { yield* rlRun('fixed', p); },
    *slidingLog(p) { yield* rlRun('log', p); },
    *slidingCounter(p) { yield* rlRun('counter', p); },
  });

  function drawRL(f) {
    const { kind, t, reqs, counts } = f.rl, TMAX = kind === 'leaky' ? 32 : 24, X0 = 40, X1 = 620;
    const x = (s) => X0 + (Math.min(s, TMAX) / TMAX) * (X1 - X0), AX = 262, RY = 238, OY = 208;
    let s = '';
    // fixed / counter: the windows
    if (kind === 'fixed' || kind === 'counter') for (let w = 0; w < 24; w += RL.win) {
      s += `<rect class="rl-win ${(w / RL.win) % 2 ? 'b' : ''}" x="${x(w)}" y="${RY - 22}" width="${x(w + RL.win) - x(w)}" height="${AX - RY + 22}"/>`;
      if (counts[w] != null) s += `<text class="rl-cnt" x="${(x(w) + x(w + RL.win)) / 2}" y="${RY - 30}">${counts[w]}/4 in ${w}–${w + RL.win}s</text>`;
    }
    // log / counter: the sliding last-8-seconds view
    if ((kind === 'log' || kind === 'counter') && t > 0 && t < 24) s += `<rect class="rl-slide" x="${x(Math.max(0, t - RL.win))}" y="${RY - 16}" width="${x(t) - x(Math.max(0, t - RL.win))}" height="${AX - RY + 16}" rx="4"/><text class="rl-cnt s" x="${x(Math.max(0, t - RL.win)) + 4}" y="${RY - 20}" text-anchor="start">last 8 s</text>`;
    // axis + ticks
    s += `<line class="rl-axis" x1="${X0}" y1="${AX}" x2="${X1}" y2="${AX}"/>`;
    for (let k = 0; k <= TMAX; k += 4) s += `<line class="rl-axis" x1="${x(k)}" y1="${AX}" x2="${x(k)}" y2="${AX + 5}"/><text class="rl-tick" x="${x(k)}" y="${AX + 18}">${k}s</text>`;
    // leaky: when each queued request is handled
    if (kind === 'leaky') {
      s += `<text class="rl-row" x="${X0 - 6}" y="${OY}">out</text><text class="rl-row" x="${X0 - 6}" y="${RY}">in</text>`;
      reqs.forEach((r) => { if (r.out != null) s += `<line class="rl-link" x1="${x(r.t)}" y1="${RY - 6}" x2="${x(r.out)}" y2="${OY + 6}"/><rect class="rl-out" x="${x(r.out) - 5}" y="${OY - 5}" width="10" height="10" rx="2"/>`; });
    }
    const rr = kind === 'leaky' ? 3.4 : 4.2; // small enough that a burst (0.4 s apart) doesn't overlap
    reqs.forEach((r) => (s += `<circle class="rl-req ${r.s || ''}" cx="${x(r.t)}" cy="${RY}" r="${rr}"/>`));
    if (t > 0 && t < 24) s += `<line class="rl-now" x1="${x(t)}" y1="${OY - 18}" x2="${x(t)}" y2="${AX}"/>`;
    // state panel
    if (kind === 'token' || kind === 'leaky') {
      const lvl = kind === 'token' ? f.rl.level : f.rl.queue.length, H = 120, BX = 60, BY = 24, BW = 110;
      s += `<path class="rl-bucket" d="M${BX} ${BY} L${BX + 8} ${BY + H} L${BX + BW - 8} ${BY + H} L${BX + BW} ${BY}"/>`;
      s += `<rect class="rl-fill" x="${BX + 8}" y="${BY + H - (lvl / RL.cap) * H}" width="${BW - 16}" height="${(lvl / RL.cap) * H}"/>`;
      if (kind === 'leaky') f.rl.queue.forEach((h, i) => (s += `<text class="rl-qi" x="${BX + BW / 2}" y="${BY + H - 15 - i * 30}">at ${fmt(h)}s</text>`));
      s += `<text class="rl-big" x="200" y="60">${kind === 'token' ? `${lvl.toFixed(2)} / 4 tokens` : `${lvl} / 4 waiting`}</text>`;
      s += `<text class="rl-sub" x="200" y="86">${kind === 'token' ? 'Refills 1 token every 2 s' : 'Lets 1 request out every 2 s'}</text>`;
    } else if (kind === 'log') {
      s += `<text class="rl-big" x="${X0}" y="60">${(f.rl.log || []).length} / 4 in the last 8 s</text><text class="rl-sub" x="${X0}" y="86">Log: ${(f.rl.log || []).map(fmt).join(', ') || 'empty'}</text>`;
    } else {
      const ok = reqs.filter((r) => r.s === 'ok').length, bad = reqs.filter((r) => r.s === 'bad').length;
      s += `<text class="rl-big" x="${X0}" y="60">${ok} allowed · ${bad} rejected</text><text class="rl-sub" x="${X0}" y="86">${kind === 'fixed' ? 'One counter per 8 s window, reset at each edge' : 'Estimate = previous window × overlap + current window'}</text>`;
    }
    return `<svg class="gsvg rlsvg" viewBox="0 0 640 300" role="img" aria-label="Requests over time">${s}</svg>`;
  }

  /* A bar-chart player for any topic's visualizer. els: { bars, note, play, step, shuffle, speed } (speed optional). */
  function player(els, { size = () => (innerWidth < 640 ? 9 : 12) } = {}) {
    let topic = null, frames = null, timer = null, base = [], rows = [], wides = [];
    const noteHtml = (f) => `${YTB.esc(f.note || '')}${f.info ? `<small>${YTB.esc(f.info)}</small>` : ''}`;
    /* Run the whole animation once, out of sight, before it plays: the panel under the picture (queue, stack, table)
       and the note get the height of their tallest step, so nothing on the page jumps up and down while it runs. */
    function reserve() {
      const box = els.bars.parentNode;
      els.ds && (els.ds.style.minHeight = ''); els.note.style.minHeight = ''; els.bars.style.minHeight = ''; rows = []; wides = []; if (els.ds) els.ds.innerHTML = ''; box.classList.remove('split');
      if (!topic || !topic.viz) return;
      const all = [];
      try { for (const f of V[topic.viz](base.slice())) { all.push(f); if (all.length > 1500) break; } } catch (err) { return; }
      // on a wide screen a graph or grid sits on the left and what the algorithm holds (queue, stack, table) on the right,
      // instead of a tall panel under a picture with empty space on both sides
      const hasDs = all.some((f) => f.ds || f.tbl);
      if (els.ds) els.ds.hidden = !hasDs;
      if (hasDs && all.some((f) => f.graph || f.grid) && box.getBoundingClientRect().width >= 860) box.classList.add('split');
      all.forEach((f) => (f.ds || []).filter((p) => p.kind).forEach((p, i) => { if (p.kind === 'stack') rows[i] = Math.max(rows[i] || 1, p.v.length); }));
      const w = els.note.getBoundingClientRect().width;
      if (!w) return;
      const ghost = (el) => { const m = el.cloneNode(false); m.removeAttribute('id'); m.hidden = false; m.setAttribute('aria-hidden', 'true');
        m.style.cssText = `position:absolute;visibility:hidden;pointer-events:none;left:0;top:0;width:${el.getBoundingClientRect().width || w}px;min-height:0`; el.parentNode.append(m); return m; };
      const n = ghost(els.note), d = els.ds && ghost(els.ds), pic = ghost(els.bars);
      let dh = 0, nh = 0, bh = 0;
      for (const f of all) {
        // pictures that grow while they run (bit rows, DP tables, trees, timelines): keep the tallest one's height from the start
        if (f.graph || f.rl || f.grid || f.dp) {
          pic.className = els.bars.className;
          pic.classList.toggle('is-graph', !!(f.graph || f.rl)); pic.classList.toggle('is-rl', !!f.rl); pic.classList.toggle('is-grid', !!(f.grid || f.dp));
          pic.innerHTML = f.rl ? drawRL(f) : f.grid ? drawGrid(f) : f.dp ? drawDP(f) : drawGraph(f);
          bh = Math.max(bh, Math.ceil(pic.getBoundingClientRect().height));
        }
        if (d && (f.ds || f.tbl)) {
          d.innerHTML = drawDS(f, rows); dh = Math.max(dh, Math.ceil(d.getBoundingClientRect().height));
          // the widest each stack gets (a long popped label), so the table beside it never shifts sideways
          const ks = (f.ds || []).filter((p) => p.kind), st = [...d.querySelectorAll('.vst')];
          let j = 0; ks.forEach((p, i) => { if (p.kind === 'stack' && st[j]) wides[i] = Math.max(wides[i] || 0, Math.ceil(st[j++].getBoundingClientRect().width)); });
        }
        n.innerHTML = noteHtml(f); nh = Math.max(nh, Math.ceil(n.getBoundingClientRect().height));
      }
      n.textContent = 'Press Play to watch it run, or Step through it.'; nh = Math.max(nh, Math.ceil(n.getBoundingClientRect().height));
      n.remove(); d && d.remove(); pic.remove();
      if (bh) els.bars.style.minHeight = bh + 'px';
      if (d && dh) els.ds.style.minHeight = dh + 'px';
      els.note.style.minHeight = nh + 'px';
    }
    let rz = 0, lastW = innerWidth;
    addEventListener('resize', () => { if (innerWidth === lastW) return; lastW = innerWidth; clearTimeout(rz); rz = setTimeout(reserve, 200); });
    const fresh = () => topic && topic.rl ? rlPattern() : topic && topic.graph
      ? (topic.viz === 'bellman' ? BF_DEFAULT.map((d) => (d < 0 ? -1 - Math.floor(Math.random() * 3) : 1 + Math.floor(Math.random() * 9))) : W_DEFAULT.map(() => 1 + Math.floor(Math.random() * 9)))
      : Array.from({ length: size() }, () => 1 + Math.floor(Math.random() * 30));
    const draw = (f) => {
      els.bars.classList.toggle('is-graph', !!(f.graph || f.rl));
      els.bars.classList.toggle('is-rl', !!f.rl);
      els.bars.classList.toggle('is-grid', !!(f.grid || f.dp));
      if (els.ds && (f.ds || f.tbl || !els.ds.style.minHeight)) { const h = f.ds || f.tbl ? drawDS(f, rows, wides) : ''; els.ds.innerHTML = h; els.ds.hidden = !h && !els.ds.style.minHeight; }
      if (f.graph || f.rl || f.grid || f.dp) {
        els.bars.innerHTML = f.rl ? drawRL(f) : f.grid ? drawGrid(f) : f.dp ? drawDP(f) : drawGraph(f);
        if (f.rl && els.bars.scrollWidth > els.bars.clientWidth) { // phones: keep "now" in view as the timeline scrolls
          const frac = (40 + (Math.min(f.rl.t, 24) / (f.rl.kind === 'leaky' ? 32 : 24)) * 580) / 640;
          els.bars.scrollLeft = Math.max(0, frac * els.bars.scrollWidth - els.bars.clientWidth / 2);
        } els.note.innerHTML = noteHtml(f); return; }
      const max = Math.max(...f.a, 1);
      els.bars.innerHTML = f.a.map((v, i) => `<div class="sbar ${f.mark?.[i] || ''}" style="height:${Math.max(8, v / max * 100)}%"><span>${v}</span></div>`).join('');
      els.note.textContent = f.note || '';
    };
    const stop = () => { clearTimeout(timer); timer = null; els.play.textContent = '▶ Play'; };
    function reset(newArr) {
      stop();
      if (!topic || !topic.viz) return;
      if (topic.rl) base = newArr ? fresh() : RL_DEFAULT.slice();
      else if (topic.graph) base = newArr ? fresh() : (topic.viz === 'bellman' ? BF_DEFAULT.slice() : W_DEFAULT.slice());
      else if (newArr || !base.length || base.length !== size()) base = fresh();
      reserve();
      frames = V[topic.viz](base.slice());
      const first = frames.next();
      draw(first.done ? { a: base } : first.value);
      if (first.done) frames = null;
      els.note.textContent = 'Press Play to watch it run, or Step through it.';
    }
    function step() {
      if (!frames) reset();
      const r = frames.next();
      if (r.done) { frames = null; stop(); els.play.textContent = '↺ Replay'; return false; }
      draw(r.value); return true;
    }
    const delay = () => [900, 600, 380, 200, 80][(els.speed ? +els.speed.value : 3) - 1];
    function play() {
      if (timer) return stop();
      if (!frames) reset();
      els.play.textContent = '❚❚ Pause';
      const tick = () => { if (step()) timer = setTimeout(tick, delay()); };
      tick();
    }
    els.play.addEventListener('click', play);
    els.step.addEventListener('click', () => { stop(); step(); });
    els.shuffle.addEventListener('click', () => reset(true));
    return {
      load(t) {
        const special = topic && (topic.graph || topic.rl); topic = t;
        if (special && !(t.graph || t.rl)) base = [];
        els.shuffle.hidden = !!(t.graph && !t.weighted);
        els.shuffle.textContent = t.rl ? 'New requests' : t.graph ? 'New weights' : 'New array';
        reset();
      }, play, stop,
    };
  }

  /* Practice questions for each topic (free LeetCode problems). */
  const LINKS = {"bubble-sort":[{"t":"Sort an Array","u":"https://leetcode.com/problems/sort-an-array/"},{"t":"Height Checker","u":"https://leetcode.com/problems/height-checker/"},{"t":"Sort Colors","u":"https://leetcode.com/problems/sort-colors/"}],"selection-sort":[{"t":"Sort an Array","u":"https://leetcode.com/problems/sort-an-array/"},{"t":"Minimum Number of Moves to Seat Everyone","u":"https://leetcode.com/problems/minimum-number-of-moves-to-seat-everyone/"},{"t":"Relative Sort Array","u":"https://leetcode.com/problems/relative-sort-array/"}],"insertion-sort":[{"t":"Insertion Sort List","u":"https://leetcode.com/problems/insertion-sort-list/"},{"t":"Sort an Array","u":"https://leetcode.com/problems/sort-an-array/"},{"t":"Sort Colors","u":"https://leetcode.com/problems/sort-colors/"}],"merge-sort":[{"t":"Sort List","u":"https://leetcode.com/problems/sort-list/"},{"t":"Count of Smaller Numbers After Self","u":"https://leetcode.com/problems/count-of-smaller-numbers-after-self/"},{"t":"Reverse Pairs","u":"https://leetcode.com/problems/reverse-pairs/"},{"t":"Sort an Array","u":"https://leetcode.com/problems/sort-an-array/"}],"quick-sort":[{"t":"Sort an Array","u":"https://leetcode.com/problems/sort-an-array/"},{"t":"Kth Largest Element in an Array","u":"https://leetcode.com/problems/kth-largest-element-in-an-array/"},{"t":"Sort Colors","u":"https://leetcode.com/problems/sort-colors/"}],"heap-sort":[{"t":"Sort an Array","u":"https://leetcode.com/problems/sort-an-array/"},{"t":"Kth Largest Element in an Array","u":"https://leetcode.com/problems/kth-largest-element-in-an-array/"},{"t":"Last Stone Weight","u":"https://leetcode.com/problems/last-stone-weight/"}],"counting-sort":[{"t":"Relative Sort Array","u":"https://leetcode.com/problems/relative-sort-array/"},{"t":"Height Checker","u":"https://leetcode.com/problems/height-checker/"},{"t":"Sort Characters By Frequency","u":"https://leetcode.com/problems/sort-characters-by-frequency/"},{"t":"H-Index","u":"https://leetcode.com/problems/h-index/"}],"sorting-compared":[{"t":"Sort an Array","u":"https://leetcode.com/problems/sort-an-array/"},{"t":"Largest Number","u":"https://leetcode.com/problems/largest-number/"},{"t":"Sort Colors","u":"https://leetcode.com/problems/sort-colors/"}],"radix-sort":[{"t":"Maximum Gap","u":"https://leetcode.com/problems/maximum-gap/"},{"t":"Sort an Array","u":"https://leetcode.com/problems/sort-an-array/"},{"t":"Top K Frequent Elements","u":"https://leetcode.com/problems/top-k-frequent-elements/"}],"linear-search":[{"t":"Find Numbers with Even Number of Digits","u":"https://leetcode.com/problems/find-numbers-with-even-number-of-digits/"},{"t":"Find the Index of the First Occurrence in a String","u":"https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/"},{"t":"Check If N and Its Double Exist","u":"https://leetcode.com/problems/check-if-n-and-its-double-exist/"}],"binary-search":[{"t":"Binary Search","u":"https://leetcode.com/problems/binary-search/"},{"t":"Search Insert Position","u":"https://leetcode.com/problems/search-insert-position/"},{"t":"Guess Number Higher or Lower","u":"https://leetcode.com/problems/guess-number-higher-or-lower/"},{"t":"Sqrt(x)","u":"https://leetcode.com/problems/sqrtx/"}],"lower-upper-bound":[{"t":"Find First and Last Position of Element in Sorted Array","u":"https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/"},{"t":"Find Smallest Letter Greater Than Target","u":"https://leetcode.com/problems/find-smallest-letter-greater-than-target/"},{"t":"Successful Pairs of Spells and Potions","u":"https://leetcode.com/problems/successful-pairs-of-spells-and-potions/"},{"t":"Time Based Key-Value Store","u":"https://leetcode.com/problems/time-based-key-value-store/"}],"binary-search-answer":[{"t":"Koko Eating Bananas","u":"https://leetcode.com/problems/koko-eating-bananas/"},{"t":"Capacity To Ship Packages Within D Days","u":"https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/"},{"t":"Split Array Largest Sum","u":"https://leetcode.com/problems/split-array-largest-sum/"},{"t":"Minimum Number of Days to Make m Bouquets","u":"https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/"}],"modified-binary-search":[{"t":"Search in Rotated Sorted Array","u":"https://leetcode.com/problems/search-in-rotated-sorted-array/"},{"t":"Search in Rotated Sorted Array II","u":"https://leetcode.com/problems/search-in-rotated-sorted-array-ii/"},{"t":"Find Minimum in Rotated Sorted Array","u":"https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/"},{"t":"Find Peak Element","u":"https://leetcode.com/problems/find-peak-element/"},{"t":"Single Element in a Sorted Array","u":"https://leetcode.com/problems/single-element-in-a-sorted-array/"}],"merge-algorithm":[{"t":"Merge Sorted Array","u":"https://leetcode.com/problems/merge-sorted-array/"},{"t":"Squares of a Sorted Array","u":"https://leetcode.com/problems/squares-of-a-sorted-array/"},{"t":"Intersection of Two Arrays II","u":"https://leetcode.com/problems/intersection-of-two-arrays-ii/"},{"t":"Is Subsequence","u":"https://leetcode.com/problems/is-subsequence/"}],"partition":[{"t":"Sort Colors","u":"https://leetcode.com/problems/sort-colors/"},{"t":"Sort Array By Parity","u":"https://leetcode.com/problems/sort-array-by-parity/"},{"t":"Partition Array According to Given Pivot","u":"https://leetcode.com/problems/partition-array-according-to-given-pivot/"},{"t":"Sort Array By Parity II","u":"https://leetcode.com/problems/sort-array-by-parity-ii/"}],"sort-012":[{"t":"Sort Colors","u":"https://leetcode.com/problems/sort-colors/"},{"t":"Sort Array By Parity II","u":"https://leetcode.com/problems/sort-array-by-parity-ii/"},{"t":"Partition Array According to Given Pivot","u":"https://leetcode.com/problems/partition-array-according-to-given-pivot/"}],"two-pointers":[{"t":"Two Sum II - Input Array Is Sorted","u":"https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/"},{"t":"Valid Palindrome","u":"https://leetcode.com/problems/valid-palindrome/"},{"t":"Container With Most Water","u":"https://leetcode.com/problems/container-with-most-water/"},{"t":"Valid Palindrome II","u":"https://leetcode.com/problems/valid-palindrome-ii/"}],"sliding-window-fixed":[{"t":"Maximum Average Subarray I","u":"https://leetcode.com/problems/maximum-average-subarray-i/"},{"t":"Maximum Number of Vowels in a Substring of Given Length","u":"https://leetcode.com/problems/maximum-number-of-vowels-in-a-substring-of-given-length/"},{"t":"Number of Sub-arrays of Size K and Average Greater than or Equal to Threshold","u":"https://leetcode.com/problems/number-of-sub-arrays-of-size-k-and-average-greater-than-or-equal-to-threshold/"},{"t":"Contains Duplicate II","u":"https://leetcode.com/problems/contains-duplicate-ii/"}],"sliding-window-variable":[{"t":"Longest Substring Without Repeating Characters","u":"https://leetcode.com/problems/longest-substring-without-repeating-characters/"},{"t":"Longest Repeating Character Replacement","u":"https://leetcode.com/problems/longest-repeating-character-replacement/"},{"t":"Max Consecutive Ones III","u":"https://leetcode.com/problems/max-consecutive-ones-iii/"},{"t":"Fruit Into Baskets","u":"https://leetcode.com/problems/fruit-into-baskets/"}],"prefix-sum":[{"t":"Range Sum Query - Immutable","u":"https://leetcode.com/problems/range-sum-query-immutable/"},{"t":"Find Pivot Index","u":"https://leetcode.com/problems/find-pivot-index/"},{"t":"Subarray Sum Equals K","u":"https://leetcode.com/problems/subarray-sum-equals-k/"},{"t":"Contiguous Array","u":"https://leetcode.com/problems/contiguous-array/"}],"kadane":[{"t":"Maximum Subarray","u":"https://leetcode.com/problems/maximum-subarray/"},{"t":"Maximum Product Subarray","u":"https://leetcode.com/problems/maximum-product-subarray/"},{"t":"Maximum Sum Circular Subarray","u":"https://leetcode.com/problems/maximum-sum-circular-subarray/"},{"t":"Best Time to Buy and Sell Stock","u":"https://leetcode.com/problems/best-time-to-buy-and-sell-stock/"}],"hashing":[{"t":"Two Sum","u":"https://leetcode.com/problems/two-sum/"},{"t":"Contains Duplicate","u":"https://leetcode.com/problems/contains-duplicate/"},{"t":"Longest Consecutive Sequence","u":"https://leetcode.com/problems/longest-consecutive-sequence/"},{"t":"Number of Good Pairs","u":"https://leetcode.com/problems/number-of-good-pairs/"}],"cyclic-sort":[{"t":"Missing Number","u":"https://leetcode.com/problems/missing-number/"},{"t":"Find All Numbers Disappeared in an Array","u":"https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/"},{"t":"Find All Duplicates in an Array","u":"https://leetcode.com/problems/find-all-duplicates-in-an-array/"},{"t":"First Missing Positive","u":"https://leetcode.com/problems/first-missing-positive/"}],"difference-array":[{"t":"Corporate Flight Bookings","u":"https://leetcode.com/problems/corporate-flight-bookings/"},{"t":"Car Pooling","u":"https://leetcode.com/problems/car-pooling/"},{"t":"Shifting Letters II","u":"https://leetcode.com/problems/shifting-letters-ii/"}],"index-marking":[{"t":"Find All Duplicates in an Array","u":"https://leetcode.com/problems/find-all-duplicates-in-an-array/"},{"t":"Find All Numbers Disappeared in an Array","u":"https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/"},{"t":"First Missing Positive","u":"https://leetcode.com/problems/first-missing-positive/"},{"t":"Set Mismatch","u":"https://leetcode.com/problems/set-mismatch/"}],"prefix-suffix":[{"t":"Product of Array Except Self","u":"https://leetcode.com/problems/product-of-array-except-self/"},{"t":"Minimum Number of Operations to Move All Balls to Each Box","u":"https://leetcode.com/problems/minimum-number-of-operations-to-move-all-balls-to-each-box/"},{"t":"Minimum Penalty for a Shop","u":"https://leetcode.com/problems/minimum-penalty-for-a-shop/"}],"boyer-moore":[{"t":"Majority Element","u":"https://leetcode.com/problems/majority-element/"},{"t":"Majority Element II","u":"https://leetcode.com/problems/majority-element-ii/"}],"spiral-traversal":[{"t":"Spiral Matrix","u":"https://leetcode.com/problems/spiral-matrix/"},{"t":"Rotate Image","u":"https://leetcode.com/problems/rotate-image/"},{"t":"Set Matrix Zeroes","u":"https://leetcode.com/problems/set-matrix-zeroes/"},{"t":"Spiral Matrix II","u":"https://leetcode.com/problems/spiral-matrix-ii/"}],"rotate-matrix":[{"t":"Rotate Image","u":"https://leetcode.com/problems/rotate-image/"},{"t":"Transpose Matrix","u":"https://leetcode.com/problems/transpose-matrix/"},{"t":"Determine Whether Matrix Can Be Obtained By Rotation","u":"https://leetcode.com/problems/determine-whether-matrix-can-be-obtained-by-rotation/"},{"t":"Set Matrix Zeroes","u":"https://leetcode.com/problems/set-matrix-zeroes/"}],"flood-fill":[{"t":"Flood Fill","u":"https://leetcode.com/problems/flood-fill/"},{"t":"Number of Islands","u":"https://leetcode.com/problems/number-of-islands/"},{"t":"Max Area of Island","u":"https://leetcode.com/problems/max-area-of-island/"},{"t":"Surrounded Regions","u":"https://leetcode.com/problems/surrounded-regions/"},{"t":"Pacific Atlantic Water Flow","u":"https://leetcode.com/problems/pacific-atlantic-water-flow/"},{"t":"Number of Enclaves","u":"https://leetcode.com/problems/number-of-enclaves/"}],"sorted-matrix-search":[{"t":"Search a 2D Matrix","u":"https://leetcode.com/problems/search-a-2d-matrix/"},{"t":"Search a 2D Matrix II","u":"https://leetcode.com/problems/search-a-2d-matrix-ii/"},{"t":"Count Negative Numbers in a Sorted Matrix","u":"https://leetcode.com/problems/count-negative-numbers-in-a-sorted-matrix/"}],"fast-slow-pointers":[{"t":"Middle of the Linked List","u":"https://leetcode.com/problems/middle-of-the-linked-list/"},{"t":"Linked List Cycle","u":"https://leetcode.com/problems/linked-list-cycle/"},{"t":"Linked List Cycle II","u":"https://leetcode.com/problems/linked-list-cycle-ii/"},{"t":"Happy Number","u":"https://leetcode.com/problems/happy-number/"},{"t":"Find the Duplicate Number","u":"https://leetcode.com/problems/find-the-duplicate-number/"}],"reverse-linked-list":[{"t":"Reverse Linked List","u":"https://leetcode.com/problems/reverse-linked-list/"},{"t":"Reverse Linked List II","u":"https://leetcode.com/problems/reverse-linked-list-ii/"}],"dummy-node":[{"t":"Remove Linked List Elements","u":"https://leetcode.com/problems/remove-linked-list-elements/"},{"t":"Remove Nth Node From End of List","u":"https://leetcode.com/problems/remove-nth-node-from-end-of-list/"},{"t":"Partition List","u":"https://leetcode.com/problems/partition-list/"},{"t":"Remove Duplicates from Sorted List II","u":"https://leetcode.com/problems/remove-duplicates-from-sorted-list-ii/"}],"reverse-k-group":[{"t":"Swap Nodes in Pairs","u":"https://leetcode.com/problems/swap-nodes-in-pairs/"},{"t":"Reverse Nodes in k-Group","u":"https://leetcode.com/problems/reverse-nodes-in-k-group/"},{"t":"Rotate List","u":"https://leetcode.com/problems/rotate-list/"}],"stack-matching":[{"t":"Valid Parentheses","u":"https://leetcode.com/problems/valid-parentheses/"},{"t":"Evaluate Reverse Polish Notation","u":"https://leetcode.com/problems/evaluate-reverse-polish-notation/"},{"t":"Basic Calculator II","u":"https://leetcode.com/problems/basic-calculator-ii/"},{"t":"Decode String","u":"https://leetcode.com/problems/decode-string/"}],"min-stack":[{"t":"Min Stack","u":"https://leetcode.com/problems/min-stack/"},{"t":"Maximum Frequency Stack","u":"https://leetcode.com/problems/maximum-frequency-stack/"},{"t":"Design a Stack With Increment Operation","u":"https://leetcode.com/problems/design-a-stack-with-increment-operation/"}],"monotonic-stack":[{"t":"Daily Temperatures","u":"https://leetcode.com/problems/daily-temperatures/"},{"t":"Next Greater Element I","u":"https://leetcode.com/problems/next-greater-element-i/"},{"t":"Next Greater Element II","u":"https://leetcode.com/problems/next-greater-element-ii/"},{"t":"Online Stock Span","u":"https://leetcode.com/problems/online-stock-span/"}],"monotonic-deque":[{"t":"Sliding Window Maximum","u":"https://leetcode.com/problems/sliding-window-maximum/"},{"t":"Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit","u":"https://leetcode.com/problems/longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit/"},{"t":"Shortest Subarray with Sum at Least K","u":"https://leetcode.com/problems/shortest-subarray-with-sum-at-least-k/"},{"t":"Constrained Subsequence Sum","u":"https://leetcode.com/problems/constrained-subsequence-sum/"}],"recursion-basics":[{"t":"Fibonacci Number","u":"https://leetcode.com/problems/fibonacci-number/"},{"t":"Pow(x, n)","u":"https://leetcode.com/problems/powx-n/"},{"t":"Reverse String","u":"https://leetcode.com/problems/reverse-string/"},{"t":"Reverse Linked List","u":"https://leetcode.com/problems/reverse-linked-list/"}],"subsets":[{"t":"Subsets","u":"https://leetcode.com/problems/subsets/"},{"t":"Subsets II","u":"https://leetcode.com/problems/subsets-ii/"},{"t":"Letter Case Permutation","u":"https://leetcode.com/problems/letter-case-permutation/"}],"permutations":[{"t":"Permutations","u":"https://leetcode.com/problems/permutations/"},{"t":"Permutations II","u":"https://leetcode.com/problems/permutations-ii/"},{"t":"Next Permutation","u":"https://leetcode.com/problems/next-permutation/"}],"backtracking":[{"t":"Word Search","u":"https://leetcode.com/problems/word-search/"},{"t":"N-Queens","u":"https://leetcode.com/problems/n-queens/"},{"t":"N-Queens II","u":"https://leetcode.com/problems/n-queens-ii/"},{"t":"Sudoku Solver","u":"https://leetcode.com/problems/sudoku-solver/"}],"tree-traversals":[{"t":"Binary Tree Inorder Traversal","u":"https://leetcode.com/problems/binary-tree-inorder-traversal/"},{"t":"Binary Tree Preorder Traversal","u":"https://leetcode.com/problems/binary-tree-preorder-traversal/"},{"t":"Binary Tree Postorder Traversal","u":"https://leetcode.com/problems/binary-tree-postorder-traversal/"}],"level-order":[{"t":"Binary Tree Level Order Traversal","u":"https://leetcode.com/problems/binary-tree-level-order-traversal/"},{"t":"Binary Tree Zigzag Level Order Traversal","u":"https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/"},{"t":"Average of Levels in Binary Tree","u":"https://leetcode.com/problems/average-of-levels-in-binary-tree/"},{"t":"Minimum Depth of Binary Tree","u":"https://leetcode.com/problems/minimum-depth-of-binary-tree/"}],"bst-operations":[{"t":"Search in a Binary Search Tree","u":"https://leetcode.com/problems/search-in-a-binary-search-tree/"},{"t":"Insert into a Binary Search Tree","u":"https://leetcode.com/problems/insert-into-a-binary-search-tree/"},{"t":"Delete Node in a BST","u":"https://leetcode.com/problems/delete-node-in-a-bst/"}],"tree-dfs-values":[{"t":"Diameter of Binary Tree","u":"https://leetcode.com/problems/diameter-of-binary-tree/"},{"t":"Balanced Binary Tree","u":"https://leetcode.com/problems/balanced-binary-tree/"},{"t":"Invert Binary Tree","u":"https://leetcode.com/problems/invert-binary-tree/"},{"t":"Symmetric Tree","u":"https://leetcode.com/problems/symmetric-tree/"},{"t":"Binary Tree Maximum Path Sum","u":"https://leetcode.com/problems/binary-tree-maximum-path-sum/"}],"lca":[{"t":"Lowest Common Ancestor of a Binary Search Tree","u":"https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/"},{"t":"Lowest Common Ancestor of a Binary Tree","u":"https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/"},{"t":"Lowest Common Ancestor of Deepest Leaves","u":"https://leetcode.com/problems/lowest-common-ancestor-of-deepest-leaves/"}],"serialize-tree":[{"t":"Serialize and Deserialize Binary Tree","u":"https://leetcode.com/problems/serialize-and-deserialize-binary-tree/"},{"t":"Serialize and Deserialize BST","u":"https://leetcode.com/problems/serialize-and-deserialize-bst/"},{"t":"Find Duplicate Subtrees","u":"https://leetcode.com/problems/find-duplicate-subtrees/"}],"validate-bst":[{"t":"Validate Binary Search Tree","u":"https://leetcode.com/problems/validate-binary-search-tree/"},{"t":"Kth Smallest Element in a BST","u":"https://leetcode.com/problems/kth-smallest-element-in-a-bst/"},{"t":"Binary Search Tree Iterator","u":"https://leetcode.com/problems/binary-search-tree-iterator/"},{"t":"Two Sum IV - Input is a BST","u":"https://leetcode.com/problems/two-sum-iv-input-is-a-bst/"}],"heap-operations":[{"t":"Kth Largest Element in a Stream","u":"https://leetcode.com/problems/kth-largest-element-in-a-stream/"},{"t":"Last Stone Weight","u":"https://leetcode.com/problems/last-stone-weight/"},{"t":"Relative Ranks","u":"https://leetcode.com/problems/relative-ranks/"}],"top-k":[{"t":"Kth Largest Element in an Array","u":"https://leetcode.com/problems/kth-largest-element-in-an-array/"},{"t":"Top K Frequent Elements","u":"https://leetcode.com/problems/top-k-frequent-elements/"},{"t":"K Closest Points to Origin","u":"https://leetcode.com/problems/k-closest-points-to-origin/"},{"t":"Top K Frequent Words","u":"https://leetcode.com/problems/top-k-frequent-words/"}],"two-heaps":[{"t":"Find Median from Data Stream","u":"https://leetcode.com/problems/find-median-from-data-stream/"},{"t":"Sliding Window Median","u":"https://leetcode.com/problems/sliding-window-median/"},{"t":"IPO","u":"https://leetcode.com/problems/ipo/"}],"k-way-merge":[{"t":"Merge k Sorted Lists","u":"https://leetcode.com/problems/merge-k-sorted-lists/"},{"t":"Kth Smallest Element in a Sorted Matrix","u":"https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/"},{"t":"Find K Pairs with Smallest Sums","u":"https://leetcode.com/problems/find-k-pairs-with-smallest-sums/"},{"t":"Smallest Range Covering Elements from K Lists","u":"https://leetcode.com/problems/smallest-range-covering-elements-from-k-lists/"}],"heap-scheduling":[{"t":"Task Scheduler","u":"https://leetcode.com/problems/task-scheduler/"},{"t":"Single-Threaded CPU","u":"https://leetcode.com/problems/single-threaded-cpu/"},{"t":"Meeting Rooms III","u":"https://leetcode.com/problems/meeting-rooms-iii/"},{"t":"Process Tasks Using Servers","u":"https://leetcode.com/problems/process-tasks-using-servers/"}],"bfs":[{"t":"Keys and Rooms","u":"https://leetcode.com/problems/keys-and-rooms/"},{"t":"Word Ladder","u":"https://leetcode.com/problems/word-ladder/"},{"t":"Minimum Genetic Mutation","u":"https://leetcode.com/problems/minimum-genetic-mutation/"},{"t":"Snakes and Ladders","u":"https://leetcode.com/problems/snakes-and-ladders/"},{"t":"Bus Routes","u":"https://leetcode.com/problems/bus-routes/"}],"dfs":[{"t":"Number of Provinces","u":"https://leetcode.com/problems/number-of-provinces/"},{"t":"Find if Path Exists in Graph","u":"https://leetcode.com/problems/find-if-path-exists-in-graph/"},{"t":"Clone Graph","u":"https://leetcode.com/problems/clone-graph/"},{"t":"All Paths From Source to Target","u":"https://leetcode.com/problems/all-paths-from-source-to-target/"}],"topological-sort":[{"t":"Course Schedule","u":"https://leetcode.com/problems/course-schedule/"},{"t":"Course Schedule II","u":"https://leetcode.com/problems/course-schedule-ii/"},{"t":"Find Eventual Safe States","u":"https://leetcode.com/problems/find-eventual-safe-states/"},{"t":"Minimum Height Trees","u":"https://leetcode.com/problems/minimum-height-trees/"},{"t":"Parallel Courses III","u":"https://leetcode.com/problems/parallel-courses-iii/"},{"t":"Sort Items by Groups Respecting Dependencies","u":"https://leetcode.com/problems/sort-items-by-groups-respecting-dependencies/"}],"cycle-detection":[{"t":"Redundant Connection","u":"https://leetcode.com/problems/redundant-connection/"},{"t":"Course Schedule","u":"https://leetcode.com/problems/course-schedule/"},{"t":"Find Eventual Safe States","u":"https://leetcode.com/problems/find-eventual-safe-states/"}],"union-find":[{"t":"Number of Operations to Make Network Connected","u":"https://leetcode.com/problems/number-of-operations-to-make-network-connected/"},{"t":"Accounts Merge","u":"https://leetcode.com/problems/accounts-merge/"},{"t":"Most Stones Removed with Same Row or Column","u":"https://leetcode.com/problems/most-stones-removed-with-same-row-or-column/"},{"t":"Making A Large Island","u":"https://leetcode.com/problems/making-a-large-island/"},{"t":"Redundant Connection","u":"https://leetcode.com/problems/redundant-connection/"},{"t":"Graph Valid Tree (LeetCode Premium)","u":"https://leetcode.com/problems/graph-valid-tree/"},{"t":"Satisfiability of Equality Equations","u":"https://leetcode.com/problems/satisfiability-of-equality-equations/"}],"kruskal":[{"t":"Min Cost to Connect All Points","u":"https://leetcode.com/problems/min-cost-to-connect-all-points/"},{"t":"Find Critical and Pseudo-Critical Edges in Minimum Spanning Tree","u":"https://leetcode.com/problems/find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree/"}],"prim":[{"t":"Min Cost to Connect All Points","u":"https://leetcode.com/problems/min-cost-to-connect-all-points/"},{"t":"Find Critical and Pseudo-Critical Edges in Minimum Spanning Tree","u":"https://leetcode.com/problems/find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree/"}],"dijkstra":[{"t":"Network Delay Time","u":"https://leetcode.com/problems/network-delay-time/"},{"t":"Path With Minimum Effort","u":"https://leetcode.com/problems/path-with-minimum-effort/"},{"t":"Number of Ways to Arrive at Destination","u":"https://leetcode.com/problems/number-of-ways-to-arrive-at-destination/"},{"t":"Path with Maximum Probability","u":"https://leetcode.com/problems/path-with-maximum-probability/"}],"bellman-ford":[{"t":"Cheapest Flights Within K Stops","u":"https://leetcode.com/problems/cheapest-flights-within-k-stops/"},{"t":"Network Delay Time","u":"https://leetcode.com/problems/network-delay-time/"}],"bipartite":[{"t":"Is Graph Bipartite","u":"https://leetcode.com/problems/is-graph-bipartite/"},{"t":"Possible Bipartition","u":"https://leetcode.com/problems/possible-bipartition/"}],"floyd-warshall":[{"t":"Find the City With the Smallest Number of Neighbors at a Threshold Distance","u":"https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/"},{"t":"Course Schedule IV","u":"https://leetcode.com/problems/course-schedule-iv/"},{"t":"Evaluate Division","u":"https://leetcode.com/problems/evaluate-division/"}],"grid-bfs":[{"t":"Rotting Oranges","u":"https://leetcode.com/problems/rotting-oranges/"},{"t":"01 Matrix","u":"https://leetcode.com/problems/01-matrix/"},{"t":"Shortest Path in Binary Matrix","u":"https://leetcode.com/problems/shortest-path-in-binary-matrix/"},{"t":"As Far from Land as Possible","u":"https://leetcode.com/problems/as-far-from-land-as-possible/"},{"t":"Shortest Bridge","u":"https://leetcode.com/problems/shortest-bridge/"},{"t":"Walls and Gates (LeetCode Premium)","u":"https://leetcode.com/problems/walls-and-gates/"}],"interval-scheduling":[{"t":"Non-overlapping Intervals","u":"https://leetcode.com/problems/non-overlapping-intervals/"},{"t":"Minimum Number of Arrows to Burst Balloons","u":"https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/"},{"t":"Maximum Length of Pair Chain","u":"https://leetcode.com/problems/maximum-length-of-pair-chain/"}],"merge-intervals":[{"t":"Merge Intervals","u":"https://leetcode.com/problems/merge-intervals/"},{"t":"Insert Interval","u":"https://leetcode.com/problems/insert-interval/"},{"t":"Interval List Intersections","u":"https://leetcode.com/problems/interval-list-intersections/"},{"t":"Remove Covered Intervals","u":"https://leetcode.com/problems/remove-covered-intervals/"}],"sweep-line":[{"t":"Car Pooling","u":"https://leetcode.com/problems/car-pooling/"},{"t":"Maximum Population Year","u":"https://leetcode.com/problems/maximum-population-year/"},{"t":"My Calendar II","u":"https://leetcode.com/problems/my-calendar-ii/"},{"t":"The Skyline Problem","u":"https://leetcode.com/problems/the-skyline-problem/"}],"greedy-choice":[{"t":"Jump Game","u":"https://leetcode.com/problems/jump-game/"},{"t":"Jump Game II","u":"https://leetcode.com/problems/jump-game-ii/"},{"t":"Gas Station","u":"https://leetcode.com/problems/gas-station/"},{"t":"Partition Labels","u":"https://leetcode.com/problems/partition-labels/"}],"memoization":[{"t":"Fibonacci Number","u":"https://leetcode.com/problems/fibonacci-number/"},{"t":"Climbing Stairs","u":"https://leetcode.com/problems/climbing-stairs/"},{"t":"Min Cost Climbing Stairs","u":"https://leetcode.com/problems/min-cost-climbing-stairs/"}],"tabulation":[{"t":"House Robber","u":"https://leetcode.com/problems/house-robber/"},{"t":"N-th Tribonacci Number","u":"https://leetcode.com/problems/n-th-tribonacci-number/"},{"t":"Min Cost Climbing Stairs","u":"https://leetcode.com/problems/min-cost-climbing-stairs/"}],"knapsack-01":[{"t":"Partition Equal Subset Sum","u":"https://leetcode.com/problems/partition-equal-subset-sum/"},{"t":"Target Sum","u":"https://leetcode.com/problems/target-sum/"},{"t":"Last Stone Weight II","u":"https://leetcode.com/problems/last-stone-weight-ii/"},{"t":"Ones and Zeroes","u":"https://leetcode.com/problems/ones-and-zeroes/"}],"unbounded-knapsack":[{"t":"Coin Change","u":"https://leetcode.com/problems/coin-change/"},{"t":"Coin Change II","u":"https://leetcode.com/problems/coin-change-ii/"},{"t":"Perfect Squares","u":"https://leetcode.com/problems/perfect-squares/"},{"t":"Combination Sum IV","u":"https://leetcode.com/problems/combination-sum-iv/"}],"lcs":[{"t":"Longest Common Subsequence","u":"https://leetcode.com/problems/longest-common-subsequence/"},{"t":"Edit Distance","u":"https://leetcode.com/problems/edit-distance/"},{"t":"Delete Operation for Two Strings","u":"https://leetcode.com/problems/delete-operation-for-two-strings/"},{"t":"Distinct Subsequences","u":"https://leetcode.com/problems/distinct-subsequences/"}],"lis":[{"t":"Longest Increasing Subsequence","u":"https://leetcode.com/problems/longest-increasing-subsequence/"},{"t":"Number of Longest Increasing Subsequence","u":"https://leetcode.com/problems/number-of-longest-increasing-subsequence/"},{"t":"Russian Doll Envelopes","u":"https://leetcode.com/problems/russian-doll-envelopes/"},{"t":"Largest Divisible Subset","u":"https://leetcode.com/problems/largest-divisible-subset/"}],"grid-dp":[{"t":"Unique Paths","u":"https://leetcode.com/problems/unique-paths/"},{"t":"Unique Paths II","u":"https://leetcode.com/problems/unique-paths-ii/"},{"t":"Minimum Path Sum","u":"https://leetcode.com/problems/minimum-path-sum/"},{"t":"Triangle","u":"https://leetcode.com/problems/triangle/"},{"t":"Maximal Square","u":"https://leetcode.com/problems/maximal-square/"}],"palindrome-dp":[{"t":"Longest Palindromic Subsequence","u":"https://leetcode.com/problems/longest-palindromic-subsequence/"},{"t":"Palindromic Substrings","u":"https://leetcode.com/problems/palindromic-substrings/"},{"t":"Minimum Insertion Steps to Make a String Palindrome","u":"https://leetcode.com/problems/minimum-insertion-steps-to-make-a-string-palindrome/"}],"interval-dp":[{"t":"Burst Balloons","u":"https://leetcode.com/problems/burst-balloons/"},{"t":"Minimum Cost to Cut a Stick","u":"https://leetcode.com/problems/minimum-cost-to-cut-a-stick/"},{"t":"Minimum Score Triangulation of Polygon","u":"https://leetcode.com/problems/minimum-score-triangulation-of-polygon/"},{"t":"Unique Binary Search Trees","u":"https://leetcode.com/problems/unique-binary-search-trees/"}],"state-machine-dp":[{"t":"Best Time to Buy and Sell Stock","u":"https://leetcode.com/problems/best-time-to-buy-and-sell-stock/"},{"t":"Best Time to Buy and Sell Stock with Cooldown","u":"https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/"},{"t":"Best Time to Buy and Sell Stock with Transaction Fee","u":"https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-transaction-fee/"},{"t":"Best Time to Buy and Sell Stock III","u":"https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/"},{"t":"Best Time to Buy and Sell Stock IV","u":"https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/"}],"tree-dp":[{"t":"House Robber III","u":"https://leetcode.com/problems/house-robber-iii/"},{"t":"Binary Tree Maximum Path Sum","u":"https://leetcode.com/problems/binary-tree-maximum-path-sum/"},{"t":"Binary Tree Cameras","u":"https://leetcode.com/problems/binary-tree-cameras/"},{"t":"Diameter of Binary Tree","u":"https://leetcode.com/problems/diameter-of-binary-tree/"}],"partition-dp":[{"t":"Word Break","u":"https://leetcode.com/problems/word-break/"},{"t":"Palindrome Partitioning II","u":"https://leetcode.com/problems/palindrome-partitioning-ii/"},{"t":"Partition Array for Maximum Sum","u":"https://leetcode.com/problems/partition-array-for-maximum-sum/"}],"kmp":[{"t":"Find the Index of the First Occurrence in a String","u":"https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/"},{"t":"Repeated Substring Pattern","u":"https://leetcode.com/problems/repeated-substring-pattern/"},{"t":"Longest Happy Prefix","u":"https://leetcode.com/problems/longest-happy-prefix/"},{"t":"Shortest Palindrome","u":"https://leetcode.com/problems/shortest-palindrome/"}],"rabin-karp":[{"t":"Repeated DNA Sequences","u":"https://leetcode.com/problems/repeated-dna-sequences/"},{"t":"Longest Duplicate Substring","u":"https://leetcode.com/problems/longest-duplicate-substring/"}],"trie":[{"t":"Implement Trie (Prefix Tree)","u":"https://leetcode.com/problems/implement-trie-prefix-tree/"},{"t":"Design Add and Search Words Data Structure","u":"https://leetcode.com/problems/design-add-and-search-words-data-structure/"},{"t":"Search Suggestions System","u":"https://leetcode.com/problems/search-suggestions-system/"},{"t":"Word Search II","u":"https://leetcode.com/problems/word-search-ii/"}],"expand-center":[{"t":"Longest Palindromic Substring","u":"https://leetcode.com/problems/longest-palindromic-substring/"},{"t":"Palindromic Substrings","u":"https://leetcode.com/problems/palindromic-substrings/"},{"t":"Valid Palindrome II","u":"https://leetcode.com/problems/valid-palindrome-ii/"}],"anagram-window":[{"t":"Find All Anagrams in a String","u":"https://leetcode.com/problems/find-all-anagrams-in-a-string/"},{"t":"Permutation in String","u":"https://leetcode.com/problems/permutation-in-string/"},{"t":"Substring with Concatenation of All Words","u":"https://leetcode.com/problems/substring-with-concatenation-of-all-words/"}],"bit-basics":[{"t":"Number of 1 Bits","u":"https://leetcode.com/problems/number-of-1-bits/"},{"t":"Counting Bits","u":"https://leetcode.com/problems/counting-bits/"},{"t":"Power of Two","u":"https://leetcode.com/problems/power-of-two/"},{"t":"Reverse Bits","u":"https://leetcode.com/problems/reverse-bits/"}],"xor-tricks":[{"t":"Single Number","u":"https://leetcode.com/problems/single-number/"},{"t":"Single Number II","u":"https://leetcode.com/problems/single-number-ii/"},{"t":"Single Number III","u":"https://leetcode.com/problems/single-number-iii/"},{"t":"Missing Number","u":"https://leetcode.com/problems/missing-number/"}],"bitmask-subsets":[{"t":"Subsets","u":"https://leetcode.com/problems/subsets/"},{"t":"Maximum Length of a Concatenated String with Unique Characters","u":"https://leetcode.com/problems/maximum-length-of-a-concatenated-string-with-unique-characters/"},{"t":"Binary Watch","u":"https://leetcode.com/problems/binary-watch/"}],"gcd":[{"t":"Find Greatest Common Divisor of Array","u":"https://leetcode.com/problems/find-greatest-common-divisor-of-array/"},{"t":"Greatest Common Divisor of Strings","u":"https://leetcode.com/problems/greatest-common-divisor-of-strings/"},{"t":"Count Primes","u":"https://leetcode.com/problems/count-primes/"}],"sieve":[{"t":"Count Primes","u":"https://leetcode.com/problems/count-primes/"},{"t":"Closest Prime Numbers in Range","u":"https://leetcode.com/problems/closest-prime-numbers-in-range/"},{"t":"Prime Arrangements","u":"https://leetcode.com/problems/prime-arrangements/"}],"fast-power":[{"t":"Pow(x, n)","u":"https://leetcode.com/problems/powx-n/"},{"t":"Count Good Numbers","u":"https://leetcode.com/problems/count-good-numbers/"},{"t":"Super Pow","u":"https://leetcode.com/problems/super-pow/"}],"merge-without-extra-space":[{"t":"Merge Sorted Array","u":"https://leetcode.com/problems/merge-sorted-array/"},{"t":"Duplicate Zeros","u":"https://leetcode.com/problems/duplicate-zeros/"}],"merge-two-sorted-lists":[{"t":"Merge Two Sorted Lists","u":"https://leetcode.com/problems/merge-two-sorted-lists/"},{"t":"Merge k Sorted Lists","u":"https://leetcode.com/problems/merge-k-sorted-lists/"},{"t":"Merge In Between Linked Lists","u":"https://leetcode.com/problems/merge-in-between-linked-lists/"}],"sliding-window-log":[{"t":"Number of Recent Calls","u":"https://leetcode.com/problems/number-of-recent-calls/"}],"fixed-window":[{"t":"Number of Recent Calls","u":"https://leetcode.com/problems/number-of-recent-calls/"}],"token-bucket":[],"leaky-bucket":[],"sliding-window-counter":[{"t":"Number of Recent Calls","u":"https://leetcode.com/problems/number-of-recent-calls/"}],"fenwick-tree":[{"t":"Range Sum Query - Mutable","u":"https://leetcode.com/problems/range-sum-query-mutable/"},{"t":"Count of Smaller Numbers After Self","u":"https://leetcode.com/problems/count-of-smaller-numbers-after-self/"},{"t":"Count of Range Sum","u":"https://leetcode.com/problems/count-of-range-sum/"},{"t":"Reverse Pairs","u":"https://leetcode.com/problems/reverse-pairs/"}],"segment-tree":[{"t":"Range Sum Query - Mutable","u":"https://leetcode.com/problems/range-sum-query-mutable/"},{"t":"My Calendar III","u":"https://leetcode.com/problems/my-calendar-iii/"},{"t":"Falling Squares","u":"https://leetcode.com/problems/falling-squares/"},{"t":"Range Module","u":"https://leetcode.com/problems/range-module/"}],"sparse-table":[{"t":"Sliding Window Maximum","u":"https://leetcode.com/problems/sliding-window-maximum/"},{"t":"Range Sum Query - Immutable","u":"https://leetcode.com/problems/range-sum-query-immutable/"}],"scc":[{"t":"Course Schedule IV","u":"https://leetcode.com/problems/course-schedule-iv/"},{"t":"Find Eventual Safe States","u":"https://leetcode.com/problems/find-eventual-safe-states/"},{"t":"Maximum Employees to Be Invited to a Meeting","u":"https://leetcode.com/problems/maximum-employees-to-be-invited-to-a-meeting/"}],"bridges":[{"t":"Critical Connections in a Network","u":"https://leetcode.com/problems/critical-connections-in-a-network/"},{"t":"Minimum Number of Days to Disconnect Island","u":"https://leetcode.com/problems/minimum-number-of-days-to-disconnect-island/"}],"clone-graph":[{"t":"Clone Graph","u":"https://leetcode.com/problems/clone-graph/"},{"t":"Copy List with Random Pointer","u":"https://leetcode.com/problems/copy-list-with-random-pointer/"}],"zero-one-bfs":[{"t":"Cheapest Flights Within K Stops","u":"https://leetcode.com/problems/cheapest-flights-within-k-stops/"},{"t":"Swim in Rising Water","u":"https://leetcode.com/problems/swim-in-rising-water/"},{"t":"Minimum Cost to Make at Least One Valid Path in a Grid","u":"https://leetcode.com/problems/minimum-cost-to-make-at-least-one-valid-path-in-a-grid/"},{"t":"Minimum Obstacle Removal to Reach Corner","u":"https://leetcode.com/problems/minimum-obstacle-removal-to-reach-corner/"}],"bitmask-dp":[{"t":"Partition to K Equal Sum Subsets","u":"https://leetcode.com/problems/partition-to-k-equal-sum-subsets/"},{"t":"Number of Ways to Wear Different Hats to Each Other","u":"https://leetcode.com/problems/number-of-ways-to-wear-different-hats-to-each-other/"},{"t":"Find the Shortest Superstring","u":"https://leetcode.com/problems/find-the-shortest-superstring/"}],"digit-dp":[{"t":"Number of Digit One","u":"https://leetcode.com/problems/number-of-digit-one/"},{"t":"Count Numbers with Unique Digits","u":"https://leetcode.com/problems/count-numbers-with-unique-digits/"},{"t":"Numbers At Most N Given Digit Set","u":"https://leetcode.com/problems/numbers-at-most-n-given-digit-set/"},{"t":"Non-negative Integers without Consecutive Ones","u":"https://leetcode.com/problems/non-negative-integers-without-consecutive-ones/"}],"meet-in-middle":[{"t":"Closest Subsequence Sum","u":"https://leetcode.com/problems/closest-subsequence-sum/"},{"t":"Partition Array Into Two Arrays to Minimize Sum Difference","u":"https://leetcode.com/problems/partition-array-into-two-arrays-to-minimize-sum-difference/"}],"bidirectional-bfs":[{"t":"Open the Lock","u":"https://leetcode.com/problems/open-the-lock/"},{"t":"Word Ladder","u":"https://leetcode.com/problems/word-ladder/"},{"t":"Sliding Puzzle","u":"https://leetcode.com/problems/sliding-puzzle/"},{"t":"Word Ladder II","u":"https://leetcode.com/problems/word-ladder-ii/"}],"graph-dp":[{"t":"Shortest Path Visiting All Nodes","u":"https://leetcode.com/problems/shortest-path-visiting-all-nodes/"},{"t":"Longest Increasing Path in a Matrix","u":"https://leetcode.com/problems/longest-increasing-path-in-a-matrix/"},{"t":"Evaluate Division","u":"https://leetcode.com/problems/evaluate-division/"}],"eulerian-path":[{"t":"Reconstruct Itinerary","u":"https://leetcode.com/problems/reconstruct-itinerary/"},{"t":"Valid Arrangement of Pairs","u":"https://leetcode.com/problems/valid-arrangement-of-pairs/"}],"graph-top-problems":[{"t":"Number of Islands","u":"https://leetcode.com/problems/number-of-islands/"},{"t":"Clone Graph","u":"https://leetcode.com/problems/clone-graph/"},{"t":"Course Schedule II","u":"https://leetcode.com/problems/course-schedule-ii/"},{"t":"Rotting Oranges","u":"https://leetcode.com/problems/rotting-oranges/"},{"t":"Word Ladder","u":"https://leetcode.com/problems/word-ladder/"},{"t":"Accounts Merge","u":"https://leetcode.com/problems/accounts-merge/"},{"t":"Network Delay Time","u":"https://leetcode.com/problems/network-delay-time/"},{"t":"Cheapest Flights Within K Stops","u":"https://leetcode.com/problems/cheapest-flights-within-k-stops/"},{"t":"Min Cost to Connect All Points","u":"https://leetcode.com/problems/min-cost-to-connect-all-points/"},{"t":"Pacific Atlantic Water Flow","u":"https://leetcode.com/problems/pacific-atlantic-water-flow/"}],"ll-basics":[{"t":"Design Linked List","u":"https://leetcode.com/problems/design-linked-list/"},{"t":"Delete Node in a Linked List","u":"https://leetcode.com/problems/delete-node-in-a-linked-list/"},{"t":"Convert Binary Number in a Linked List to Integer","u":"https://leetcode.com/problems/convert-binary-number-in-a-linked-list-to-integer/"}],"ll-merge-sort":[{"t":"Merge Two Sorted Lists","u":"https://leetcode.com/problems/merge-two-sorted-lists/"},{"t":"Sort List","u":"https://leetcode.com/problems/sort-list/"},{"t":"Add Two Numbers","u":"https://leetcode.com/problems/add-two-numbers/"},{"t":"Merge k Sorted Lists","u":"https://leetcode.com/problems/merge-k-sorted-lists/"}],"ll-combine":[{"t":"Palindrome Linked List","u":"https://leetcode.com/problems/palindrome-linked-list/"},{"t":"Reorder List","u":"https://leetcode.com/problems/reorder-list/"},{"t":"Intersection of Two Linked Lists","u":"https://leetcode.com/problems/intersection-of-two-linked-lists/"},{"t":"Odd Even Linked List","u":"https://leetcode.com/problems/odd-even-linked-list/"}],"ll-random-pointer":[{"t":"Copy List with Random Pointer","u":"https://leetcode.com/problems/copy-list-with-random-pointer/"},{"t":"Flatten a Multilevel Doubly Linked List","u":"https://leetcode.com/problems/flatten-a-multilevel-doubly-linked-list/"}],"lru-cache":[{"t":"LRU Cache","u":"https://leetcode.com/problems/lru-cache/"},{"t":"Design Browser History","u":"https://leetcode.com/problems/design-browser-history/"}],"ll-interview":[{"t":"Reverse Linked List","u":"https://leetcode.com/problems/reverse-linked-list/"},{"t":"Merge Two Sorted Lists","u":"https://leetcode.com/problems/merge-two-sorted-lists/"},{"t":"Linked List Cycle","u":"https://leetcode.com/problems/linked-list-cycle/"},{"t":"Remove Nth Node From End of List","u":"https://leetcode.com/problems/remove-nth-node-from-end-of-list/"},{"t":"Reorder List","u":"https://leetcode.com/problems/reorder-list/"},{"t":"Palindrome Linked List","u":"https://leetcode.com/problems/palindrome-linked-list/"},{"t":"Copy List with Random Pointer","u":"https://leetcode.com/problems/copy-list-with-random-pointer/"},{"t":"Reverse Nodes in k-Group","u":"https://leetcode.com/problems/reverse-nodes-in-k-group/"},{"t":"LRU Cache","u":"https://leetcode.com/problems/lru-cache/"},{"t":"Merge k Sorted Lists","u":"https://leetcode.com/problems/merge-k-sorted-lists/"}],"two-pointers-same-direction":[{"t":"Remove Duplicates from Sorted Array","u":"https://leetcode.com/problems/remove-duplicates-from-sorted-array/"},{"t":"Move Zeroes","u":"https://leetcode.com/problems/move-zeroes/"},{"t":"Remove Element","u":"https://leetcode.com/problems/remove-element/"},{"t":"Remove Duplicates from Sorted Array II","u":"https://leetcode.com/problems/remove-duplicates-from-sorted-array-ii/"}],"k-sum":[{"t":"3Sum","u":"https://leetcode.com/problems/3sum/"},{"t":"3Sum Closest","u":"https://leetcode.com/problems/3sum-closest/"},{"t":"4Sum","u":"https://leetcode.com/problems/4sum/"}],"trapping-rain-water":[{"t":"Trapping Rain Water","u":"https://leetcode.com/problems/trapping-rain-water/"},{"t":"Boats to Save People","u":"https://leetcode.com/problems/boats-to-save-people/"},{"t":"Bag of Tokens","u":"https://leetcode.com/problems/bag-of-tokens/"}],"two-pointers-interview":[{"t":"Two Sum II - Input Array Is Sorted","u":"https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/"},{"t":"3Sum","u":"https://leetcode.com/problems/3sum/"},{"t":"Container With Most Water","u":"https://leetcode.com/problems/container-with-most-water/"},{"t":"Trapping Rain Water","u":"https://leetcode.com/problems/trapping-rain-water/"},{"t":"Sort Colors","u":"https://leetcode.com/problems/sort-colors/"},{"t":"Move Zeroes","u":"https://leetcode.com/problems/move-zeroes/"},{"t":"Merge Sorted Array","u":"https://leetcode.com/problems/merge-sorted-array/"},{"t":"Remove Duplicates from Sorted Array","u":"https://leetcode.com/problems/remove-duplicates-from-sorted-array/"},{"t":"Valid Palindrome II","u":"https://leetcode.com/problems/valid-palindrome-ii/"},{"t":"Boats to Save People","u":"https://leetcode.com/problems/boats-to-save-people/"}],"sliding-window-shortest":[{"t":"Minimum Size Subarray Sum","u":"https://leetcode.com/problems/minimum-size-subarray-sum/"},{"t":"Minimum Window Substring","u":"https://leetcode.com/problems/minimum-window-substring/"},{"t":"Minimum Operations to Reduce X to Zero","u":"https://leetcode.com/problems/minimum-operations-to-reduce-x-to-zero/"}],"sliding-window-at-most-k":[{"t":"Subarrays with K Different Integers","u":"https://leetcode.com/problems/subarrays-with-k-different-integers/"},{"t":"Count Number of Nice Subarrays","u":"https://leetcode.com/problems/count-number-of-nice-subarrays/"},{"t":"Binary Subarrays With Sum","u":"https://leetcode.com/problems/binary-subarrays-with-sum/"},{"t":"Number of Substrings Containing All Three Characters","u":"https://leetcode.com/problems/number-of-substrings-containing-all-three-characters/"}],"sliding-window-interview":[{"t":"Longest Substring Without Repeating Characters","u":"https://leetcode.com/problems/longest-substring-without-repeating-characters/"},{"t":"Minimum Window Substring","u":"https://leetcode.com/problems/minimum-window-substring/"},{"t":"Sliding Window Maximum","u":"https://leetcode.com/problems/sliding-window-maximum/"},{"t":"Longest Repeating Character Replacement","u":"https://leetcode.com/problems/longest-repeating-character-replacement/"},{"t":"Find All Anagrams in a String","u":"https://leetcode.com/problems/find-all-anagrams-in-a-string/"},{"t":"Minimum Size Subarray Sum","u":"https://leetcode.com/problems/minimum-size-subarray-sum/"},{"t":"Max Consecutive Ones III","u":"https://leetcode.com/problems/max-consecutive-ones-iii/"},{"t":"Subarrays with K Different Integers","u":"https://leetcode.com/problems/subarrays-with-k-different-integers/"},{"t":"Permutation in String","u":"https://leetcode.com/problems/permutation-in-string/"},{"t":"Fruit Into Baskets","u":"https://leetcode.com/problems/fruit-into-baskets/"}],"heap-internals":[{"t":"Sort an Array","u":"https://leetcode.com/problems/sort-an-array/"},{"t":"Kth Largest Element in an Array","u":"https://leetcode.com/problems/kth-largest-element-in-an-array/"}],"heap-greedy":[{"t":"Reorganize String","u":"https://leetcode.com/problems/reorganize-string/"},{"t":"Furthest Building You Can Reach","u":"https://leetcode.com/problems/furthest-building-you-can-reach/"},{"t":"Minimum Cost to Hire K Workers","u":"https://leetcode.com/problems/minimum-cost-to-hire-k-workers/"},{"t":"Maximum Performance of a Team","u":"https://leetcode.com/problems/maximum-performance-of-a-team/"}],"heap-interview":[{"t":"Kth Largest Element in an Array","u":"https://leetcode.com/problems/kth-largest-element-in-an-array/"},{"t":"Top K Frequent Elements","u":"https://leetcode.com/problems/top-k-frequent-elements/"},{"t":"K Closest Points to Origin","u":"https://leetcode.com/problems/k-closest-points-to-origin/"},{"t":"Merge k Sorted Lists","u":"https://leetcode.com/problems/merge-k-sorted-lists/"},{"t":"Kth Smallest Element in a Sorted Matrix","u":"https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/"},{"t":"Find Median from Data Stream","u":"https://leetcode.com/problems/find-median-from-data-stream/"},{"t":"Task Scheduler","u":"https://leetcode.com/problems/task-scheduler/"},{"t":"Reorganize String","u":"https://leetcode.com/problems/reorganize-string/"},{"t":"Furthest Building You Can Reach","u":"https://leetcode.com/problems/furthest-building-you-can-reach/"},{"t":"Minimum Cost to Hire K Workers","u":"https://leetcode.com/problems/minimum-cost-to-hire-k-workers/"}],"tree-basics":[{"t":"Maximum Depth of Binary Tree","u":"https://leetcode.com/problems/maximum-depth-of-binary-tree/"},{"t":"Count Complete Tree Nodes","u":"https://leetcode.com/problems/count-complete-tree-nodes/"},{"t":"Same Tree","u":"https://leetcode.com/problems/same-tree/"}],"tree-paths":[{"t":"Path Sum","u":"https://leetcode.com/problems/path-sum/"},{"t":"Path Sum II","u":"https://leetcode.com/problems/path-sum-ii/"},{"t":"Path Sum III","u":"https://leetcode.com/problems/path-sum-iii/"},{"t":"Sum Root to Leaf Numbers","u":"https://leetcode.com/problems/sum-root-to-leaf-numbers/"}],"tree-views":[{"t":"Binary Tree Right Side View","u":"https://leetcode.com/problems/binary-tree-right-side-view/"},{"t":"Vertical Order Traversal of a Binary Tree","u":"https://leetcode.com/problems/vertical-order-traversal-of-a-binary-tree/"},{"t":"Maximum Width of Binary Tree","u":"https://leetcode.com/problems/maximum-width-of-binary-tree/"}],"tree-construct":[{"t":"Construct Binary Tree from Preorder and Inorder Traversal","u":"https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/"},{"t":"Construct Binary Tree from Inorder and Postorder Traversal","u":"https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/"},{"t":"Convert Sorted Array to Binary Search Tree","u":"https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/"}],"tree-parent-map":[{"t":"All Nodes Distance K in Binary Tree","u":"https://leetcode.com/problems/all-nodes-distance-k-in-binary-tree/"},{"t":"Amount of Time for Binary Tree to Be Infected","u":"https://leetcode.com/problems/amount-of-time-for-binary-tree-to-be-infected/"}],"tree-interview":[{"t":"Maximum Depth of Binary Tree","u":"https://leetcode.com/problems/maximum-depth-of-binary-tree/"},{"t":"Invert Binary Tree","u":"https://leetcode.com/problems/invert-binary-tree/"},{"t":"Binary Tree Level Order Traversal","u":"https://leetcode.com/problems/binary-tree-level-order-traversal/"},{"t":"Diameter of Binary Tree","u":"https://leetcode.com/problems/diameter-of-binary-tree/"},{"t":"Validate Binary Search Tree","u":"https://leetcode.com/problems/validate-binary-search-tree/"},{"t":"Lowest Common Ancestor of a Binary Tree","u":"https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/"},{"t":"Binary Tree Right Side View","u":"https://leetcode.com/problems/binary-tree-right-side-view/"},{"t":"Construct Binary Tree from Preorder and Inorder Traversal","u":"https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/"},{"t":"Binary Tree Maximum Path Sum","u":"https://leetcode.com/problems/binary-tree-maximum-path-sum/"},{"t":"Serialize and Deserialize Binary Tree","u":"https://leetcode.com/problems/serialize-and-deserialize-binary-tree/"}],"greedy-basics":[{"t":"Assign Cookies","u":"https://leetcode.com/problems/assign-cookies/"},{"t":"Lemonade Change","u":"https://leetcode.com/problems/lemonade-change/"},{"t":"Maximum Units on a Truck","u":"https://leetcode.com/problems/maximum-units-on-a-truck/"}],"greedy-sorting":[{"t":"Two City Scheduling","u":"https://leetcode.com/problems/two-city-scheduling/"},{"t":"Candy","u":"https://leetcode.com/problems/candy/"},{"t":"Boats to Save People","u":"https://leetcode.com/problems/boats-to-save-people/"},{"t":"Hand of Straights","u":"https://leetcode.com/problems/hand-of-straights/"}],"greedy-stack":[{"t":"Remove K Digits","u":"https://leetcode.com/problems/remove-k-digits/"},{"t":"Remove Duplicate Letters","u":"https://leetcode.com/problems/remove-duplicate-letters/"},{"t":"Smallest Subsequence of Distinct Characters","u":"https://leetcode.com/problems/smallest-subsequence-of-distinct-characters/"}],"greedy-interview":[{"t":"Jump Game","u":"https://leetcode.com/problems/jump-game/"},{"t":"Jump Game II","u":"https://leetcode.com/problems/jump-game-ii/"},{"t":"Gas Station","u":"https://leetcode.com/problems/gas-station/"},{"t":"Partition Labels","u":"https://leetcode.com/problems/partition-labels/"},{"t":"Merge Intervals","u":"https://leetcode.com/problems/merge-intervals/"},{"t":"Non-overlapping Intervals","u":"https://leetcode.com/problems/non-overlapping-intervals/"},{"t":"Candy","u":"https://leetcode.com/problems/candy/"},{"t":"Task Scheduler","u":"https://leetcode.com/problems/task-scheduler/"},{"t":"Remove K Digits","u":"https://leetcode.com/problems/remove-k-digits/"},{"t":"Two City Scheduling","u":"https://leetcode.com/problems/two-city-scheduling/"}],"string-basics":[{"t":"Reverse Words in a String","u":"https://leetcode.com/problems/reverse-words-in-a-string/"},{"t":"Length of Last Word","u":"https://leetcode.com/problems/length-of-last-word/"},{"t":"Longest Common Prefix","u":"https://leetcode.com/problems/longest-common-prefix/"}],"char-counting":[{"t":"Valid Anagram","u":"https://leetcode.com/problems/valid-anagram/"},{"t":"Ransom Note","u":"https://leetcode.com/problems/ransom-note/"},{"t":"First Unique Character in a String","u":"https://leetcode.com/problems/first-unique-character-in-a-string/"},{"t":"Group Anagrams","u":"https://leetcode.com/problems/group-anagrams/"}],"string-parsing":[{"t":"String to Integer (atoi)","u":"https://leetcode.com/problems/string-to-integer-atoi/"},{"t":"String Compression","u":"https://leetcode.com/problems/string-compression/"},{"t":"Decode String","u":"https://leetcode.com/problems/decode-string/"},{"t":"Compare Version Numbers","u":"https://leetcode.com/problems/compare-version-numbers/"}],"string-interview":[{"t":"Valid Anagram","u":"https://leetcode.com/problems/valid-anagram/"},{"t":"Group Anagrams","u":"https://leetcode.com/problems/group-anagrams/"},{"t":"Longest Palindromic Substring","u":"https://leetcode.com/problems/longest-palindromic-substring/"},{"t":"Longest Substring Without Repeating Characters","u":"https://leetcode.com/problems/longest-substring-without-repeating-characters/"},{"t":"Minimum Window Substring","u":"https://leetcode.com/problems/minimum-window-substring/"},{"t":"Decode String","u":"https://leetcode.com/problems/decode-string/"},{"t":"String to Integer (atoi)","u":"https://leetcode.com/problems/string-to-integer-atoi/"},{"t":"Implement Trie (Prefix Tree)","u":"https://leetcode.com/problems/implement-trie-prefix-tree/"},{"t":"Longest Common Prefix","u":"https://leetcode.com/problems/longest-common-prefix/"},{"t":"Valid Parentheses","u":"https://leetcode.com/problems/valid-parentheses/"}],"dp-1d":[{"t":"House Robber II","u":"https://leetcode.com/problems/house-robber-ii/"},{"t":"Decode Ways","u":"https://leetcode.com/problems/decode-ways/"},{"t":"Delete and Earn","u":"https://leetcode.com/problems/delete-and-earn/"},{"t":"Solving Questions With Brainpower","u":"https://leetcode.com/problems/solving-questions-with-brainpower/"}],"dp-interview":[{"t":"Climbing Stairs","u":"https://leetcode.com/problems/climbing-stairs/"},{"t":"House Robber","u":"https://leetcode.com/problems/house-robber/"},{"t":"Coin Change","u":"https://leetcode.com/problems/coin-change/"},{"t":"Longest Increasing Subsequence","u":"https://leetcode.com/problems/longest-increasing-subsequence/"},{"t":"Longest Common Subsequence","u":"https://leetcode.com/problems/longest-common-subsequence/"},{"t":"Partition Equal Subset Sum","u":"https://leetcode.com/problems/partition-equal-subset-sum/"},{"t":"Edit Distance","u":"https://leetcode.com/problems/edit-distance/"},{"t":"Word Break","u":"https://leetcode.com/problems/word-break/"},{"t":"Unique Paths","u":"https://leetcode.com/problems/unique-paths/"},{"t":"Burst Balloons","u":"https://leetcode.com/problems/burst-balloons/"}],"arrays-interview":[{"t":"Two Sum","u":"https://leetcode.com/problems/two-sum/"},{"t":"Contains Duplicate","u":"https://leetcode.com/problems/contains-duplicate/"},{"t":"Group Anagrams","u":"https://leetcode.com/problems/group-anagrams/"},{"t":"Top K Frequent Elements","u":"https://leetcode.com/problems/top-k-frequent-elements/"},{"t":"Product of Array Except Self","u":"https://leetcode.com/problems/product-of-array-except-self/"},{"t":"Longest Consecutive Sequence","u":"https://leetcode.com/problems/longest-consecutive-sequence/"},{"t":"Subarray Sum Equals K","u":"https://leetcode.com/problems/subarray-sum-equals-k/"},{"t":"Maximum Subarray","u":"https://leetcode.com/problems/maximum-subarray/"},{"t":"First Missing Positive","u":"https://leetcode.com/problems/first-missing-positive/"},{"t":"Rotate Image","u":"https://leetcode.com/problems/rotate-image/"}],"median-two-sorted":[{"t":"Median of Two Sorted Arrays","u":"https://leetcode.com/problems/median-of-two-sorted-arrays/"},{"t":"Kth Missing Positive Number","u":"https://leetcode.com/problems/kth-missing-positive-number/"},{"t":"Find K-th Smallest Pair Distance","u":"https://leetcode.com/problems/find-k-th-smallest-pair-distance/"}],"binary-search-interview":[{"t":"Binary Search","u":"https://leetcode.com/problems/binary-search/"},{"t":"Find First and Last Position of Element in Sorted Array","u":"https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/"},{"t":"Search in Rotated Sorted Array","u":"https://leetcode.com/problems/search-in-rotated-sorted-array/"},{"t":"Find Minimum in Rotated Sorted Array","u":"https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/"},{"t":"Find Peak Element","u":"https://leetcode.com/problems/find-peak-element/"},{"t":"Koko Eating Bananas","u":"https://leetcode.com/problems/koko-eating-bananas/"},{"t":"Capacity To Ship Packages Within D Days","u":"https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/"},{"t":"Search a 2D Matrix","u":"https://leetcode.com/problems/search-a-2d-matrix/"},{"t":"Time Based Key-Value Store","u":"https://leetcode.com/problems/time-based-key-value-store/"},{"t":"Median of Two Sorted Arrays","u":"https://leetcode.com/problems/median-of-two-sorted-arrays/"}],"stack-queue-basics":[{"t":"Implement Queue using Stacks","u":"https://leetcode.com/problems/implement-queue-using-stacks/"},{"t":"Implement Stack using Queues","u":"https://leetcode.com/problems/implement-stack-using-queues/"},{"t":"Remove All Adjacent Duplicates In String","u":"https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string/"}],"largest-rectangle":[{"t":"Largest Rectangle in Histogram","u":"https://leetcode.com/problems/largest-rectangle-in-histogram/"},{"t":"Maximal Rectangle","u":"https://leetcode.com/problems/maximal-rectangle/"},{"t":"Sum of Subarray Minimums","u":"https://leetcode.com/problems/sum-of-subarray-minimums/"}],"stack-simulation":[{"t":"Asteroid Collision","u":"https://leetcode.com/problems/asteroid-collision/"},{"t":"Car Fleet","u":"https://leetcode.com/problems/car-fleet/"},{"t":"Simplify Path","u":"https://leetcode.com/problems/simplify-path/"},{"t":"Basic Calculator","u":"https://leetcode.com/problems/basic-calculator/"}],"stack-interview":[{"t":"Valid Parentheses","u":"https://leetcode.com/problems/valid-parentheses/"},{"t":"Min Stack","u":"https://leetcode.com/problems/min-stack/"},{"t":"Evaluate Reverse Polish Notation","u":"https://leetcode.com/problems/evaluate-reverse-polish-notation/"},{"t":"Daily Temperatures","u":"https://leetcode.com/problems/daily-temperatures/"},{"t":"Car Fleet","u":"https://leetcode.com/problems/car-fleet/"},{"t":"Largest Rectangle in Histogram","u":"https://leetcode.com/problems/largest-rectangle-in-histogram/"},{"t":"Decode String","u":"https://leetcode.com/problems/decode-string/"},{"t":"Asteroid Collision","u":"https://leetcode.com/problems/asteroid-collision/"},{"t":"Next Greater Element II","u":"https://leetcode.com/problems/next-greater-element-ii/"},{"t":"Basic Calculator II","u":"https://leetcode.com/problems/basic-calculator-ii/"}],"combinations":[{"t":"Combinations","u":"https://leetcode.com/problems/combinations/"},{"t":"Combination Sum","u":"https://leetcode.com/problems/combination-sum/"},{"t":"Combination Sum II","u":"https://leetcode.com/problems/combination-sum-ii/"},{"t":"Combination Sum III","u":"https://leetcode.com/problems/combination-sum-iii/"}],"backtracking-strings":[{"t":"Generate Parentheses","u":"https://leetcode.com/problems/generate-parentheses/"},{"t":"Letter Combinations of a Phone Number","u":"https://leetcode.com/problems/letter-combinations-of-a-phone-number/"},{"t":"Palindrome Partitioning","u":"https://leetcode.com/problems/palindrome-partitioning/"},{"t":"Restore IP Addresses","u":"https://leetcode.com/problems/restore-ip-addresses/"}],"backtracking-interview":[{"t":"Subsets","u":"https://leetcode.com/problems/subsets/"},{"t":"Combination Sum","u":"https://leetcode.com/problems/combination-sum/"},{"t":"Permutations","u":"https://leetcode.com/problems/permutations/"},{"t":"Subsets II","u":"https://leetcode.com/problems/subsets-ii/"},{"t":"Combination Sum II","u":"https://leetcode.com/problems/combination-sum-ii/"},{"t":"Word Search","u":"https://leetcode.com/problems/word-search/"},{"t":"Palindrome Partitioning","u":"https://leetcode.com/problems/palindrome-partitioning/"},{"t":"Letter Combinations of a Phone Number","u":"https://leetcode.com/problems/letter-combinations-of-a-phone-number/"},{"t":"Generate Parentheses","u":"https://leetcode.com/problems/generate-parentheses/"},{"t":"N-Queens","u":"https://leetcode.com/problems/n-queens/"}],"design-ds-approach":[{"t":"Design HashSet","u":"https://leetcode.com/problems/design-hashset/"},{"t":"Design HashMap","u":"https://leetcode.com/problems/design-hashmap/"}],"randomized-set":[{"t":"Insert Delete GetRandom O(1)","u":"https://leetcode.com/problems/insert-delete-getrandom-o1/"},{"t":"Insert Delete GetRandom O(1) - Duplicates allowed","u":"https://leetcode.com/problems/insert-delete-getrandom-o1-duplicates-allowed/"}],"lfu-cache":[{"t":"LFU Cache","u":"https://leetcode.com/problems/lfu-cache/"},{"t":"LRU Cache","u":"https://leetcode.com/problems/lru-cache/"}],"time-map":[{"t":"Time Based Key-Value Store","u":"https://leetcode.com/problems/time-based-key-value-store/"},{"t":"Snapshot Array","u":"https://leetcode.com/problems/snapshot-array/"}],"hit-counter":[{"t":"Number of Recent Calls","u":"https://leetcode.com/problems/number-of-recent-calls/"},{"t":"Design Authentication Manager","u":"https://leetcode.com/problems/design-authentication-manager/"}],"design-twitter":[{"t":"Design Twitter","u":"https://leetcode.com/problems/design-twitter/"},{"t":"Seat Reservation Manager","u":"https://leetcode.com/problems/seat-reservation-manager/"}],"design-iterators":[{"t":"Peeking Iterator","u":"https://leetcode.com/problems/peeking-iterator/"},{"t":"Flatten Nested List Iterator","u":"https://leetcode.com/problems/flatten-nested-list-iterator/"},{"t":"Binary Search Tree Iterator","u":"https://leetcode.com/problems/binary-search-tree-iterator/"}],"graph-basics":[{"t":"Find the Town Judge","u":"https://leetcode.com/problems/find-the-town-judge/"},{"t":"Find Center of Star Graph","u":"https://leetcode.com/problems/find-center-of-star-graph/"}]};
  /* Written notes for every topic, so each page teaches on its own with or without a video:
     how it works (steps), what to watch out for, and one interview tip. */
  const NOTES = {"big-o":{"how":["Count how many basic steps the code does as a function of the input size n.","Keep only the fastest-growing term and drop constants: 3n² + 5n + 2 is O(n²).","One loop over n is O(n); a loop inside a loop is O(n²); halving the range each step is O(log n).","Space counts extra memory you allocate, including the recursion stack (depth × frame).","Amortised cost averages over many operations: list append is O(1) even though a resize sometimes copies everything."],"watch":["Two separate loops are O(n + m), not O(n·m).","Built-ins are not free: slicing, \"in\" on a list and sorting all cost time.","Recursion that branches twice per call is O(2ⁿ), not O(n)."],"tip":"Read the constraints first: n ≤ 10⁵ means you need about O(n log n) or better; n ≤ 20 hints at O(2ⁿ)."},"python-dsa":{"how":["Lists: append/pop at the end O(1); insert/pop at the front O(n), so use collections.deque for queues.","dict and set: O(1) average lookup, insert and delete; Counter and defaultdict save boilerplate when counting or grouping.","heapq is a min-heap on a plain list: heappush, heappop, heapify; push negatives (or (-priority, item)) for a max-heap.","bisect.bisect_left / bisect_right give lower and upper bound on a sorted list in O(log n).","sorted(items, key=lambda x: (x[1], -x[0])) sorts by several keys; @functools.lru_cache(None) memoises a recursive function."],"watch":["[[0] * m] * n makes n references to the same row; use [[0] * m for _ in range(n)].","Building strings with += in a loop is O(n²); collect parts in a list and \"\".join them.","Default recursion limit is 1000; raise it with sys.setrecursionlimit for deep DFS, or go iterative."],"tip":"Say the complexity of the Python call you use (\"heappush is log n\") so the interviewer knows you know what it costs."},"bubble-sort":{"how":["Walk the array comparing each pair of neighbours.","Swap them when they are in the wrong order; the largest value bubbles to the end.","Repeat the pass on the unsorted part; each pass fixes one more element at the end.","Stop early when a full pass makes no swaps: the array is sorted."],"watch":["Without the early-exit check, an already sorted array still costs O(n²).","Each pass can stop one element earlier, since the end is already sorted."],"tip":"Rarely asked to write, but \"how would you make it faster on nearly sorted data?\" (early exit) is a common follow-up."},"selection-sort":{"how":["Split the array into a sorted left part and an unsorted right part.","Find the smallest value in the unsorted part.","Swap it to the front of the unsorted part; the sorted part grows by one.","Repeat n − 1 times."],"watch":["It always does O(n²) comparisons, even on sorted input.","The long-distance swap makes it unstable (equal values can change order)."],"tip":"Mention it does at most n − 1 swaps: useful when writing to memory is expensive."},"insertion-sort":{"how":["Treat the first element as a sorted list of one.","Take the next element and shift larger sorted elements one place right.","Drop it into the gap; the sorted part grows by one.","Repeat until every element is inserted."],"watch":["Shifting, not swapping, is what keeps it fast; swapping pair by pair works but does extra writes.","It is O(n²) on reversed input."],"tip":"It is O(n) on nearly sorted data, which is why real sorts (Timsort) use it for short runs."},"merge-sort":{"how":["Split the array into two halves.","Sort each half recursively.","Merge the two sorted halves by repeatedly taking the smaller front element.","The recursion has log n levels and each level merges n elements: O(n log n)."],"watch":["It needs O(n) extra space for merging; it is not in place on arrays.","Take from the left half on ties (<=) to keep it stable."],"tip":"Counting inversions and sorting linked lists are the classic interview uses of merge sort."},"quick-sort":{"how":["Pick a pivot (random is safest).","Partition: move smaller values to its left and larger to its right.","The pivot is now in its final place; sort the two sides recursively.","Average O(n log n); the work is all in partitioning."],"watch":["Always picking the first element as pivot gives O(n²) on sorted input.","Many equal values slow it down; a 3-way partition fixes that.","It is not stable."],"tip":"Quickselect (partition, then recurse into one side) finds the k-th element in O(n) average: a favourite follow-up."},"heap-sort":{"how":["Build a max-heap from the array in O(n).","Swap the root (largest) with the last element.","Shrink the heap by one and sift the new root down.","Repeat until the heap is empty; the array is sorted in place."],"watch":["It is not stable.","Its memory access jumps around, so it is often slower in practice than quick sort."],"tip":"Its real interview value is the heap itself: top K, merging k lists and running medians."},"counting-sort":{"how":["Find the range of values (max − min + 1).","Count how many times each value appears.","Turn counts into starting positions with a prefix sum (for a stable version).","Write each value to its position."],"watch":["Only works for integers (or keys) in a small range; a huge range wastes memory.","Walk the input backwards when placing to keep it stable."],"tip":"When values are small (ages, letters, scores), say \"counting sort makes this O(n)\" instead of sorting in O(n log n)."},"sorting-compared":{"how":["Small or nearly sorted data: insertion sort.","Guaranteed O(n log n) or stability needed: merge sort.","Fast in-memory general sort: quick sort (random pivot).","O(1) extra space with O(n log n) worst case: heap sort.","Small integer range: counting or radix sort."],"watch":["Stability matters when you sort by one key after another (sort by name, then by age).","Language sorts (Python Timsort, Java object sort) are stable; Java primitive sort is not."],"tip":"In interviews, just call the built-in sort and say it is O(n log n); only write a sort when asked."},"linear-search":{"how":["Check each element from the start.","Return the index when you find the target.","Return −1 after the last element."],"watch":["On sorted data a linear scan wastes the order: use binary search.","Searching inside a loop makes the whole thing O(n²); a set or map may be better."],"tip":"Say why you are not using binary search: the data is unsorted, or it is too small to matter."},"binary-search":{"how":["Keep a range [lo, hi] where the answer must be.","Look at the middle; if it is the target, done.","If the middle is too small, the answer is right of it (lo = mid + 1); else left (hi = mid − 1).","Stop when the range is empty: O(log n)."],"watch":["Pick one loop style (lo <= hi with mid ± 1, or lo < hi with hi = mid) and never mix them.","In languages with overflow, use lo + (hi − lo) / 2.","It only works when the data is sorted or the condition is monotonic."],"tip":"State the invariant out loud (\"the answer is always inside [lo, hi]\"): it prevents off-by-one bugs."},"lower-upper-bound":{"how":["Lower bound: the first index whose value is ≥ x.","Upper bound: the first index whose value is > x.","Use lo < hi; if a[mid] < x (or ≤ x for upper) set lo = mid + 1, else hi = mid.","First and last position of x = [lower bound, upper bound − 1]."],"watch":["If x is bigger than everything, the bound is n (past the end); check before indexing.","Count of x = upper bound − lower bound."],"tip":"In Python, bisect_left and bisect_right are exactly these two; mention them."},"modified-binary-search":{"how":["Rotated array: one half around mid is always sorted.","Check if the target lies inside the sorted half; if yes search there, else search the other half.","Minimum of a rotated array: if a[mid] > a[hi] the minimum is right of mid, else at mid or left.","Peak element: move toward the bigger neighbour; a peak must exist on that side."],"watch":["Duplicates (rotated array II) can hide which half is sorted; shrink hi by one when a[lo] == a[mid] == a[hi].","Compare with a[hi], not a[lo], when looking for the minimum."],"tip":"Draw the rotated array as two rising lines: it makes \"which half is sorted\" obvious to you and the interviewer."},"binary-search-answer":{"how":["Find the range the answer can be in (smallest to largest possible value).","Write feasible(x): can we do it with x? It must be monotonic (if x works, larger x works too).","Binary search for the smallest x where feasible(x) is true.","Total cost: O(log range × cost of feasible)."],"watch":["The search is over answers, not array indexes; the array may not even be sorted.","Get the bounds right: e.g. ship capacity is between max(weight) and sum(weights)."],"tip":"Phrases like \"minimum largest\", \"maximum minimum\" or \"at least k days\" are the giveaway for this pattern."},"sorted-matrix-search":{"how":["If every row continues where the previous ended, treat the matrix as one sorted array of length rows × cols.","Index i maps to row i // cols, column i % cols; binary search as usual.","If only rows and columns are sorted, start at the top-right corner.","Too big: move left. Too small: move down. O(rows + cols)."],"watch":["The staircase must start at top-right or bottom-left; from top-left both moves increase.","Do not binary search each row (O(rows log cols)) when the staircase is simpler."],"tip":"Ask which kind of sorted matrix it is: the two cases have different best answers."},"median-two-sorted":{"how":["Binary search how many elements i to take from the smaller array; take j = half − i from the other.","The split is right when left of A ≤ right of B and left of B ≤ right of A.","If A's left is too big, take fewer from A; otherwise take more.","Median is max of the lefts (odd total) or the average of max-left and min-right (even total)."],"watch":["Use −∞ / +∞ for empty sides at the edges.","Always search the shorter array or j can go negative."],"tip":"Explain the partition idea before coding; interviewers care that you see why it is O(log(min(m, n)))."},"binary-search-interview":{"how":["Ask: what is sorted, or what condition flips from false to true exactly once?","Decide if you search an index (array) or a value (answer space).","Write the invariant and the loop style you will use.","Test with 1 and 2 elements, and targets outside the range."],"watch":["Off-by-one errors are the main way binary search goes wrong; dry-run small cases.","Infinite loops happen when lo = mid with lo < hi; use mid = (lo + hi + 1) / 2 in that case."],"tip":"Most medium problems here are \"binary search on the answer\" in disguise."},"hashing":{"how":["A hash map stores key → value with O(1) average lookup; a set stores just keys.","Two Sum: for each number, check if target − number is already in the map; if not, store number → index.","Count frequencies with a map (or a 26-int array for lowercase letters).","Longest consecutive sequence: put all numbers in a set and only start counting at numbers whose (x − 1) is missing."],"watch":["Check the map before inserting the current element, or you may pair a number with itself.","Hash lookups are O(1) on average; mention the worst case if asked.","Mutable things (lists) cannot be keys in Python; use tuples."],"tip":"When the brute force is \"for each pair\", ask yourself what you would need to remember to do it in one pass: that is the map."},"prefix-sum":{"how":["Build pre where pre[i] = sum of the first i elements (pre[0] = 0).","Sum of a[l..r] = pre[r + 1] − pre[l], in O(1).","Subarray sum equals k: keep a map of how many times each prefix sum was seen; at each index add count[sum − k].","Start the map with {0: 1} so subarrays starting at index 0 count."],"watch":["Forgetting {0: 1} misses subarrays that start at the beginning.","With negative numbers a sliding window fails; prefix sums still work."],"tip":"Equal 0s and 1s, divisible sums and pivot index are all prefix sums with a small twist (replace 0 with −1, use sum mod k)."},"kadane":{"how":["Walk the array keeping cur = best sum of a subarray ending here.","At each element: cur = max(x, cur + x), i.e. extend the run or start fresh.","Track best = max(best, cur).","One pass, O(1) space."],"watch":["If all numbers are negative, start best at the first element, not 0.","Max product needs both the current max and current min (a negative flips them)."],"tip":"Circular max subarray = max(normal Kadane, total − minimum subarray), unless every number is negative."},"prefix-suffix":{"how":["Product except self = (product of everything left of i) × (product of everything right of i).","First pass left to right: out[i] = product of a[0..i−1].","Second pass right to left with a running product: multiply it into out[i].","O(n) time and O(1) extra space besides the output."],"watch":["Division fails when there is a zero; the prefix/suffix method needs no division.","Initialise the running products to 1, not 0."],"tip":"Trapping rain water and candy use the same left pass + right pass idea."},"difference-array":{"how":["To add v to every element in a[l..r], add v at diff[l] and subtract v at diff[r + 1].","Apply all updates this way, each in O(1).","Take a prefix sum of diff to get the final array.","Total O(n + number of updates)."],"watch":["Make diff one longer than the array so r + 1 never overflows.","It suits many updates then one read; for reads between updates use a Fenwick tree."],"tip":"Car pooling and flight bookings are this exact pattern: say \"difference array\" and the solution follows."},"cyclic-sort":{"how":["Use when values are in the range 1..n (or 0..n−1).","Each value v belongs at index v − 1.","At index i, while a[i] is not at its home and its home holds a different value, swap it home.","Then scan: any index i where a[i] != i + 1 reveals a missing or duplicate number."],"watch":["Advance i only when a[i] is home or a duplicate, or you will skip values.","Values outside 1..n (zero, negatives, too big) are simply left alone."],"tip":"First missing positive in O(n) time and O(1) space is cyclic sort plus one scan."},"index-marking":{"how":["When values are 1..n, use the array itself as a \"seen\" table.","For each value v, flip a[|v| − 1] to negative to mark v as seen.","If it is already negative, v is a duplicate.","Indexes still positive at the end are the missing numbers."],"watch":["Always use abs(value): earlier marks may have made it negative.","This changes the input; restore it or ask if that is allowed."],"tip":"Mention it as the O(1)-space alternative to a set, and ask the interviewer whether modifying the input is OK."},"boyer-moore":{"how":["Keep a candidate and a count.","If count is 0, take the current value as the candidate.","Same value: count + 1; different: count − 1.","The majority element (> n/2) survives; verify with a second pass if it may not exist."],"watch":["The candidate is only guaranteed if a true majority exists.","For elements appearing > n/3 times, keep two candidates and two counts."],"tip":"O(n) time and O(1) space beats the hash-map answer; that is why interviewers ask for it."},"arrays-interview":{"how":["Read the constraints and ask: sorted? negatives? duplicates? in place?","Brute force first (usually O(n²)), then ask what you would need to remember to do one pass.","Hash map for lookups, prefix sums for subarray sums, in-place marking for values 1..n.","Dry run on a small example including an edge case (empty, one element, all equal)."],"watch":["Don't jump to sorting if the problem needs original indexes.","Watch integer overflow when multiplying or summing in other languages."],"tip":"Two Sum, Product Except Self and Subarray Sum = K together cover most \"array\" first rounds."},"two-pointers":{"how":["Put one pointer at each end of a sorted array.","Compute something from the pair (sum, area, characters).","Move the pointer whose move can improve the answer (sum too small: move left up).","Each step rules out a whole row of pairs, so it is O(n)."],"watch":["The input must be sorted (or the problem must make one move always safe).","For Container With Most Water, always move the shorter wall."],"tip":"Explain why moving that pointer can never skip the best pair: that proof is what interviewers listen for."},"two-pointers-same-direction":{"how":["A read pointer scans every element.","A write pointer marks where the next kept element goes.","When the element should be kept, copy it to the write position and advance write.","Everything before write is the answer; O(n) time, O(1) space."],"watch":["Return the new length, not the array, when the problem asks for it.","For \"at most twice\", compare with a[write − 2], not the previous element."],"tip":"Remove duplicates, remove element and move zeroes are all the same 5-line loop."},"k-sum":{"how":["Sort the array.","Fix the first number with an outer loop; run two pointers on the rest for the remaining sum.","On a match, record it and skip equal neighbours on both sides.","3Sum is O(n²); 4Sum adds one more loop: O(n³)."],"watch":["Skip a fixed number equal to the previous one, or you will get duplicate triplets.","4Sum sums can overflow 32-bit ints in Java/C++."],"tip":"Mention the hash-set alternative and why sorting + two pointers handles duplicates more cleanly."},"merge-algorithm":{"how":["Put a pointer at the start of each sorted array.","Take the smaller front element and advance that pointer.","When one array runs out, copy the rest of the other.","O(n + m) time."],"watch":["To merge in place into the first array (it has spare room), fill from the back so you never overwrite unread values.","Use <= to keep equal elements in their original order."],"tip":"Squares of a sorted array is a merge from both ends: the biggest square is at one of the two ends."},"merge-without-extra-space":{"how":["Two sorted arrays must end up sorted across both, using no extra array.","Compare the largest of the first with the smallest of the second; swap while the first is bigger.","Then sort each array (or use the gap method for O(1) extra space).","The gap method compares elements gap apart and halves the gap each round."],"watch":["Swapping alone leaves each array unsorted; you still need the final sort or gap passes.","Count the gap over the combined length, ceil(len / 2) each time."],"tip":"Say the simple swap + sort version first, then offer the gap method if asked for no extra space."},"partition":{"how":["Pick a pivot (or a condition, like \"is even\").","Keep a boundary: everything before it satisfies the condition.","Scan; when an element satisfies it, swap it to the boundary and advance.","One pass, O(1) space; this is the step inside quick sort."],"watch":["Lomuto (one pointer) is simple but does extra swaps; Hoare (two pointers) does fewer.","Partition is not stable."],"tip":"Quickselect = partition + recurse into one side: k-th largest in O(n) average."},"sort-012":{"how":["Keep three regions with pointers low, mid and high.","a[mid] == 0: swap with low, advance both.","a[mid] == 1: just advance mid.","a[mid] == 2: swap with high and move high down (do not advance mid)."],"watch":["After swapping with high, check the new a[mid] again before moving on.","Loop while mid <= high, not < n."],"tip":"Also called Dutch National Flag; the same 3-way partition makes quick sort fast with many duplicates."},"trapping-rain-water":{"how":["Water above bar i = min(max height left of i, max height right of i) − height[i].","Simple version: precompute left-max and right-max arrays.","O(1) space: two pointers; move the side with the smaller max, since its water is already decided.","Add water as you move."],"watch":["Update the side's max before adding water, so water is never negative.","Bars at the two ends never hold water."],"tip":"Explain the prefix-max version first; then show the two-pointer version as the space optimisation."},"two-pointers-interview":{"how":["Ask: is the array sorted, or can I sort it without losing what I need?","Pairs/triplets with a target: opposite ends. In place: read/write pointers.","Two sorted inputs: merge pointers.","Prove why each move is safe."],"watch":["Sorting loses original indexes; keep (value, index) pairs if you need them.","Handle duplicates explicitly when the answer must be unique."],"tip":"If brute force checks all pairs and the data is sorted, two pointers usually brings it to O(n)."},"sliding-window-fixed":{"how":["Compute the answer for the first window of size k.","Slide by one: add the element entering on the right, remove the one leaving on the left.","Update the best answer after each slide.","O(n) instead of O(n·k)."],"watch":["The element leaving is at index i − k when the new one is at i.","Start recording answers only once the first full window is built."],"tip":"Fixed size is the warm-up; interviewers usually follow up with a variable-size version."},"sliding-window-variable":{"how":["Expand the right edge one step at a time and add that element to the window state.","While the window breaks the rule (repeat char, too many zeros), shrink from the left.","After shrinking, the window is valid: record its length.","Each element enters and leaves once: O(n)."],"watch":["Shrink with while, not if: one new element can require several removals.","Update the answer after shrinking, not before."],"tip":"Template: for right in range(n): add; while invalid: remove left; best = max(best, right − left + 1)."},"sliding-window-shortest":{"how":["Expand right until the window becomes valid.","While it is still valid, record its length and shrink from the left.","Continue expanding right.","Track the smallest valid length."],"watch":["Record inside the shrink loop (shortest) rather than after it (longest).","Return 0 or \"\" when no valid window ever exists."],"tip":"Minimum Window Substring: track how many required characters are still missing; valid when that hits 0."},"sliding-window-at-most-k":{"how":["Write atMost(k): a variable window where the count of something stays ≤ k.","For each right edge, every start from left to right works, so add right − left + 1.","Exactly k = atMost(k) − atMost(k − 1).","Two O(n) passes."],"watch":["This only works when shrinking keeps the window valid (counts of non-negative things).","With negative numbers, use prefix sums instead."],"tip":"When asked to count subarrays with exactly K of something and a window feels impossible, reach for this trick."},"anagram-window":{"how":["Count the letters of the pattern in a 26-int array.","Slide a window of the pattern's length over the text, keeping the same counts for the window.","Add the entering letter, remove the leaving one.","When the counts match, record the start index."],"watch":["Comparing two 26-int arrays is O(26) = O(1), so the scan stays O(n).","A matched-count variable avoids comparing arrays at every step."],"tip":"Permutation in String and Find All Anagrams are the same code; only the return value differs."},"monotonic-deque":{"how":["Keep indexes in a deque so their values are decreasing.","Before adding index i, pop from the back while the back's value ≤ a[i].","Pop from the front if it is outside the window (≤ i − k).","The front is always the window's maximum."],"watch":["Store indexes, not values, so you can tell when the front expired.","Use two deques for max − min within a limit."],"tip":"Say why it is O(n): every index is pushed and popped at most once."},"sliding-window-interview":{"how":["Contiguous subarray or substring? Think window.","Fixed size, longest valid, shortest valid or counting?","Decide the window state: a sum, a count map or a deque.","Write the template and fill in \"add\", \"invalid\" and \"remove\"."],"watch":["Windows need the validity to change monotonically; negatives break sum windows.","Off-by-one on window length: right − left + 1."],"tip":"Longest Substring Without Repeating Characters is the most asked one; be able to write it in two minutes."},"spiral-traversal":{"how":["Keep four boundaries: top, bottom, left, right.","Walk the top row left to right, then top += 1.","Right column top to bottom, right −= 1; bottom row right to left, bottom −= 1; left column bottom to top, left += 1.","Stop when the boundaries cross."],"watch":["After the top row and right column, check top <= bottom and left <= right again before the other two sides.","Non-square matrices are where most bugs show up; test 1×n and n×1."],"tip":"Spiral Matrix II (fill 1..n²) uses the exact same boundaries."},"rotate-matrix":{"how":["Rotate 90° clockwise in place: transpose (swap a[i][j] with a[j][i]), then reverse each row.","Counter-clockwise: transpose, then reverse each column (or reverse rows first).","Set Matrix Zeroes in O(1) space: use the first row and column as markers.","Handle the first row and column last, with two flags."],"watch":["Transpose only the upper triangle (j > i), or you swap everything back.","In Set Matrix Zeroes, don't zero cells while still reading markers."],"tip":"Draw a 3×3 example: transpose + reverse is much easier to explain than four-way cell rotation."},"ll-basics":{"how":["Each node holds a value and a pointer to the next node; the list is reached through head.","Traverse with cur = head; while cur: ...; cur = cur.next.","Insert at head in O(1): new.next = head; head = new.","Insert or delete in the middle: stop at the node before the position and relink.","Doubly linked lists also keep prev, so removing a known node is O(1)."],"watch":["Losing the rest of the list by overwriting next before saving it.","Forgetting the empty list and the single-node list.","Deleting the head needs special handling (or a dummy node)."],"tip":"Draw boxes and arrows before writing pointer code; interviewers expect it and it prevents most bugs."},"dummy-node":{"how":["Create dummy = Node(0) with dummy.next = head.","Work with a pointer that starts at dummy, so the head is treated like any other node.","Remove nodes with prev.next = prev.next.next.","Return dummy.next as the new head."],"watch":["Returning head instead of dummy.next breaks when the head itself was removed.","For Nth from the end, move a fast pointer n steps first, then move both until fast reaches the end."],"tip":"Any time the head might change, reach for a dummy node."},"reverse-linked-list":{"how":["Keep prev = None and cur = head.","Save nxt = cur.next, point cur.next = prev.","Move prev = cur, cur = nxt.","When cur is None, prev is the new head."],"watch":["Saving next before changing it is the whole trick.","Recursive reversal uses O(n) stack space.","For reversing between positions m and n, keep the node before m to reconnect."],"tip":"Be able to write the 4-line iterative version from memory; many list problems use it as a step."},"fast-slow-pointers":{"how":["Move slow one step and fast two steps.","When fast reaches the end, slow is at the middle.","If there is a cycle, fast eventually meets slow inside it.","To find where the cycle starts, move one pointer back to head and step both by one; they meet at the start."],"watch":["Check fast and fast.next before moving fast two steps.","For an even-length list, decide which middle you need and adjust the loop condition."],"tip":"Find the Duplicate Number and Happy Number are the same cycle idea on arrays and numbers."},"ll-merge-sort":{"how":["Merge two sorted lists with a dummy node: always attach the smaller head.","Attach whatever is left at the end.","Sort a list: find the middle (fast/slow), cut it, sort each half, merge.","Merge sort is the standard O(n log n) sort for linked lists."],"watch":["Cut the list (slow.next = None) before recursing, or it recurses forever.","Add Two Numbers: keep the carry and add a last node if carry remains."],"tip":"Merge k lists: pairwise merging (divide and conquer) or a heap, both O(N log k)."},"merge-two-sorted-lists":{"how":["Use a dummy node and a tail pointer.","Compare the two heads; attach the smaller one to tail and move that list forward.","When one list ends, attach the other.","Return dummy.next."],"watch":["No new nodes are needed; you are just relinking.","Handle either list being empty from the start."],"tip":"This is the building block for merge sort on lists and merging k lists."},"reverse-k-group":{"how":["Check that k nodes remain; if not, leave the tail as is.","Reverse those k nodes with the usual reverse loop.","Connect the node before the group to the new group head, and the old group head to the next group.","Move on to the next group."],"watch":["Keep a pointer to the node before each group; the dummy node is that pointer for the first group.","Rotate List: connect tail to head to form a ring, then cut at length − k % length."],"tip":"Swap Nodes in Pairs is just k = 2; solve it first to warm up."},"ll-combine":{"how":["Find the middle with fast and slow pointers.","Reverse the second half.","Palindrome: compare the first half with the reversed second half.","Reorder: weave nodes from the two halves alternately."],"watch":["Cut the list at the middle before weaving, or you create a cycle.","Restore the list after a palindrome check if the caller still needs it."],"tip":"Intersection of two lists: walk both, and when one ends switch it to the other list's head; they meet at the intersection."},"ll-random-pointer":{"how":["Simple: a map from each original node to its copy, then set next and random through the map.","O(1) space: insert each copy right after its original.","Set copy.random = original.random.next.","Split the interleaved list back into original and copy."],"watch":["Check random is not None before using random.next.","Restore the original list's next pointers when splitting."],"tip":"Mention the hash map version first, then the interleaving trick as the space optimisation."},"lru-cache":{"how":["A hash map from key to node gives O(1) lookup.","A doubly linked list keeps nodes in order of use: most recent near head, least recent near tail.","get: move the node to the front and return its value.","put: update and move to front; if new and full, remove the node before tail and its key from the map."],"watch":["Use sentinel head and tail nodes so you never check for null.","Store the key inside the node so eviction can delete it from the map."],"tip":"Say why both structures are needed: the map finds a node fast, the list removes and reorders it fast."},"ll-interview":{"how":["Draw the list and pointers before coding.","Pick the tool: dummy node, reverse, fast/slow, or a map.","Handle empty, one node and two nodes.","Dry run your pointer moves on 3 nodes."],"watch":["Losing the rest of the list is the most common bug: save next first.","Cycles created by forgetting to set a tail's next to None."],"tip":"Reverse List, Merge Two Lists, Cycle and LRU Cache are the four you must know by heart."},"stack-queue-basics":{"how":["Stack: last in, first out (push/pop at one end). Queue: first in, first out.","In Python use a list as a stack and collections.deque as a queue.","Queue from two stacks: push to in; when out is empty, move everything from in to out.","Each element moves at most twice, so each operation is O(1) amortised."],"watch":["list.pop(0) is O(n); never use it for a queue.","Move elements from in to out only when out is empty."],"tip":"Remove adjacent duplicates is a stack in disguise: compare with the top, pop on a match."},"stack-matching":{"how":["Push opening brackets; on a closing bracket, the top must be its match.","At the end the stack must be empty.","Reverse Polish notation: push numbers; on an operator pop two, compute, push the result.","Calculator without brackets: keep the last sign; push numbers, apply * and / to the top at once."],"watch":["Check the stack is not empty before popping.","In RPN, the second popped value is the left operand.","Python integer division rounds down; use int(a / b) to truncate toward zero."],"tip":"Decode String: push the current count and text on \"[\", pop and repeat on \"]\"."},"min-stack":{"how":["Push (value, current minimum) pairs.","The minimum is always the second item of the top pair.","Pop removes the pair, which restores the previous minimum.","All operations O(1)."],"watch":["A single min variable breaks when the minimum is popped.","Max Frequency Stack: keep a stack per frequency and the current max frequency."],"tip":"The same \"store extra state per element\" idea gives a max stack or a stack with sums."},"monotonic-stack":{"how":["Keep a stack of indexes whose values are decreasing.","When a bigger value arrives, pop: that bigger value is the next greater element of each popped index.","Push the current index.","Indexes left at the end have no next greater (−1)."],"watch":["Store indexes, not values, to know positions (Daily Temperatures needs the distance).","Circular arrays: loop twice over the indexes (i % n)."],"tip":"Next greater, next smaller, previous greater and previous smaller just change the comparison and the direction."},"largest-rectangle":{"how":["Keep a stack of indexes with increasing heights.","When a shorter bar comes, pop the taller ones: each popped bar's rectangle ends here.","Its left edge is the index under it on the stack (or −1).","Width = i − left − 1; area = height × width."],"watch":["Add a height-0 bar at the end so every bar gets popped.","Maximal rectangle in a 0/1 matrix: build heights row by row and run this on each row."],"tip":"Sum of Subarray Minimums uses the same left/right limits per element."},"stack-simulation":{"how":["Use a stack when the newest item interacts with the next one.","Asteroids: a left-mover collides with right-movers on top of the stack until one side is destroyed.","Simplify Path: split by \"/\", push folder names, pop on \"..\", ignore \".\" and empty parts.","Car Fleet: sort by position, compute arrival times, and count how often a slower time starts a new fleet."],"watch":["Only a right-mover followed by a left-mover collides; check signs before comparing.","Popping \"..\" at the root does nothing."],"tip":"Before coding, say exactly what is on the stack and what it means; the logic follows."},"stack-interview":{"how":["Matching or parsing? Push and match on close.","Next greater or smaller? Monotonic stack.","Newest interacts with next? Simulation stack.","Need minimum or max at all times? Store it with each element."],"watch":["Empty-stack pops are the most common crash; check before popping.","Mixing up indexes and values on the stack."],"tip":"Valid Parentheses, Min Stack, Daily Temperatures and Largest Rectangle cover most stack rounds."},"recursion-basics":{"how":["Write the base case first: the smallest input you can answer directly.","Assume the function works for a smaller input and use it.","Combine the smaller answer into this one.","Draw the recursion tree to see the calls and their cost."],"watch":["A missing or wrong base case means infinite recursion.","Each call uses stack space; very deep recursion can overflow.","Recomputing the same inputs (like Fibonacci) is exponential; memoise it."],"tip":"Pow(x, n) by halving (x^(n/2) squared) is the classic way to show you can make recursion fast."},"subsets":{"how":["For each element, choose to include it or skip it: 2ⁿ subsets.","Recurse with an index and a current path; add the path to the result at every node (or at the end).","Add the element, recurse, then remove it (undo).","With duplicates: sort, and skip an element equal to the previous one at the same depth."],"watch":["Append a copy of the path (path[:]), not the path itself.","Skip duplicates only when i > start, not always."],"tip":"Know both versions: \"pick or skip\" recursion and the \"loop from start\" version; interviewers like seeing both."},"combinations":{"how":["Choose elements in increasing index order so each set appears once.","Recurse with start = i + 1 (each item once) or start = i (reuse allowed).","Stop when the target is reached or the path is full; prune when the sum is too big.","With duplicates: sort and skip equal neighbours at the same depth."],"watch":["Starting each loop at 0 creates the same set in different orders.","Sort first so you can break early when a candidate is too big."],"tip":"Combination Sum I, II and III differ only in reuse, duplicates and a fixed size; show you see that."},"permutations":{"how":["Build the permutation one position at a time.","Try every element not used yet; mark it used, recurse, unmark.","Add the path when it has n elements.","n! permutations, so the time is O(n · n!)."],"watch":["With duplicates: sort, and skip an element equal to the previous one when the previous one is not used.","Copy the path when adding it to the answer."],"tip":"Next Permutation is not backtracking: find the first drop from the right, swap with the next larger, reverse the tail."},"backtracking":{"how":["Choose: place something (a queen, a letter, a digit).","Check it is valid with fast lookups (sets for columns and diagonals).","Recurse to the next position; if it fails, undo the choice and try the next one.","Prune early: stop a path as soon as it cannot lead to an answer."],"watch":["Undo every change you made before trying the next option.","Word Search: mark the cell as visited while on the path, and unmark it after."],"tip":"N-Queens: row index is the depth, and diagonals are r − c and r + c; say this before coding."},"backtracking-strings":{"how":["At each position, try every valid next piece of the string.","Generate Parentheses: add \"(\" while some remain; add \")\" only if it closes an open one.","Palindrome Partitioning: cut off a palindromic prefix and partition the rest.","Restore IP Addresses: take 1–3 digits per part, reject leading zeros and values over 255."],"watch":["Build strings with a list and join, or pass new strings down; don't mutate shared strings by accident.","Prune invalid pieces before recursing, not after."],"tip":"Count the answers (Catalan numbers for parentheses) to show you understand the complexity."},"backtracking-interview":{"how":["What are the choices at each step?","When is a path complete, and when can it be cut off?","What do you add, and what do you undo after the recursive call?","How many answers can there be? That is your complexity."],"watch":["Appending a reference to the path instead of a copy.","Duplicate answers from not sorting and skipping equal choices."],"tip":"Say \"choose, explore, un-choose\" out loud; it structures the whole answer."},"tree-basics":{"how":["A binary tree node has a value and up to two children.","Height is the longest path down; depth is the distance from the root.","Most answers: solve for the left and right subtrees, then combine at the node.","LeetCode gives trees as a level-order list with nulls; build it with a queue."],"watch":["Handle the empty tree (root is None) first.","Height of a single node: be consistent about 0 or 1."],"tip":"Before coding, say what your recursive function returns for one node; that sentence is the whole solution."},"tree-traversals":{"how":["Preorder: node, left, right. Inorder: left, node, right. Postorder: left, right, node.","Recursive versions are three lines each.","Iterative inorder: push lefts onto a stack, pop, visit, then go right.","Inorder of a BST is sorted; postorder is natural when a node needs its children's answers."],"watch":["Iterative postorder is tricky; one trick is a reversed \"node, right, left\" preorder.","Recursion depth equals tree height; a skewed tree can be O(n) deep."],"tip":"Pick the order by what you need first: the node (pre), sorted order (in), or the children (post)."},"level-order":{"how":["Put the root in a queue.","While the queue is not empty, read its size: that is one level.","Pop that many nodes, record them, and push their children.","Each level is now a group you can reverse, average or take the last of."],"watch":["Read the level size before the inner loop; the queue grows while you pop.","Minimum depth: the first leaf you meet in BFS is the answer."],"tip":"Right side view, zigzag and averages are all level order with one change per level."},"tree-dfs-values":{"how":["Write a DFS that returns one value up (like height).","At each node, combine the children's returns.","Track the global answer separately (like the diameter through this node).","Return what the parent needs, which may differ from the answer."],"watch":["Max path sum: ignore negative child sums (use max(0, child)).","Balanced check: return −1 early to signal \"not balanced\" and skip extra work."],"tip":"Say clearly: \"my function returns X; the answer at this node is Y\". Mixing them is the usual bug."},"tree-paths":{"how":["Pass the remaining sum (or the path) down as a parameter.","At a leaf, check if the remaining sum is zero.","For listing paths, add the node before recursing and remove it after (backtracking).","For any downward path (Path Sum III), keep prefix sums in a map, like subarray sum = k."],"watch":["A leaf is a node with no children, not a missing child.","Remove the prefix sum from the map when returning, so it does not leak into other branches."],"tip":"Path Sum III in O(n) with prefix sums is the follow-up that separates candidates."},"tree-views":{"how":["Give each node a column: left child col − 1, right child col + 1.","Walk level by level (BFS) carrying the column.","Top view: the first node seen in each column. Bottom view: the last.","Vertical order: all nodes per column, sorted by row then value."],"watch":["DFS gives the wrong top view because it may reach a deeper node first; use BFS.","Width of a level: number nodes like a heap (2i and 2i + 1) and subtract the first index."],"tip":"Right side view is just the last node of each level; start there before the harder views."},"tree-construct":{"how":["Preorder's first value is the root.","Find it in inorder: values to its left form the left subtree, to its right the right subtree.","Use a map from value to inorder index for O(1) lookups.","Recurse on the left part first, then the right, moving through preorder."],"watch":["With postorder, the root is the last value and you build the right subtree first.","This only works when values are unique."],"tip":"Sorted array to balanced BST: pick the middle as root and recurse on each half."},"bst-operations":{"how":["Every value in the left subtree is smaller and every value in the right is bigger.","Search and insert walk one path down: O(h).","Delete a node with no or one child by replacing it with that child.","With two children, copy the inorder successor (smallest in the right subtree) in, then delete the successor."],"watch":["h is log n only if the tree is balanced; a sorted insert order makes it a list.","Return the (possibly new) subtree root from insert and delete."],"tip":"Mention that real systems use self-balancing trees (red-black, AVL) to keep h = log n."},"validate-bst":{"how":["Pass down an allowed range (low, high) for each node.","The node must be strictly inside it.","Left child gets (low, node.val); right child gets (node.val, high).","Alternatively, an inorder traversal must be strictly increasing."],"watch":["Checking only parent and child misses deeper violations.","Use None or ±∞ for open bounds so extreme values work."],"tip":"Kth smallest: inorder traversal and stop at the k-th node."},"lca":{"how":["In a BST: if both values are smaller, go left; both bigger, go right; otherwise this node is the LCA.","In a binary tree: return the node if it is p or q.","Recurse left and right; if both return something, this node is the LCA.","Otherwise pass up whichever side found something."],"watch":["The binary-tree version assumes both nodes exist; ask if that is guaranteed.","Don't use the BST shortcut on a plain binary tree."],"tip":"Distance between two nodes = depth(p) + depth(q) − 2 × depth(LCA)."},"serialize-tree":{"how":["Preorder with a marker for nulls: \"1,2,#,#,3,4,#,#,5,#,#\".","Deserialize by reading values in the same order with an iterator.","Null marker: return None. Otherwise create the node and build left then right.","A BST can skip null markers: rebuild using value bounds."],"watch":["Without null markers, preorder alone cannot rebuild a general tree.","Use a separator so multi-digit and negative values parse correctly."],"tip":"Find Duplicate Subtrees: serialize each subtree and count the strings in a map."},"tree-parent-map":{"how":["DFS once and store each node's parent in a map.","Now each node has up to three neighbours: left, right and parent.","BFS from the start node with a visited set.","The BFS level is the distance; the last level is the time to burn the whole tree."],"watch":["Without a visited set, you will walk back to the parent forever.","Find the start node by value first if you are given a value."],"tip":"Turning a tree into a graph is the trick; say it out loud and the rest is plain BFS."},"tree-interview":{"how":["Decide: DFS that returns a value, DFS that passes a value down, or BFS by level?","Write what the function returns for one node.","Handle the empty tree.","Test on a skewed tree and a single node."],"watch":["Mixing the returned value with the global answer.","Forgetting that recursion depth = height."],"tip":"Max Depth, Invert, Level Order, Validate BST and LCA cover most tree rounds."},"heap-operations":{"how":["A heap gives the smallest (min-heap) or largest (max-heap) element in O(1).","push and pop are O(log n); building from a list is O(n).","In Python, heapq is a min-heap; push negatives for a max-heap.","Push tuples (priority, item) to order by a priority."],"watch":["heapq has no decrease-key; push a new entry and skip stale ones when popped.","Ties in tuples compare the next item; add a counter if items are not comparable."],"tip":"Reach for a heap when you repeatedly need the smallest or largest of a changing set."},"heap-internals":{"how":["Store the tree in an array: children of i are 2i + 1 and 2i + 2, parent is (i − 1) / 2.","Push: add at the end and sift up while smaller than the parent.","Pop: move the last element to the root and sift down to the smaller child.","Build: sift down every non-leaf from the last one back to the root: O(n)."],"watch":["Sift down must compare with both children and swap with the smaller one.","Building by pushing one at a time is O(n log n); bottom-up is O(n)."],"tip":"Explaining why bottom-up build is O(n) (most nodes are near the bottom and move little) is a strong signal."},"top-k":{"how":["K largest: keep a min-heap of size k.","Push each element; if the heap grows past k, pop the smallest.","The heap ends up holding the k largest; its root is the k-th largest.","O(n log k) time, O(k) space."],"watch":["For k smallest, use a max-heap of size k.","Top K frequent: count first, then heap over (count, value) pairs."],"tip":"Mention alternatives: quickselect (O(n) average) and bucket sort by frequency (O(n))."},"k-way-merge":{"how":["Push the first element of each sorted list into a min-heap with its list index.","Pop the smallest, add it to the output, and push the next element from the same list.","Repeat until the heap is empty.","O(N log k) for N total elements across k lists."],"watch":["Push (value, list index, element index) so ties don't compare nodes.","Kth smallest in a sorted matrix: rows are the k lists."],"tip":"Smallest Range Covering K Lists: the heap gives the min, track the max of the current heads."},"two-heaps":{"how":["Max-heap holds the smaller half; min-heap holds the larger half.","Insert into one, then move the top across to keep every small ≤ every large.","Rebalance so sizes differ by at most one.","Median: top of the bigger heap, or the average of both tops."],"watch":["Python has no max-heap; store negatives in the small half.","Sliding window median needs removal: use lazy deletion with a \"to delete\" count map."],"tip":"IPO uses two heaps differently: projects you can afford vs projects not yet affordable."},"heap-scheduling":{"how":["Sort tasks or meetings by start time.","Keep a min-heap of when each busy resource becomes free.","For each task, free up resources whose end time has passed, then assign one.","The heap size is how many resources are in use."],"watch":["Task Scheduler has a counting formula: max(number of tasks, (maxCount − 1) × (n + 1) + number of tasks with maxCount).","Break ties (same free time) by the rule the problem gives, like the lowest room number."],"tip":"Meeting Rooms II (minimum rooms) is the simplest version: the answer is the largest heap size."},"heap-greedy":{"how":["Keep the best choices so far in a heap.","When a new option arrives or you run out of budget, swap out the worst kept choice.","Furthest Building: ladders go to the biggest climbs; pay bricks for the smallest one in the heap.","Hire K Workers: sort by one key, keep the best k of the other key in a heap."],"watch":["Decide whether you need a min-heap or max-heap of what you might give up.","Reorganize String: never place the same letter twice in a row; hold the last one out for one turn."],"tip":"Explain the exchange argument: \"if a better use of this ladder appears, I can always swap it\"."},"heap-interview":{"how":["Do you need the min or max of a changing set? Heap.","K largest or smallest? Heap of size k.","Merging sorted streams? K-way merge.","Running median? Two heaps."],"watch":["Sorting the whole input when only k items are needed.","Wrong heap direction for a size-k heap."],"tip":"Kth Largest, Top K Frequent, Merge K Lists and Find Median cover most heap rounds."},"graph-basics":{"how":["A graph is nodes plus edges; edges can be directed or undirected, weighted or not.","Adjacency list (node → neighbours) is the default: O(V + E) space.","Adjacency matrix: O(1) edge check but O(V²) space; good for dense or small graphs.","Build it from an edge list. Undirected: add each edge both ways (u→v and v→u). Directed: add it once, u→v, and count indeg[v]++ as you go.","Weighted: store (neighbour, cost) pairs in the list, or the cost in the matrix with infinity for \"no edge\", never 0."],"watch":["Create every node, including ones with no edges, or loops over nodes will miss them.","Grids, word lists and states are graphs even when no edges are given.","In a directed matrix, row u lists where u can go and column v lists who points at v: in-degree is a column count, not a row count."],"tip":"Before any graph code, say how you will store the graph and why."},"dfs":{"how":["Start at a node, mark it visited, then visit each unvisited neighbour recursively.","Iterative version: a stack instead of recursion.","To cover a disconnected graph, start a DFS from every unvisited node; each start is a new component.","O(V + E) time."],"watch":["Mark nodes visited when you first reach them, or cycles loop forever.","Deep graphs can overflow the recursion stack; switch to a stack."],"tip":"Number of Provinces = number of times you had to start a new DFS."},"bfs":{"how":["Push the start node into a queue and mark it visited.","Pop a node, push its unvisited neighbours, marking them visited when pushed.","Process level by level to know the distance.","In an unweighted graph, the first time you reach a node is by a shortest path."],"watch":["Marking visited when popped (not pushed) adds duplicates to the queue.","Keep a parent map if you need to rebuild the path."],"tip":"Word Ladder: words are nodes and one-letter changes are edges; BFS gives the fewest steps."},"flood-fill":{"how":["Treat each cell as a node; neighbours are the 4 (or 8) adjacent cells.","From each unvisited land cell, DFS or BFS marks its whole island.","Count islands = number of new searches; area = cells visited in one search.","Boundary DFS: start from edge cells to mark what is connected to the border."],"watch":["Check bounds before reading a cell.","Marking cells in place changes the input; ask if that is allowed."],"tip":"Surrounded Regions and Pacific Atlantic flip the question: search from the border, not from each cell."},"grid-bfs":{"how":["Put every source cell in the queue at time 0.","BFS level by level; each level is one minute or one step.","Write each cell's distance when you first reach it.","The last level reached is the total time."],"watch":["Count fresh oranges first; if some are never reached, return −1.","Use the matrix itself or a dist matrix to avoid revisiting."],"tip":"Starting from all sources at once is the trick; running BFS from each source separately is much slower."},"cycle-detection":{"how":["Undirected: DFS remembering the parent; reaching a visited node that is not the parent means a cycle.","Directed: three states: unvisited, on the current path, done.","Reaching a node that is on the current path is a back edge: a cycle.","Alternatively, Kahn's topological sort fails to output all nodes when there is a cycle."],"watch":["Parent tracking does not work for directed graphs.","Mark a node \"done\" only after all its neighbours are finished."],"tip":"Course Schedule is cycle detection in a directed graph: say that and the solution follows."},"bipartite":{"how":["Try to colour the graph with two colours so every edge joins different colours.","BFS or DFS from each uncoloured node, giving neighbours the opposite colour.","If a neighbour already has the same colour, it is not bipartite.","A graph is bipartite exactly when it has no odd-length cycle."],"watch":["Start a new colouring for each component.","Possible Bipartition gives dislikes as an edge list; build the graph first."],"tip":"Any \"split into two groups with no conflicts\" problem is a bipartite check."},"topological-sort":{"how":["Only for directed acyclic graphs: order nodes so every edge points forward.","Kahn's algorithm: count in-degrees, queue all nodes with in-degree 0.","Pop a node, add it to the order, decrease its neighbours' in-degrees, queue new zeros.","If fewer than V nodes come out, there is a cycle. DFS version: add a node after its children, then reverse."],"watch":["Edge direction: \"a depends on b\" means b → a.","Shortest path in a DAG: relax edges in topological order, works even with negative weights."],"tip":"Course Schedule II and Alien Dictionary are topological sort; Alien Dictionary also needs you to build the edges from word pairs."},"union-find":{"how":["Each element starts as its own set (parent of itself).","find(x) follows parents to the root; path compression points nodes straight at the root.","union(a, b) links the two roots; union by rank or size keeps trees flat.","Both operations are nearly O(1)."],"watch":["If union returns false, a and b were already connected (that edge makes a cycle).","Count components by starting at n and subtracting one per successful union."],"tip":"Choose DSU over DFS when edges arrive one by one or you need many \"are these connected?\" checks."},"dijkstra":{"how":["Distances start at infinity, source at 0; push (0, source) into a min-heap.","Pop the smallest distance; skip it if it is stale (bigger than the stored distance).","Relax each edge: if dist[u] + w < dist[v], update and push.","O((V + E) log V)."],"watch":["Only for non-negative weights.","Skipping stale heap entries is what keeps it fast.","Maximising a product of probabilities (each ≤ 1) works the same way with a max-heap: the best value only gets worse as the path grows, just like a sum of non-negative costs only grows."],"tip":"Network Delay Time is plain Dijkstra; Path With Minimum Effort changes the sum to a max along the path."},"zero-one-bfs":{"how":["Extra constraints (stops left, max on path) go into the heap state: (cost, node, stops).","Visited must include the extra state, or you prune valid paths.","When edge weights are only 0 or 1, use a deque instead of a heap.","Push 0-weight neighbours to the front and 1-weight ones to the back: O(V + E)."],"watch":["Cheapest Flights within K stops: plain Dijkstra by cost can cut off a cheaper path with fewer stops; track stops.","Allow re-pushing a node if it is reached with fewer stops."],"tip":"Grid problems with \"free move or cost 1 to change\" are 0-1 BFS: say it and skip the heap."},"bellman-ford":{"how":["Set distances to infinity, the source to 0.","Repeat V − 1 times: relax every edge.","One more pass that still improves a distance means a negative cycle.","O(V · E)."],"watch":["For \"at most K stops\", relax K + 1 times using a copy of the previous round's distances.","It is slow on big graphs; use Dijkstra when weights are non-negative."],"tip":"Mention it whenever negative weights or a limit on the number of edges appear."},"floyd-warshall":{"how":["dist[i][j] starts as the edge weight (0 on the diagonal, ∞ if no edge).","For each middle node k, for each i, j: dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]).","After all k, dist has every pair's shortest path.","O(V³), fine for a few hundred nodes."],"watch":["The k loop must be the outermost.","A negative value on the diagonal means a negative cycle."],"tip":"City With the Smallest Number of Neighbours and reachability queries are the usual uses."},"kruskal":{"how":["Sort all edges by weight.","Take each edge in order; add it if its ends are in different sets (union-find).","Skip edges that would form a cycle.","Stop after V − 1 edges."],"watch":["Sorting the edges is the O(E log E) part; union-find with path compression keeps the cycle checks almost free.","If fewer than V − 1 edges get added, the graph is disconnected."],"tip":"Pick Kruskal when you already have an edge list; Prim when you have adjacency lists or a dense graph."},"prim":{"how":["Start from any node; push its edges into a min-heap.","Pop the cheapest edge to a node not yet in the tree; add the node.","Push that node's edges.","Repeat until every node is in the tree."],"watch":["Skip popped edges that lead to nodes already in the tree.","Min Cost to Connect All Points: the graph is complete, so an O(V²) array version beats a heap."],"tip":"Prim and Kruskal give the same total cost; explain when you would choose each."},"bidirectional-bfs":{"how":["When the graph is not given, nodes are states you build (a lock code, a word, a board).","Generate neighbours from a state on the fly.","Bidirectional BFS: search from the start and the target together.","Always expand the smaller frontier; stop when they meet."],"watch":["Represent states as hashable values (strings or tuples) for the visited set.","Dead ends must be blocked before searching."],"tip":"Bidirectional BFS cuts the search from b^d to about 2·b^(d/2) states; say this when the branching is large."},"graph-dp":{"how":["Bitmask BFS: the state is (node, set of visited nodes as bits).","All nodes visited when the mask equals (1 << n) − 1.","DP on a DAG: memoised DFS computes each node once (longest path, count of paths).","A grid where moves only go uphill is a DAG."],"watch":["Bitmask states are n · 2ⁿ, so n must be small (≤ 12–15).","Evaluate Division is a weighted DFS: multiply ratios along the path."],"tip":"Longest Increasing Path in a Matrix: memoised DFS, no visited set needed because there are no cycles."},"bridges":{"how":["DFS giving each node a discovery time disc and a low value.","low = the earliest discovery time reachable from the subtree using one back edge.","Edge u–v is a bridge if low[v] > disc[u].","u is an articulation point if low[v] ≥ disc[u] for some child (the root needs two or more children)."],"watch":["Skip the edge back to the parent when updating low.","Use iterative DFS for very large graphs."],"tip":"Critical Connections in a Network is exactly bridges; this is an SDE3-level topic."},"scc":{"how":["Groups where every node can reach every other node.","Kosaraju: DFS once to record finish order.","Reverse every edge.","DFS again in reverse finish order; each tree found is one group."],"watch":["The second pass must use the reversed graph.","Tarjan's algorithm does it in one pass with low-link values."],"tip":"Condensing each group into one node turns any directed graph into a DAG: useful for dependency problems. Tarjan's algorithm finds the same components in one DFS using low-links; Kosaraju's two passes are easier to get right in an interview."},"eulerian-path":{"how":["A path that uses every edge exactly once.","Directed graph: every node has in = out, except at most one start (out = in + 1) and one end.","Hierholzer: walk edges until stuck, then add the node to the answer while backtracking.","Reverse the answer at the end."],"watch":["Reconstruct Itinerary wants the smallest order: keep each node's edges sorted (or in a heap).","Start from the correct start node when one exists."],"tip":"Rare in interviews below SDE3; Reconstruct Itinerary is the one to know."},"graph-pick-algorithm":{"how":["Find the hidden graph: grid, words, states, dependencies, or friends.","Ask: directed? weighted? negative weights? edges arriving over time? all pairs?","Unweighted shortest path: BFS. Weights 0/1: 0-1 BFS. Non-negative: Dijkstra. Negative: Bellman-Ford. All pairs: Floyd-Warshall.","Dependencies: topological sort. Connectivity: DFS or union-find. Cheapest way to connect all: MST."],"watch":["Using DFS for shortest paths in an unweighted graph gives wrong answers; use BFS.","Using Dijkstra with negative edges."],"tip":"Say the questions and the chosen algorithm out loud before coding; it shows structured thinking."},"graph-top-problems":{"how":["Number of Islands: DFS/BFS on a grid.","Course Schedule: topological sort / cycle detection.","Rotting Oranges: multi-source BFS.","Network Delay Time: Dijkstra. Accounts Merge: union-find."],"watch":["Don't forget disconnected parts of the graph.","Mark visited at the right moment."],"tip":"Name the pattern in the first minute; then the code is a template."},"graph-mock-interview":{"how":["Clarify: input size, directed or not, weights, can it be disconnected?","State the brute force, then the graph model and algorithm.","Code the template, then the problem-specific part.","Test on a tiny graph, a disconnected graph and a cycle."],"watch":["Running out of time on building the graph; practise turning inputs into adjacency lists quickly.","Not stating complexity in V and E."],"tip":"Interviewers follow up with \"what if the graph doesn't fit in memory?\" or \"what if edges change?\"; have a sentence ready."},"greedy-basics":{"how":["Greedy takes the best-looking choice now and never undoes it.","It is right only if you can argue that swapping an optimal answer's choice for yours never makes it worse (exchange argument).","Test the idea on small cases, including tricky ones, before coding.","If a counter-example exists, switch to DP."],"watch":["Coins {1, 3, 4} for 6: greedy gives 4 + 1 + 1 but 3 + 3 is better.","Greedy usually needs a sort first; the sort key is the real decision."],"tip":"When you propose greedy, give the one-line reason it is safe; that is what interviewers check."},"greedy-choice":{"how":["Jump Game: track the furthest index reachable; fail if you pass it.","Jump Game II: BFS by levels, each level is one jump.","Gas Station: if total gas ≥ total cost, a start exists; reset the start whenever the tank goes negative.","Partition Labels: record each letter's last index; cut when the current index reaches the furthest last index."],"watch":["Jump Game II counts jumps only when you reach the end of the current level.","Gas Station needs the total check, or the reset start may be wrong."],"tip":"These are all one pass with one or two variables; write them cleanly and explain the invariant."},"greedy-sorting":{"how":["Sort so the natural choice comes first.","Assign Cookies: smallest cookie that satisfies the least greedy child.","Two City Scheduling: sort by (cost A − cost B); first half to A.","Candy: one pass left to right, one right to left, take the max."],"watch":["The sort key is the whole solution; explain why it is the right key.","Hand of Straights: sort and greedily start runs from the smallest card."],"tip":"If you can't justify the sort key, try a small counter-example before committing."},"interval-scheduling":{"how":["Sort intervals by end time.","Take an interval if it starts after the last taken one ends.","This keeps the most non-overlapping intervals.","Removals needed = total − kept."],"watch":["Sorting by start time gives wrong answers; end time leaves the most room.","Decide whether touching intervals ([1,2] and [2,3]) overlap; problems differ."],"tip":"Minimum arrows to burst balloons is the same: count how many groups of overlapping intervals you need."},"merge-intervals":{"how":["Sort by start.","If the next interval starts before the current one ends, extend the end.","Otherwise close the current interval and start a new one.","Insert Interval: add the ones before, merge the overlapping ones, add the ones after (O(n), no sort)."],"watch":["Extend with max(end, next end); the next interval may be fully inside.","Interval intersections: two pointers, advance the one that ends first."],"tip":"Meeting rooms needed is a different question: use a heap of end times or a sweep line."},"sweep-line":{"how":["Turn each interval into two events: +1 at start, −1 at end.","Sort events by time (ends before starts at the same time, if touching does not overlap).","Sweep, keeping a running count.","The maximum count is the peak overlap."],"watch":["Tie order at equal times changes the answer; follow the problem's definition.","With small time ranges, a difference array avoids sorting."],"tip":"Skyline adds a heap of active heights to the sweep; know the idea even if you don't code it."},"greedy-stack":{"how":["Build the answer left to right in a stack.","Pop an earlier choice when a better one arrives and you can still afford to drop it.","Remove K Digits: pop bigger digits while k > 0 to make the number smallest.","Remove Duplicate Letters: pop a bigger letter if it appears again later."],"watch":["Strip leading zeros, and return \"0\" if nothing is left.","If k is still > 0 at the end, drop digits from the end."],"tip":"This is a monotonic stack with a budget; say that link to show you see the pattern."},"greedy-interview":{"how":["Can a local best choice be undone later? If not, greedy may work.","Find the sort key or the running quantity (furthest reach, tank, last index).","Check a counter-example before coding.","Otherwise, DP."],"watch":["Confidently coding a greedy that fails on a small case.","Forgetting to sort."],"tip":"Jump Game, Merge Intervals, Non-overlapping Intervals and Gas Station are the usual picks."},"memoization":{"how":["Write the plain recursion: state, choices, base case.","Notice the same arguments are computed again and again.","Cache each result (lru_cache or a dict keyed by the state).","Time = number of states × work per state."],"watch":["The cache key must include every argument that changes the answer.","Deep recursion can hit the stack limit; switch to a table if so."],"tip":"Writing recursion first, then adding the cache, is a perfectly good interview path; say that is your plan."},"tabulation":{"how":["Make a table dp indexed by the state.","Fill the base cases.","Fill the rest in an order where each cell's dependencies are already filled.","Read the answer from the final cell."],"watch":["Getting the fill order wrong reads cells that are not ready yet.","If each step uses only the last one or two rows, keep just those (space optimisation)."],"tip":"House Robber in O(1) space (two variables) is the classic \"now optimise space\" follow-up."},"dp-1d":{"how":["dp[i] depends on a few earlier values (dp[i − 1], dp[i − 2]).","Write the transition in words first: \"rob this house or skip it\".","House Robber II: houses in a circle, so solve without the first house and without the last, take the max.","Decode Ways: one-digit and two-digit decodes add up."],"watch":["Decode Ways: \"0\" alone cannot be decoded; \"10\" and \"20\" can.","Delete and Earn turns into House Robber over values, not indexes."],"tip":"Most 1D problems reduce to Climbing Stairs or House Robber; say which one it is."},"grid-dp":{"how":["dp[r][c] = best way to reach (r, c).","It comes from the cell above and the cell to the left.","Fill row by row; the first row and column are base cases.","One row of memory is enough."],"watch":["Obstacles set dp to 0 for that cell, including on the first row and column.","Maximal Square: dp = 1 + min(top, left, top-left)."],"tip":"Triangle is easiest bottom-up: each cell takes the smaller of the two below it."},"knapsack-01":{"how":["Each item: take it or skip it.","dp[i][w] = best value using the first i items with capacity w.","dp[i][w] = max(dp[i − 1][w], value + dp[i − 1][w − weight]).","With one array, loop capacity downwards so each item is used once."],"watch":["Looping capacity upwards in the 1D version reuses items (that is unbounded knapsack).","Partition Equal Subset Sum: target is half the total; odd total means impossible."],"tip":"Target Sum turns into subset sum: (total + target) / 2 must be reachable."},"unbounded-knapsack":{"how":["Items can be reused.","Loop capacity upwards so dp[w − weight] may already include this item.","Min coins: dp[a] = min(dp[a], dp[a − coin] + 1).","Number of ways: dp[a] += dp[a − coin]."],"watch":["Combinations (Coin Change II): loop coins outside, amounts inside.","Permutations (Combination Sum IV): loop amounts outside, coins inside."],"tip":"That loop-order difference is a favourite interview question; explain it with a 2-coin example."},"lcs":{"how":["dp[i][j] = answer for the first i characters of A and the first j of B.","If the characters match, extend dp[i − 1][j − 1].","Otherwise take the best of dropping one character from either string.","Edit distance: 1 + min(insert, delete, replace) when they differ."],"watch":["Row 0 and column 0 are the empty-string base cases; set them first.","Distinct Subsequences counts ways, so it adds instead of taking a max."],"tip":"Draw the 2D table for \"abc\" vs \"ac\"; it makes the transitions easy to explain."},"palindrome-dp":{"how":["dp[i][j] = answer for the substring from i to j.","If s[i] == s[j], use dp[i + 1][j − 1] + 2; otherwise max of dropping either end.","Fill by increasing length so smaller ranges are ready.","Longest palindromic subsequence = LCS of s and reversed s."],"watch":["Loop i from the end so dp[i + 1] is filled before dp[i].","Minimum insertions to make a palindrome = n − longest palindromic subsequence."],"tip":"For palindromic substrings (contiguous), expand around centers is simpler than DP."},"lis":{"how":["O(n²): dp[i] = 1 + max dp[j] for j < i with a[j] < a[i].","O(n log n): keep tails, where tails[k] is the smallest ending of an increasing run of length k + 1.","For each x, binary search its position in tails and replace (or append).","The length of tails is the answer."],"watch":["tails is not the actual sequence; rebuild with parent pointers if you need it.","Russian Doll: sort by width ascending, height descending, then LIS on heights."],"tip":"Explain the O(n²) version first, then offer O(n log n); interviewers often ask for both."},"partition-dp":{"how":["dp[i] = can the first i characters (or elements) be split well?","Try every last piece s[j..i]; use dp[j] if the piece is valid.","Word Break: valid piece = in the dictionary.","Palindrome Partitioning II: minimum cuts, with a precomputed palindrome table."],"watch":["Put the dictionary in a set for O(1) lookups.","Limit the piece length to the longest word to save time."],"tip":"Partition Array for Maximum Sum: the last piece is at most k long; try each length."},"state-machine-dp":{"how":["Name the states you can be in each day: holding a stock, not holding, cooling down.","Write how each state can be reached from yesterday's states.","Keep one variable per state and update them daily.","With k transactions, add k as part of the state."],"watch":["Update with yesterday's values; save them before overwriting.","The fee is paid once per transaction (on buy or on sell, not both)."],"tip":"One template solves all six stock problems; showing that is a strong signal."},"interval-dp":{"how":["dp[i][j] = best answer for the range i..j.","Try every split point k inside the range.","Fill by range length, shortest first.","Usually O(n³)."],"watch":["Burst Balloons: choose the LAST balloon to burst in the range, not the first.","Pad the array with 1s at both ends."],"tip":"Matrix chain multiplication is the textbook version; Burst Balloons is the interview version."},"tree-dp":{"how":["DFS returns a small tuple from each subtree, like (best if taken, best if skipped).","Combine the children's tuples at the parent.","House Robber III: take = node + children skipped; skip = best of each child.","The answer is at the root."],"watch":["Returning only one number loses the information the parent needs.","Binary Tree Cameras uses three states: covered, has camera, not covered."],"tip":"Say exactly what the tuple means before coding; that is most of the solution."},"bitmask-dp":{"how":["Represent a subset of n items as an n-bit number.","dp[mask] = best answer using exactly the items in mask.","Transition by adding one more item not in mask.","O(2ⁿ · n), only for n up to about 20."],"watch":["Check membership with mask & (1 << i).","Partition to K Equal Subsets: fill buckets one at a time, tracking the current bucket sum."],"tip":"If n ≤ 20 and you need to choose subsets, think bitmask DP."},"dp-spot":{"how":["\"Number of ways\", \"minimum/maximum\", or \"is it possible\" plus choices that affect later choices.","Greedy fails on a small counter-example.","Write the state in words: \"dp[i] is the best answer for the first i items\".","Then the transition, base case and answer cell."],"watch":["Jumping to code before naming the state.","States that miss information (like \"last item taken\") give wrong answers."],"tip":"In the interview, go recursion → memo → table; each step is a working solution you can stop at."},"dp-interview":{"how":["Name the state, the transition and the base case for each problem.","Start with memoised recursion; convert to a table if asked.","Give the complexity as states × work per state.","Optimise space if only the previous row is used."],"watch":["Off-by-one between \"first i items\" and \"index i\".","Forgetting impossible states (use infinity or −1)."],"tip":"Climbing Stairs, Coin Change, LIS, LCS and Word Break cover most DP rounds."},"string-basics":{"how":["Strings are immutable: every change makes a new string.","Build strings with a list and \"\".join (StringBuilder in Java).","Characters are numbers: ord(c) − ord(\"a\") gives 0..25.","split, strip and slicing cover most cleaning tasks."],"watch":["s += c in a loop is O(n²).","Compare strings with ==, not \"is\"."],"tip":"Reverse Words: split on whitespace, reverse the list, join with one space."},"char-counting":{"how":["Count characters in a 26-int array or a Counter.","Two strings are anagrams when their counts match.","First unique character: count first, then scan for the first count of 1.","Group anagrams by a key: the sorted string or the tuple of counts."],"watch":["Unicode input needs a dict, not a 26-int array.","Sorting each word is O(k log k); counting is O(k)."],"tip":"Mention the trade-off between the sorted-key and count-key versions of Group Anagrams."},"expand-center":{"how":["Every palindrome has a center: a character (odd length) or a gap (even length).","For each of the 2n − 1 centers, expand outwards while both ends match.","Track the longest, or count every expansion step.","O(n²) time, O(1) space."],"watch":["Don't forget the even centers.","Valid Palindrome II: on the first mismatch, try skipping either character once."],"tip":"Expand around center is simpler than DP for substrings; Manacher (O(n)) is rarely expected."},"string-parsing":{"how":["Walk the string once with an index.","Handle each case in order: spaces, sign, digits, the rest.","Use a stack for nested formats like \"3[a2[c]]\".","Compression: count runs of the same character."],"watch":["atoi: clamp to the 32-bit range when overflowing.","Compare Version Numbers: missing parts count as 0."],"tip":"Ask about edge cases first (empty, signs, overflow); interviewers grade these questions on edge cases."},"trie":{"how":["Each node has children (map or 26 array) and an end-of-word flag.","Insert: walk or create nodes for each character, mark the end.","Search: walk; fail on a missing child; check the end flag. startsWith: just walk.","O(length of the word) per operation."],"watch":["search and startsWith differ only in the end-flag check.","Wildcards (\".\"): DFS into every child at that position."],"tip":"Word Search II: build a trie of the words and DFS the board once, instead of searching per word."},"kmp":{"how":["Build the LPS array: lps[i] = length of the longest proper prefix of the pattern ending at i that is also a suffix.","Scan the text; on a match advance both.","On a mismatch, jump the pattern index back to lps[j − 1] instead of restarting.","O(n + m) total."],"watch":["Building LPS is the hard part; practise it on \"aabaaab\".","Most interviews accept the built-in find; ask first."],"tip":"Shortest Palindrome and Repeated Substring Pattern use the LPS array directly."},"rabin-karp":{"how":["Hash the pattern and the first window of the text.","Roll the hash: remove the leaving character, add the entering one, in O(1).","When hashes match, compare the strings to rule out a collision.","Average O(n + m)."],"watch":["Use a large modulus (and sometimes two hashes) to keep collisions rare.","Keep values non-negative after subtraction with (x % mod + mod) % mod."],"tip":"Longest Duplicate Substring = binary search on length + rolling hash."},"string-interview":{"how":["Counting? Array or map. Contiguous substring? Sliding window.","Palindromes? Two pointers or expand around center.","Nested format? Stack. Prefixes? Trie.","Ask about character set and case sensitivity first."],"watch":["O(n²) string building.","Off-by-one when slicing."],"tip":"Valid Anagram, Longest Substring Without Repeating, Longest Palindromic Substring and Group Anagrams are the usual picks."},"design-ds-approach":{"how":["List every operation and the time it must take.","Pick a structure for each operation; combine two when one isn't fast enough for all.","HashMap from scratch: array of buckets, hash the key to a bucket, chain collisions in a list.","Talk through the trade-offs, then code."],"watch":["Jumping into code before agreeing on the operations and costs.","Forgetting to keep the two structures in sync on every operation."],"tip":"Common pairs: map + list (random access), map + linked list (order), map + heap (priority)."},"randomized-set":{"how":["A list holds the values so a random index gives a random value.","A map stores each value's index in the list.","Insert: append and record the index.","Remove: move the last value into the removed slot, update its index, pop the end."],"watch":["Update the moved value's index in the map before popping.","With duplicates, map each value to a set of indexes."],"tip":"Explain why removing from the middle of a list is O(n) and how the swap makes it O(1)."},"lfu-cache":{"how":["Map key → (value, frequency).","Map frequency → keys in order of use (an ordered set).","Keep the current minimum frequency.","On access, move the key to frequency + 1; on a full insert, evict the oldest key at the minimum frequency."],"watch":["Reset the minimum frequency to 1 on every new insert.","When the min-frequency bucket empties on an access, increase the minimum."],"tip":"Do LRU first; LFU is the follow-up that adds frequency buckets on top."},"time-map":{"how":["For each key, keep (timestamp, value) pairs in time order.","set appends (timestamps arrive in increasing order in the classic problem).","get(key, t) binary searches for the latest timestamp ≤ t.","Snapshot Array: per index, store (snap id, value) only when it changes."],"watch":["Return \"\" when no timestamp ≤ t exists.","If timestamps can arrive out of order, use a sorted structure (TreeMap)."],"tip":"Mention real uses: config versions, document history and time-series lookups."},"hit-counter":{"how":["Keep timestamps in a queue.","Before answering, drop timestamps older than the window.","The queue size is the number of events in the window.","Each timestamp is added and removed once: O(1) amortised."],"watch":["With huge traffic, bucket counts per second instead of storing every timestamp.","Clock values must be non-decreasing for this to work."],"tip":"This is the sliding-window-log rate limiter; mention the token bucket as the memory-light alternative."},"design-twitter":{"how":["Store each user's tweets newest first, with a global time counter.","Follow and unfollow with a set per user.","News feed: k-way merge of the followed users' tweet lists with a max-heap on time.","Stop after 10 tweets."],"watch":["A user always sees their own tweets.","Merging every tweet and sorting is far slower than stopping at 10."],"tip":"Discuss fan-out on write vs fan-out on read; it links this problem to system design."},"design-iterators":{"how":["Keep only enough state to produce next().","Peeking Iterator: cache the next item.","Flatten Nested List: a stack of iterators (or reversed lists).","BST Iterator: a stack of the left path gives inorder in O(h) memory."],"watch":["hasNext() must not consume an item.","Empty nested lists must be skipped inside hasNext()."],"tip":"Saying \"amortised O(1) per next, O(h) memory\" for the BST iterator is the expected answer."},"bit-basics":{"how":["& (and), | (or), ^ (xor), ~ (not), << and >> (shifts).","Check bit i: x >> i & 1. Set: x | 1 << i. Clear: x & ~(1 << i).","x & (x − 1) removes the lowest set bit; x & −x keeps only the lowest set bit.","Power of two: x > 0 and x & (x − 1) == 0."],"watch":["Python integers are unbounded; mask with & 0xFFFFFFFF to mimic 32-bit behaviour.","Operator precedence: wrap bit operations in brackets."],"tip":"Counting Bits in O(n): bits[i] = bits[i >> 1] + (i & 1)."},"xor-tricks":{"how":["x ^ x = 0 and x ^ 0 = x, and order doesn't matter.","XOR all numbers: pairs cancel, the single one remains.","Missing number: XOR all indexes and all values.","Two singles: XOR everything, split numbers by any set bit of the result, XOR each group."],"watch":["Single Number II (others appear 3 times) needs bit counts mod 3, not plain XOR.","Use x & −x to get one set bit for splitting."],"tip":"O(1) space is the reason interviewers ask; the hash-set version is the easy fallback."},"bitmask-subsets":{"how":["Every number from 0 to 2ⁿ − 1 is a subset of n items.","Bit i set means item i is in the subset.","Loop over masks and check bits to build each subset.","Use masks of letters (26 bits) to check \"no repeated characters\" in O(1)."],"watch":["2ⁿ grows fast; keep n ≤ about 20.","Combine two letter masks only if mask1 & mask2 == 0."],"tip":"Subsets by bitmask is a nice alternative to backtracking; mention both."},"gcd":{"how":["gcd(a, b) = gcd(b, a mod b), until b is 0.","It runs in O(log min(a, b)).","lcm(a, b) = a / gcd(a, b) × b.","GCD of strings: if s + t != t + s there is none; otherwise the prefix of length gcd(len(s), len(t))."],"watch":["Divide before multiplying in lcm to avoid overflow.","gcd(0, x) = x."],"tip":"Python has math.gcd; still be able to write Euclid's three lines."},"sieve":{"how":["Mark every number from 2 to n as possibly prime.","For each prime p, cross out multiples starting at p · p.","Stop when p · p > n.","O(n log log n) time, O(n) space."],"watch":["Start crossing at p², not 2p: smaller multiples were already crossed.","Count Primes asks for primes less than n, not ≤ n."],"tip":"Use the sieve when you need many primes; for one number, trial division up to √n is enough."},"fast-power":{"how":["x^n = (x^(n/2))² when n is even, and x · x^(n − 1) when odd.","Iterative: while n > 0, if n is odd multiply the result by x; square x; halve n.","O(log n) multiplications.","Take everything mod 10⁹ + 7 when asked."],"watch":["Negative n: compute for −n and take the reciprocal.","Apply the modulus after every multiplication, not only at the end."],"tip":"Count Good Numbers is 5^even × 4^odd with fast power under a modulus."},"fenwick-tree":{"how":["An array where each index stores the sum of a range ending there, sized by its lowest set bit.","Update: add to i, then i += i & −i until past n.","Prefix sum: add tree[i], then i −= i & −i until 0.","Range sum = prefix(r) − prefix(l − 1); both O(log n)."],"watch":["It is 1-indexed; shift your indexes.","It handles sums (and other invertible operations), not min/max range queries."],"tip":"Count of Smaller Numbers After Self: Fenwick tree over value ranks, walking from the right."},"segment-tree":{"how":["A tree where each node stores the answer (sum, min, max) for a range.","Build bottom-up in O(n).","Query: combine the nodes that exactly cover [l, r] in O(log n).","Point update: change a leaf and recompute its ancestors."],"watch":["Allocate 4n for the array version.","Range updates need lazy propagation, which adds complexity."],"tip":"Use a Fenwick tree for sums and a segment tree when you need min/max or range updates."},"sparse-table":{"how":["Precompute st[k][i] = answer for the range of length 2^k starting at i.","Build: st[k][i] = combine(st[k − 1][i], st[k − 1][i + 2^(k − 1)]).","Query min/max of [l, r]: take the two overlapping blocks of size 2^k that cover it.","O(n log n) build, O(1) query."],"watch":["Only for static arrays (no updates).","O(1) queries work for idempotent operations (min, max, gcd), not sums."],"tip":"Mention it when there are many range-min queries on an array that never changes."},"clone-graph":{"how":["Keep a map from each original node to its copy.","BFS or DFS the original graph.","Create a copy the first time you see a node.","Wire each copy's neighbours to the copies of the original neighbours."],"watch":["Without the map, cycles cause infinite copying.","Return the copy of the starting node, not the original."],"tip":"Copy List with Random Pointer is the same idea on a list."},"digit-dp":{"how":["Count numbers up to N with some digit property.","Process digits from the most significant, with a \"tight\" flag (still equal to N's prefix).","State: position, tight, and whatever the property needs (sum so far, last digit, leading zeros).","Memoise on the state."],"watch":["When tight, the next digit can go up to N's digit; otherwise up to 9.","Handle leading zeros separately if they affect the property."],"tip":"Answer for a range [L, R] = count(R) − count(L − 1)."},"radix-sort":{"how":["Sort numbers digit by digit, from the least significant digit.","Each pass uses a stable counting sort on that digit.","After the last digit, the array is sorted.","O(d · (n + base)) for d digits."],"watch":["Each pass must be stable or earlier passes are undone.","Negative numbers need a separate step."],"tip":"Maximum Gap uses buckets (pigeonhole) to find the answer in O(n) without fully sorting."},"meet-in-middle":{"how":["Split the items into two halves.","Enumerate every subset sum of each half (2^(n/2) each).","Sort one list and binary search (or two-pointer) for the best partner of each sum in the other.","O(2^(n/2) · n) instead of O(2ⁿ)."],"watch":["It only helps when n is around 30–40; smaller n can use plain bitmasks.","Memory is 2^(n/2) per half."],"tip":"Closest Subsequence Sum is the textbook use: say \"n is 40, so 2⁴⁰ is too much, but 2²⁰ per half is fine\"."},"token-bucket":{"how":["A bucket holds up to capacity tokens and refills at a fixed rate.","Each request takes one token; with no tokens left, it is rejected.","Refill lazily: when a request arrives, add the tokens earned since the last request.","Allows short bursts up to the bucket size, then a steady rate."],"watch":["Cap tokens at capacity when refilling.","Use a lock or atomic update when many threads share the bucket."],"tip":"It is the most common answer in system design: simple, memory-light and burst-friendly."},"leaky-bucket":{"how":["Requests join a queue (the bucket) of fixed size.","They leave at a constant rate, one every interval.","If the queue is full, new requests are rejected.","Output is perfectly smooth; bursts wait instead of passing through."],"watch":["Queued requests add latency.","Pick the queue size: too big hides overload, too small rejects normal bursts."],"tip":"Use it when the downstream system needs a steady rate (like a payment API with a fixed limit)."},"fixed-window":{"how":["Count requests per window (for example per minute) for each user.","Allow the request if the count is under the limit.","Reset the count when a new window starts.","One counter per user: very cheap."],"watch":["Bursts at the edge: up to twice the limit can pass around a window boundary.","In a distributed setup, use an atomic increment with an expiry (Redis INCR + EXPIRE)."],"tip":"Mention the boundary problem yourself; it leads naturally to the sliding window versions."},"sliding-window-log":{"how":["Store a timestamp for every request per user.","On a new request, drop timestamps older than the window.","Allow it if fewer than the limit remain.","Exact for any window."],"watch":["Memory grows with the limit: up to N timestamps per user.","A sorted set (Redis ZSET) is the usual storage."],"tip":"Use it when the limit must be exact (login attempts, OTP sends)."},"sliding-window-counter":{"how":["Keep counts for the current and previous fixed windows.","Estimate = current count + previous count × (share of the previous window still inside the sliding window).","Allow if the estimate is under the limit.","Two counters per user, close to exact."],"watch":["It is an approximation; it assumes requests in the previous window were evenly spread.","Store window start times with the counts."],"tip":"This is what many real APIs use: nearly as accurate as the log, nearly as cheap as fixed windows."}};
  T.forEach((t) => { t.links = LINKS[t.key] || []; t.notes = NOTES[t.key] || null; });
  const VIZS = {
    'graph-basics': [['graphTerms', 'Terminology'], ['graphRep', 'Representation'], ['graphRepDir', 'Directed'], ['graphRepW', 'Weighted']],
    bfs: [['bfs', 'BFS'], ['bfsPath', 'Shortest path + rebuild it']],
    dfs: [['dfs', 'Recursive (call stack)'], ['dfsIter', 'Iterative (explicit stack)']],
    'flood-fill': [['gridIslands', 'Islands with DFS'], ['gridIslandsBfs', 'Islands with BFS'], ['gridBoundary', 'Boundary DFS']],
    'grid-bfs': [['gridMulti', 'Multi-source BFS'], ['gridPath', 'Shortest path in a grid']],
    'cycle-detection': [['cycleUnd', 'Undirected'], ['cycle', 'Directed']],
    'topological-sort': [['topo', "Kahn's (BFS)"], ['topoDfs', 'DFS'], ['dagPath', 'Shortest path in a DAG']],
    'zero-one-bfs': [['kStops', 'Modified Dijkstra (K stops)'], ['zeroOne', '0-1 BFS']],
    'floyd-warshall': [['floyd', 'Floyd-Warshall']],
    'bidirectional-bfs': [['biBfs', 'Bidirectional BFS'], ['wordLadder', 'State-space BFS']],
    'graph-dp': [['bitmaskBfs', 'Bitmask BFS']],
    bridges: [['bridges', 'Bridges'], ['artPoints', 'Articulation points']],
    scc: [['kosaraju', 'Kosaraju']],
    'eulerian-path': [['euler', 'Hierholzer']],
    memoization: [['memoPlain', 'Plain recursion'], ['memoTree', 'With memo']],
    tabulation: [['tabRob', 'Tabulation'], ['tabRobO1', 'Space optimised']],
    'dp-1d': [['minCostStairs', 'Min Cost Climbing Stairs']],
    'grid-dp': [['gridDp', 'Minimum Path Sum']],
    'knapsack-01': [['knap01', '0/1 Knapsack']],
    'unbounded-knapsack': [['coinWays', 'Coin Change II']],
    lcs: [['lcsDp', 'LCS'], ['editDp', 'Edit distance']],
    'palindrome-dp': [['lpsDp', 'Longest palindromic subsequence']],
    lis: [['lisN2', 'O(n²) DP'], ['lisTails', 'O(n log n) tails']],
    'partition-dp': [['wordBreak', 'Word Break']],
    'state-machine-dp': [['stockCool', 'Stocks with cooldown']],
    'interval-dp': [['mcm', 'Matrix chain']],
    'tree-dp': [['treeRob', 'House Robber III']],
    'bitmask-dp': [['bitAssign', 'Assignment over masks']],
    hashing: [['freqMap', 'Frequency map'], ['twoSum', 'Two Sum']],
    'prefix-sum': [['prefix', 'Prefix sums'], ['prefixK', 'Subarray sum = k']],
    'prefix-suffix': [['productExcept', 'Product except self'], ['rainWater', 'Trapping rain water']],
    'difference-array': [['diffArray', 'Flight bookings']],
    'cyclic-sort': [['cyclicSort', 'Cyclic sort']],
    'index-marking': [['indexMark', 'Mark by flipping signs']],
    'boyer-moore': [['boyerMoore', 'Majority (n/2)'], ['boyerMoore3', 'Two candidates (n/3)']],
    'modified-binary-search': [['rotMin', 'Rotated minimum'], ['searchRot', 'Search rotated'], ['peakBs', 'Peak'], ['singleBs', 'Single element']],
    'binary-search-answer': [['bsAnswer', 'Ship within D days']],
    'sorted-matrix-search': [['matrixStair', 'Search the matrix'], ['countNeg', 'Count negatives']],
    'median-two-sorted': [['medianTwo', 'Partition search']],
    'two-pointers-same-direction': [['removeDups', 'Remove duplicates'], ['moveZeroes', 'Move zeroes']],
    'k-sum': [['threeSum', '3Sum']],
    'trapping-rain-water': [['trapTwo', 'Two pointers']],
    'sliding-window-shortest': [['shortestWin', 'Minimum size subarray']],
    'sliding-window-at-most-k': [['atMostK', 'Exactly K = atMost(K) − atMost(K − 1)']],
    'anagram-window': [['anagramWin', 'Find all anagrams']],
    'monotonic-deque': [['dequeMax', 'Sliding window maximum']],
    'll-basics': [['llBasics', 'Traverse, insert, delete']],
    'dummy-node': [['dummyRemove', 'Remove elements']],
    'reverse-linked-list': [['reverseLL', 'Reverse']],
    'fast-slow-pointers': [['llMiddle', 'Middle'], ['llCycle', 'Cycle start']],
    'll-merge-sort': [['mergeLL', 'Merge two sorted lists']],
    'reverse-k-group': [['kGroup', 'Groups of 2']],
    'll-combine': [['reorderLL', 'Reorder list']],
    'll-random-pointer': [['copyRandom', 'Interleave copies']],
    'lru-cache': [['lruCache', 'get / put']],
    'stack-queue-basics': [['stackBasics', 'Stack'], ['queueTwoStacks', 'Queue from two stacks']],
    'stack-matching': [['parenMatch', 'Valid brackets'], ['rpnEval', 'Postfix evaluation']],
    'min-stack': [['minStack', 'Min stack']],
    'largest-rectangle': [['histogram', 'Largest rectangle']],
    'stack-simulation': [['asteroids', 'Asteroid collision']],
    'tree-basics': [['treeBasics', 'Terms + recursion']],
    'tree-traversals': [['preorder', 'Preorder'], ['inorder', 'Inorder'], ['postorder', 'Postorder']],
    'level-order': [['levelOrder', 'Level order']],
    'tree-dfs-values': [['treeHeight', 'Height + balanced'], ['diameter', 'Diameter']],
    'tree-paths': [['pathSum', 'Path sum']],
    'tree-views': [['verticalOrder', 'Vertical order + views']],
    'tree-construct': [['buildTree', 'Preorder + inorder']],
    'bst-operations': [['bstInsert', 'Insert + search'], ['bstDelete', 'Delete']],
    'validate-bst': [['validateBst', 'Validate'], ['kthSmallest', 'Kth smallest']],
    lca: [['lcaBst', 'In a BST'], ['lcaTree', 'In any tree']],
    'serialize-tree': [['serialize', 'Serialize + rebuild']],
    'tree-parent-map': [['parentMap', 'Distance K']],
    'heap-operations': [['heapPQ', 'Priority queue']],
    'heap-internals': [['siftUp', 'Push (sift up)'], ['siftDown', 'Pop (sift down)'], ['buildHeap', 'Build heap']],
    'top-k': [['topK', 'Top K frequent']],
    'k-way-merge': [['kWay', 'Merge k lists']],
    'two-heaps': [['twoHeaps', 'Running median']],
    'heap-scheduling': [['meetingRooms', 'Meeting rooms']],
    'heap-greedy': [['ropes', 'Connect ropes']],
    'recursion-basics': [['recDigits', 'Sum of digits']],
    subsets: [['subsetsTree', 'Pick or skip tree']],
    combinations: [['combSum', 'Combination sum']],
    permutations: [['permTree', 'Permutation tree']],
    backtracking: [['nQueens', 'N-Queens']],
    'backtracking-strings': [['genParens', 'Generate parentheses']],
    'greedy-basics': [['greedyCoins', 'When greedy fails']],
    'greedy-choice': [['jumpGame', 'Jump game'], ['gasStation', 'Gas station']],
    'greedy-sorting': [['cookies', 'Assign cookies']],
    'interval-scheduling': [['intervalSched', 'Non-overlapping intervals']],
    'merge-intervals': [['mergeIntervals', 'Merge + free slots']],
    'sweep-line': [['sweepLine', 'Most people alive']],
    'greedy-stack': [['removeKDigits', 'Remove K digits']],
    'string-basics': [['stringBasics', 'Codes + building']],
    'char-counting': [['anagramCount', 'Valid anagram']],
    'expand-center': [['expandCenter', 'Expand around center']],
    'string-parsing': [['decodeString', 'Decode string']],
    trie: [['trieBuild', 'Insert + prefix']],
    kmp: [['kmpLps', 'Build LPS table'], ['kmpMatch', 'Match']],
    'rabin-karp': [['rabinKarp', 'Rolling hash']],
    'big-o': [['bigO', 'How work grows']],
    'spiral-traversal': [['spiral', 'Spiral order']],
    'rotate-matrix': [['rotateMatrix', 'Transpose + reverse']],
    'bit-basics': [['bitBasics', 'Operators + count bits']],
    'xor-tricks': [['xorSingle', 'Single number']],
    'bitmask-subsets': [['bitSubsets', 'Masks as subsets']],
    gcd: [['gcd', 'Euclid']],
    sieve: [['sieve', 'Primes up to 30']],
    'fast-power': [['fastPow', 'Square and multiply']],
    'fenwick-tree': [['fenwick', 'Query + update']],
    'segment-tree': [['segTree', 'Range sum query']],
    'clone-graph': [['cloneGraph', 'BFS + map']],
    'radix-sort': [['radixSort', 'Digit by digit']],
    'randomized-set': [['randomizedSet', 'Swap with last']],
    'time-map': [['timeMap', 'Binary search on time']],
    'hit-counter': [['hitCounter', 'Queue of hits']],
  };
  const WEIGHTED = ['kruskal', 'prim', 'dijkstra', 'bellman'];
  const ARR2_VIZ = ['radixSort', 'randomizedSet', 'timeMap', 'hitCounter', 'recDigits', 'combSum', 'genParens', 'greedyCoins', 'jumpGame', 'cookies', 'sweepLine', 'removeKDigits', 'stringBasics', 'expandCenter', 'decodeString', 'kmpMatch', 'rabinKarp', 'heapPQ', 'topK', 'kWay', 'twoHeaps', 'meetingRooms', 'ropes', 'removeDups', 'moveZeroes', 'threeSum', 'trapTwo', 'shortestWin', 'atMostK', 'anagramWin', 'dequeMax', 'stackBasics', 'queueTwoStacks', 'parenMatch', 'rpnEval', 'minStack', 'histogram', 'asteroids', 'freqMap', 'twoSum', 'cyclicSort', 'indexMark', 'boyerMoore', 'boyerMoore3', 'rotMin', 'searchRot', 'peakBs', 'singleBs', 'matrixStair', 'countNeg', 'medianTwo'];
  const DP_VIZ = ['bigO', 'bitBasics', 'xorSingle', 'bitSubsets', 'gcd', 'fastPow', 'fenwick', 'gasStation', 'intervalSched', 'mergeIntervals', 'anagramCount', 'kmpLps', 'prefixK', 'productExcept', 'rainWater', 'diffArray', 'bsAnswer', 'tabRob', 'tabRobO1', 'minCostStairs', 'gridDp', 'knap01', 'coinWays', 'lcsDp', 'editDp', 'lpsDp', 'lisN2', 'lisTails', 'wordBreak', 'stockCool', 'mcm', 'bitAssign'];
  const GRID_VIZ = ['spiral', 'rotateMatrix', 'sieve', 'nQueens', 'gridIslands', 'gridIslandsBfs', 'gridBoundary', 'gridMulti', 'gridPath', 'zeroOne'];
  // the original bar-chart animations take a random array; everything else draws its own fixed example
  const BAR_VIZ = ['bubble', 'selection', 'insertion', 'mergeSort', 'quick', 'heap', 'counting', 'merge', 'partition', 'dutch', 'gap', 'linear', 'binary', 'lowerBound', 'twoPointers', 'windowFixed', 'windowVar', 'prefix', 'kadane', 'monoStack'];
  T.forEach((t) => { if (VIZS[t.key]) { t.vizs = VIZS[t.key]; t.viz = t.vizs[0][0]; t.graph = !BAR_VIZ.includes(t.viz); t.weighted = WEIGHTED.includes(t.viz); } });
  // Chapters that have a YouTube playlist follow its order (topics not listed keep their place after these)
  const PLAYLIST_ORDER = {"Graphs": ["graph-basics", "bfs", "dfs", "flood-fill", "grid-bfs", "cycle-detection", "bipartite", "topological-sort", "union-find", "dijkstra", "zero-one-bfs", "bellman-ford", "floyd-warshall", "kruskal", "prim", "bidirectional-bfs", "graph-dp", "bridges", "scc", "eulerian-path", "graph-pick-algorithm", "graph-top-problems", "graph-mock-interview"], "Linked lists": ["ll-basics", "dummy-node", "reverse-linked-list", "fast-slow-pointers", "ll-merge-sort", "merge-two-sorted-lists", "reverse-k-group", "ll-combine", "ll-random-pointer", "lru-cache", "ll-interview"], "Two pointers": ["two-pointers", "two-pointers-same-direction", "k-sum", "merge-algorithm", "merge-without-extra-space", "partition", "sort-012", "trapping-rain-water", "two-pointers-interview"], "Sliding window": ["sliding-window-fixed", "sliding-window-variable", "sliding-window-shortest", "sliding-window-at-most-k", "anagram-window", "monotonic-deque", "sliding-window-interview"], "Heaps": ["heap-operations", "heap-internals", "top-k", "k-way-merge", "two-heaps", "heap-scheduling", "heap-greedy", "heap-interview"], "Trees": ["tree-basics", "tree-traversals", "level-order", "tree-dfs-values", "tree-paths", "tree-views", "tree-construct", "bst-operations", "validate-bst", "lca", "serialize-tree", "tree-parent-map", "tree-interview"], "Greedy": ["greedy-basics", "greedy-choice", "greedy-sorting", "interval-scheduling", "merge-intervals", "sweep-line", "greedy-stack", "greedy-interview"], "Strings": ["string-basics", "char-counting", "expand-center", "string-parsing", "trie", "kmp", "rabin-karp", "string-interview"], "Dynamic programming": ["memoization", "tabulation", "dp-1d", "grid-dp", "knapsack-01", "unbounded-knapsack", "lcs", "palindrome-dp", "lis", "partition-dp", "state-machine-dp", "interval-dp", "tree-dp", "bitmask-dp", "dp-spot", "dp-interview"], "Getting started": ["big-o", "python-dsa"], "Building blocks": ["hashing", "prefix-sum", "kadane", "prefix-suffix", "difference-array", "cyclic-sort", "index-marking", "boyer-moore", "spiral-traversal", "rotate-matrix", "arrays-interview"], "Searching": ["linear-search", "binary-search", "lower-upper-bound", "modified-binary-search", "binary-search-answer", "sorted-matrix-search", "median-two-sorted", "binary-search-interview"], "Stacks & queues": ["stack-queue-basics", "stack-matching", "min-stack", "monotonic-stack", "largest-rectangle", "stack-simulation", "stack-interview"], "Recursion & backtracking": ["recursion-basics", "subsets", "combinations", "permutations", "backtracking", "backtracking-strings", "backtracking-interview"], "Design": ["design-ds-approach", "randomized-set", "lfu-cache", "time-map", "hit-counter", "design-twitter", "design-iterators"], "Bit manipulation": ["bit-basics", "xor-tricks", "bitmask-subsets"], "Math": ["gcd", "sieve", "fast-power"]};
  for (const [cat, keys] of Object.entries(PLAYLIST_ORDER)) {
    const at = T.findIndex((t) => t.cat === cat); if (at < 0) continue;
    const rank = (t) => { const i = keys.indexOf(t.key); return i < 0 ? 1e9 : i; };
    const mine = T.filter((t) => t.cat === cat).sort((a, b) => rank(a) - rank(b)), rest = T.filter((t) => t.cat !== cat);
    rest.splice(Math.min(at, rest.length), 0, ...mine); T.splice(0, T.length, ...rest);
  }

  window.YTBDSA = { list: T, cats: ['Getting started', 'Sorting', 'Searching', 'Building blocks', 'Two pointers', 'Sliding window', 'Matrix', 'Linked lists', 'Stacks & queues', 'Recursion & backtracking', 'Trees', 'Heaps', 'Graphs', 'Greedy', 'Dynamic programming', 'Strings', 'Design', 'Bit manipulation', 'Math', 'Advanced', 'Rate limiters'], viz: V, player, WEIGHTED, GRID_VIZ, DP_VIZ, ARR2_VIZ, BAR_VIZ, get: (k) => T.find((t) => t.key === k) };
})();
