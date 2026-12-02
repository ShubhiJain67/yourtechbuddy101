# ================= Advanced =================
def _smaller_after(nums):
    vals = sorted(set(nums)); idx = {v: i + 1 for i, v in enumerate(vals)}; tree = [0] * (len(vals) + 1); out = []
    for x in reversed(nums):
        i = idx[x] - 1; s = 0
        while i > 0: s += tree[i]; i -= i & -i
        out.append(s); i = idx[x]
        while i < len(tree): tree[i] += 1; i += i & -i
    return out[::-1]
def _rmq_ops(nums, ops):
    a, out = list(nums), []
    for o in ops:
        if o[0] == 0: a[o[1]] = o[2]
        else: out.append(min(a[o[1]:o[2] + 1]))
    return out
def _scc(n, edges):
    g = [[] for _ in range(n)]; rg = [[] for _ in range(n)]
    for a, b in edges: g[a].append(b); rg[b].append(a)
    seen, order = [False] * n, []
    for s in range(n):
        if seen[s]: continue
        st = [(s, 0)]; seen[s] = True
        while st:
            u, i = st.pop()
            if i < len(g[u]):
                st.append((u, i + 1)); v = g[u][i]
                if not seen[v]: seen[v] = True; st.append((v, 0))
            else: order.append(u)
    seen, c = [False] * n, 0
    for s in reversed(order):
        if seen[s]: continue
        c += 1; st = [s]; seen[s] = True
        while st:
            u = st.pop()
            for v in rg[u]:
                if not seen[v]: seen[v] = True; st.append(v)
    return c
def _bridges(n, edges):
    g = [[] for _ in range(n)]
    for i, (a, b) in enumerate(edges): g[a].append((b, i)); g[b].append((a, i))
    disc, low, t_, out = [0] * n, [0] * n, [0], []
    import sys; sys.setrecursionlimit(100000)
    def dfs(u, pe):
        t_[0] += 1; disc[u] = low[u] = t_[0]
        for v, ei in g[u]:
            if ei == pe: continue
            if not disc[v]:
                dfs(v, ei); low[u] = min(low[u], low[v])
                if low[v] > disc[u]: out.append(sorted([u, v]))
            else: low[u] = min(low[u], disc[v])
    for s in range(n):
        if not disc[s]: dfs(s, -1)
    return sorted(out)
def _walls(g):
    R, C = len(g), len(g[0]); d = [[10**9] * C for _ in range(R)]; d[0][0] = 0; dq = deque([(0, 0)])
    while dq:
        i, j = dq.popleft()
        for x, y in ((i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)):
            if 0 <= x < R and 0 <= y < C and d[i][j] + g[x][y] < d[x][y]:
                d[x][y] = d[i][j] + g[x][y]
                (dq.appendleft if g[x][y] == 0 else dq.append)((x, y))
    return d[-1][-1]
def _assign(cost):
    n = len(cost); dp = [10**18] * (1 << n); dp[0] = 0
    for m in range(1 << n):
        i = bin(m).count('1')
        if i >= n or dp[m] >= 10**18: continue
        for j in range(n):
            if not m >> j & 1: dp[m | 1 << j] = min(dp[m | 1 << j], dp[m] + cost[i][j])
    return dp[-1] if n else 0
def _ones(n):
    c, p = 0, 1
    while p <= n:
        hi, cur, lo = n // (p * 10), (n // p) % 10, n % p
        c += hi * p + (p if cur > 1 else (lo + 1 if cur == 1 else 0)); p *= 10
    return c
def _gap(a):
    a = sorted(a); return max((y - x for x, y in zip(a, a[1:])), default=0)
def _closest(nums, target):
    h = len(nums) // 2
    def sums(arr):
        s = [0]
        for x in arr: s += [y + x for y in s]
        return s
    L, R = sums(nums[:h]), sorted(sums(nums[h:])); best = abs(target)
    for x in L:
        i = bisect.bisect_left(R, target - x)
        for j in (i - 1, i):
            if 0 <= j < len(R): best = min(best, abs(x + R[j] - target))
    return best
def _clone(adj): return adj
prob('fenwick-tree', 'Smaller numbers after self', 'countSmaller', [('nums', 'int[]')], 'int[]',
 'For every position, count how many numbers to its right are strictly smaller. Return the counts. Go right to left and keep a Fenwick tree of the values seen so far (compress values to ranks first).',
 _smaller_after,
 [t([5, 2, 6, 1]), t([-1, -1]), t([], c='Empty array', h=True), t([1], c='Single number', h=True), t([1, 2, 3], c='Increasing', h=True), t(G('ints', 100000, lo=-1000000, hi=1000000, seed=38), c='100,000 numbers (fast enough)', h=True)])
prob('segment-tree', 'Range minimum with updates', 'rangeMinOps', [('nums', 'int[]'), ('ops', 'int[][]')], 'int[]',
 'Process ops in order. [0, i, v] sets nums[i] = v. [1, l, r] asks for the minimum of nums[l..r] (inclusive). Return the answers to the questions in order. Each operation should be O(log n): use a segment tree.',
 _rmq_ops,
 [t([5, 2, 8, 6, 3, 7], [[1, 2, 4], [0, 4, 1], [1, 2, 4], [1, 0, 1]]), t([1, 3, 5], [[1, 0, 2], [0, 0, 9], [1, 0, 2]]), t([4], [[1, 0, 0], [0, 0, -5], [1, 0, 0]], c='Single element', h=True), t([2, 2], [[1, 0, 1]], c='No updates', h=True),
  t(G('ints', 20000, lo=-100000, hi=100000, seed=39), [[0, (i * 7) % 20000, (i * 13) % 1000] if i % 3 == 0 else [1, (i * 11) % 10000, 10000 + (i * 17) % 10000] for i in range(4000)], c='20,000 numbers, 4,000 operations (fast enough)', h=True)])
prob('sparse-table', 'Range minimum queries', 'rangeMin', [('nums', 'int[]'), ('queries', 'int[][]')], 'int[]',
 'nums never changes. For each query [l, r], return the minimum of nums[l..r] (inclusive). Build a sparse table in O(n log n) so each query is O(1).',
 lambda nums, qs: [min(nums[l:r + 1]) for l, r in qs],
 [t([2, 4, 3, 1, 6, 7, 8, 9, 1, 7], [[0, 4], [5, 7], [8, 9]]), t([7, 2, 3], [[0, 0], [0, 2]]), t([5], [[0, 0]], c='Single element', h=True), t([3, 3, 3], [[0, 2], [1, 1]], c='All equal', h=True),
  t(G('ints', 50000, lo=-1000000, hi=1000000, seed=40), [[(i * 37) % 25000, 25000 + (i * 53) % 25000] for i in range(3000)], c='50,000 numbers, 3,000 queries (fast enough)', h=True)])
prob('scc', 'Strongly connected components', 'countSCC', [('n', 'int'), ('edges', 'int[][]')], 'int',
 'A directed graph has nodes 0 to n - 1. Return how many strongly connected components it has (groups where every node can reach every other). Use Kosaraju (two DFS passes) or Tarjan.',
 _scc,
 [t(5, [[1, 0], [0, 2], [2, 1], [0, 3], [3, 4]]), t(8, [[0, 1], [1, 2], [2, 0], [2, 3], [3, 4], [4, 5], [5, 3], [6, 5]]), t(3, [], c='No edges', h=True), t(1, [[0, 0]], c='Self loop', h=True), t(4, [[0, 1], [1, 2], [2, 3], [3, 0]], c='One big cycle', h=True), t(30000, G('concat', parts=[G('chain', 30000), [[29999, 0]]]), c='30,000 nodes (fast enough)', h=True)])
prob('bridges', 'Critical connections', 'criticalConnections', [('n', 'int'), ('edges', 'int[][]')], 'int[][]',
 'An undirected connected graph has nodes 0 to n - 1. A bridge is an edge whose removal disconnects the graph. Return every bridge as [smaller, larger], sorted. Use one DFS with discovery times and low-link values.',
 _bridges,
 [t(4, [[0, 1], [1, 2], [2, 0], [1, 3]]), t(6, [[0, 1], [1, 2], [2, 0], [2, 3], [3, 4], [4, 5], [5, 3]]), t(2, [[0, 1]], c='Single edge', h=True), t(3, [[0, 1], [1, 2], [2, 0]], c='No bridges', h=True), t(5, [[0, 1], [1, 2], [2, 3], [3, 4]], c='Every edge is a bridge', h=True), t(3000, G('chain', 3000), c='3,000 nodes', h=True)])
prob('clone-graph', 'Clone a graph', 'cloneGraph', [('node', 'GraphNode')], 'GraphNode',
 'Return a deep copy of the connected undirected graph that contains node: brand-new nodes with the same values and the same connections. Keep a map from each original node to its copy. (Tests write the graph as an adjacency list: position i lists the neighbours of the node with value i + 1, and you get the node with value 1. Returning any original node fails the test.)',
 _clone,
 [t([[2, 4], [1, 3], [2, 4], [1, 3]]), t([[2], [1]]), t([], c='Empty graph', h=True), t([[]], c='Single node', h=True), t([[2, 3], [1, 3], [1, 2]], c='Triangle (a cycle)', h=True), t([[2] if i == 0 else [i, i + 2] if i < 1999 else [i] for i in range(2000)], c='2,000 nodes', h=True)])
prob('zero-one-bfs', 'Fewest walls to break', 'minWalls', [('grid', 'int[][]')], 'int',
 'Move up, down, left or right from the top-left cell to the bottom-right cell. Stepping onto a cell with 1 means breaking a wall and costs 1; a 0 cell is free (the start never costs). Return the fewest walls you must break. Use a deque: free moves go to the front, paid ones to the back.',
 _walls,
 [t([[0, 1, 1], [1, 1, 0], [1, 1, 0]]), t([[0, 1, 0, 0, 0], [0, 1, 0, 1, 0], [0, 0, 0, 1, 0]]), t([[0]], c='Single cell', h=True), t([[0, 1], [1, 1]], c='Every route breaks a wall', h=True), t([[0] * 120 for _ in range(120)], c='120 x 120 open grid', h=True), t([[(i * 7 + j * 3) % 4 // 3 for j in range(120)] for i in range(120)], c='120 x 120 grid (fast enough)', h=True)])
prob('bitmask-dp', 'Cheapest job assignment', 'minAssignment', [('cost', 'int[][]')], 'int',
 'cost[i][j] is the cost of person i doing job j (n x n, n ≤ 12). Every person does exactly one job and every job is done once. Return the cheapest total. dp[mask] = best cost when the jobs in mask are taken by the first popcount(mask) people.',
 _assign,
 [t([[9, 2, 7], [6, 4, 3], [5, 8, 1]]), t([[1, 2], [2, 1]]), t([[5]], c='One person', h=True), t([], c='Nobody', h=True), t([[(i * 31 + j * 17) % 50 + 1 for j in range(12)] for i in range(12)], c='12 people (fast enough)', h=True)])
prob('digit-dp', 'Count the digit one', 'countDigitOne', [('n', 'long')], 'long',
 'Return how many times the digit 1 is written when you write every number from 1 to n (n up to 10^15). Work digit by digit instead of looping over every number.',
 _ones,
 [t(13), t(100), t(0, c='n = 0', h=True), t(9, c='No ones below 10 except 1', h=True), t(111, c='Ones everywhere', h=True), t(10**15, c='n = 10^15 (fast enough)', h=True)])
prob('radix-sort', 'Maximum gap', 'maximumGap', [('nums', 'int[]')], 'int',
 'Return the largest difference between two neighbours once nums is sorted, or 0 if there are fewer than two numbers. Values are between 0 and 10^9. Aim for linear time with radix sort or buckets.',
 _gap,
 [t([3, 6, 9, 1]), t([10]), t([], c='Empty array', h=True), t([5, 5, 5], c='All equal', h=True), t([1, 1000000000], c='Huge gap', h=True), t(G('ints', 200000, lo=0, hi=1000000000, seed=41), c='200,000 numbers (fast enough)', h=True)])
prob('meet-in-middle', 'Closest subset sum', 'closestSubsetSum', [('nums', 'int[]'), ('target', 'long')], 'long',
 'nums has at most 32 numbers. Choose any subset (possibly empty) and return the smallest possible |sum - target|. 2^32 subsets is too many: list the subset sums of each half, sort one half and binary search it.',
 _closest,
 [t([5, -7, 3, 5], 6), t([7, -9, 15, -2], -5), t([1, 2, 3], -7), t([], 4, c='Empty array', h=True), t([10], 10, c='Exact match', h=True), t([(i * 7919) % 2001 - 1000 for i in range(1, 33)], 123456, c='32 numbers (fast enough)', h=True)])
