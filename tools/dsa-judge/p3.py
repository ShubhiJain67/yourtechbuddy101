# ================= Matrix =================
def _spiral(m):
    out = []
    if not m: return out
    t_, b, l, r = 0, len(m) - 1, 0, len(m[0]) - 1
    while t_ <= b and l <= r:
        out += [m[t_][c] for c in range(l, r + 1)]; t_ += 1
        out += [m[x][r] for x in range(t_, b + 1)]; r -= 1
        if t_ <= b: out += [m[b][c] for c in range(r, l - 1, -1)]; b -= 1
        if l <= r: out += [m[x][l] for x in range(b, t_ - 1, -1)]; l += 1
    return out
def _islands(grid):
    g = [list(r) for r in grid]; R = len(g); C = len(g[0]) if R else 0; cnt = 0
    for i in range(R):
        for j in range(C):
            if g[i][j] == '1':
                cnt += 1; st = [(i, j)]; g[i][j] = '0'
                while st:
                    a, b = st.pop()
                    for x, y in ((a + 1, b), (a - 1, b), (a, b + 1), (a, b - 1)):
                        if 0 <= x < R and 0 <= y < C and g[x][y] == '1': g[x][y] = '0'; st.append((x, y))
    return cnt
def _rand_grid(R, C, seed, p=45):
    s = seed; rows = []
    for _ in range(R):
        row = ''
        for _ in range(C):
            s = (s * 1103515245 + 12345) % 2147483648; row += '1' if s % 100 < p else '0'
        rows.append(row)
    return rows
prob('spiral-traversal', 'Spiral order', 'spiralOrder', [('matrix', 'int[][]')], 'int[]',
 'Return every element of the matrix in spiral order: along the top row, down the right column, back along the bottom, up the left, then the next layer inside.',
 _spiral,
 [t([[1, 2, 3], [4, 5, 6], [7, 8, 9]]), t([[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]), t([[7]], c='Single cell', h=True), t([[1, 2, 3]], c='Single row', h=True), t([[1], [2], [3]], c='Single column', h=True), t([], c='Empty matrix', h=True)])
prob('rotate-matrix', 'Rotate 90 degrees', 'rotate', [('matrix', 'int[][]')], 'int[][]',
 'Rotate the n x n matrix 90 degrees clockwise and return it. Try doing it in place: transpose, then reverse each row.',
 lambda m: [list(r) for r in zip(*m[::-1])],
 [t([[1, 2, 3], [4, 5, 6], [7, 8, 9]]), t([[5, 1, 9, 11], [2, 4, 8, 10], [13, 3, 6, 7], [15, 14, 12, 16]]), t([[1]], c='1 x 1', h=True), t([[1, 2], [3, 4]], c='2 x 2', h=True), t([[-1, -2], [-3, -4]], c='Negatives', h=True)])
prob('flood-fill', 'Number of islands', 'numIslands', [('grid', 'String[]')], 'int',
 'Each string is one row of the grid: "1" is land and "0" is water. Land cells that touch up, down, left or right belong to the same island. Return the number of islands.',
 _islands,
 [t(['11110', '11010', '11000', '00000']), t(['11000', '11000', '00100', '00011']), t(['0'], c='Only water', h=True), t(['1'], c='Single land cell', h=True), t(['101', '010', '101'], c='Diagonals do not connect', h=True), t(['111', '101', '111'], c='Ring with a hole', h=True),
  t(_rand_grid(200, 200, 31), c='200 x 200 grid (fast enough)', h=True)])
prob('sorted-matrix-search', 'Search a sorted matrix', 'searchMatrix', [('matrix', 'int[][]'), ('target', 'int')], 'boolean',
 'Every row is sorted left to right and every column is sorted top to bottom. Return whether target is in the matrix, in O(rows + cols): start at the top-right corner.',
 lambda m, target: any(target in r for r in m),
 [t([[1, 4, 7, 11, 15], [2, 5, 8, 12, 19], [3, 6, 9, 16, 22], [10, 13, 14, 17, 24], [18, 21, 23, 26, 30]], 5), t([[1, 4, 7, 11, 15], [2, 5, 8, 12, 19], [3, 6, 9, 16, 22], [10, 13, 14, 17, 24], [18, 21, 23, 26, 30]], 20),
  t([[5]], 5, c='Single cell', h=True), t([[1, 2, 3]], 4, c='Single row', h=True), t([[-5], [-1], [3]], -1, c='Single column', h=True), t([[1, 3], [2, 4]], 30, c='Bigger than everything', h=True)])

# ================= Linked lists =================
def _cyc(lst):
    vals, pos = lst
    return vals[pos] if pos >= 0 else -1
def _rev_k(a, k):
    out = []
    for i in range(0, len(a), k):
        blk = a[i:i + k]; out += blk[::-1] if len(blk) == k else blk
    return out
prob('fast-slow-pointers', 'Where does the cycle start?', 'cycleStart', [('head', 'ListCycle')], 'int',
 'head is a linked list whose last node may point back to an earlier node. Return the value of the node where the cycle starts, or -1 if there is no cycle. Values are distinct. Use fast and slow pointers and O(1) memory. (In the tests, [values, pos] means the tail links to index pos, or nowhere if pos is -1.)',
 _cyc,
 [t([[3, 2, 0, -4], 1]), t([[1, 2], 0]), t([[1], -1], c='No cycle', h=True), t([[], -1], c='Empty list', h=True), t([[7], 0], c='Node pointing to itself', h=True), t([[1, 2, 3, 4, 5, 6], 5], c='Cycle at the tail', h=True), t([G('range', 50000, start=1, step=1), 25000], c='50,000 nodes (fast enough)', h=True)])
prob('reverse-linked-list', 'Reverse a linked list', 'reverseList', [('head', 'ListNode')], 'ListNode',
 'Reverse the linked list and return the new head. Do it in one pass with three pointers.',
 lambda a: a[::-1],
 [t([1, 2, 3, 4, 5]), t([1, 2]), t([], c='Empty list', h=True), t([9], c='Single node', h=True), t(G('range', 100000, start=0, step=1), c='100,000 nodes (fast enough)', h=True)])
prob('dummy-node', 'Remove every match', 'removeElements', [('head', 'ListNode'), ('val', 'int')], 'ListNode',
 'Remove every node whose value equals val and return the new head. A dummy node in front of the head means you never need a special case for removing the first node.',
 lambda a, val: [x for x in a if x != val],
 [t([1, 2, 6, 3, 4, 5, 6], 6), t([7, 7, 7, 7], 7), t([], 1, c='Empty list', h=True), t([6, 1, 6], 6, c='Head and tail removed', h=True), t([1, 2, 3], 9, c='Nothing to remove', h=True)])
prob('reverse-k-group', 'Reverse in groups of k', 'reverseKGroup', [('head', 'ListNode'), ('k', 'int')], 'ListNode',
 'Reverse the nodes of the list k at a time and return the new head. If fewer than k nodes are left at the end, leave them as they are.',
 _rev_k,
 [t([1, 2, 3, 4, 5], 2), t([1, 2, 3, 4, 5], 3), t([1, 2, 3], 1, c='k = 1 changes nothing', h=True), t([1, 2], 3, c='Fewer than k nodes', h=True), t([], 2, c='Empty list', h=True), t([1, 2, 3, 4], 4, c='k equals the length', h=True)])

# ================= Stacks & queues =================
def _daily(T):
    ans, st = [0] * len(T), []
    for i, x in enumerate(T):
        while st and T[st[-1]] < x: j = st.pop(); ans[j] = i - j
        st.append(i)
    return ans
def _winmax(nums, k):
    dq, out = deque(), []
    for i, x in enumerate(nums):
        if dq and dq[0] <= i - k: dq.popleft()
        while dq and nums[dq[-1]] <= x: dq.pop()
        dq.append(i)
        if i >= k - 1: out.append(nums[dq[0]])
    return out
def _bal(s):
    st, pair = [], {')': '(', ']': '[', '}': '{'}
    for ch in s:
        if ch in '([{': st.append(ch)
        elif not st or st.pop() != pair[ch]: return False
    return not st
def _minstack(ops, vals):
    st, out = [], []
    for o, v in zip(ops, vals):
        if o == 'push': st.append((v, min(v, st[-1][1]) if st else v))
        elif o == 'pop': st.pop()
        else: out.append(st[-1][1])
    return out
prob('monotonic-stack', 'Days until warmer', 'dailyTemperatures', [('temps', 'int[]')], 'int[]',
 'For each day, return how many days you wait until a warmer temperature, or 0 if it never gets warmer. Keep a stack of days still waiting.',
 _daily,
 [t([73, 74, 75, 71, 69, 72, 76, 73]), t([30, 40, 50, 60]), t([], c='Empty array', h=True), t([50], c='Single day', h=True), t([60, 50, 40], c='Only getting colder', h=True), t([70, 70, 71], c='Equal is not warmer', h=True), t(G('ints', 100000, lo=30, hi=100, seed=16), c='100,000 days (fast enough)', h=True)])
prob('monotonic-deque', 'Sliding window maximum', 'windowMax', [('nums', 'int[]'), ('k', 'int')], 'int[]',
 'Return the maximum of every window of k neighbouring numbers, from left to right, in O(n). 1 ≤ k ≤ length of nums. Keep a deque of indexes with decreasing values.',
 _winmax,
 [t([1, 3, -1, -3, 5, 3, 6, 7], 3), t([9, 11], 2), t([4], 1, c='Window of one', h=True), t([1, 2, 3], 3, c='Window is the whole array', h=True), t([5, 5, 5, 5], 2, c='All equal', h=True), t(G('ints', 100000, lo=-10000, hi=10000, seed=17), 1000, c='100,000 numbers (fast enough)', h=True)])
prob('stack-matching', 'Balanced brackets', 'isBalanced', [('s', 'String')], 'boolean',
 's contains only the characters ()[]{}. Return true if every bracket is closed by the same type in the right order.',
 _bal,
 [t('()[]{}'), t('([)]'), t('{[]}'), t('', c='Empty string', h=True), t('((', c='Unclosed brackets', h=True), t('))', c='Closing with nothing open', h=True), t(G('concat', parts=[G('srep', 50000, s='('), G('srep', 50000, s=')')]), c='100,000 characters (fast enough)', h=True)])
prob('min-stack', 'Min stack', 'minStackOps', [('ops', 'String[]'), ('vals', 'int[]')], 'int[]',
 'Run the operations in order on a stack: "push" pushes vals[i], "pop" removes the top, and "getMin" reads the smallest value in the stack (vals[i] is unused for pop and getMin). Return every getMin result in order. Each operation must be O(1). pop and getMin are only called on a non-empty stack.',
 _minstack,
 [t(['push', 'push', 'push', 'getMin', 'pop', 'getMin'], [-2, 0, -3, 0, 0, 0]), t(['push', 'getMin', 'push', 'getMin'], [5, 0, 7, 0]), t(['push', 'push', 'getMin', 'pop', 'getMin'], [1, 1, 0, 0, 0], c='Duplicate minimums', h=True), t(['push', 'getMin'], [-9, 0], c='Single value', h=True)])

# ================= Recursion & backtracking =================
def _subsets(nums):
    out = [[]]
    for x in nums: out += [s + [x] for s in out]
    return out
def _comb(cands, target):
    res = []; cands = sorted(cands)
    def go(i, rem, cur):
        if rem == 0: res.append(cur[:]); return
        for j in range(i, len(cands)):
            if cands[j] > rem: break
            cur.append(cands[j]); go(j, rem - cands[j], cur); cur.pop()
    go(0, target, []); return res
from itertools import permutations as _perms
prob('recursion-basics', 'Palindrome check (recursive)', 'isPalindrome', [('s', 'String')], 'boolean',
 'Return true if s reads the same forwards and backwards. Solve it recursively: compare the two ends, then recurse on the middle.',
 lambda s: s == s[::-1],
 [t('racecar'), t('hello'), t('', c='Empty string', h=True), t('a', c='Single character', h=True), t('abba', c='Even length', h=True), t('ab', c='Two different characters', h=True), t('a' * 1500 + 'b' + 'a' * 1500, c='3,001 characters', h=True)])
prob('subsets', 'All subsets', 'subsets', [('nums', 'int[]')], 'int[][]',
 'nums has distinct numbers. Return every subset (the power set), in any order. For each number, recurse twice: once taking it and once skipping it.',
 _subsets,
 [t([1, 2, 3]), t([0]), t([], c='Empty array', h=True), t([-1, 5], c='Negatives', h=True), t([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], c='10 numbers (1,024 subsets)', h=True)], sortOuter=True, sortInner=True)
prob('permutations', 'All permutations', 'permute', [('nums', 'int[]')], 'int[][]',
 'nums has distinct numbers. Return every ordering of them, in any order. Build each one position by position, marking which numbers are used.',
 lambda nums: [list(p) for p in _perms(nums)],
 [t([1, 2, 3]), t([0, 1]), t([1], c='Single number', h=True), t([], c='Empty array', h=True), t([1, 2, 3, 4, 5, 6, 7], c='7 numbers (5,040 orders)', h=True)], sortOuter=True)
prob('backtracking', 'Combination sum', 'combinationSum', [('candidates', 'int[]'), ('target', 'int')], 'int[][]',
 'candidates has distinct positive numbers and each can be used any number of times. Return every combination that adds up to target, in any order, with each combination sorted in increasing order. Stop exploring a path as soon as it goes over target.',
 _comb,
 [t([2, 3, 6, 7], 7), t([2, 3, 5], 8), t([2], 1, c='No combination', h=True), t([1], 2, c='Repeating one number', h=True), t([7, 3, 2], 18, c='Many combinations', h=True)], sortOuter=True, sortInner=True)
