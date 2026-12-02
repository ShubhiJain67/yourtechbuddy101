# ================= Trees =================
def _inorder(a):
    out = []
    def go(n):
        if n: go(n.left); out.append(n.val); go(n.right)
    go(mk(a)); return out
def _levels(a):
    r = mk(a); out = []; q = deque([r] if r else [])
    while q:
        out.append([n.val for n in q])
        q = deque(c for n in q for c in (n.left, n.right) if c)
    return out
def _diam(a):
    best = 0
    def h(n):
        nonlocal best
        if not n: return 0
        l, r = h(n.left), h(n.right); best = max(best, l + r); return 1 + max(l, r)
    h(mk(a)); return best
def _lca(a, p, q):
    def go(n):
        if not n or n.val in (p, q): return n
        l, r = go(n.left), go(n.right)
        return n if l and r else (l or r)
    return go(mk(a)).val
def _valid(a):
    def ok(n, lo, hi):
        return not n or (lo < n.val < hi and ok(n.left, lo, n.val) and ok(n.right, n.val, hi))
    return ok(mk(a), -2**63, 2**63)
def _bst_from(vals):
    root = None
    def ins(n, v):
        if not n: return N(v)
        if v < n.val: n.left = ins(n.left, v)
        else: n.right = ins(n.right, v)
        return n
    for v in vals: root = ins(root, v)
    return ser(root)
BIG_BST = _bst_from([(i * 7919) % 20011 for i in range(1, 3001)])
BIG_TREE = [i for i in range(1, 4096)]   # complete tree, 4,095 nodes
prob('tree-traversals', 'Inorder traversal', 'inorder', [('root', 'TreeNode')], 'int[]',
 'Return the values of the binary tree in inorder (left subtree, node, right subtree). Trees in the tests are written in level order, with null for a missing child.',
 _inorder,
 [t([1, None, 2, 3]), t([4, 2, 6, 1, 3, 5, 7]), t([], c='Empty tree', h=True), t([1], c='Single node', h=True), t([3, 2, None, 1], c='Only left children', h=True), t(BIG_TREE, c='4,095 nodes', h=True)])
prob('level-order', 'Level order traversal', 'levelOrder', [('root', 'TreeNode')], 'int[][]',
 'Return the values level by level, left to right. Use a queue and process one level (the current queue size) at a time.',
 _levels,
 [t([3, 9, 20, None, None, 15, 7]), t([1, 2, 3, 4, None, None, 5]), t([], c='Empty tree', h=True), t([1], c='Single node', h=True), t([1, 2, None, 3, None, 4], c='A straight line', h=True), t(BIG_TREE, c='4,095 nodes', h=True)])
prob('bst-operations', 'Kth smallest in a BST', 'kthSmallest', [('root', 'TreeNode'), ('k', 'int')], 'int',
 'root is a binary search tree. Return its k-th smallest value (k = 1 is the smallest). An inorder walk visits values in sorted order, so you can stop after k.',
 lambda a, k: sorted(v for v in a if v is not None)[k - 1],
 [t([3, 1, 4, None, 2], 1), t([5, 3, 6, 2, 4, None, None, 1], 3), t([8], 1, c='Single node', h=True), t([5, 3, 6, 2, 4, None, None, 1], 6, c='Largest value', h=True), t(BIG_BST, 1500, c='3,000 nodes', h=True)])
prob('tree-dfs-values', 'Diameter of a tree', 'diameter', [('root', 'TreeNode')], 'int',
 'The diameter is the number of edges on the longest path between any two nodes (the path may not pass through the root). Return it. Let each call return its height and update the best path on the way.',
 _diam,
 [t([1, 2, 3, 4, 5]), t([1, 2]), t([], c='Empty tree', h=True), t([1], c='Single node', h=True), t([1, 2, None, 3, 4, 5, None, None, 6], c='Longest path avoids the root', h=True), t(BIG_TREE, c='4,095 nodes', h=True)])
prob('lca', 'Lowest common ancestor', 'lowestCommonAncestor', [('root', 'TreeNode'), ('p', 'int'), ('q', 'int')], 'int',
 'Values in the tree are distinct and p and q are both in it. Return the value of their lowest common ancestor: the deepest node that has both p and q in its subtree (a node counts as its own descendant).',
 _lca,
 [t([3, 5, 1, 6, 2, 0, 8, None, None, 7, 4], 5, 1), t([3, 5, 1, 6, 2, 0, 8, None, None, 7, 4], 5, 4), t([1, 2], 1, 2, c='One is the ancestor of the other', h=True), t([1, 2, 3], 2, 3, c='Answer is the root', h=True), t([1], 1, 1, c='Same node twice', h=True), t(BIG_TREE, 2048, 4095, c='4,095 nodes', h=True)])
prob('serialize-tree', 'Serialize and deserialize', 'serialize', [('root', 'TreeNode')], 'TreeNode',
 'Write two methods: serialize(root) turns the tree into a String, and deserialize(data) builds the same tree back from that String. Any format works as long as the round trip gives back exactly the same tree. The tests call deserialize(serialize(root)).',
 lambda a: a,
 [t([1, 2, 3, None, None, 4, 5]), t([1, None, 2]), t([], c='Empty tree', h=True), t([-7], c='Single negative node', h=True), t([1, 1, 1, None, 1], c='Repeated values', h=True), t(BIG_TREE, c='4,095 nodes', h=True)],
 call={'java': 's.deserialize(s.serialize(a0))', 'python': 's.deserialize(s.serialize(a0))'})
prob('validate-bst', 'Validate a BST', 'isValidBST', [('root', 'TreeNode')], 'boolean',
 'Return true if the tree is a valid binary search tree: everything in a node\'s left subtree is smaller than it and everything in its right subtree is larger (no equal values). Pass down the allowed range.',
 _valid,
 [t([2, 1, 3]), t([5, 1, 4, None, None, 3, 6]), t([], c='Empty tree', h=True), t([1, 1], c='Equal values are not allowed', h=True), t([5, 4, 6, None, None, 3, 7], c='Breaks a grandparent\'s range', h=True), t([-2147483648, None, 2147483647], c='Extreme values', h=True), t(BIG_BST, c='3,000 nodes', h=True)])

# ================= Heaps =================
def _stones(st):
    h = [-x for x in st]; heapq.heapify(h)
    while len(h) > 1:
        a, b = -heapq.heappop(h), -heapq.heappop(h)
        if a != b: heapq.heappush(h, -(a - b))
    return -h[0] if h else 0
def _medians(nums):
    lo, hi, out = [], [], []
    for x in nums:
        heapq.heappush(lo, -x); heapq.heappush(hi, -heapq.heappop(lo))
        if len(hi) > len(lo): heapq.heappush(lo, -heapq.heappop(hi))
        out.append(float(-lo[0]) if len(lo) > len(hi) else (-lo[0] + hi[0]) / 2)
    return out
def _rooms(iv):
    h = []
    for s, e in sorted(iv):
        if h and h[0] <= s: heapq.heapreplace(h, e)
        else: heapq.heappush(h, e)
    return len(h)
prob('heap-operations', 'Last stone weight', 'lastStoneWeight', [('stones', 'int[]')], 'int',
 'Each turn, smash the two heaviest stones x ≥ y together: if they are equal both disappear, otherwise one stone of weight x - y is left. Return the weight of the last stone, or 0 if none is left. Use a max-heap.',
 _stones,
 [t([2, 7, 4, 1, 8, 1]), t([1]), t([], c='No stones', h=True), t([3, 3], c='Equal stones cancel', h=True), t([10, 4, 2, 10], c='Duplicates', h=True), t(G('ints', 20000, lo=1, hi=1000, seed=18), c='20,000 stones (fast enough)', h=True)])
prob('top-k', 'Top k frequent', 'topKFrequent', [('nums', 'int[]'), ('k', 'int')], 'int[]',
 'Return the k most frequent values, most frequent first. If two values are equally frequent, the smaller value comes first. Keep a heap of size k instead of sorting everything.',
 lambda nums, k: [x for x, _ in sorted(Counter(nums).items(), key=lambda p: (-p[1], p[0]))[:k]],
 [t([1, 1, 1, 2, 2, 3], 2), t([1], 1), t([4, 4, 5, 5, 6], 2, c='Ties go to the smaller value', h=True), t([-1, -1, 2], 1, c='Negatives', h=True), t(G('ints', 100000, lo=0, hi=5000, seed=19), 10, c='100,000 numbers (fast enough)', h=True)])
prob('two-heaps', 'Running median', 'runningMedian', [('nums', 'int[]')], 'double[]',
 'Numbers arrive one at a time. After each one, record the median of everything so far (the average of the two middle values when the count is even). Return the list of medians. Use a max-heap for the lower half and a min-heap for the upper half.',
 _medians,
 [t([5, 15, 1, 3]), t([2, 3, 4]), t([7], c='Single number', h=True), t([], c='No numbers', h=True), t([-1, -2, -3], c='Negatives', h=True), t(G('ints', 5000, lo=-100000, hi=100000, seed=20), c='5,000 numbers', h=True)], tol=1e-5)
prob('k-way-merge', 'Merge k sorted lists', 'mergeKSorted', [('lists', 'int[][]')], 'int[]',
 'Each inner array is sorted in increasing order. Return one sorted array with every value, in O(n log k), using a min-heap that holds one element from each list.',
 lambda lists: sorted(x for l in lists for x in l),
 [t([[1, 4, 5], [1, 3, 4], [2, 6]]), t([[1], [0]]), t([], c='No lists', h=True), t([[], []], c='Empty lists', h=True), t([[-3, 2], [-3, 2]], c='Duplicates and negatives', h=True), t([list(range(i, 10000, 20)) for i in range(20)], c='20 lists, 10,000 numbers (fast enough)', h=True)])
prob('heap-scheduling', 'Meeting rooms needed', 'minRooms', [('meetings', 'int[][]')], 'int',
 'Each meeting is [start, end) and ends just before end, so a meeting ending at 10 and one starting at 10 can share a room. Return the fewest rooms needed. Sort by start and keep a min-heap of end times.',
 _rooms,
 [t([[0, 30], [5, 10], [15, 20]]), t([[7, 10], [2, 4]]), t([], c='No meetings', h=True), t([[1, 5], [5, 10]], c='Back to back', h=True), t([[1, 4], [1, 4], [1, 4]], c='All at the same time', h=True), t(G('ivals', 14286, start=0, step=7, length=100), c='14,286 meetings (fast enough)', h=True)])
