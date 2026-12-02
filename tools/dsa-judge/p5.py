# ================= Graphs =================
def _adj(n, edges, directed=False):
    g = [[] for _ in range(n)]
    for e in edges:
        g[e[0]].append(e[1])
        if not directed: g[e[1]].append(e[0])
    return g
def _bfs(n, edges, src, dst):
    g = _adj(n, edges); d = [-1] * n; d[src] = 0; q = deque([src])
    while q:
        u = q.popleft()
        for v in g[u]:
            if d[v] < 0: d[v] = d[u] + 1; q.append(v)
    return d[dst]
def _comps(n, edges):
    p = list(range(n))
    def f(x):
        while p[x] != x: p[x] = p[p[x]]; x = p[x]
        return x
    c = n
    for a, b in edges:
        ra, rb = f(a), f(b)
        if ra != rb: p[ra] = rb; c -= 1
    return c
def _topo(n, edges):
    g = _adj(n, edges, True); indeg = [0] * n
    for a, b in edges: indeg[b] += 1
    h = [i for i in range(n) if indeg[i] == 0]; heapq.heapify(h); out = []
    while h:
        u = heapq.heappop(h); out.append(u)
        for v in g[u]:
            indeg[v] -= 1
            if indeg[v] == 0: heapq.heappush(h, v)
    return out if len(out) == n else []
def _redundant(edges):
    p = {}
    def f(x):
        p.setdefault(x, x)
        while p[x] != x: p[x] = p[p[x]]; x = p[x]
        return x
    for a, b in edges:
        ra, rb = f(a), f(b)
        if ra == rb: return [a, b]
        p[ra] = rb
    return []
def _mst(n, edges):
    p = list(range(n))
    def f(x):
        while p[x] != x: p[x] = p[p[x]]; x = p[x]
        return x
    tot = used = 0
    for a, b, w in sorted(edges, key=lambda e: e[2]):
        ra, rb = f(a), f(b)
        if ra != rb: p[ra] = rb; tot += w; used += 1
    return tot if used == n - 1 or n <= 1 else -1
def _points(pts):
    n = len(pts)
    if n < 2: return 0
    dist = [float('inf')] * n; dist[0] = 0; seen = [False] * n; tot = 0
    for _ in range(n):
        u = min((d, i) for i, d in enumerate(dist) if not seen[i])[1]; seen[u] = True; tot += dist[u]
        for v in range(n):
            if not seen[v]: dist[v] = min(dist[v], abs(pts[u][0] - pts[v][0]) + abs(pts[u][1] - pts[v][1]))
    return tot
def _dij(n, edges, src):
    g = [[] for _ in range(n)]
    for a, b, w in edges: g[a].append((b, w))
    d = [float('inf')] * n; d[src] = 0; h = [(0, src)]
    while h:
        du, u = heapq.heappop(h)
        if du > d[u]: continue
        for v, w in g[u]:
            if du + w < d[v]: d[v] = du + w; heapq.heappush(h, (d[v], v))
    return [x if x != float('inf') else -1 for x in d]
def _kstops(n, flights, src, dst, k):
    d = [float('inf')] * n; d[src] = 0
    for _ in range(k + 1):
        nd = d[:]
        for a, b, w in flights:
            if d[a] + w < nd[b]: nd[b] = d[a] + w
        d = nd
    return d[dst] if d[dst] != float('inf') else -1
def _bip(n, edges):
    g = _adj(n, edges); col = [-1] * n
    for s in range(n):
        if col[s] >= 0: continue
        col[s] = 0; q = deque([s])
        while q:
            u = q.popleft()
            for v in g[u]:
                if col[v] < 0: col[v] = 1 - col[u]; q.append(v)
                elif col[v] == col[u]: return False
    return True
def _city(n, edges, th):
    d = [[float('inf')] * n for _ in range(n)]
    for i in range(n): d[i][i] = 0
    for a, b, w in edges: d[a][b] = d[b][a] = min(d[a][b], w)
    for k in range(n):
        for i in range(n):
            for j in range(n):
                if d[i][k] + d[k][j] < d[i][j]: d[i][j] = d[i][k] + d[k][j]
    best, ans = None, -1
    for i in range(n):
        c = sum(1 for j in range(n) if j != i and d[i][j] <= th)
        if best is None or c <= best: best, ans = c, i
    return ans
def _rot(grid):
    g = [r[:] for r in grid]; R, C = len(g), len(g[0]) if grid else 0
    q = deque((i, j, 0) for i in range(R) for j in range(C) if g[i][j] == 2); m = 0
    while q:
        i, j, t_ = q.popleft(); m = max(m, t_)
        for x, y in ((i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)):
            if 0 <= x < R and 0 <= y < C and g[x][y] == 1: g[x][y] = 2; q.append((x, y, t_ + 1))
    return -1 if any(1 in r for r in g) else m
def _cyc_dir(n, edges):
    return len(_topo(n, edges)) != n
def _line(n): return [[i, i + 1] for i in range(n - 1)]
prob('bfs', 'Shortest path (unweighted)', 'shortestPath', [('n', 'int'), ('edges', 'int[][]'), ('src', 'int'), ('dst', 'int')], 'int',
 'An undirected graph has nodes 0 to n - 1 and the given edges. Return the fewest edges on a path from src to dst, or -1 if dst cannot be reached. BFS explores in rings of equal distance.',
 _bfs,
 [t(6, [[0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 5]], 0, 5), t(4, [[0, 1], [2, 3]], 0, 3), t(1, [], 0, 0, c='Source is the destination', h=True), t(3, [[0, 1], [1, 2], [0, 2]], 0, 2, c='Direct edge beats a longer path', h=True), t(50000, G('chain', 50000), 0, 49999, c='50,000 nodes (fast enough)', h=True)])
prob('dfs', 'Connected components', 'countComponents', [('n', 'int'), ('edges', 'int[][]')], 'int',
 'An undirected graph has nodes 0 to n - 1. Return how many connected components it has. Start a DFS from every node not seen yet.',
 _comps,
 [t(5, [[0, 1], [1, 2], [3, 4]]), t(5, [[0, 1], [1, 2], [2, 3], [3, 4]]), t(3, [], c='No edges', h=True), t(1, [], c='Single node', h=True), t(4, [[0, 1], [1, 0], [2, 3]], c='Duplicate edges', h=True), t(6000, [[i, i + 1] for i in range(0, 5999) if i % 3 != 2], c='6,000 nodes (fast enough)', h=True)])
prob('topological-sort', 'Course order', 'courseOrder', [('n', 'int'), ('edges', 'int[][]')], 'int[]',
 'There are n courses, 0 to n - 1. Edge [a, b] means a must be taken before b. Return an order to take every course; whenever several courses are available, take the smallest number first. Return an empty array if a cycle makes it impossible.',
 _topo,
 [t(4, [[0, 1], [0, 2], [1, 3], [2, 3]]), t(2, [[1, 0]]), t(2, [[0, 1], [1, 0]], c='A cycle', h=True), t(3, [], c='No prerequisites', h=True), t(1, [], c='Single course', h=True), t(5, [[4, 0], [3, 0], [1, 2]], c='Smallest available first', h=True), t(50000, G('chain', 50000), c='50,000 courses (fast enough)', h=True)])
prob('cycle-detection', 'Cycle in a directed graph', 'hasCycle', [('n', 'int'), ('edges', 'int[][]')], 'boolean',
 'A directed graph has nodes 0 to n - 1 and edges [from, to]. Return true if it has a cycle. Use DFS with three colours (unvisited, on the current path, done) or Kahn\'s algorithm.',
 _cyc_dir,
 [t(4, [[0, 1], [1, 2], [2, 0], [2, 3]]), t(4, [[0, 1], [1, 2], [2, 3]]), t(1, [[0, 0]], c='Self loop', h=True), t(3, [], c='No edges', h=True), t(4, [[0, 1], [0, 2], [1, 3], [2, 3]], c='Diamond (not a cycle)', h=True), t(50000, G('concat', parts=[G('chain', 50000), [[49999, 0]]]), c='50,000 nodes (fast enough)', h=True)])
prob('union-find', 'Redundant connection', 'findRedundant', [('edges', 'int[][]')], 'int[]',
 'Nodes are numbered from 1. The edges formed a tree, then one extra edge was added. Return the first edge (in the given order) that connects two nodes already connected. Use union-find.',
 _redundant,
 [t([[1, 2], [1, 3], [2, 3]]), t([[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]]), t([[1, 2], [2, 1]], c='The same edge twice', h=True), t([[3, 4], [1, 2], [2, 4], [3, 1]], c='Extra edge at the end', h=True), t(G('concat', parts=[G('chain', 40000, offset=1), [[1, 40000]]]), c='40,000 nodes (fast enough)', h=True)])
prob('kruskal', 'Minimum spanning tree', 'mstWeight', [('n', 'int'), ('edges', 'int[][]')], 'int',
 'An undirected weighted graph has nodes 0 to n - 1 and edges [u, v, weight]. Return the total weight of a minimum spanning tree, or -1 if the graph is not connected. Sort edges by weight and use union-find.',
 _mst,
 [t(4, [[0, 1, 1], [1, 2, 2], [2, 3, 1], [0, 3, 4], [0, 2, 3]]), t(3, [[0, 1, 5], [1, 2, 5], [0, 2, 1]]), t(3, [[0, 1, 1]], c='Not connected', h=True), t(1, [], c='Single node', h=True), t(2, [[0, 1, 9], [0, 1, 2]], c='Parallel edges', h=True), t(3000, [[i, i + 1, (i * 37) % 100] for i in range(2999)] + [[i, (i * 7 + 3) % 3000, 50] for i in range(0, 3000, 3)], c='3,000 nodes (fast enough)', h=True)])
prob('prim', 'Connect all points', 'minCostConnectPoints', [('points', 'int[][]')], 'int',
 'points[i] = [x, y]. Connecting two points costs their Manhattan distance |x1 - x2| + |y1 - y2|. Return the minimum cost to connect every point. Prim\'s algorithm grows one tree from a starting point.',
 _points,
 [t([[0, 0], [2, 2], [3, 10], [5, 2], [7, 0]]), t([[3, 12], [-2, 5], [-4, 1]]), t([[0, 0]], c='Single point', h=True), t([[1, 1], [1, 1]], c='Same point twice', h=True), t([[-1000000, -1000000], [1000000, 1000000]], c='Far apart', h=True), t([[(i * 97) % 1000, (i * 31) % 1000] for i in range(800)], c='800 points (fast enough)', h=True)])
prob('dijkstra', 'Shortest distances (weighted)', 'shortestDistances', [('n', 'int'), ('edges', 'int[][]'), ('src', 'int')], 'int[]',
 'A directed graph has nodes 0 to n - 1 and edges [from, to, weight] with weight ≥ 0. Return the shortest distance from src to every node, using -1 for nodes that cannot be reached. Use Dijkstra with a min-heap.',
 _dij,
 [t(4, [[0, 1, 4], [0, 2, 1], [2, 1, 2], [1, 3, 1], [2, 3, 5]], 0), t(3, [[0, 1, 1]], 0), t(1, [], 0, c='Single node', h=True), t(3, [[0, 1, 0], [1, 2, 0]], 0, c='Zero-weight edges', h=True), t(3, [[1, 0, 5]], 0, c='Edges point the wrong way', h=True), t(3000, [[i, i + 1, 3] for i in range(2999)] + [[i, i + 2, 5] for i in range(2998)], 0, c='3,000 nodes (fast enough)', h=True)])
prob('bellman-ford', 'Cheapest flight within k stops', 'cheapestFlight', [('n', 'int'), ('flights', 'int[][]'), ('src', 'int'), ('dst', 'int'), ('k', 'int')], 'int',
 'flights[i] = [from, to, price]. Return the cheapest price from src to dst using at most k stops in between (so at most k + 1 flights), or -1 if impossible. Run k + 1 rounds of Bellman-Ford relaxation, each from a copy of the previous round.',
 _kstops,
 [t(4, [[0, 1, 100], [1, 2, 100], [2, 0, 100], [1, 3, 600], [2, 3, 200]], 0, 3, 1), t(3, [[0, 1, 100], [1, 2, 100], [0, 2, 500]], 0, 2, 1), t(3, [[0, 1, 100], [1, 2, 100], [0, 2, 500]], 0, 2, 0, c='No stops allowed', h=True), t(2, [[1, 0, 5]], 0, 1, 1, c='Unreachable', h=True), t(3, [[0, 1, 1], [1, 2, 1]], 0, 0, 1, c='Already there', h=True)])
prob('bipartite', 'Is it bipartite?', 'isBipartite', [('n', 'int'), ('edges', 'int[][]')], 'boolean',
 'An undirected graph has nodes 0 to n - 1 (it may be disconnected). Return true if you can colour every node with one of two colours so that every edge joins different colours.',
 _bip,
 [t(4, [[0, 1], [1, 2], [2, 3], [3, 0]]), t(3, [[0, 1], [1, 2], [2, 0]]), t(1, [], c='Single node', h=True), t(5, [[0, 1], [2, 3], [3, 4], [4, 2]], c='Odd cycle in another component', h=True), t(40000, G('chain', 40000), c='40,000 nodes (fast enough)', h=True)])
prob('floyd-warshall', 'City with the fewest neighbours', 'findCity', [('n', 'int'), ('edges', 'int[][]'), ('threshold', 'int')], 'int',
 'Cities 0 to n - 1 are joined by undirected roads [a, b, distance]. For each city count the other cities reachable within threshold distance. Return the city with the smallest count; on a tie, return the largest city number. Compute all-pairs distances with Floyd-Warshall.',
 _city,
 [t(4, [[0, 1, 3], [1, 2, 1], [1, 3, 4], [2, 3, 1]], 4), t(5, [[0, 1, 2], [0, 4, 8], [1, 2, 3], [1, 4, 2], [2, 3, 1], [3, 4, 1]], 2), t(2, [], 5, c='No roads', h=True), t(3, [[0, 1, 1], [1, 2, 1]], 1, c='Ties go to the larger number', h=True), t(80, [[i, (i * 3 + 1) % 80, i % 9 + 1] for i in range(80)] + [[i, (i + 1) % 80, 4] for i in range(80)], 6, c='80 cities (fast enough)', h=True)])
prob('grid-bfs', 'Rotting oranges', 'orangesRotting', [('grid', 'int[][]')], 'int',
 '0 is empty, 1 is a fresh orange and 2 is a rotten one. Every minute, rot spreads from each rotten orange to fresh ones up, down, left and right. Return the minutes until no fresh orange is left, or -1 if some can never rot. Start a BFS from every rotten orange at once.',
 _rot,
 [t([[2, 1, 1], [1, 1, 0], [0, 1, 1]]), t([[2, 1, 1], [0, 1, 1], [1, 0, 1]]), t([[0, 2]], c='No fresh oranges', h=True), t([[1]], c='Fresh but no rotten', h=True), t([[2, 1, 1, 1, 2]], c='Two sources meet in the middle', h=True), t([[2] + [1] * 149] + [[1] * 150 for _ in range(149)], c='150 x 150 grid (fast enough)', h=True)])

# ================= Greedy =================
def _erase(iv):
    end, keep = float('-inf'), 0
    for s, e in sorted(iv, key=lambda x: x[1]):
        if s >= end: keep += 1; end = e
    return len(iv) - keep
def _merge(iv):
    out = []
    for s, e in sorted(iv):
        if out and s <= out[-1][1]: out[-1][1] = max(out[-1][1], e)
        else: out.append([s, e])
    return out
def _overlap(iv):
    ev = sorted([(s, 1) for s, e in iv] + [(e, -1) for s, e in iv])
    cur = best = 0
    for _, d in ev: cur += d; best = max(best, cur)
    return best
def _jump(a):
    far = 0
    for i, x in enumerate(a):
        if i > far: return False
        far = max(far, i + x)
    return True
prob('interval-scheduling', 'Fewest intervals to remove', 'eraseOverlap', [('intervals', 'int[][]')], 'int',
 'Return the fewest intervals to remove so the rest do not overlap. Intervals that only touch at an end, like [1, 2] and [2, 3], do not overlap. Greedily keep the interval that ends first.',
 _erase,
 [t([[1, 2], [2, 3], [3, 4], [1, 3]]), t([[1, 2], [1, 2], [1, 2]]), t([], c='No intervals', h=True), t([[1, 2], [2, 3]], c='Touching ends are fine', h=True), t([[1, 100], [11, 22], [1, 11], [2, 12]], c='A long interval to drop', h=True), t(G('ivals', 50000, start=0, step=2, length=3), c='50,000 intervals (fast enough)', h=True)])
prob('merge-intervals', 'Merge intervals', 'merge', [('intervals', 'int[][]')], 'int[][]',
 'Merge all overlapping intervals (touching ones like [1, 4] and [4, 5] merge too) and return them sorted by start.',
 _merge,
 [t([[1, 3], [2, 6], [8, 10], [15, 18]]), t([[1, 4], [4, 5]]), t([], c='No intervals', h=True), t([[5, 7]], c='Single interval', h=True), t([[1, 10], [2, 3], [4, 5]], c='Intervals inside another', h=True), t([[2, 3], [1, 2]], c='Unsorted input', h=True), t(G('ivals', 33334, start=0, step=3, length=2), c='33,334 intervals (fast enough)', h=True)])
prob('sweep-line', 'Maximum overlap', 'maxOverlap', [('intervals', 'int[][]')], 'int',
 'Each interval is [start, end), so one ending at 5 and one starting at 5 do not overlap. Return the largest number of intervals active at the same moment. Sweep through +1 (start) and -1 (end) events in time order.',
 _overlap,
 [t([[1, 5], [2, 6], [4, 8], [9, 10]]), t([[1, 2], [2, 3], [3, 4]]), t([], c='No intervals', h=True), t([[0, 10], [0, 10], [0, 10]], c='All identical', h=True), t([[1, 3], [3, 5], [2, 4]], c='Ends before starts at the same time', h=True), t(G('ivals', 100000, start=0, step=1, length=50, mod=1000), c='100,000 intervals (fast enough)', h=True)])
prob('greedy-choice', 'Jump game', 'canJump', [('nums', 'int[]')], 'boolean',
 'You start at index 0. From index i you can jump forward up to nums[i] steps. Return true if you can reach the last index. Track the farthest index reachable so far.',
 _jump,
 [t([2, 3, 1, 1, 4]), t([3, 2, 1, 0, 4]), t([0], c='Already at the end', h=True), t([0, 1], c='Stuck at the start', h=True), t([1, 1, 1, 1], c='One step at a time', h=True), t(G('concat', parts=[G('const', 99999, value=1), [0]]), c='100,000 numbers (fast enough)', h=True)])
