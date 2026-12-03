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
      code: 'https://github.com/ShubhiJain67/YouTube/blob/master/Sorting/HeapSort.java',
      intent: 'Build a max-heap, then repeatedly swap the root (the largest) to the end and fix the heap for the rest.',
      when: 'You need O(n log n) worst case with O(1) extra space. Heaps also power priority queues and top-K problems.',
      cx: O('O(n log n)', 'O(n log n)', 'O(n log n)', 'O(1)', false, true),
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
    { key: 'merge-algorithm', name: 'Merge Algorithm', cat: 'Building blocks', viz: 'merge', videos: { hi: '1esTEh7ZN74', en: 'UbDFG7IDWAY' },
      code: 'https://github.com/ShubhiJain67/YouTube/blob/master/Algorithms/Merge.java',
      intent: 'Combine two sorted arrays into one sorted array by repeatedly taking the smaller front element.',
      when: 'The heart of merge sort, and of problems like merging sorted lists, intervals or log files.',
      cx: O('O(n + m)', 'O(n + m)', 'O(n + m)', 'O(n + m)', true, false),
      practice: { title: 'Merge three sorted arrays', ask: 'Merge {1, 4, 7}, {2, 5, 8} and {3, 6, 9} into one sorted array in a single pass with three pointers.', expect: ['[1, 2, 3, 4, 5, 6, 7, 8, 9]'] } },
    { key: 'partition', name: 'Partition Algorithm', cat: 'Building blocks', viz: 'partition', videos: { hi: 'lRv4MTkBx6A', en: 'e8X8jYxZxSw' },
      code: 'https://github.com/ShubhiJain67/YouTube/blob/master/Algorithms/Partition.java',
      intent: 'Rearrange around a pivot so everything smaller sits on its left and everything larger on its right, in one pass.',
      when: 'The heart of quick sort and quickselect, and of "move all X to one side" problems.',
      cx: O('O(n)', 'O(n)', 'O(n)', 'O(1)', false, true),
      practice: { title: 'Negatives to the left', ask: 'Rearrange {3, -1, 4, -5, 9, -2} in place so every negative number comes before every positive one, in one pass.', expect: ['first 3 are negative: true'] } },

    /* ---------- Problems ---------- */
    { key: 'sort-012', name: "Dutch National Flag (3-way Partition)", cat: 'Building blocks', viz: 'dutch', videos: { en: 'd50nGwy_WCc' },
      code: 'https://github.com/ShubhiJain67/YouTube/blob/master/GeeksForGeeks/SortArrayOf0s1s2s.java',
      intent: 'Sort an array of only 0s, 1s and 2s in one pass with three pointers (the Dutch national flag algorithm).',
      when: 'Any three-way split: low / middle / high, or partitioning around a pivot that appears many times.',
      cx: O('O(n)', 'O(n)', 'O(n)', 'O(1)', false, true),
      practice: { title: 'Evens before odds', ask: 'Rearrange {12, 7, 4, 9, 10, 3} in place so all even numbers come first, using two pointers in one pass.', expect: ['evens then odds: true'] } },
    { key: 'merge-without-extra-space', name: 'Merge Without Extra Space', cat: 'Problems', viz: 'gap', videos: { en: 'HjoA15ocpT4' },
      code: 'https://github.com/ShubhiJain67/YouTube/blob/master/GeeksForGeeks/MergeWithoutExtraSpace.java',
      intent: 'Merge two sorted arrays in place so the first holds the smallest values, using the shrinking-gap method.',
      when: 'Memory is tight and you must merge without a third array.',
      cx: O('O((n+m) log(n+m))', 'O((n+m) log(n+m))', 'O((n+m) log(n+m))', 'O(1)', false, true),
      practice: { title: 'Merge in place', ask: 'Given a = {1, 4, 7, 8, 10} and b = {2, 3, 9}, rearrange without a third array so a holds the 5 smallest and b the rest, both sorted.', expect: ['a: [1, 2, 3, 4, 7]', 'b: [8, 9, 10]'] } },
    { key: 'merge-two-sorted-lists', name: 'Merge Two Sorted Lists', cat: 'Problems', viz: 'merge', videos: { en: 'g05Kn8FxVGc' },
      code: 'https://github.com/ShubhiJain67/LeetCode/blob/master/Easy/251_MergeTwoSortedLists.java',
      intent: 'Splice two sorted linked lists into one by always linking the smaller head next (LeetCode 21).',
      when: 'Linked-list merging, and the building block of merge K sorted lists.',
      cx: O('O(n + m)', 'O(n + m)', 'O(n + m)', 'O(1)', true, true),
      practice: { title: 'Merge K sorted lists', ask: 'Merge the lists [1, 4, 5], [1, 3, 4] and [2, 6] into one sorted list. Try a min-heap of the current heads.', expect: ['[1, 1, 2, 3, 4, 4, 5, 6]'] } },

    /* ---------- Graphs: follows the Graph DSA playlist order (videos coming soon). Final order is set by GRAPH_ORDER below. ---------- */
    { key: 'bfs', name: "BFS & Shortest Path (Unweighted)", cat: 'Graphs', viz: 'bfs', graph: true, weighted: false, videos: {}, code: null,
      intent: "Explore level by level from a start node using a queue. In an unweighted graph it finds the fewest hops to every node.",
      when: "Shortest path when every edge costs the same: grids, word ladders, \u201cminimum moves\u201d, rotting oranges, multi-source spread.",
      cx: { time: 'O(V + E)', space: 'O(V)', graph: 'Any, unweighted' }, java: "import java.util.*;\n\n// Breadth-first search: visit nodes level by level from a start node.\n// Also gives the shortest number of edges (hops) to every node in an unweighted graph.\nclass Main {\n    static List<List<Integer>> graph(int n, int[][] edges) {\n        List<List<Integer>> adj = new ArrayList<>();\n        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());\n        for (int[] e : edges) { adj.get(e[0]).add(e[1]); adj.get(e[1]).add(e[0]); } // undirected\n        return adj;\n    }\n\n    static int[] bfs(List<List<Integer>> adj, int start) {\n        int[] dist = new int[adj.size()];\n        Arrays.fill(dist, -1);                 // -1 = not visited yet\n        Deque<Integer> queue = new ArrayDeque<>();\n        dist[start] = 0;\n        queue.add(start);\n        while (!queue.isEmpty()) {\n            int u = queue.poll();\n            System.out.print((char) ('A' + u) + \" \");\n            for (int v : adj.get(u)) {\n                if (dist[v] == -1) {           // mark when queued, not when popped\n                    dist[v] = dist[u] + 1;\n                    queue.add(v);\n                }\n            }\n        }\n        System.out.println();\n        return dist;\n    }\n\n    public static void main(String[] args) {\n        // A=0 B=1 C=2 D=3 E=4 F=5 G=6\n        int[][] edges = {{0,1},{0,2},{1,2},{1,3},{2,4},{3,4},{3,5},{4,5},{5,6}};\n        System.out.print(\"Visit order: \");\n        int[] dist = bfs(graph(7, edges), 0);\n        System.out.println(\"Hops from A: \" + Arrays.toString(dist));\n    }\n}\n",
      practice: { title: "Count connected components", ask: "Given n = 7 and edges 0-1, 1-2, 3-4, count how many separate groups of nodes there are using BFS (start a new BFS from every unvisited node).", expect: ["components: 4"] } },
    { key: 'dfs', name: "DFS (Depth-First Search)", cat: 'Graphs', viz: 'dfs', graph: true, weighted: false, videos: {}, code: null,
      intent: "Go as deep as possible along one path, then backtrack. Recursion or an explicit stack does the bookkeeping.",
      when: "Exploring every path or region: islands, flood fill, cycle checks, topological order, connected components, backtracking.",
      cx: { time: 'O(V + E)', space: 'O(V)', graph: 'Any' }, java: "import java.util.*;\n\n// Depth-first search: go as deep as possible along one path, then backtrack.\n// Shown both recursively and with an explicit stack.\nclass Main {\n    static List<List<Integer>> adj = new ArrayList<>();\n    static boolean[] seen;\n\n    static void dfs(int u) {\n        seen[u] = true;\n        System.out.print((char) ('A' + u) + \" \");\n        for (int v : adj.get(u)) if (!seen[v]) dfs(v);\n    }\n\n    static void dfsIterative(int start) {\n        boolean[] visited = new boolean[adj.size()];\n        Deque<Integer> stack = new ArrayDeque<>();\n        stack.push(start);\n        while (!stack.isEmpty()) {\n            int u = stack.pop();\n            if (visited[u]) continue;\n            visited[u] = true;\n            System.out.print((char) ('A' + u) + \" \");\n            List<Integer> next = adj.get(u);\n            for (int i = next.size() - 1; i >= 0; i--) if (!visited[next.get(i)]) stack.push(next.get(i)); // keep the same order as recursion\n        }\n    }\n\n    public static void main(String[] args) {\n        int n = 7; // A..G\n        int[][] edges = {{0,1},{0,2},{1,2},{1,3},{2,4},{3,4},{3,5},{4,5},{5,6}};\n        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());\n        for (int[] e : edges) { adj.get(e[0]).add(e[1]); adj.get(e[1]).add(e[0]); }\n        seen = new boolean[n];\n        System.out.print(\"Recursive: \");\n        dfs(0);\n        System.out.print(\"\\nIterative: \");\n        dfsIterative(0);\n        System.out.println();\n    }\n}\n",
      practice: { title: "Does a path exist?", ask: "n = 6, edges 0-1, 0-2, 3-5, 5-4, 4-3. Use DFS to check whether you can reach 5 from 0, and 2 from 0.", expect: ["0 -> 5: false", "0 -> 2: true"] } },
    { key: 'topological-sort', name: "Topological Sort (DFS & Kahn's)", cat: 'Graphs', viz: 'topo', graph: true, weighted: false, videos: {}, code: null,
      intent: "Order the nodes of a directed acyclic graph so every edge points forward. Repeatedly take a node with no incoming edges.",
      when: "Ordering with prerequisites: course schedules, build steps, task pipelines. If not every node comes out, there is a cycle. Relaxing edges in this order also gives shortest paths in a DAG, even with negative weights.",
      cx: { time: 'O(V + E)', space: 'O(V)', graph: 'Directed, acyclic' }, java: "import java.util.*;\n\n// Topological sort (Kahn's algorithm): repeatedly take a node with no incoming edges.\n// Works only on a directed acyclic graph; if not every node comes out, there is a cycle.\nclass Main {\n    static List<Integer> topoSort(int n, int[][] edges) {\n        List<List<Integer>> adj = new ArrayList<>();\n        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());\n        int[] indegree = new int[n];\n        for (int[] e : edges) { adj.get(e[0]).add(e[1]); indegree[e[1]]++; }\n\n        Deque<Integer> queue = new ArrayDeque<>();\n        for (int i = 0; i < n; i++) if (indegree[i] == 0) queue.add(i);\n\n        List<Integer> order = new ArrayList<>();\n        while (!queue.isEmpty()) {\n            int u = queue.poll();\n            order.add(u);\n            for (int v : adj.get(u)) if (--indegree[v] == 0) queue.add(v);\n        }\n        return order.size() == n ? order : null; // null = the graph has a cycle\n    }\n\n    public static void main(String[] args) {\n        // A->B, A->C, B->D, C->D, C->E, D->F, E->F, F->G\n        int[][] edges = {{0,1},{0,2},{1,3},{2,3},{2,4},{3,5},{4,5},{5,6}};\n        StringBuilder sb = new StringBuilder(\"Order: \");\n        for (int u : topoSort(7, edges)) sb.append((char) ('A' + u)).append(' ');\n        System.out.println(sb.toString().trim());\n        int[][] withCycle = {{0,1},{1,2},{2,0}};\n        System.out.println(\"With a cycle: \" + topoSort(3, withCycle));\n    }\n}\n",
      practice: { title: "Course Schedule II", ask: "4 courses; to take 1 you need 0, for 2 you need 0, for 3 you need 1 and 2. Print one valid order to take all courses.", expect: ["[0, 1, 2, 3]"] } },
    { key: 'cycle-detection', name: "Cycle Detection (Undirected & Directed)", cat: 'Graphs', viz: 'cycle', graph: true, weighted: false, videos: {}, code: null,
      intent: "Undirected: DFS and remember the parent; reaching a visited node that is not your parent is a cycle. Directed: parent tracking fails, so use three colours: white (new), gray (on the current path), black (finished). Meeting a gray node again is a back edge, which means a cycle.",
      when: "Deadlock and dependency checks, \u201ccan all courses be finished\u201d, validating that a graph is a DAG.",
      cx: { time: 'O(V + E)', space: 'O(V)', graph: 'Directed' }, java: "import java.util.*;\n\n// Cycle detection in a directed graph with DFS and three colours:\n// WHITE = not visited, GRAY = on the current DFS path, BLACK = finished.\n// Reaching a GRAY node again means we found a back edge, so there is a cycle.\nclass Main {\n    static final int WHITE = 0, GRAY = 1, BLACK = 2;\n    static List<List<Integer>> adj = new ArrayList<>();\n    static int[] color;\n\n    static boolean dfs(int u) {\n        color[u] = GRAY;\n        for (int v : adj.get(u)) {\n            if (color[v] == GRAY) {\n                System.out.println(\"Back edge \" + (char) ('A' + u) + \" -> \" + (char) ('A' + v));\n                return true;\n            }\n            if (color[v] == WHITE && dfs(v)) return true;\n        }\n        color[u] = BLACK;\n        return false;\n    }\n\n    static boolean hasCycle(int n, int[][] edges) {\n        adj = new ArrayList<>();\n        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());\n        for (int[] e : edges) adj.get(e[0]).add(e[1]);\n        color = new int[n];\n        for (int i = 0; i < n; i++) if (color[i] == WHITE && dfs(i)) return true;\n        return false;\n    }\n\n    public static void main(String[] args) {\n        int[][] dag = {{0,1},{0,2},{1,3},{2,3},{2,4},{3,5},{4,5},{5,6}};\n        System.out.println(\"DAG has cycle: \" + hasCycle(7, dag));\n        int[][] withBackEdge = {{0,1},{0,2},{1,3},{2,3},{2,4},{3,5},{4,5},{5,6},{6,3}}; // G -> D\n        System.out.println(\"With G -> D has cycle: \" + hasCycle(7, withBackEdge));\n    }\n}\n",
      practice: { title: "Can you finish all courses?", ask: "2 courses. Case 1: course 1 needs course 0. Case 2: course 1 needs 0 and course 0 needs 1. Print whether each is possible.", expect: ["case 1: true", "case 2: false"] } },
    { key: 'union-find', name: "Union-Find (DSU)", cat: 'Graphs', viz: 'dsu', graph: true, weighted: false, videos: {}, code: null,
      intent: "Keep disjoint sets with a parent array. find() returns a set\u2019s root; union() joins two roots. Path compression and union by rank make both nearly O(1).",
      when: "Dynamic connectivity: number of provinces, redundant connection, accounts merge, and the cycle check inside Kruskal\u2019s.",
      cx: { time: '≈ O(1) per operation', space: 'O(V)', graph: 'Undirected' }, java: "import java.util.*;\n\n// Union-Find (Disjoint Set Union) with path compression and union by rank.\n// find() and union() are almost O(1) each. Used for connected components and cycle checks.\nclass Main {\n    static class DSU {\n        int[] parent, rank;\n        DSU(int n) {\n            parent = new int[n];\n            rank = new int[n];\n            for (int i = 0; i < n; i++) parent[i] = i;\n        }\n        int find(int x) {\n            if (parent[x] != x) parent[x] = find(parent[x]); // path compression\n            return parent[x];\n        }\n        boolean union(int a, int b) {\n            int ra = find(a), rb = find(b);\n            if (ra == rb) return false;                      // already connected\n            if (rank[ra] < rank[rb]) { int t = ra; ra = rb; rb = t; }\n            parent[rb] = ra;                                 // attach the shorter tree under the taller one\n            if (rank[ra] == rank[rb]) rank[ra]++;\n            return true;\n        }\n    }\n\n    public static void main(String[] args) {\n        int n = 7; // A..G\n        int[][] edges = {{0,1},{0,2},{1,2},{1,3},{2,4},{3,4},{3,5},{4,5},{5,6}};\n        DSU dsu = new DSU(n);\n        int components = n;\n        for (int[] e : edges) {\n            if (dsu.union(e[0], e[1])) components--;\n            else System.out.println(\"Edge \" + (char) ('A' + e[0]) + \"-\" + (char) ('A' + e[1]) + \" closes a cycle\");\n        }\n        System.out.println(\"Components: \" + components);\n        System.out.println(\"A and G connected: \" + (dsu.find(0) == dsu.find(6)));\n    }\n}\n",
      practice: { title: "Number of Provinces", ask: "Cities as a matrix: [[1,1,0],[1,1,0],[0,0,1]] where 1 means directly connected. Count the provinces (connected groups) with Union-Find.", expect: ["provinces: 2"] } },
    { key: 'kruskal', name: "Kruskal's MST", cat: 'Graphs', viz: 'kruskal', graph: true, weighted: true, videos: {}, code: null,
      intent: "Build a minimum spanning tree by taking edges from cheapest to costliest, skipping any edge whose ends are already connected (checked with Union-Find).",
      when: "Cheapest way to connect everything: networks, cables, clustering. Natural when you already have an edge list.",
      cx: { time: 'O(E log E)', space: 'O(V)', graph: 'Undirected, weighted' }, java: "import java.util.*;\n\n// Kruskal's minimum spanning tree: sort edges by weight and add each one\n// unless it would join two nodes that are already connected (checked with Union-Find).\nclass Main {\n    static int[] parent;\n    static int find(int x) { return parent[x] == x ? x : (parent[x] = find(parent[x])); }\n\n    public static void main(String[] args) {\n        int n = 7; // A..G\n        int[][] edges = { // {u, v, weight}\n            {0,1,4},{0,2,2},{1,2,1},{1,3,5},{2,4,8},{3,4,2},{3,5,6},{4,5,3},{5,6,1}\n        };\n        Arrays.sort(edges, Comparator.comparingInt(e -> e[2]));\n        parent = new int[n];\n        for (int i = 0; i < n; i++) parent[i] = i;\n\n        int total = 0, used = 0;\n        for (int[] e : edges) {\n            int ru = find(e[0]), rv = find(e[1]);\n            if (ru == rv) continue;            // would make a cycle\n            parent[ru] = rv;\n            total += e[2];\n            System.out.println(\"Take \" + (char) ('A' + e[0]) + \"-\" + (char) ('A' + e[1]) + \" (\" + e[2] + \")\");\n            if (++used == n - 1) break;        // a tree on n nodes has n-1 edges\n        }\n        System.out.println(\"MST weight: \" + total);\n    }\n}\n",
      practice: { title: "Min cost to connect all points", ask: "Points (0,0), (2,2), (3,10), (5,2), (7,0). The cost between two points is their Manhattan distance. Find the minimum total cost to connect all points.", expect: ["20"] } },
    { key: 'prim', name: "Prim's MST", cat: 'Graphs', viz: 'prim', graph: true, weighted: true, videos: {}, code: null,
      intent: "Grow one tree from a start node, always adding the cheapest edge that reaches a node not yet in the tree. A priority queue picks that edge.",
      when: "Minimum spanning tree on dense graphs or adjacency lists. Same answer as Kruskal\u2019s, built outward from one node.",
      cx: { time: 'O(E log V)', space: 'O(V + E)', graph: 'Undirected, weighted' }, java: "import java.util.*;\n\n// Prim's minimum spanning tree: grow one tree from a start node,\n// always adding the cheapest edge that reaches a node not in the tree yet.\nclass Main {\n    public static void main(String[] args) {\n        int n = 7; // A..G\n        int[][] edges = {{0,1,4},{0,2,2},{1,2,1},{1,3,5},{2,4,8},{3,4,2},{3,5,6},{4,5,3},{5,6,1}};\n        List<List<int[]>> adj = new ArrayList<>();\n        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());\n        for (int[] e : edges) { adj.get(e[0]).add(new int[]{e[1], e[2]}); adj.get(e[1]).add(new int[]{e[0], e[2]}); }\n\n        boolean[] inTree = new boolean[n];\n        PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[1])); // {node, weight, from}\n        pq.add(new int[]{0, 0, -1});\n        int total = 0;\n        while (!pq.isEmpty()) {\n            int[] cur = pq.poll();\n            int u = cur[0];\n            if (inTree[u]) continue;           // a cheaper edge already reached u\n            inTree[u] = true;\n            total += cur[1];\n            if (cur[2] >= 0) System.out.println(\"Take \" + (char) ('A' + cur[2]) + \"-\" + (char) ('A' + u) + \" (\" + cur[1] + \")\");\n            for (int[] e : adj.get(u)) if (!inTree[e[0]]) pq.add(new int[]{e[0], e[1], u});\n        }\n        System.out.println(\"MST weight: \" + total);\n    }\n}\n",
      practice: { title: "Min cost to connect all points (Prim)", ask: "Points (3,12), (-2,5), (-4,1), Manhattan distance as cost. Solve it with Prim\u2019s this time.", expect: ["18"] } },
    { key: 'dijkstra', name: "Dijkstra's Shortest Path", cat: 'Graphs', viz: 'dijkstra', graph: true, weighted: true, videos: {}, code: null,
      intent: "Shortest distances from one source when weights are not negative. Always settle the closest unsettled node, then relax its edges.",
      when: "Maps and routing, network delay, cheapest path problems with non-negative costs.",
      cx: { time: 'O((V + E) log V)', space: 'O(V)', graph: 'Weighted, no negative edges' }, java: "import java.util.*;\n\n// Dijkstra's shortest paths from one source, for non-negative edge weights.\n// Always settle the closest unsettled node next, then relax its edges.\nclass Main {\n    public static void main(String[] args) {\n        int n = 7; // A..G\n        int[][] edges = {{0,1,4},{0,2,2},{1,2,1},{1,3,5},{2,4,8},{3,4,2},{3,5,6},{4,5,3},{5,6,1}};\n        List<List<int[]>> adj = new ArrayList<>();\n        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());\n        for (int[] e : edges) { adj.get(e[0]).add(new int[]{e[1], e[2]}); adj.get(e[1]).add(new int[]{e[0], e[2]}); }\n\n        int[] dist = new int[n];\n        Arrays.fill(dist, Integer.MAX_VALUE);\n        dist[0] = 0;\n        PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[1])); // {node, distance}\n        pq.add(new int[]{0, 0});\n        while (!pq.isEmpty()) {\n            int[] cur = pq.poll();\n            int u = cur[0];\n            if (cur[1] > dist[u]) continue;    // stale entry, u was settled with a shorter distance\n            for (int[] e : adj.get(u)) {\n                int v = e[0], nd = dist[u] + e[1];\n                if (nd < dist[v]) { dist[v] = nd; pq.add(new int[]{v, nd}); }\n            }\n        }\n        for (int i = 0; i < n; i++) System.out.println(\"A -> \" + (char) ('A' + i) + \": \" + dist[i]);\n    }\n}\n",
      practice: { title: "Network Delay Time", ask: "n = 4, directed edges with times 2\u21921 (1), 2\u21923 (1), 3\u21924 (1). A signal starts at node 2. How long until every node gets it?", expect: ["2"] } },
    { key: 'bellman-ford', name: "Bellman-Ford", cat: 'Graphs', viz: 'bellman', graph: true, weighted: true, videos: {}, code: null,
      intent: "Relax every edge V \u2212 1 times. Slower than Dijkstra but works with negative weights, and one extra pass that still improves something proves a negative cycle.",
      when: "Graphs with negative edges, detecting negative cycles (arbitrage), and \u201cat most K stops\u201d style limits.",
      cx: { time: 'O(V · E)', space: 'O(V)', graph: 'Directed, weights may be negative' }, java: "import java.util.*;\n\n// Bellman-Ford shortest paths: relax every edge V-1 times.\n// Slower than Dijkstra but handles negative weights, and a V-th pass that still\n// improves something proves there is a negative cycle.\nclass Main {\n    public static void main(String[] args) {\n        int n = 7; // A..G, directed edges {from, to, weight}\n        int[][] edges = {{0,1,4},{0,2,2},{2,1,-1},{1,3,5},{2,4,8},{3,4,-2},{3,5,6},{4,5,3},{5,6,1}};\n        final int INF = Integer.MAX_VALUE;\n        int[] dist = new int[n];\n        Arrays.fill(dist, INF);\n        dist[0] = 0;\n        for (int pass = 1; pass < n; pass++) {\n            boolean changed = false;\n            for (int[] e : edges) {\n                if (dist[e[0]] != INF && dist[e[0]] + e[2] < dist[e[1]]) { dist[e[1]] = dist[e[0]] + e[2]; changed = true; }\n            }\n            if (!changed) break;               // nothing improved, we are done early\n        }\n        boolean negativeCycle = false;\n        for (int[] e : edges) if (dist[e[0]] != INF && dist[e[0]] + e[2] < dist[e[1]]) negativeCycle = true;\n        for (int i = 0; i < n; i++) System.out.println(\"A -> \" + (char) ('A' + i) + \": \" + dist[i]);\n        System.out.println(\"Negative cycle: \" + negativeCycle);\n    }\n}\n",
      practice: { title: "Cheapest flights within K stops", ask: "n = 4, flights 0\u21921 (100), 1\u21922 (100), 2\u21920 (100), 1\u21923 (600), 2\u21923 (200). Cheapest price from 0 to 3 with at most 1 stop? Run Bellman-Ford for K + 1 rounds.", expect: ["700"] } },
    { key: 'bipartite', name: "Bipartite Graphs", cat: 'Graphs', viz: 'bipartite', graph: true, weighted: false, videos: {}, code: null,
      intent: "Try to colour the graph with two colours so every edge joins different colours. BFS does the colouring; a same-colour edge means an odd cycle.",
      when: "Splitting into two groups with no conflicts: teams, matching problems, \u201cis graph bipartite\u201d, possible bipartition.",
      cx: { time: 'O(V + E)', space: 'O(V)', graph: 'Undirected' }, java: "import java.util.*;\n\n// Bipartite check: colour nodes with two colours using BFS so every edge joins different colours.\n// If an edge joins two nodes of the same colour, there is an odd cycle and the graph is not bipartite.\nclass Main {\n    static boolean isBipartite(int n, int[][] edges) {\n        List<List<Integer>> adj = new ArrayList<>();\n        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());\n        for (int[] e : edges) { adj.get(e[0]).add(e[1]); adj.get(e[1]).add(e[0]); }\n        int[] color = new int[n];\n        Arrays.fill(color, -1);\n        for (int s = 0; s < n; s++) {          // the graph may have several components\n            if (color[s] != -1) continue;\n            color[s] = 0;\n            Deque<Integer> queue = new ArrayDeque<>(List.of(s));\n            while (!queue.isEmpty()) {\n                int u = queue.poll();\n                for (int v : adj.get(u)) {\n                    if (color[v] == -1) { color[v] = 1 - color[u]; queue.add(v); }\n                    else if (color[v] == color[u]) return false;\n                }\n            }\n        }\n        return true;\n    }\n\n    public static void main(String[] args) {\n        int[][] evenCycles = {{0,1},{0,2},{1,3},{2,4},{3,5},{4,5},{5,6}};\n        System.out.println(\"Bipartite: \" + isBipartite(7, evenCycles));\n        int[][] triangle = {{0,1},{1,2},{2,0}};\n        System.out.println(\"Triangle bipartite: \" + isBipartite(3, triangle));\n    }\n}\n",
      practice: { title: "Is Graph Bipartite?", ask: "Adjacency lists. Graph 1: [[1,2,3],[0,2],[0,1,3],[0,2]]. Graph 2: [[1,3],[0,2],[1,3],[0,2]]. Print whether each is bipartite.", expect: ["graph 1: false", "graph 2: true"] } },

    { key: "graph-basics", name: "Graphs: Terminology & Representation", cat: 'Graphs', viz: null, videos: {}, code: null,
      intent: "Nodes and edges; directed or undirected, weighted or not, cyclic or acyclic, connected or not. Store them as an edge list, an adjacency matrix or an adjacency list, and know what each costs.",
      when: "Every graph question starts here: pick the representation, and remember to create every node (isolated ones too) before adding edges.",
      cx: { time: 'Edge check: O(1) matrix, O(deg) list', space: 'O(V²) matrix, O(V + E) list' }, java: "import java.util.*;\n\n// Three ways to store the same graph, and the trade-offs between them.\n// Nodes are 0..n-1. Edges: 0-1, 0-2, 1-3, 2-3, 3-4 (undirected). Node 5 has no edges.\nclass Main {\n    public static void main(String[] args) {\n        int n = 6;\n        int[][] edges = {{0,1},{0,2},{1,3},{2,3},{3,4}};\n\n        // 1) Edge list: just the pairs. O(E) space, but \"who are 3's neighbours?\" costs O(E).\n        System.out.println(\"Edge list: \" + Arrays.deepToString(edges));\n\n        // 2) Adjacency matrix: m[u][v] = 1 if there is an edge. O(1) edge check, O(V^2) space.\n        int[][] m = new int[n][n];\n        for (int[] e : edges) { m[e[0]][e[1]] = 1; m[e[1]][e[0]] = 1; } // undirected: both ways\n        System.out.println(\"Edge 1-3? \" + (m[1][3] == 1) + \", edge 1-2? \" + (m[1][2] == 1));\n\n        // 3) Adjacency list: each node keeps its neighbours. O(V + E) space, the usual choice.\n        List<List<Integer>> adj = new ArrayList<>();\n        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());   // create every node, even isolated ones\n        for (int[] e : edges) { adj.get(e[0]).add(e[1]); adj.get(e[1]).add(e[0]); }\n        for (int u = 0; u < n; u++) System.out.println(u + \" -> \" + adj.get(u) + \"  (degree \" + adj.get(u).size() + \")\");\n\n        // Weighted, directed: store {neighbour, weight} pairs.\n        List<List<int[]>> w = new ArrayList<>();\n        for (int i = 0; i < 3; i++) w.add(new ArrayList<>());\n        w.get(0).add(new int[]{1, 4}); w.get(0).add(new int[]{2, 1}); w.get(2).add(new int[]{1, 2});\n        for (int[] e : w.get(0)) System.out.println(\"0 -> \" + e[0] + \" costs \" + e[1]);\n    }\n}\n" },
    { key: "bidirectional-bfs", name: "Bidirectional BFS & State-Space BFS", cat: 'Graphs', viz: null, videos: {}, code: null,
      intent: "Sometimes the graph is not given: each node is a state you build (a lock code, a board, a word) and each move is an edge. Bidirectional BFS searches from the start and the target together and stops when they meet.",
      when: "“Minimum moves” puzzles: open the lock, word ladder, sliding puzzle. Bidirectional BFS when the branching factor is large.",
      cx: { time: 'O(states · moves per state)', space: 'O(states)', graph: 'Implicit, unweighted' }, java: "import java.util.*;\n\n// State-space BFS: each \"node\" is a lock combination, each move turns one wheel by one.\n// Bidirectional BFS: search from the start and the target at once, always growing the\n// smaller frontier, and stop when the two searches meet.\nclass Main {\n    static List<String> next(String s) {\n        List<String> out = new ArrayList<>();\n        char[] c = s.toCharArray();\n        for (int i = 0; i < 4; i++) {\n            char orig = c[i];\n            c[i] = (char) ((orig - '0' + 1) % 10 + '0'); out.add(new String(c));\n            c[i] = (char) ((orig - '0' + 9) % 10 + '0'); out.add(new String(c));\n            c[i] = orig;\n        }\n        return out;\n    }\n\n    static int openLock(Set<String> dead, String target) {\n        if (dead.contains(\"0000\")) return -1;\n        if (target.equals(\"0000\")) return 0;\n        Set<String> a = new HashSet<>(List.of(\"0000\")), b = new HashSet<>(List.of(target)), seen = new HashSet<>(a);\n        seen.addAll(b);\n        int steps = 0;\n        while (!a.isEmpty() && !b.isEmpty()) {\n            if (a.size() > b.size()) { Set<String> t = a; a = b; b = t; } // expand the smaller side\n            Set<String> grown = new HashSet<>();\n            steps++;\n            for (String s : a) for (String nx : next(s)) {\n                if (b.contains(nx)) return steps;          // the two searches met\n                if (dead.contains(nx) || !seen.add(nx)) continue;\n                grown.add(nx);\n            }\n            a = grown;\n        }\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        Set<String> dead = new HashSet<>(List.of(\"0201\", \"0101\", \"0102\", \"1212\", \"2002\"));\n        System.out.println(\"moves to 0202: \" + openLock(dead, \"0202\"));\n        System.out.println(\"moves to 8888 (blocked): \" + openLock(new HashSet<>(List.of(\"8887\",\"8889\",\"8878\",\"8898\",\"8788\",\"8988\",\"7888\",\"9888\")), \"8888\"));\n    }\n}\n" },
    { key: "graph-dp", name: "Bitmask BFS & Graph + DP", cat: 'Graphs', viz: null, videos: {}, code: null,
      intent: "Put a bitmask of visited nodes into the BFS state to find the shortest walk that visits everything. On a DAG (or a grid where moves only go uphill), memoised DFS turns into dynamic programming: longest path, number of paths.",
      when: "Visit every node once, longest increasing path in a matrix, counting paths in a DAG, ratio queries like Evaluate Division.",
      cx: { time: 'Bitmask BFS: O(2ⁿ · n²). DAG DP: O(V + E)', space: 'O(2ⁿ · n) / O(V)' }, java: "import java.util.*;\n\n// Two ideas that mix graphs with dynamic programming.\n// 1) Bitmask BFS: the state is (node, set of visited nodes as bits). Shortest walk visiting every node.\n// 2) DP on a DAG: the longest increasing path in a grid. Moves only go to bigger values, so there is\n//    no cycle, and memoised DFS computes each cell once.\nclass Main {\n    static int visitAll(int[][] graph) {\n        int n = graph.length, all = (1 << n) - 1;\n        boolean[][] seen = new boolean[n][1 << n];\n        Deque<int[]> q = new ArrayDeque<>();\n        for (int i = 0; i < n; i++) { q.add(new int[]{i, 1 << i}); seen[i][1 << i] = true; } // start anywhere\n        for (int steps = 0; !q.isEmpty(); steps++) {\n            for (int k = q.size(); k > 0; k--) {\n                int[] s = q.poll();\n                if (s[1] == all) return steps;\n                for (int v : graph[s[0]]) {\n                    int mask = s[1] | (1 << v);\n                    if (!seen[v][mask]) { seen[v][mask] = true; q.add(new int[]{v, mask}); }\n                }\n            }\n        }\n        return -1;\n    }\n\n    static int[][] grid, memo;\n    static int longest(int r, int c) {\n        if (memo[r][c] > 0) return memo[r][c];\n        int best = 1;\n        int[][] dirs = {{1,0},{-1,0},{0,1},{0,-1}};\n        for (int[] d : dirs) {\n            int nr = r + d[0], nc = c + d[1];\n            if (nr >= 0 && nc >= 0 && nr < grid.length && nc < grid[0].length && grid[nr][nc] > grid[r][c])\n                best = Math.max(best, 1 + longest(nr, nc));\n        }\n        return memo[r][c] = best;\n    }\n\n    public static void main(String[] args) {\n        int[][] g = {{1,2,3},{0},{0},{0}};   // a star: 0 in the middle\n        System.out.println(\"visit all nodes in: \" + visitAll(g) + \" steps\");\n        grid = new int[][]{{9,9,4},{6,6,8},{2,1,1}};\n        memo = new int[3][3];\n        int ans = 0;\n        for (int r = 0; r < 3; r++) for (int c = 0; c < 3; c++) ans = Math.max(ans, longest(r, c));\n        System.out.println(\"longest increasing path: \" + ans);\n    }\n}\n" },
    { key: "eulerian-path", name: "Eulerian Paths (Bonus)", cat: 'Graphs', viz: null, videos: {}, code: null,
      intent: "A path that uses every edge exactly once. Check the degree conditions first, then Hierholzer's algorithm: walk until stuck and add nodes to the answer while backtracking.",
      when: "Reconstruct an itinerary from tickets, arrange pairs end to end, De Bruijn sequences. Rare below SDE3.",
      cx: { time: 'O(E log E) with sorted neighbours', space: 'O(V + E)', graph: 'Directed or undirected' }, java: "import java.util.*;\n\n// Eulerian path: use every edge exactly once. In a directed graph it exists when every node has\n// in == out, except at most one start (out = in + 1) and one end (in = out + 1).\n// Hierholzer's algorithm: walk until stuck, then add the node to the answer while backtracking.\nclass Main {\n    static Map<String, PriorityQueue<String>> g = new HashMap<>();\n    static LinkedList<String> route = new LinkedList<>();\n\n    static void walk(String u) {\n        PriorityQueue<String> out = g.get(u);\n        while (out != null && !out.isEmpty()) walk(out.poll()); // take the smallest airport first\n        route.addFirst(u);                                       // added when stuck, so build it backwards\n    }\n\n    public static void main(String[] args) {\n        String[][] tickets = {{\"JFK\",\"SFO\"},{\"JFK\",\"ATL\"},{\"SFO\",\"ATL\"},{\"ATL\",\"JFK\"},{\"ATL\",\"SFO\"}};\n        for (String[] t : tickets) g.computeIfAbsent(t[0], k -> new PriorityQueue<>()).add(t[1]);\n        walk(\"JFK\");\n        System.out.println(\"itinerary: \" + route);\n    }\n}\n" },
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
    { key: "binary-search", name: "Binary Search", cat: "Searching", viz: "binary", videos: {}, code: null,
      intent: "On sorted data, look at the middle: if it is too small throw away the left half, if too big throw away the right half. Repeat.",
      when: "Any sorted array or any yes/no question that flips once (false, false, true, true). It turns n steps into log n.",
      cx: { time: "O(log n)", space: "O(1)" },
      practice: { title: "Count the steps", ask: "Search for 37 in {2, 5, 8, 12, 16, 23, 37, 56, 72, 91} with binary search. Print the middle index you check at each step and the final index.", expect: ["checked: [4, 7, 5, 6]", "found at: 6"] },
      java: "public class Main {\n    static int binarySearch(int[] a, int target) {\n        int lo = 0, hi = a.length - 1;\n        while (lo <= hi) {\n            int mid = lo + (hi - lo) / 2;   // avoids int overflow of (lo + hi)\n            if (a[mid] == target) return mid;\n            if (a[mid] < target) lo = mid + 1;   // target is on the right\n            else hi = mid - 1;                   // target is on the left\n        }\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        int[] a = {1, 3, 5, 7, 9, 11, 13};\n        System.out.println(\"index of 11: \" + binarySearch(a, 11));\n        System.out.println(\"index of 4: \" + binarySearch(a, 4));\n    }\n}" },
    { key: "lower-upper-bound", name: "Lower and Upper Bound", cat: "Searching", viz: "lowerBound", videos: {}, code: null,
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
    { key: "two-pointers", name: "Two Pointers", cat: "Building blocks", viz: "twoPointers", videos: {}, code: null,
      intent: "Keep one index at each end (or two moving the same way) and move the one that brings you closer to the goal. Each step rules out a whole row of pairs.",
      when: "Sorted arrays and pair or triplet sums, reversing, removing duplicates in place, and comparing from both ends.",
      cx: { time: "O(n)", space: "O(1)" },
      practice: { title: "Remove duplicates in place", ask: "Use a slow and a fast pointer to remove duplicates from the sorted array {1, 1, 2, 3, 3, 3, 4} in place. Print the new length and the first part.", expect: ["length: 4", "[1, 2, 3, 4]"] },
      java: "public class Main {\n    public static void main(String[] args) {\n        // sorted array: is there a pair adding up to target?\n        int[] a = {1, 3, 4, 6, 8, 11};\n        int target = 10;\n        int left = 0, right = a.length - 1;\n        while (left < right) {\n            int sum = a[left] + a[right];\n            if (sum == target) {\n                System.out.println(\"pair: \" + a[left] + \" + \" + a[right]);\n                break;\n            }\n            if (sum < target) left++;   // need a bigger sum\n            else right--;               // need a smaller sum\n        }\n    }\n}" },
    { key: "sliding-window-fixed", name: "Sliding Window (Fixed Size)", cat: "Building blocks", viz: "windowFixed", videos: {}, code: null,
      intent: "For every block of k neighbours, add the element that enters on the right and subtract the one that leaves on the left, instead of re-adding all k.",
      when: "\"Every subarray of size k\" questions: best average, maximum sum, counting something in each window.",
      cx: { time: "O(n)", space: "O(1)" },
      practice: { title: "Best average of 4", ask: "Find the largest average of any 4 neighbouring numbers in {1, 12, -5, -6, 50, 3}. Print it with two decimals.", expect: ["best average: 12.75"] },
      java: "public class Main {\n    public static void main(String[] args) {\n        int[] a = {2, 1, 5, 1, 3, 2};\n        int k = 3;\n        int window = 0;\n        for (int i = 0; i < k; i++) window += a[i];   // first window\n        int best = window;\n        for (int i = k; i < a.length; i++) {\n            window += a[i] - a[i - k];   // add the new one, drop the old one\n            best = Math.max(best, window);\n        }\n        System.out.println(\"max sum of \" + k + \": \" + best);\n    }\n}" },
    { key: "sliding-window-variable", name: "Sliding Window (Variable Size)", cat: "Building blocks", viz: "windowVar", videos: {}, code: null,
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
    { key: "hashing", name: "Hashing (Frequency Map)", cat: "Building blocks", viz: null, videos: {}, code: null,
      intent: "Use a HashMap or HashSet to remember what you have seen, so \"have I seen X?\" and \"how many X?\" cost O(1) instead of another loop.",
      when: "Counting, duplicates, anagrams, \"pair with sum k\" on unsorted data, and caching results.",
      cx: { time: "O(n)", space: "O(n)" },
      practice: { title: "Most frequent word", ask: "In \"the cat and the hat and the bat\" find the most frequent word and how often it appears.", expect: ["the: 3"] },
      java: "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] a = {4, 7, 1, 7, 4, 4};\n        Map<Integer, Integer> count = new HashMap<>();\n        for (int x : a) count.merge(x, 1, Integer::sum);\n        System.out.println(\"counts: \" + new TreeMap<>(count));\n\n        // pair with sum 8 in one pass: remember what we have seen\n        Set<Integer> seen = new HashSet<>();\n        for (int x : new int[]{5, 2, 9, 6}) {\n            if (seen.contains(8 - x)) System.out.println(\"pair: \" + (8 - x) + \" + \" + x);\n            seen.add(x);\n        }\n    }\n}" },
    { key: "fast-slow-pointers", name: "Fast and Slow Pointers", cat: "Linked lists", viz: null, videos: {}, code: null,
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
    { key: "monotonic-stack", name: "Monotonic Stack", cat: "Stacks & queues", viz: "monoStack", videos: {}, code: null,
      intent: "Keep a stack whose values only go down (or only up). When a new value breaks the order, everything it pops has just found its \"next greater\" element.",
      when: "Next greater or smaller element, stock span, daily temperatures, largest rectangle in a histogram.",
      cx: { time: "O(n)", space: "O(n)" },
      practice: { title: "Days until warmer", ask: "For temperatures {73, 74, 75, 71, 69, 72, 76, 73}, print how many days each one waits for a warmer day (0 if never).", expect: ["[1, 1, 4, 2, 1, 1, 0, 0]"] },
      java: "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] a = {4, 5, 2, 10, 8};\n        int[] nextGreater = new int[a.length];\n        Arrays.fill(nextGreater, -1);\n        Deque<Integer> stack = new ArrayDeque<>();   // indexes, values decreasing\n        for (int i = 0; i < a.length; i++) {\n            while (!stack.isEmpty() && a[stack.peek()] < a[i]) {\n                nextGreater[stack.pop()] = a[i];     // a[i] is the answer for everything it pops\n            }\n            stack.push(i);\n        }\n        System.out.println(\"next greater: \" + Arrays.toString(nextGreater));\n    }\n}" },
    { key: "monotonic-deque", name: "Monotonic Queue (Deque)", cat: "Stacks & queues", viz: null, videos: {}, code: null,
      intent: "Keep indexes in a double-ended queue with values in decreasing order. The front is always the maximum of the current window; drop it when it slides out.",
      when: "Maximum or minimum of every sliding window in O(n), and DP speed-ups that need \"best in the last k\".",
      cx: { time: "O(n)", space: "O(k)" },
      practice: { title: "Window minimums", ask: "Print the minimum of every window of size 3 in {4, 2, 12, 3, 8, 1, 7}.", expect: ["[2, 2, 3, 1, 1]"] },
      java: "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] a = {1, 3, -1, -3, 5, 3, 6, 7};\n        int k = 3;\n        Deque<Integer> dq = new ArrayDeque<>();   // indexes, values decreasing from front to back\n        List<Integer> maxes = new ArrayList<>();\n        for (int i = 0; i < a.length; i++) {\n            if (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.pollFirst();      // slid out of the window\n            while (!dq.isEmpty() && a[dq.peekLast()] <= a[i]) dq.pollLast();  // can never be the max again\n            dq.offerLast(i);\n            if (i >= k - 1) maxes.add(a[dq.peekFirst()]);\n        }\n        System.out.println(\"window maxes: \" + maxes);\n    }\n}" },
    { key: "recursion-basics", name: "Recursion", cat: "Recursion & backtracking", viz: null, videos: {}, code: null,
      intent: "A function that solves a problem by calling itself on a smaller version, with a base case that stops it. Trust that the smaller call works.",
      when: "Anything defined in terms of itself: trees, divide and conquer, backtracking, and top-down dynamic programming.",
      cx: { time: "Depends on the calls (often O(n))", space: "O(depth) call stack" },
      practice: { title: "Sum of digits", ask: "Write a recursive function that returns the sum of the digits of 98765, and one that prints \"hello\" reversed.", expect: ["sum of digits: 35", "olleh"] },
      java: "public class Main {\n    static long factorial(int n) {\n        if (n <= 1) return 1;            // base case stops the calls\n        return n * factorial(n - 1);     // smaller version of the same problem\n    }\n\n    static int power(int base, int exp) {\n        if (exp == 0) return 1;\n        return base * power(base, exp - 1);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"5! = \" + factorial(5));\n        System.out.println(\"2^10 = \" + power(2, 10));\n    }\n}" },
    { key: "subsets", name: "Subsets (Pick or Skip)", cat: "Recursion & backtracking", viz: null, videos: {}, code: null,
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
    { key: "backtracking", name: "Backtracking with Pruning", cat: "Recursion & backtracking", viz: null, videos: {}, code: null,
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
    { key: "bst-operations", name: "Binary Search Tree Operations", cat: "Trees", viz: null, videos: {}, code: null,
      intent: "Smaller keys go left, larger go right. Search, insert and delete walk one path from the root, so they cost O(height).",
      when: "Ordered data with fast lookups: floor and ceiling, k-th smallest, range queries. Java's TreeMap is a balanced one.",
      cx: { time: "O(height): O(log n) balanced, O(n) worst", space: "O(height)" },
      practice: { title: "Floor and ceiling", ask: "Insert 50, 30, 70, 20, 40, 60, 80 into a BST. Print the largest key at most 65 and the smallest key at least 65.", expect: ["floor of 65: 60", "ceiling of 65: 70"] },
      java: "public class Main {\n    static class Node { int val; Node left, right; Node(int v) { val = v; } }\n\n    static Node insert(Node n, int key) {\n        if (n == null) return new Node(key);\n        if (key < n.val) n.left = insert(n.left, key);\n        else if (key > n.val) n.right = insert(n.right, key);\n        return n;\n    }\n\n    static boolean contains(Node n, int key) {\n        while (n != null) {\n            if (key == n.val) return true;\n            n = key < n.val ? n.left : n.right;   // one path down, never both\n        }\n        return false;\n    }\n\n    public static void main(String[] args) {\n        Node root = null;\n        for (int k : new int[]{8, 3, 10, 1, 6, 14}) root = insert(root, k);\n        System.out.println(\"has 6: \" + contains(root, 6));\n        System.out.println(\"has 7: \" + contains(root, 7));\n    }\n}" },
    { key: "tree-dfs-values", name: "Tree DFS Returning Values", cat: "Trees", viz: null, videos: {}, code: null,
      intent: "Let each call return something about its subtree (height, size, sum) and combine the left and right answers at the parent, updating a global best on the way.",
      when: "Height, diameter, balanced check, maximum path sum, lowest common ancestor: most \"tree\" interview questions.",
      cx: { time: "O(n)", space: "O(height)" },
      practice: { title: "Is it balanced?", ask: "Root 1 with left child 2 and right child 3; 2 has left child 4; 4 has left child 5. Print the height (in nodes) and whether every node's subtrees differ in height by at most 1.", expect: ["height: 4", "balanced: false"] },
      java: "public class Main {\n    static class Node { int val; Node left, right; Node(int v) { val = v; } }\n\n    static int diameter = 0;\n\n    // returns the height; updates the longest path seen through any node\n    static int height(Node n) {\n        if (n == null) return 0;\n        int l = height(n.left), r = height(n.right);\n        diameter = Math.max(diameter, l + r);   // path through n, in edges\n        return 1 + Math.max(l, r);\n    }\n\n    public static void main(String[] args) {\n        Node root = new Node(1);\n        root.left = new Node(2); root.right = new Node(3);\n        root.left.left = new Node(4); root.left.right = new Node(5);\n        System.out.println(\"height: \" + height(root));\n        System.out.println(\"diameter (edges): \" + diameter);\n    }\n}" },
    { key: "heap-operations", name: "Heap (Priority Queue)", cat: "Heaps", viz: null, videos: {}, code: null,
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
    { key: "two-heaps", name: "Two Heaps", cat: "Heaps", viz: null, videos: {}, code: null,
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
      java: "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        final int INF = 1_000_000;\n        int n = 4;\n        int[][] d = new int[n][n];\n        for (int[] row : d) Arrays.fill(row, INF);\n        for (int i = 0; i < n; i++) d[i][i] = 0;\n        int[][] edges = {{0, 1, 5}, {0, 3, 10}, {1, 2, 3}, {2, 3, 1}};\n        for (int[] e : edges) d[e[0]][e[1]] = e[2];\n\n        for (int k = 0; k < n; k++)              // allow k as a stop in between\n            for (int i = 0; i < n; i++)\n                for (int j = 0; j < n; j++)\n                    if (d[i][k] + d[k][j] < d[i][j]) d[i][j] = d[i][k] + d[k][j];\n\n        System.out.println(\"0 to 3: \" + d[0][3]);\n        System.out.println(\"0 to 2: \" + d[0][2]);\n    }\n}" },
    { key: "grid-bfs", name: "Multi-Source BFS & Shortest Path in Grids", cat: "Graphs", viz: null, videos: {}, code: null,
      intent: "Treat each cell as a node with up to four neighbours. Put every starting cell in the queue at once, and BFS spreads from all of them together.",
      when: "Shortest steps in a maze, rotting oranges, distance to the nearest exit or 0, flood fill.",
      cx: { time: "O(rows · cols)", space: "O(rows · cols)" },
      practice: { title: "Rotting oranges", ask: "Grid rows: {2, 1, 1}, {1, 1, 0}, {0, 1, 1}. 2 is rotten, 1 fresh, 0 empty. Each minute rot spreads to up, down, left, right. Print the minutes until no fresh orange is left.", expect: ["minutes: 4"] },
      java: "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // 0 = open, 1 = wall. Steps from top-left to bottom-right.\n        int[][] g = {\n            {0, 0, 1, 0},\n            {1, 0, 1, 0},\n            {0, 0, 0, 0},\n            {0, 1, 1, 0}};\n        int rows = g.length, cols = g[0].length;\n        int[][] dist = new int[rows][cols];\n        for (int[] r : dist) Arrays.fill(r, -1);\n        Deque<int[]> q = new ArrayDeque<>();\n        q.add(new int[]{0, 0}); dist[0][0] = 0;\n        int[][] dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};\n        while (!q.isEmpty()) {\n            int[] cur = q.poll();\n            for (int[] d : dirs) {\n                int r = cur[0] + d[0], c = cur[1] + d[1];\n                if (r < 0 || c < 0 || r >= rows || c >= cols || g[r][c] == 1 || dist[r][c] != -1) continue;\n                dist[r][c] = dist[cur[0]][cur[1]] + 1;\n                q.add(new int[]{r, c});\n            }\n        }\n        System.out.println(\"steps to the corner: \" + dist[rows - 1][cols - 1]);\n    }\n}" },
    { key: "interval-scheduling", name: "Greedy: Interval Scheduling", cat: "Greedy", viz: null, videos: {}, code: null,
      intent: "To fit the most non-overlapping intervals, sort by end time and always take the one that finishes first. Finishing early leaves the most room.",
      when: "Meeting rooms, activity selection, minimum arrows or removals to make intervals not overlap.",
      cx: { time: "O(n log n)", space: "O(1)" },
      practice: { title: "Fewest to remove", ask: "Remove the fewest intervals from {[1,2], [2,3], [3,4], [1,3]} so the rest do not overlap (touching at an end is fine). Print how many you remove.", expect: ["remove: 1"] },
      java: "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[][] meetings = {{1, 4}, {3, 5}, {0, 6}, {5, 7}, {8, 9}, {5, 9}};\n        Arrays.sort(meetings, Comparator.comparingInt(m -> m[1]));   // earliest finish first\n        int count = 0, lastEnd = Integer.MIN_VALUE;\n        for (int[] m : meetings) {\n            if (m[0] >= lastEnd) {          // starts after the last one we took ends\n                count++;\n                lastEnd = m[1];\n                System.out.println(\"take \" + Arrays.toString(m));\n            }\n        }\n        System.out.println(\"most meetings: \" + count);\n    }\n}" },
    { key: "merge-intervals", name: "Merge Intervals", cat: "Greedy", viz: null, videos: {}, code: null,
      intent: "Sort by start time, then walk once: if the next interval starts before the current one ends, stretch the current one; otherwise start a new one.",
      when: "Combining overlapping time ranges, inserting an interval, free time between meetings, calendar clashes.",
      cx: { time: "O(n log n)", space: "O(n)" },
      practice: { title: "Free time", ask: "Busy times {[1,3], [2,4], [6,8], [9,10]} within the day 0 to 12. Merge them and print the free slots.", expect: ["[0, 1] [4, 6] [8, 9] [10, 12]"] },
      java: "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[][] a = {{1, 3}, {8, 10}, {2, 6}, {15, 18}};\n        Arrays.sort(a, Comparator.comparingInt(x -> x[0]));\n        List<int[]> merged = new ArrayList<>();\n        for (int[] cur : a) {\n            if (!merged.isEmpty() && cur[0] <= merged.get(merged.size() - 1)[1]) {\n                int[] last = merged.get(merged.size() - 1);\n                last[1] = Math.max(last[1], cur[1]);   // overlaps: stretch it\n            } else merged.add(cur);                     // gap: a new interval\n        }\n        for (int[] m : merged) System.out.print(Arrays.toString(m) + \" \");\n        System.out.println();\n    }\n}" },
    { key: "memoization", name: "Memoization (Top-down DP)", cat: "Dynamic programming", viz: null, videos: {}, code: null,
      intent: "Write the plain recursion, then save each answer the first time you compute it. Every subproblem is solved once, so exponential becomes polynomial.",
      when: "When a recursion keeps solving the same smaller problems again. The quickest way to turn a brute force into DP.",
      cx: { time: "O(number of states × work per state)", space: "O(number of states)" },
      practice: { title: "Climbing stairs", ask: "You can climb 1 or 2 steps at a time. Using memoized recursion, print how many ways there are to climb 10 steps and 40 steps.", expect: ["10 steps: 89", "40 steps: 165580141"] },
      java: "import java.util.*;\n\npublic class Main {\n    static Map<Integer, Long> memo = new HashMap<>();\n\n    static long fib(int n) {\n        if (n <= 1) return n;\n        if (memo.containsKey(n)) return memo.get(n);   // already solved\n        long ans = fib(n - 1) + fib(n - 2);\n        memo.put(n, ans);                              // remember it\n        return ans;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"fib(50) = \" + fib(50));   // instant; plain recursion would take minutes\n    }\n}" },
    { key: "tabulation", name: "Tabulation (Bottom-up DP)", cat: "Dynamic programming", viz: null, videos: {}, code: null,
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
    { key: "lcs", name: "Longest Common Subsequence", cat: "Dynamic programming", viz: null, videos: {}, code: null,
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
    { key: "difference-array", name: "Difference Array", cat: "Building blocks", viz: null, videos: {}, code: null,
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
    { key: "prefix-suffix", name: "Prefix and Suffix Products", cat: "Building blocks", viz: null, videos: {}, code: null,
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
    { key: "modified-binary-search", name: "Modified Binary Search", cat: "Searching", viz: null, videos: {}, code: null,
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
      java: "public class Main {\n    static char[][] g = {\n        \"11000\".toCharArray(),\n        \"11000\".toCharArray(),\n        \"00100\".toCharArray(),\n        \"00011\".toCharArray()};\n\n    static void sink(int r, int c) {\n        if (r < 0 || c < 0 || r >= g.length || c >= g[0].length || g[r][c] != '1') return;\n        g[r][c] = '0';                       // mark visited by sinking it\n        sink(r + 1, c); sink(r - 1, c); sink(r, c + 1); sink(r, c - 1);\n    }\n\n    public static void main(String[] args) {\n        int islands = 0;\n        for (int r = 0; r < g.length; r++)\n            for (int c = 0; c < g[0].length; c++)\n                if (g[r][c] == '1') { islands++; sink(r, c); }\n        System.out.println(\"islands: \" + islands);\n    }\n}" },
    { key: "sorted-matrix-search", name: "Search a Sorted Matrix (Staircase)", cat: "Matrix", viz: null, videos: {}, code: null,
      intent: "In a matrix sorted along rows and columns, start at the top-right corner. Too big: move left. Too small: move down. Each step removes a whole row or column.",
      when: "Finding a value or counting values in row- and column-sorted matrices, and k-th smallest style questions with binary search on top.",
      cx: { time: "O(rows + cols)", space: "O(1)" },
      practice: { title: "Count the negatives", ask: "Rows and columns of {{4, 3, 2, -1}, {3, 2, 1, -1}, {1, 1, -1, -2}, {-1, -1, -2, -3}} are sorted in decreasing order. Walk the staircase to count the negative numbers.", expect: ["negatives: 8"] },
      java: "public class Main {\n    public static void main(String[] args) {\n        int[][] m = {\n            {1, 4, 7, 11},\n            {2, 5, 8, 12},\n            {3, 6, 9, 16},\n            {10, 13, 14, 17}};\n        int target = 9, r = 0, c = m[0].length - 1;   // start top-right\n        boolean found = false;\n        while (r < m.length && c >= 0) {\n            if (m[r][c] == target) { found = true; break; }\n            if (m[r][c] > target) c--;                 // whole column is too big\n            else r++;                                  // whole row is too small\n        }\n        System.out.println(\"found 9: \" + found + \" at row \" + r + \", col \" + c);\n    }\n}" },
    { key: "dummy-node", name: "Dummy Node", cat: "Linked lists", viz: null, videos: {}, code: null,
      intent: "Put a fake node in front of the head. Now the first real node is handled exactly like every other node, and the answer is simply dummy.next.",
      when: "Merging lists, removing nodes (including the head), partitioning a list, and building a new list as you go.",
      cx: { time: "O(n)", space: "O(1)" },
      practice: { title: "Remove a value everywhere", ask: "Remove every 6 from 6 -> 1 -> 6 -> 3 -> 6 -> 4 using a dummy node, and print the list.", expect: ["1 -> 3 -> 4"] },
      java: "public class Main {\n    static class Node { int val; Node next; Node(int v, Node n) { val = v; next = n; } }\n\n    static Node merge(Node a, Node b) {\n        Node dummy = new Node(0, null), tail = dummy;   // no special case for the first node\n        while (a != null && b != null) {\n            if (a.val <= b.val) { tail.next = a; a = a.next; }\n            else { tail.next = b; b = b.next; }\n            tail = tail.next;\n        }\n        tail.next = (a != null) ? a : b;\n        return dummy.next;\n    }\n\n    public static void main(String[] args) {\n        Node a = new Node(1, new Node(4, new Node(6, null)));\n        Node b = new Node(2, new Node(3, new Node(7, null)));\n        StringBuilder sb = new StringBuilder();\n        for (Node n = merge(a, b); n != null; n = n.next) sb.append(n.val).append(n.next != null ? \" -> \" : \"\");\n        System.out.println(sb);\n    }\n}" },
    { key: "reverse-k-group", name: "Reverse in Groups", cat: "Linked lists", viz: null, videos: {}, code: null,
      intent: "Reverse the list k nodes at a time: check k nodes exist, reverse just that block, then reconnect the block's new head and tail to the rest.",
      when: "Reversing a sublist, reversing in groups of k, swapping pairs, and rotating a list.",
      cx: { time: "O(n)", space: "O(1)" },
      practice: { title: "Swap every pair", ask: "Swap every two adjacent nodes of 1 -> 2 -> 3 -> 4 -> 5 (groups of 2) and print the list.", expect: ["2 -> 1 -> 4 -> 3 -> 5"] },
      java: "public class Main {\n    static class Node { int val; Node next; Node(int v) { val = v; } }\n\n    static Node reverseK(Node head, int k) {\n        Node check = head;\n        for (int i = 0; i < k; i++) { if (check == null) return head; check = check.next; }  // fewer than k left\n        Node prev = reverseK(check, k), cur = head;      // the rest, already reversed\n        for (int i = 0; i < k; i++) {                    // reverse this block onto it\n            Node next = cur.next; cur.next = prev; prev = cur; cur = next;\n        }\n        return prev;\n    }\n\n    public static void main(String[] args) {\n        Node head = new Node(1), cur = head;\n        for (int v = 2; v <= 8; v++) { cur.next = new Node(v); cur = cur.next; }\n        StringBuilder sb = new StringBuilder();\n        for (Node n = reverseK(head, 3); n != null; n = n.next) sb.append(n.val).append(n.next != null ? \" -> \" : \"\");\n        System.out.println(sb);\n    }\n}" },
    { key: "stack-matching", name: "Stack for Matching and Parsing", cat: "Stacks & queues", viz: null, videos: {}, code: null,
      intent: "Push openers; on a closer, the top of the stack must be its partner. The same last-in-first-out idea evaluates expressions and decodes nested strings.",
      when: "Balanced brackets, evaluating expressions (postfix, calculators), undo history, decoding nested strings like 3[a2[c]].",
      cx: { time: "O(n)", space: "O(n)" },
      practice: { title: "Evaluate postfix", ask: "Evaluate the postfix expression \"2 1 + 3 *\" with a stack, then \"4 13 5 / +\" (integer division).", expect: ["9", "6"] },
      java: "import java.util.*;\n\npublic class Main {\n    static boolean balanced(String s) {\n        Deque<Character> st = new ArrayDeque<>();\n        for (char c : s.toCharArray()) {\n            if (c == '(' || c == '[' || c == '{') st.push(c);\n            else {\n                if (st.isEmpty()) return false;\n                char open = st.pop();\n                if ((c == ')' && open != '(') || (c == ']' && open != '[') || (c == '}' && open != '{')) return false;\n            }\n        }\n        return st.isEmpty();   // nothing left open\n    }\n\n    public static void main(String[] args) {\n        for (String s : new String[]{\"([]{})\", \"([)]\", \"((\"}) System.out.println(s + \" -> \" + balanced(s));\n    }\n}" },
    { key: "min-stack", name: "Min Stack", cat: "Stacks & queues", viz: null, videos: {}, code: null,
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
    { key: "greedy-choice", name: "Greedy Choice (Jump Game Style)", cat: "Greedy", viz: null, videos: {}, code: null,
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
    { key: "validate-bst", name: "Validate a BST with Bounds", cat: "Trees", viz: null, videos: {}, code: null,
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
    { key: "expand-center", name: "Expand Around Center", cat: "Strings", viz: null, videos: {}, code: null,
      intent: "Every palindrome has a center: a letter (odd length) or a gap between two letters (even length). Grow outwards from each of the 2n - 1 centers while the ends match.",
      when: "Longest palindromic substring and counting palindromic substrings, in O(n²) time and O(1) space.",
      cx: { time: "O(n²)", space: "O(1)" },
      practice: { title: "Count palindromes", ask: "Count every palindromic substring of \"aaa\" and of \"abc\" (each position counts separately).", expect: ["aaa: 6", "abc: 3"] },
      java: "public class Main {\n    static int expand(String s, int l, int r) {\n        while (l >= 0 && r < s.length() && s.charAt(l) == s.charAt(r)) { l--; r++; }\n        return r - l - 1;   // length of the palindrome found\n    }\n\n    public static void main(String[] args) {\n        String s = \"forgeeksskeegfor\";\n        int bestStart = 0, bestLen = 0;\n        for (int i = 0; i < s.length(); i++) {\n            int len = Math.max(expand(s, i, i), expand(s, i, i + 1));   // odd and even centres\n            if (len > bestLen) { bestLen = len; bestStart = i - (len - 1) / 2; }\n        }\n        System.out.println(\"longest palindrome: \" + s.substring(bestStart, bestStart + bestLen));\n    }\n}" },
    { key: "anagram-window", name: "Anagram Window (Frequency Counts)", cat: "Strings", viz: null, videos: {}, code: null,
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
      java: "import java.util.*;\n\npublic class Main {\n    static List<List<Integer>> g = new ArrayList<>(), rg = new ArrayList<>();\n    static boolean[] seen;\n    static Deque<Integer> order = new ArrayDeque<>();\n\n    static void dfs1(int u) { seen[u] = true; for (int v : g.get(u)) if (!seen[v]) dfs1(v); order.push(u); }\n    static void dfs2(int u, List<Integer> comp) { seen[u] = true; comp.add(u); for (int v : rg.get(u)) if (!seen[v]) dfs2(v, comp); }\n\n    public static void main(String[] args) {\n        int n = 5;\n        for (int i = 0; i < n; i++) { g.add(new ArrayList<>()); rg.add(new ArrayList<>()); }\n        int[][] edges = {{1, 0}, {0, 2}, {2, 1}, {0, 3}, {3, 4}};\n        for (int[] e : edges) { g.get(e[0]).add(e[1]); rg.get(e[1]).add(e[0]); }   // rg = every edge reversed\n        seen = new boolean[n];\n        for (int i = 0; i < n; i++) if (!seen[i]) dfs1(i);\n        seen = new boolean[n];\n        while (!order.isEmpty()) {\n            int u = order.pop();\n            if (seen[u]) continue;\n            List<Integer> comp = new ArrayList<>();\n            dfs2(u, comp);\n            Collections.sort(comp);\n            System.out.println(\"component: \" + comp);\n        }\n    }\n}" },
    { key: "bridges", name: "Bridges & Articulation Points (Bonus)", cat: "Graphs", viz: null, videos: {}, code: null,
      intent: "One DFS records when each node was first seen (disc) and the earliest node reachable from its subtree using one back edge (low). Edge u-v is a bridge when low[v] > disc[u].",
      when: "Critical connections in a network, single points of failure, and splitting a graph into biconnected parts.",
      cx: { time: "O(V + E)", space: "O(V)" },
      practice: { title: "Critical connections", ask: "Undirected edges: 0-1, 1-2, 2-0, 1-3, 3-4. Print every bridge (smaller node first), sorted.", expect: ["[[1, 3], [3, 4]]"] },
      java: "import java.util.*;\n\npublic class Main {\n    static List<List<Integer>> g = new ArrayList<>();\n    static int[] disc, low;\n    static int timer = 0;\n\n    static void dfs(int u, int parent) {\n        disc[u] = low[u] = ++timer;\n        for (int v : g.get(u)) {\n            if (v == parent) continue;\n            if (disc[v] == 0) {\n                dfs(v, u);\n                low[u] = Math.min(low[u], low[v]);\n                if (low[v] > disc[u]) System.out.println(\"bridge: \" + u + \" - \" + v);   // v's side can't get back above u\n            } else low[u] = Math.min(low[u], disc[v]);   // back edge\n        }\n    }\n\n    public static void main(String[] args) {\n        int n = 6;\n        for (int i = 0; i < n; i++) g.add(new ArrayList<>());\n        int[][] edges = {{0, 1}, {1, 2}, {2, 0}, {2, 3}, {3, 4}, {4, 5}, {5, 3}};\n        for (int[] e : edges) { g.get(e[0]).add(e[1]); g.get(e[1]).add(e[0]); }\n        disc = new int[n]; low = new int[n];\n        dfs(0, -1);\n    }\n}" },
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
      java: "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        // directed edges {from, to, cost} with cost 0 or 1\n        int n = 5;\n        int[][] edges = {{0, 1, 1}, {0, 2, 0}, {2, 1, 0}, {1, 3, 1}, {2, 3, 1}, {3, 4, 0}};\n        List<List<int[]>> g = new ArrayList<>();\n        for (int i = 0; i < n; i++) g.add(new ArrayList<>());\n        for (int[] e : edges) g.get(e[0]).add(new int[]{e[1], e[2]});\n        int[] dist = new int[n];\n        Arrays.fill(dist, Integer.MAX_VALUE);\n        Deque<Integer> dq = new ArrayDeque<>();\n        dist[0] = 0; dq.add(0);\n        while (!dq.isEmpty()) {\n            int u = dq.pollFirst();\n            for (int[] e : g.get(u)) {\n                int v = e[0], w = e[1];\n                if (dist[u] + w < dist[v]) {\n                    dist[v] = dist[u] + w;\n                    if (w == 0) dq.addFirst(v); else dq.addLast(v);   // free edges jump the queue\n                }\n            }\n        }\n        System.out.println(\"distances: \" + Arrays.toString(dist));\n    }\n}" },
    { key: "bitmask-dp", name: "Bitmask DP", cat: "Advanced", viz: null, videos: {}, code: null,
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
  function rec(edges, directed, w) {
    const nm = {}, em = {}, lab = {};
    const adj = GN.map(() => []);
    edges.forEach(([u, v], k) => { adj[u].push([v, k]); if (!directed) adj[v].push([u, k]); });
    const snap = (note, info = '') => ({ graph: { edges, directed, w }, nm: { ...nm }, em: { ...em }, lab: { ...lab }, note, info });
    return { nm, em, lab, adj, snap };
  }

  Object.assign(V, {
    *bfs() {
      const g = rec(GE.und, false), seen = new Set([0]), q = [0];
      g.nm[0] = 'q'; g.lab[0] = 'd=0';
      yield g.snap('Start at A: distance 0, put it in the queue.', 'Queue: A');
      while (q.length) {
        const u = q.shift(); g.nm[u] = 'cur';
        yield g.snap(`Take ${N(u)} from the front of the queue.`, 'Queue: ' + (q.map(N).join(' ') || 'empty'));
        for (const [v, k] of g.adj[u]) {
          if (seen.has(v)) continue;
          seen.add(v); q.push(v); g.nm[v] = 'q'; g.em[k] = 'tree'; g.lab[v] = 'd=' + (+g.lab[u].slice(2) + 1);
          yield g.snap(`${N(v)} is new: mark it seen and queue it (one hop further than ${N(u)}).`, 'Queue: ' + q.map(N).join(' '));
        }
        g.nm[u] = 'done';
      }
      yield g.snap('Done. Green edges form the BFS tree; d = fewest hops from A.', '');
    },
    *dfs() {
      const g = rec(GE.und, false), seen = new Set(), path = [];
      function* go(u, via) {
        seen.add(u); path.push(u); g.nm[u] = 'path'; if (via != null) g.em[via] = 'tree';
        yield g.snap(`Visit ${N(u)} and go deeper.`, 'Path: ' + path.map(N).join(' → '));
        for (const [v, k] of g.adj[u]) {
          if (seen.has(v)) continue;
          yield* go(v, k);
          g.nm[u] = 'cur';
          yield g.snap(`Back at ${N(u)}: try its next neighbour.`, 'Path: ' + path.map(N).join(' → '));
          g.nm[u] = 'path';
        }
        g.nm[u] = 'done'; path.pop();
        yield g.snap(`${N(u)} has no unvisited neighbours left: backtrack.`, 'Path: ' + (path.map(N).join(' → ') || '—'));
      }
      yield* go(0, null);
      yield g.snap('Done. Green edges form the DFS tree.', '');
    },
    *topo() {
      const g = rec(GE.dag, true), indeg = GN.map(() => 0), out = [];
      GE.dag.forEach(([, v]) => indeg[v]++);
      GN.forEach((_, i) => (g.lab[i] = 'in=' + indeg[i]));
      const q = GN.map((_, i) => i).filter((i) => !indeg[i]);
      q.forEach((i) => (g.nm[i] = 'q'));
      yield g.snap('Count incoming edges. Nodes with in=0 can go first.', 'Queue: ' + q.map(N).join(' '));
      while (q.length) {
        const u = q.shift(); out.push(u); g.nm[u] = 'done';
        yield g.snap(`Output ${N(u)} and remove its outgoing edges.`, 'Order: ' + out.map(N).join(' '));
        for (const [v, k] of g.adj[u]) {
          indeg[v]--; g.lab[v] = 'in=' + indeg[v]; g.em[k] = 'tree';
          if (!indeg[v]) { q.push(v); g.nm[v] = 'q'; }
          yield g.snap(indeg[v] ? `${N(v)} still waits on ${indeg[v]} more.` : `${N(v)} has no more incoming edges: queue it.`, 'Order: ' + out.map(N).join(' ') + ' · Queue: ' + (q.map(N).join(' ') || 'empty'));
        }
      }
      yield g.snap(`Topological order: ${out.map(N).join(' → ')}`, '');
    },
    *cycle() {
      const g = rec(GE.cyc, true), color = GN.map(() => 0);
      function* go(u) {
        color[u] = 1; g.nm[u] = 'path';
        yield g.snap(`${N(u)} is on the current path (gray).`, '');
        for (const [v, k] of g.adj[u]) {
          g.em[k] = 'cmp';
          yield g.snap(`Follow ${N(u)} → ${N(v)}.`, '');
          if (color[v] === 1) { g.em[k] = 'bad'; g.nm[v] = 'bad'; yield g.snap(`${N(v)} is already on the path: back edge ${N(u)} → ${N(v)}. Cycle found!`, ''); return true; }
          g.em[k] = 'tree';
          if (!color[v] && (yield* go(v))) return true;
        }
        color[u] = 2; g.nm[u] = 'done';
        yield g.snap(`${N(u)} finished (black): no cycle through it.`, '');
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
    *dijkstra(w) {
      const g = rec(GE.und, false, w), dist = GN.map(() => Infinity), via = GN.map(() => null), done = new Set();
      dist[0] = 0; GN.forEach((_, i) => (g.lab[i] = i ? INF : '0'));
      yield g.snap('Distance to A is 0, everything else is ∞.', '');
      while (done.size < GN.length) {
        let u = -1; GN.forEach((_, i) => { if (!done.has(i) && (u < 0 || dist[i] < dist[u])) u = i; });
        if (dist[u] === Infinity) break;
        g.nm[u] = 'cur';
        yield g.snap(`Closest unsettled node is ${N(u)} (${dist[u]}). Settle it.`, '');
        for (const [v, k] of g.adj[u]) {
          if (done.has(v)) continue;
          const prev = g.em[k]; g.em[k] = 'cmp';
          const nd = dist[u] + w[k];
          if (nd < dist[v]) {
            if (via[v] != null) delete g.em[via[v]];
            dist[v] = nd; via[v] = k; g.lab[v] = String(nd);
            yield g.snap(`${N(u)} → ${N(v)}: ${dist[u]} + ${w[k]} = ${nd}, shorter. Update ${N(v)}.`, '');
          } else yield g.snap(`${N(u)} → ${N(v)}: ${dist[u]} + ${w[k]} = ${nd}, not shorter than ${dist[v]}.`, '');
          g.em[k] = via[v] === k ? 'tree' : prev; if (!g.em[k]) delete g.em[k];
        }
        done.add(u); g.nm[u] = 'done';
      }
      yield g.snap('Done. Labels are the shortest distances from A; green edges are the shortest-path tree.', '');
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
      color[0] = 0; g.nm[0] = 'c0';
      yield g.snap('Colour A blue. Every neighbour must get the other colour.', 'Queue: A');
      while (q.length) {
        const u = q.shift();
        for (const [v, k] of g.adj[u]) {
          g.em[k] = 'cmp';
          if (color[v] === -1) { color[v] = 1 - color[u]; g.nm[v] = 'c' + color[v]; q.push(v); g.em[k] = 'tree'; yield g.snap(`${N(v)} gets the opposite colour of ${N(u)}.`, 'Queue: ' + q.map(N).join(' ')); }
          else if (color[v] === color[u]) { g.em[k] = 'bad'; yield g.snap(`${N(u)} and ${N(v)} have the same colour: not bipartite.`, ''); return; }
          else { g.em[k] = 'tree'; yield g.snap(`${N(u)}-${N(v)} already has different colours. Fine.`, 'Queue: ' + (q.map(N).join(' ') || 'empty')); }
        }
      }
      yield g.snap('Every edge joins two different colours: the graph is bipartite.', '');
    },
  });

  /* draw one graph frame as SVG */
  function drawGraph(f) {
    const { edges, directed, w } = f.graph, R = 21, narrow = window.innerWidth < 640, P = narrow ? GN_M : GN;
    const line = ([u, v], k) => {
      const [, x1, y1] = P[u], [, x2, y2] = P[v], dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
      const sx = x1 + ux * R, sy = y1 + uy * R, ex = x2 - ux * (R + (directed ? 6 : 0)), ey = y2 - uy * (R + (directed ? 6 : 0));
      const cls = f.em[k] || '', mx = (x1 + x2) / 2 - uy * 13, my = (y1 + y2) / 2 + ux * 13;
      return `<g class="ge ${cls}"><line x1="${sx}" y1="${sy}" x2="${ex}" y2="${ey}" ${directed ? `marker-end="url(#ga-${cls || 'n'})"` : ''}/>${w ? `<text x="${mx}" y="${my}">${w[k]}</text>` : ''}</g>`;
    };
    const marker = (c) => `<marker id="ga-${c}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" class="gm ${c}"/></marker>`;
    const labAt = (i, x, y) => (narrow ? [x + P[i][3], y + P[i][4]] : [x, y < 120 ? y - 36 : y + 37]);
    return `<svg class="gsvg" viewBox="${narrow ? '0 0 340 505' : '0 0 640 300'}" role="img" aria-label="Graph"><defs>${['n', 'cmp', 'tree', 'bad'].map(marker).join('')}</defs>
      ${edges.map(line).join('')}
      ${P.map(([n, x, y], i) => { const [lx, ly] = labAt(i, x, y); return `<g class="gn ${f.nm[i] || ''}"><circle cx="${x}" cy="${y}" r="${R}"/><text class="n" x="${x}" y="${y}">${n}</text>${f.lab[i] != null ? `<text class="lab" x="${lx}" y="${ly}">${f.lab[i]}</text>` : ''}</g>`; }).join('')}</svg>`;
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
    let topic = null, frames = null, timer = null, base = [];
    const fresh = () => topic && topic.rl ? rlPattern() : topic && topic.graph
      ? (topic.viz === 'bellman' ? BF_DEFAULT.map((d) => (d < 0 ? -1 - Math.floor(Math.random() * 3) : 1 + Math.floor(Math.random() * 9))) : W_DEFAULT.map(() => 1 + Math.floor(Math.random() * 9)))
      : Array.from({ length: size() }, () => 1 + Math.floor(Math.random() * 30));
    const draw = (f) => {
      els.bars.classList.toggle('is-graph', !!(f.graph || f.rl));
      els.bars.classList.toggle('is-rl', !!f.rl);
      if (f.graph || f.rl) {
        els.bars.innerHTML = f.rl ? drawRL(f) : drawGraph(f);
        if (f.rl && els.bars.scrollWidth > els.bars.clientWidth) { // phones: keep "now" in view as the timeline scrolls
          const frac = (40 + (Math.min(f.rl.t, 24) / (f.rl.kind === 'leaky' ? 32 : 24)) * 580) / 640;
          els.bars.scrollLeft = Math.max(0, frac * els.bars.scrollWidth - els.bars.clientWidth / 2);
        } els.note.innerHTML = `${YTB.esc(f.note || '')}${f.info ? `<small>${YTB.esc(f.info)}</small>` : ''}`; return; }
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
  const LINKS = {"bubble-sort":[{"t":"Sort an Array","u":"https://leetcode.com/problems/sort-an-array/"},{"t":"Height Checker","u":"https://leetcode.com/problems/height-checker/"},{"t":"Sort Colors","u":"https://leetcode.com/problems/sort-colors/"}],"selection-sort":[{"t":"Sort an Array","u":"https://leetcode.com/problems/sort-an-array/"},{"t":"Minimum Number of Moves to Seat Everyone","u":"https://leetcode.com/problems/minimum-number-of-moves-to-seat-everyone/"},{"t":"Relative Sort Array","u":"https://leetcode.com/problems/relative-sort-array/"}],"insertion-sort":[{"t":"Insertion Sort List","u":"https://leetcode.com/problems/insertion-sort-list/"},{"t":"Sort an Array","u":"https://leetcode.com/problems/sort-an-array/"},{"t":"Sort Colors","u":"https://leetcode.com/problems/sort-colors/"}],"merge-sort":[{"t":"Sort List","u":"https://leetcode.com/problems/sort-list/"},{"t":"Count of Smaller Numbers After Self","u":"https://leetcode.com/problems/count-of-smaller-numbers-after-self/"},{"t":"Reverse Pairs","u":"https://leetcode.com/problems/reverse-pairs/"},{"t":"Sort an Array","u":"https://leetcode.com/problems/sort-an-array/"}],"quick-sort":[{"t":"Sort an Array","u":"https://leetcode.com/problems/sort-an-array/"},{"t":"Kth Largest Element in an Array","u":"https://leetcode.com/problems/kth-largest-element-in-an-array/"},{"t":"Sort Colors","u":"https://leetcode.com/problems/sort-colors/"}],"heap-sort":[{"t":"Sort an Array","u":"https://leetcode.com/problems/sort-an-array/"},{"t":"Kth Largest Element in an Array","u":"https://leetcode.com/problems/kth-largest-element-in-an-array/"},{"t":"Last Stone Weight","u":"https://leetcode.com/problems/last-stone-weight/"}],"counting-sort":[{"t":"Relative Sort Array","u":"https://leetcode.com/problems/relative-sort-array/"},{"t":"Height Checker","u":"https://leetcode.com/problems/height-checker/"},{"t":"Sort Characters By Frequency","u":"https://leetcode.com/problems/sort-characters-by-frequency/"},{"t":"H-Index","u":"https://leetcode.com/problems/h-index/"}],"sorting-compared":[{"t":"Sort an Array","u":"https://leetcode.com/problems/sort-an-array/"},{"t":"Largest Number","u":"https://leetcode.com/problems/largest-number/"},{"t":"Sort Colors","u":"https://leetcode.com/problems/sort-colors/"}],"radix-sort":[{"t":"Maximum Gap","u":"https://leetcode.com/problems/maximum-gap/"},{"t":"Sort an Array","u":"https://leetcode.com/problems/sort-an-array/"},{"t":"Top K Frequent Elements","u":"https://leetcode.com/problems/top-k-frequent-elements/"}],"linear-search":[{"t":"Find Numbers with Even Number of Digits","u":"https://leetcode.com/problems/find-numbers-with-even-number-of-digits/"},{"t":"Find the Index of the First Occurrence in a String","u":"https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/"},{"t":"Check If N and Its Double Exist","u":"https://leetcode.com/problems/check-if-n-and-its-double-exist/"}],"binary-search":[{"t":"Binary Search","u":"https://leetcode.com/problems/binary-search/"},{"t":"Search Insert Position","u":"https://leetcode.com/problems/search-insert-position/"},{"t":"Guess Number Higher or Lower","u":"https://leetcode.com/problems/guess-number-higher-or-lower/"},{"t":"Sqrt(x)","u":"https://leetcode.com/problems/sqrtx/"}],"lower-upper-bound":[{"t":"Find First and Last Position of Element in Sorted Array","u":"https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/"},{"t":"Search Insert Position","u":"https://leetcode.com/problems/search-insert-position/"},{"t":"Find Smallest Letter Greater Than Target","u":"https://leetcode.com/problems/find-smallest-letter-greater-than-target/"},{"t":"Time Based Key-Value Store","u":"https://leetcode.com/problems/time-based-key-value-store/"}],"binary-search-answer":[{"t":"Koko Eating Bananas","u":"https://leetcode.com/problems/koko-eating-bananas/"},{"t":"Capacity To Ship Packages Within D Days","u":"https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/"},{"t":"Split Array Largest Sum","u":"https://leetcode.com/problems/split-array-largest-sum/"},{"t":"Minimum Number of Days to Make m Bouquets","u":"https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/"}],"modified-binary-search":[{"t":"Search in Rotated Sorted Array","u":"https://leetcode.com/problems/search-in-rotated-sorted-array/"},{"t":"Find Minimum in Rotated Sorted Array","u":"https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/"},{"t":"Find Peak Element","u":"https://leetcode.com/problems/find-peak-element/"},{"t":"Single Element in a Sorted Array","u":"https://leetcode.com/problems/single-element-in-a-sorted-array/"}],"merge-algorithm":[{"t":"Merge Sorted Array","u":"https://leetcode.com/problems/merge-sorted-array/"},{"t":"Merge Two Sorted Lists","u":"https://leetcode.com/problems/merge-two-sorted-lists/"},{"t":"Squares of a Sorted Array","u":"https://leetcode.com/problems/squares-of-a-sorted-array/"}],"partition":[{"t":"Sort Colors","u":"https://leetcode.com/problems/sort-colors/"},{"t":"Move Zeroes","u":"https://leetcode.com/problems/move-zeroes/"},{"t":"Sort Array By Parity","u":"https://leetcode.com/problems/sort-array-by-parity/"},{"t":"Kth Largest Element in an Array","u":"https://leetcode.com/problems/kth-largest-element-in-an-array/"}],"sort-012":[{"t":"Sort Colors","u":"https://leetcode.com/problems/sort-colors/"},{"t":"Sort Array By Parity II","u":"https://leetcode.com/problems/sort-array-by-parity-ii/"},{"t":"Partition Array According to Given Pivot","u":"https://leetcode.com/problems/partition-array-according-to-given-pivot/"}],"two-pointers":[{"t":"Two Sum II - Input Array Is Sorted","u":"https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/"},{"t":"3Sum","u":"https://leetcode.com/problems/3sum/"},{"t":"Container With Most Water","u":"https://leetcode.com/problems/container-with-most-water/"},{"t":"Valid Palindrome","u":"https://leetcode.com/problems/valid-palindrome/"}],"sliding-window-fixed":[{"t":"Maximum Average Subarray I","u":"https://leetcode.com/problems/maximum-average-subarray-i/"},{"t":"Sliding Window Maximum","u":"https://leetcode.com/problems/sliding-window-maximum/"},{"t":"Find All Anagrams in a String","u":"https://leetcode.com/problems/find-all-anagrams-in-a-string/"},{"t":"Maximum Number of Vowels in a Substring of Given Length","u":"https://leetcode.com/problems/maximum-number-of-vowels-in-a-substring-of-given-length/"}],"sliding-window-variable":[{"t":"Longest Substring Without Repeating Characters","u":"https://leetcode.com/problems/longest-substring-without-repeating-characters/"},{"t":"Minimum Size Subarray Sum","u":"https://leetcode.com/problems/minimum-size-subarray-sum/"},{"t":"Longest Repeating Character Replacement","u":"https://leetcode.com/problems/longest-repeating-character-replacement/"},{"t":"Minimum Window Substring","u":"https://leetcode.com/problems/minimum-window-substring/"}],"prefix-sum":[{"t":"Range Sum Query - Immutable","u":"https://leetcode.com/problems/range-sum-query-immutable/"},{"t":"Subarray Sum Equals K","u":"https://leetcode.com/problems/subarray-sum-equals-k/"},{"t":"Find Pivot Index","u":"https://leetcode.com/problems/find-pivot-index/"},{"t":"Contiguous Array","u":"https://leetcode.com/problems/contiguous-array/"}],"kadane":[{"t":"Maximum Subarray","u":"https://leetcode.com/problems/maximum-subarray/"},{"t":"Maximum Product Subarray","u":"https://leetcode.com/problems/maximum-product-subarray/"},{"t":"Maximum Sum Circular Subarray","u":"https://leetcode.com/problems/maximum-sum-circular-subarray/"},{"t":"Best Time to Buy and Sell Stock","u":"https://leetcode.com/problems/best-time-to-buy-and-sell-stock/"}],"hashing":[{"t":"Two Sum","u":"https://leetcode.com/problems/two-sum/"},{"t":"Contains Duplicate","u":"https://leetcode.com/problems/contains-duplicate/"},{"t":"Group Anagrams","u":"https://leetcode.com/problems/group-anagrams/"},{"t":"Longest Consecutive Sequence","u":"https://leetcode.com/problems/longest-consecutive-sequence/"}],"cyclic-sort":[{"t":"Missing Number","u":"https://leetcode.com/problems/missing-number/"},{"t":"Find All Numbers Disappeared in an Array","u":"https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/"},{"t":"Find the Duplicate Number","u":"https://leetcode.com/problems/find-the-duplicate-number/"},{"t":"First Missing Positive","u":"https://leetcode.com/problems/first-missing-positive/"}],"difference-array":[{"t":"Corporate Flight Bookings","u":"https://leetcode.com/problems/corporate-flight-bookings/"},{"t":"Car Pooling","u":"https://leetcode.com/problems/car-pooling/"},{"t":"Range Addition II","u":"https://leetcode.com/problems/range-addition-ii/"},{"t":"Shifting Letters II","u":"https://leetcode.com/problems/shifting-letters-ii/"}],"index-marking":[{"t":"Find All Duplicates in an Array","u":"https://leetcode.com/problems/find-all-duplicates-in-an-array/"},{"t":"Find All Numbers Disappeared in an Array","u":"https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/"},{"t":"First Missing Positive","u":"https://leetcode.com/problems/first-missing-positive/"},{"t":"Set Mismatch","u":"https://leetcode.com/problems/set-mismatch/"}],"prefix-suffix":[{"t":"Product of Array Except Self","u":"https://leetcode.com/problems/product-of-array-except-self/"},{"t":"Trapping Rain Water","u":"https://leetcode.com/problems/trapping-rain-water/"},{"t":"Find Pivot Index","u":"https://leetcode.com/problems/find-pivot-index/"},{"t":"Candy","u":"https://leetcode.com/problems/candy/"}],"boyer-moore":[{"t":"Majority Element","u":"https://leetcode.com/problems/majority-element/"},{"t":"Majority Element II","u":"https://leetcode.com/problems/majority-element-ii/"}],"spiral-traversal":[{"t":"Spiral Matrix","u":"https://leetcode.com/problems/spiral-matrix/"},{"t":"Spiral Matrix II","u":"https://leetcode.com/problems/spiral-matrix-ii/"},{"t":"Diagonal Traverse","u":"https://leetcode.com/problems/diagonal-traverse/"}],"rotate-matrix":[{"t":"Rotate Image","u":"https://leetcode.com/problems/rotate-image/"},{"t":"Transpose Matrix","u":"https://leetcode.com/problems/transpose-matrix/"},{"t":"Determine Whether Matrix Can Be Obtained By Rotation","u":"https://leetcode.com/problems/determine-whether-matrix-can-be-obtained-by-rotation/"},{"t":"Set Matrix Zeroes","u":"https://leetcode.com/problems/set-matrix-zeroes/"}],"flood-fill":[{"t":"Flood Fill","u":"https://leetcode.com/problems/flood-fill/"},{"t":"Number of Islands","u":"https://leetcode.com/problems/number-of-islands/"},{"t":"Max Area of Island","u":"https://leetcode.com/problems/max-area-of-island/"},{"t":"Surrounded Regions","u":"https://leetcode.com/problems/surrounded-regions/"},{"t":"Pacific Atlantic Water Flow","u":"https://leetcode.com/problems/pacific-atlantic-water-flow/"}],"sorted-matrix-search":[{"t":"Search a 2D Matrix II","u":"https://leetcode.com/problems/search-a-2d-matrix-ii/"},{"t":"Search a 2D Matrix","u":"https://leetcode.com/problems/search-a-2d-matrix/"},{"t":"Count Negative Numbers in a Sorted Matrix","u":"https://leetcode.com/problems/count-negative-numbers-in-a-sorted-matrix/"},{"t":"Kth Smallest Element in a Sorted Matrix","u":"https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/"}],"fast-slow-pointers":[{"t":"Linked List Cycle","u":"https://leetcode.com/problems/linked-list-cycle/"},{"t":"Linked List Cycle II","u":"https://leetcode.com/problems/linked-list-cycle-ii/"},{"t":"Middle of the Linked List","u":"https://leetcode.com/problems/middle-of-the-linked-list/"},{"t":"Happy Number","u":"https://leetcode.com/problems/happy-number/"}],"reverse-linked-list":[{"t":"Reverse Linked List","u":"https://leetcode.com/problems/reverse-linked-list/"},{"t":"Reverse Linked List II","u":"https://leetcode.com/problems/reverse-linked-list-ii/"},{"t":"Palindrome Linked List","u":"https://leetcode.com/problems/palindrome-linked-list/"},{"t":"Reorder List","u":"https://leetcode.com/problems/reorder-list/"}],"dummy-node":[{"t":"Merge Two Sorted Lists","u":"https://leetcode.com/problems/merge-two-sorted-lists/"},{"t":"Remove Linked List Elements","u":"https://leetcode.com/problems/remove-linked-list-elements/"},{"t":"Remove Nth Node From End of List","u":"https://leetcode.com/problems/remove-nth-node-from-end-of-list/"},{"t":"Partition List","u":"https://leetcode.com/problems/partition-list/"}],"reverse-k-group":[{"t":"Reverse Nodes in k-Group","u":"https://leetcode.com/problems/reverse-nodes-in-k-group/"},{"t":"Swap Nodes in Pairs","u":"https://leetcode.com/problems/swap-nodes-in-pairs/"},{"t":"Reverse Linked List II","u":"https://leetcode.com/problems/reverse-linked-list-ii/"},{"t":"Rotate List","u":"https://leetcode.com/problems/rotate-list/"}],"stack-matching":[{"t":"Valid Parentheses","u":"https://leetcode.com/problems/valid-parentheses/"},{"t":"Evaluate Reverse Polish Notation","u":"https://leetcode.com/problems/evaluate-reverse-polish-notation/"},{"t":"Decode String","u":"https://leetcode.com/problems/decode-string/"},{"t":"Basic Calculator II","u":"https://leetcode.com/problems/basic-calculator-ii/"}],"min-stack":[{"t":"Min Stack","u":"https://leetcode.com/problems/min-stack/"},{"t":"Maximum Frequency Stack","u":"https://leetcode.com/problems/maximum-frequency-stack/"},{"t":"Implement Queue using Stacks","u":"https://leetcode.com/problems/implement-queue-using-stacks/"}],"monotonic-stack":[{"t":"Daily Temperatures","u":"https://leetcode.com/problems/daily-temperatures/"},{"t":"Next Greater Element I","u":"https://leetcode.com/problems/next-greater-element-i/"},{"t":"Largest Rectangle in Histogram","u":"https://leetcode.com/problems/largest-rectangle-in-histogram/"},{"t":"Online Stock Span","u":"https://leetcode.com/problems/online-stock-span/"}],"monotonic-deque":[{"t":"Sliding Window Maximum","u":"https://leetcode.com/problems/sliding-window-maximum/"},{"t":"Shortest Subarray with Sum at Least K","u":"https://leetcode.com/problems/shortest-subarray-with-sum-at-least-k/"},{"t":"Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit","u":"https://leetcode.com/problems/longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit/"},{"t":"Constrained Subsequence Sum","u":"https://leetcode.com/problems/constrained-subsequence-sum/"}],"recursion-basics":[{"t":"Fibonacci Number","u":"https://leetcode.com/problems/fibonacci-number/"},{"t":"Pow(x, n)","u":"https://leetcode.com/problems/powx-n/"},{"t":"Reverse String","u":"https://leetcode.com/problems/reverse-string/"},{"t":"Merge Two Sorted Lists","u":"https://leetcode.com/problems/merge-two-sorted-lists/"}],"subsets":[{"t":"Subsets","u":"https://leetcode.com/problems/subsets/"},{"t":"Subsets II","u":"https://leetcode.com/problems/subsets-ii/"},{"t":"Letter Case Permutation","u":"https://leetcode.com/problems/letter-case-permutation/"}],"permutations":[{"t":"Permutations","u":"https://leetcode.com/problems/permutations/"},{"t":"Permutations II","u":"https://leetcode.com/problems/permutations-ii/"},{"t":"Next Permutation","u":"https://leetcode.com/problems/next-permutation/"}],"backtracking":[{"t":"Combination Sum","u":"https://leetcode.com/problems/combination-sum/"},{"t":"N-Queens","u":"https://leetcode.com/problems/n-queens/"},{"t":"Word Search","u":"https://leetcode.com/problems/word-search/"},{"t":"Palindrome Partitioning","u":"https://leetcode.com/problems/palindrome-partitioning/"}],"tree-traversals":[{"t":"Binary Tree Inorder Traversal","u":"https://leetcode.com/problems/binary-tree-inorder-traversal/"},{"t":"Binary Tree Preorder Traversal","u":"https://leetcode.com/problems/binary-tree-preorder-traversal/"},{"t":"Binary Tree Postorder Traversal","u":"https://leetcode.com/problems/binary-tree-postorder-traversal/"},{"t":"Construct Binary Tree from Preorder and Inorder Traversal","u":"https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/"}],"level-order":[{"t":"Binary Tree Level Order Traversal","u":"https://leetcode.com/problems/binary-tree-level-order-traversal/"},{"t":"Binary Tree Right Side View","u":"https://leetcode.com/problems/binary-tree-right-side-view/"},{"t":"Binary Tree Zigzag Level Order Traversal","u":"https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/"},{"t":"Minimum Depth of Binary Tree","u":"https://leetcode.com/problems/minimum-depth-of-binary-tree/"}],"bst-operations":[{"t":"Search in a Binary Search Tree","u":"https://leetcode.com/problems/search-in-a-binary-search-tree/"},{"t":"Insert into a Binary Search Tree","u":"https://leetcode.com/problems/insert-into-a-binary-search-tree/"},{"t":"Delete Node in a BST","u":"https://leetcode.com/problems/delete-node-in-a-bst/"},{"t":"Kth Smallest Element in a BST","u":"https://leetcode.com/problems/kth-smallest-element-in-a-bst/"}],"tree-dfs-values":[{"t":"Maximum Depth of Binary Tree","u":"https://leetcode.com/problems/maximum-depth-of-binary-tree/"},{"t":"Diameter of Binary Tree","u":"https://leetcode.com/problems/diameter-of-binary-tree/"},{"t":"Balanced Binary Tree","u":"https://leetcode.com/problems/balanced-binary-tree/"},{"t":"Binary Tree Maximum Path Sum","u":"https://leetcode.com/problems/binary-tree-maximum-path-sum/"}],"lca":[{"t":"Lowest Common Ancestor of a Binary Search Tree","u":"https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/"},{"t":"Lowest Common Ancestor of a Binary Tree","u":"https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/"},{"t":"Lowest Common Ancestor of Deepest Leaves","u":"https://leetcode.com/problems/lowest-common-ancestor-of-deepest-leaves/"}],"serialize-tree":[{"t":"Serialize and Deserialize Binary Tree","u":"https://leetcode.com/problems/serialize-and-deserialize-binary-tree/"},{"t":"Serialize and Deserialize BST","u":"https://leetcode.com/problems/serialize-and-deserialize-bst/"},{"t":"Find Duplicate Subtrees","u":"https://leetcode.com/problems/find-duplicate-subtrees/"}],"validate-bst":[{"t":"Validate Binary Search Tree","u":"https://leetcode.com/problems/validate-binary-search-tree/"},{"t":"Recover Binary Search Tree","u":"https://leetcode.com/problems/recover-binary-search-tree/"},{"t":"Maximum Sum BST in Binary Tree","u":"https://leetcode.com/problems/maximum-sum-bst-in-binary-tree/"}],"heap-operations":[{"t":"Kth Largest Element in a Stream","u":"https://leetcode.com/problems/kth-largest-element-in-a-stream/"},{"t":"Last Stone Weight","u":"https://leetcode.com/problems/last-stone-weight/"},{"t":"Merge k Sorted Lists","u":"https://leetcode.com/problems/merge-k-sorted-lists/"}],"top-k":[{"t":"Kth Largest Element in an Array","u":"https://leetcode.com/problems/kth-largest-element-in-an-array/"},{"t":"Top K Frequent Elements","u":"https://leetcode.com/problems/top-k-frequent-elements/"},{"t":"K Closest Points to Origin","u":"https://leetcode.com/problems/k-closest-points-to-origin/"},{"t":"Top K Frequent Words","u":"https://leetcode.com/problems/top-k-frequent-words/"}],"two-heaps":[{"t":"Find Median from Data Stream","u":"https://leetcode.com/problems/find-median-from-data-stream/"},{"t":"Sliding Window Median","u":"https://leetcode.com/problems/sliding-window-median/"},{"t":"IPO","u":"https://leetcode.com/problems/ipo/"}],"k-way-merge":[{"t":"Merge k Sorted Lists","u":"https://leetcode.com/problems/merge-k-sorted-lists/"},{"t":"Kth Smallest Element in a Sorted Matrix","u":"https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/"},{"t":"Find K Pairs with Smallest Sums","u":"https://leetcode.com/problems/find-k-pairs-with-smallest-sums/"},{"t":"Smallest Range Covering Elements from K Lists","u":"https://leetcode.com/problems/smallest-range-covering-elements-from-k-lists/"}],"heap-scheduling":[{"t":"Task Scheduler","u":"https://leetcode.com/problems/task-scheduler/"},{"t":"Single-Threaded CPU","u":"https://leetcode.com/problems/single-threaded-cpu/"},{"t":"Process Tasks Using Servers","u":"https://leetcode.com/problems/process-tasks-using-servers/"},{"t":"Meeting Rooms III","u":"https://leetcode.com/problems/meeting-rooms-iii/"}],"bfs":[{"t":"Keys and Rooms","u":"https://leetcode.com/problems/keys-and-rooms/"},{"t":"Word Ladder","u":"https://leetcode.com/problems/word-ladder/"},{"t":"Minimum Genetic Mutation","u":"https://leetcode.com/problems/minimum-genetic-mutation/"}],"dfs":[{"t":"Number of Provinces","u":"https://leetcode.com/problems/number-of-provinces/"},{"t":"Find if Path Exists in Graph","u":"https://leetcode.com/problems/find-if-path-exists-in-graph/"},{"t":"Clone Graph","u":"https://leetcode.com/problems/clone-graph/"}],"topological-sort":[{"t":"Course Schedule","u":"https://leetcode.com/problems/course-schedule/"},{"t":"Course Schedule II","u":"https://leetcode.com/problems/course-schedule-ii/"},{"t":"Find Eventual Safe States","u":"https://leetcode.com/problems/find-eventual-safe-states/"},{"t":"Minimum Height Trees","u":"https://leetcode.com/problems/minimum-height-trees/"},{"t":"Parallel Courses III","u":"https://leetcode.com/problems/parallel-courses-iii/"}],"cycle-detection":[{"t":"Redundant Connection","u":"https://leetcode.com/problems/redundant-connection/"},{"t":"Course Schedule","u":"https://leetcode.com/problems/course-schedule/"},{"t":"Find Eventual Safe States","u":"https://leetcode.com/problems/find-eventual-safe-states/"}],"union-find":[{"t":"Number of Operations to Make Network Connected","u":"https://leetcode.com/problems/number-of-operations-to-make-network-connected/"},{"t":"Accounts Merge","u":"https://leetcode.com/problems/accounts-merge/"},{"t":"Most Stones Removed with Same Row or Column","u":"https://leetcode.com/problems/most-stones-removed-with-same-row-or-column/"},{"t":"Making A Large Island","u":"https://leetcode.com/problems/making-a-large-island/"},{"t":"Redundant Connection","u":"https://leetcode.com/problems/redundant-connection/"}],"kruskal":[{"t":"Min Cost to Connect All Points","u":"https://leetcode.com/problems/min-cost-to-connect-all-points/"},{"t":"Find Critical and Pseudo-Critical Edges in Minimum Spanning Tree","u":"https://leetcode.com/problems/find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree/"}],"prim":[{"t":"Min Cost to Connect All Points","u":"https://leetcode.com/problems/min-cost-to-connect-all-points/"},{"t":"Find Critical and Pseudo-Critical Edges in Minimum Spanning Tree","u":"https://leetcode.com/problems/find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree/"}],"dijkstra":[{"t":"Network Delay Time","u":"https://leetcode.com/problems/network-delay-time/"},{"t":"Path With Minimum Effort","u":"https://leetcode.com/problems/path-with-minimum-effort/"},{"t":"Number of Ways to Arrive at Destination","u":"https://leetcode.com/problems/number-of-ways-to-arrive-at-destination/"}],"bellman-ford":[{"t":"Cheapest Flights Within K Stops","u":"https://leetcode.com/problems/cheapest-flights-within-k-stops/"},{"t":"Network Delay Time","u":"https://leetcode.com/problems/network-delay-time/"}],"bipartite":[{"t":"Is Graph Bipartite","u":"https://leetcode.com/problems/is-graph-bipartite/"},{"t":"Possible Bipartition","u":"https://leetcode.com/problems/possible-bipartition/"}],"floyd-warshall":[{"t":"Find the City With the Smallest Number of Neighbors at a Threshold Distance","u":"https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/"},{"t":"Course Schedule IV","u":"https://leetcode.com/problems/course-schedule-iv/"},{"t":"Evaluate Division","u":"https://leetcode.com/problems/evaluate-division/"}],"grid-bfs":[{"t":"Rotting Oranges","u":"https://leetcode.com/problems/rotting-oranges/"},{"t":"01 Matrix","u":"https://leetcode.com/problems/01-matrix/"},{"t":"Shortest Path in Binary Matrix","u":"https://leetcode.com/problems/shortest-path-in-binary-matrix/"},{"t":"As Far from Land as Possible","u":"https://leetcode.com/problems/as-far-from-land-as-possible/"}],"interval-scheduling":[{"t":"Non-overlapping Intervals","u":"https://leetcode.com/problems/non-overlapping-intervals/"},{"t":"Minimum Number of Arrows to Burst Balloons","u":"https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/"},{"t":"Maximum Length of Pair Chain","u":"https://leetcode.com/problems/maximum-length-of-pair-chain/"}],"merge-intervals":[{"t":"Merge Intervals","u":"https://leetcode.com/problems/merge-intervals/"},{"t":"Insert Interval","u":"https://leetcode.com/problems/insert-interval/"},{"t":"Interval List Intersections","u":"https://leetcode.com/problems/interval-list-intersections/"},{"t":"Remove Covered Intervals","u":"https://leetcode.com/problems/remove-covered-intervals/"}],"sweep-line":[{"t":"Car Pooling","u":"https://leetcode.com/problems/car-pooling/"},{"t":"My Calendar II","u":"https://leetcode.com/problems/my-calendar-ii/"},{"t":"The Skyline Problem","u":"https://leetcode.com/problems/the-skyline-problem/"},{"t":"Maximum Population Year","u":"https://leetcode.com/problems/maximum-population-year/"}],"greedy-choice":[{"t":"Jump Game","u":"https://leetcode.com/problems/jump-game/"},{"t":"Jump Game II","u":"https://leetcode.com/problems/jump-game-ii/"},{"t":"Gas Station","u":"https://leetcode.com/problems/gas-station/"},{"t":"Partition Labels","u":"https://leetcode.com/problems/partition-labels/"}],"memoization":[{"t":"Climbing Stairs","u":"https://leetcode.com/problems/climbing-stairs/"},{"t":"Fibonacci Number","u":"https://leetcode.com/problems/fibonacci-number/"},{"t":"House Robber","u":"https://leetcode.com/problems/house-robber/"},{"t":"Target Sum","u":"https://leetcode.com/problems/target-sum/"}],"tabulation":[{"t":"Coin Change","u":"https://leetcode.com/problems/coin-change/"},{"t":"House Robber","u":"https://leetcode.com/problems/house-robber/"},{"t":"Min Cost Climbing Stairs","u":"https://leetcode.com/problems/min-cost-climbing-stairs/"},{"t":"Decode Ways","u":"https://leetcode.com/problems/decode-ways/"}],"knapsack-01":[{"t":"Partition Equal Subset Sum","u":"https://leetcode.com/problems/partition-equal-subset-sum/"},{"t":"Target Sum","u":"https://leetcode.com/problems/target-sum/"},{"t":"Last Stone Weight II","u":"https://leetcode.com/problems/last-stone-weight-ii/"},{"t":"Ones and Zeroes","u":"https://leetcode.com/problems/ones-and-zeroes/"}],"unbounded-knapsack":[{"t":"Coin Change","u":"https://leetcode.com/problems/coin-change/"},{"t":"Coin Change II","u":"https://leetcode.com/problems/coin-change-ii/"},{"t":"Perfect Squares","u":"https://leetcode.com/problems/perfect-squares/"},{"t":"Combination Sum IV","u":"https://leetcode.com/problems/combination-sum-iv/"}],"lcs":[{"t":"Longest Common Subsequence","u":"https://leetcode.com/problems/longest-common-subsequence/"},{"t":"Edit Distance","u":"https://leetcode.com/problems/edit-distance/"},{"t":"Delete Operation for Two Strings","u":"https://leetcode.com/problems/delete-operation-for-two-strings/"},{"t":"Distinct Subsequences","u":"https://leetcode.com/problems/distinct-subsequences/"}],"lis":[{"t":"Longest Increasing Subsequence","u":"https://leetcode.com/problems/longest-increasing-subsequence/"},{"t":"Number of Longest Increasing Subsequence","u":"https://leetcode.com/problems/number-of-longest-increasing-subsequence/"},{"t":"Russian Doll Envelopes","u":"https://leetcode.com/problems/russian-doll-envelopes/"},{"t":"Largest Divisible Subset","u":"https://leetcode.com/problems/largest-divisible-subset/"}],"grid-dp":[{"t":"Unique Paths","u":"https://leetcode.com/problems/unique-paths/"},{"t":"Unique Paths II","u":"https://leetcode.com/problems/unique-paths-ii/"},{"t":"Minimum Path Sum","u":"https://leetcode.com/problems/minimum-path-sum/"},{"t":"Maximal Square","u":"https://leetcode.com/problems/maximal-square/"}],"palindrome-dp":[{"t":"Longest Palindromic Subsequence","u":"https://leetcode.com/problems/longest-palindromic-subsequence/"},{"t":"Palindromic Substrings","u":"https://leetcode.com/problems/palindromic-substrings/"},{"t":"Minimum Insertion Steps to Make a String Palindrome","u":"https://leetcode.com/problems/minimum-insertion-steps-to-make-a-string-palindrome/"}],"interval-dp":[{"t":"Burst Balloons","u":"https://leetcode.com/problems/burst-balloons/"},{"t":"Minimum Cost to Cut a Stick","u":"https://leetcode.com/problems/minimum-cost-to-cut-a-stick/"},{"t":"Minimum Score Triangulation of Polygon","u":"https://leetcode.com/problems/minimum-score-triangulation-of-polygon/"},{"t":"Unique Binary Search Trees","u":"https://leetcode.com/problems/unique-binary-search-trees/"}],"state-machine-dp":[{"t":"Best Time to Buy and Sell Stock with Cooldown","u":"https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/"},{"t":"Best Time to Buy and Sell Stock with Transaction Fee","u":"https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-transaction-fee/"},{"t":"Best Time to Buy and Sell Stock III","u":"https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/"},{"t":"Best Time to Buy and Sell Stock IV","u":"https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/"}],"tree-dp":[{"t":"House Robber III","u":"https://leetcode.com/problems/house-robber-iii/"},{"t":"Binary Tree Maximum Path Sum","u":"https://leetcode.com/problems/binary-tree-maximum-path-sum/"},{"t":"Binary Tree Cameras","u":"https://leetcode.com/problems/binary-tree-cameras/"},{"t":"Longest Path With Different Adjacent Characters","u":"https://leetcode.com/problems/longest-path-with-different-adjacent-characters/"}],"partition-dp":[{"t":"Word Break","u":"https://leetcode.com/problems/word-break/"},{"t":"Decode Ways","u":"https://leetcode.com/problems/decode-ways/"},{"t":"Palindrome Partitioning II","u":"https://leetcode.com/problems/palindrome-partitioning-ii/"},{"t":"Partition Array for Maximum Sum","u":"https://leetcode.com/problems/partition-array-for-maximum-sum/"}],"kmp":[{"t":"Find the Index of the First Occurrence in a String","u":"https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/"},{"t":"Repeated Substring Pattern","u":"https://leetcode.com/problems/repeated-substring-pattern/"},{"t":"Shortest Palindrome","u":"https://leetcode.com/problems/shortest-palindrome/"},{"t":"Longest Happy Prefix","u":"https://leetcode.com/problems/longest-happy-prefix/"}],"rabin-karp":[{"t":"Repeated DNA Sequences","u":"https://leetcode.com/problems/repeated-dna-sequences/"},{"t":"Find the Index of the First Occurrence in a String","u":"https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/"},{"t":"Longest Duplicate Substring","u":"https://leetcode.com/problems/longest-duplicate-substring/"}],"trie":[{"t":"Implement Trie (Prefix Tree)","u":"https://leetcode.com/problems/implement-trie-prefix-tree/"},{"t":"Design Add and Search Words Data Structure","u":"https://leetcode.com/problems/design-add-and-search-words-data-structure/"},{"t":"Word Search II","u":"https://leetcode.com/problems/word-search-ii/"},{"t":"Search Suggestions System","u":"https://leetcode.com/problems/search-suggestions-system/"}],"expand-center":[{"t":"Longest Palindromic Substring","u":"https://leetcode.com/problems/longest-palindromic-substring/"},{"t":"Palindromic Substrings","u":"https://leetcode.com/problems/palindromic-substrings/"},{"t":"Valid Palindrome II","u":"https://leetcode.com/problems/valid-palindrome-ii/"}],"anagram-window":[{"t":"Valid Anagram","u":"https://leetcode.com/problems/valid-anagram/"},{"t":"Find All Anagrams in a String","u":"https://leetcode.com/problems/find-all-anagrams-in-a-string/"},{"t":"Permutation in String","u":"https://leetcode.com/problems/permutation-in-string/"},{"t":"Group Anagrams","u":"https://leetcode.com/problems/group-anagrams/"}],"bit-basics":[{"t":"Number of 1 Bits","u":"https://leetcode.com/problems/number-of-1-bits/"},{"t":"Counting Bits","u":"https://leetcode.com/problems/counting-bits/"},{"t":"Power of Two","u":"https://leetcode.com/problems/power-of-two/"},{"t":"Reverse Bits","u":"https://leetcode.com/problems/reverse-bits/"}],"xor-tricks":[{"t":"Single Number","u":"https://leetcode.com/problems/single-number/"},{"t":"Missing Number","u":"https://leetcode.com/problems/missing-number/"},{"t":"Single Number III","u":"https://leetcode.com/problems/single-number-iii/"},{"t":"Find the Difference","u":"https://leetcode.com/problems/find-the-difference/"}],"bitmask-subsets":[{"t":"Subsets","u":"https://leetcode.com/problems/subsets/"},{"t":"Maximum Product of Word Lengths","u":"https://leetcode.com/problems/maximum-product-of-word-lengths/"},{"t":"Partition to K Equal Sum Subsets","u":"https://leetcode.com/problems/partition-to-k-equal-sum-subsets/"}],"gcd":[{"t":"Greatest Common Divisor of Strings","u":"https://leetcode.com/problems/greatest-common-divisor-of-strings/"},{"t":"Find Greatest Common Divisor of Array","u":"https://leetcode.com/problems/find-greatest-common-divisor-of-array/"},{"t":"Water and Jug Problem","u":"https://leetcode.com/problems/water-and-jug-problem/"}],"sieve":[{"t":"Count Primes","u":"https://leetcode.com/problems/count-primes/"},{"t":"Closest Prime Numbers in Range","u":"https://leetcode.com/problems/closest-prime-numbers-in-range/"},{"t":"Prime Arrangements","u":"https://leetcode.com/problems/prime-arrangements/"}],"fast-power":[{"t":"Pow(x, n)","u":"https://leetcode.com/problems/powx-n/"},{"t":"Super Pow","u":"https://leetcode.com/problems/super-pow/"},{"t":"Count Good Numbers","u":"https://leetcode.com/problems/count-good-numbers/"}],"merge-without-extra-space":[{"t":"Merge Sorted Array","u":"https://leetcode.com/problems/merge-sorted-array/"},{"t":"Duplicate Zeros","u":"https://leetcode.com/problems/duplicate-zeros/"}],"merge-two-sorted-lists":[{"t":"Merge Two Sorted Lists","u":"https://leetcode.com/problems/merge-two-sorted-lists/"},{"t":"Merge k Sorted Lists","u":"https://leetcode.com/problems/merge-k-sorted-lists/"},{"t":"Merge In Between Linked Lists","u":"https://leetcode.com/problems/merge-in-between-linked-lists/"}],"sliding-window-log":[{"t":"Number of Recent Calls","u":"https://leetcode.com/problems/number-of-recent-calls/"}],"fixed-window":[{"t":"Number of Recent Calls","u":"https://leetcode.com/problems/number-of-recent-calls/"}],"token-bucket":[],"leaky-bucket":[],"sliding-window-counter":[{"t":"Number of Recent Calls","u":"https://leetcode.com/problems/number-of-recent-calls/"}],"fenwick-tree":[{"t":"Range Sum Query - Mutable","u":"https://leetcode.com/problems/range-sum-query-mutable/"},{"t":"Count of Smaller Numbers After Self","u":"https://leetcode.com/problems/count-of-smaller-numbers-after-self/"},{"t":"Count of Range Sum","u":"https://leetcode.com/problems/count-of-range-sum/"},{"t":"Reverse Pairs","u":"https://leetcode.com/problems/reverse-pairs/"}],"segment-tree":[{"t":"Range Sum Query - Mutable","u":"https://leetcode.com/problems/range-sum-query-mutable/"},{"t":"My Calendar III","u":"https://leetcode.com/problems/my-calendar-iii/"},{"t":"Falling Squares","u":"https://leetcode.com/problems/falling-squares/"},{"t":"Range Module","u":"https://leetcode.com/problems/range-module/"}],"sparse-table":[{"t":"Sliding Window Maximum","u":"https://leetcode.com/problems/sliding-window-maximum/"},{"t":"Range Sum Query - Immutable","u":"https://leetcode.com/problems/range-sum-query-immutable/"}],"scc":[{"t":"Course Schedule IV","u":"https://leetcode.com/problems/course-schedule-iv/"},{"t":"Find Eventual Safe States","u":"https://leetcode.com/problems/find-eventual-safe-states/"},{"t":"Maximum Employees to Be Invited to a Meeting","u":"https://leetcode.com/problems/maximum-employees-to-be-invited-to-a-meeting/"}],"bridges":[{"t":"Critical Connections in a Network","u":"https://leetcode.com/problems/critical-connections-in-a-network/"},{"t":"Minimum Number of Days to Disconnect Island","u":"https://leetcode.com/problems/minimum-number-of-days-to-disconnect-island/"}],"clone-graph":[{"t":"Clone Graph","u":"https://leetcode.com/problems/clone-graph/"},{"t":"Copy List with Random Pointer","u":"https://leetcode.com/problems/copy-list-with-random-pointer/"}],"zero-one-bfs":[{"t":"Cheapest Flights Within K Stops","u":"https://leetcode.com/problems/cheapest-flights-within-k-stops/"},{"t":"Swim in Rising Water","u":"https://leetcode.com/problems/swim-in-rising-water/"},{"t":"Minimum Cost to Make at Least One Valid Path in a Grid","u":"https://leetcode.com/problems/minimum-cost-to-make-at-least-one-valid-path-in-a-grid/"},{"t":"Minimum Obstacle Removal to Reach Corner","u":"https://leetcode.com/problems/minimum-obstacle-removal-to-reach-corner/"}],"bitmask-dp":[{"t":"Shortest Path Visiting All Nodes","u":"https://leetcode.com/problems/shortest-path-visiting-all-nodes/"},{"t":"Partition to K Equal Sum Subsets","u":"https://leetcode.com/problems/partition-to-k-equal-sum-subsets/"},{"t":"Find the Shortest Superstring","u":"https://leetcode.com/problems/find-the-shortest-superstring/"},{"t":"Parallel Courses II","u":"https://leetcode.com/problems/parallel-courses-ii/"}],"digit-dp":[{"t":"Number of Digit One","u":"https://leetcode.com/problems/number-of-digit-one/"},{"t":"Count Numbers with Unique Digits","u":"https://leetcode.com/problems/count-numbers-with-unique-digits/"},{"t":"Numbers At Most N Given Digit Set","u":"https://leetcode.com/problems/numbers-at-most-n-given-digit-set/"},{"t":"Non-negative Integers without Consecutive Ones","u":"https://leetcode.com/problems/non-negative-integers-without-consecutive-ones/"}],"meet-in-middle":[{"t":"Closest Subsequence Sum","u":"https://leetcode.com/problems/closest-subsequence-sum/"},{"t":"Partition Array Into Two Arrays to Minimize Sum Difference","u":"https://leetcode.com/problems/partition-array-into-two-arrays-to-minimize-sum-difference/"}],"bidirectional-bfs":[{"t":"Open the Lock","u":"https://leetcode.com/problems/open-the-lock/"},{"t":"Word Ladder","u":"https://leetcode.com/problems/word-ladder/"},{"t":"Sliding Puzzle","u":"https://leetcode.com/problems/sliding-puzzle/"}],"graph-dp":[{"t":"Shortest Path Visiting All Nodes","u":"https://leetcode.com/problems/shortest-path-visiting-all-nodes/"},{"t":"Longest Increasing Path in a Matrix","u":"https://leetcode.com/problems/longest-increasing-path-in-a-matrix/"},{"t":"Evaluate Division","u":"https://leetcode.com/problems/evaluate-division/"}],"eulerian-path":[{"t":"Reconstruct Itinerary","u":"https://leetcode.com/problems/reconstruct-itinerary/"},{"t":"Valid Arrangement of Pairs","u":"https://leetcode.com/problems/valid-arrangement-of-pairs/"}],"graph-top-problems":[{"t":"Number of Islands","u":"https://leetcode.com/problems/number-of-islands/"},{"t":"Clone Graph","u":"https://leetcode.com/problems/clone-graph/"},{"t":"Course Schedule II","u":"https://leetcode.com/problems/course-schedule-ii/"},{"t":"Rotting Oranges","u":"https://leetcode.com/problems/rotting-oranges/"},{"t":"Word Ladder","u":"https://leetcode.com/problems/word-ladder/"},{"t":"Accounts Merge","u":"https://leetcode.com/problems/accounts-merge/"},{"t":"Network Delay Time","u":"https://leetcode.com/problems/network-delay-time/"},{"t":"Cheapest Flights Within K Stops","u":"https://leetcode.com/problems/cheapest-flights-within-k-stops/"},{"t":"Min Cost to Connect All Points","u":"https://leetcode.com/problems/min-cost-to-connect-all-points/"},{"t":"Pacific Atlantic Water Flow","u":"https://leetcode.com/problems/pacific-atlantic-water-flow/"}]};
  T.forEach((t) => { t.links = LINKS[t.key] || []; });
  // Graphs follow the playlist order: topics not in this list (if any) keep their place after these
  const GRAPH_ORDER = ["graph-basics", "dfs", "bfs", "flood-fill", "grid-bfs", "cycle-detection", "bipartite", "topological-sort", "union-find", "dijkstra", "zero-one-bfs", "bellman-ford", "floyd-warshall", "kruskal", "prim", "bidirectional-bfs", "graph-dp", "bridges", "scc", "eulerian-path", "graph-pick-algorithm", "graph-top-problems", "graph-mock-interview"];
  { const gi = T.findIndex((t) => t.cat === 'Graphs'), g = T.filter((t) => t.cat === 'Graphs'), rank = (t) => { const i = GRAPH_ORDER.indexOf(t.key); return i < 0 ? 1e9 : i; };
    g.sort((a, b) => rank(a) - rank(b)); const rest = T.filter((t) => t.cat !== 'Graphs'); rest.splice(gi, 0, ...g); T.splice(0, T.length, ...rest); }

  window.YTBDSA = { list: T, cats: ['Sorting', 'Searching', 'Building blocks', 'Matrix', 'Linked lists', 'Stacks & queues', 'Recursion & backtracking', 'Trees', 'Heaps', 'Graphs', 'Greedy', 'Dynamic programming', 'Strings', 'Bit manipulation', 'Math', 'Advanced', 'Problems', 'Rate limiters'], viz: V, player, get: (k) => T.find((t) => t.key === k) };
})();
