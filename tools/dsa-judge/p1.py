import bisect, heapq, math
from collections import Counter, deque, defaultdict
# helpers for refs: trees as level-order lists (None = empty)
class N:
    def __init__(s, v): s.val, s.left, s.right = v, None, None
def mk(a):
    if not a or a[0] is None: return None
    root = N(a[0]); q = deque([root]); i = 1
    while q and i < len(a):
        n = q.popleft()
        if i < len(a) and a[i] is not None: n.left = N(a[i]); q.append(n.left)
        i += 1
        if i < len(a) and a[i] is not None: n.right = N(a[i]); q.append(n.right)
        i += 1
    return root
def ser(r):
    out, q = [], deque([r])
    while q:
        n = q.popleft()
        if n: out.append(n.val); q.append(n.left); q.append(n.right)
        else: out.append(None)
    while out and out[-1] is None: out.pop()
    return out
def inv_count(a):
    def go(a):
        if len(a) < 2: return a, 0
        m = len(a) // 2; l, x = go(a[:m]); r, y = go(a[m:]); res, i, j, c = [], 0, 0, x + y
        while i < len(l) and j < len(r):
            if l[i] <= r[j]: res.append(l[i]); i += 1
            else: res.append(r[j]); c += len(l) - i; j += 1
        return res + l[i:] + r[j:], c
    return go(list(a))[1]

# ================= Sorting =================
prob('bubble-sort', 'Count the swaps', 'countSwaps', [('nums', 'int[]')], 'long',
 'Bubble sort swaps two neighbours whenever the left one is bigger. Return how many swaps bubble sort makes to sort nums in increasing order (equal values are never swapped).',
 lambda nums: inv_count(nums),
 [t([5, 1, 4, 2, 8]), t([1, 2, 3]), t([], c='Empty array', h=True), t([7], c='Single element', h=True), t([3, 3, 3], c='All equal', h=True),
  t([5, 4, 3, 2, 1], c='Reversed', h=True), t([2, -1, 2, -1], c='Duplicates and negatives', h=True), t(G('ints', 3000, lo=-100, hi=100, seed=11), c='Bigger input', h=True)])
prob('selection-sort', 'Selection sort swaps', 'selectionSwaps', [('nums', 'int[]')], 'int',
 'Selection sort scans positions 0, 1, 2, ...; at each position i it finds the smallest value in nums[i..] (the first one if there are ties) and swaps it into position i, but only if it is not already there. Return the number of swaps it makes.',
 lambda nums: (lambda a: sum(1 for i in range(len(a)) if (lambda m: (a.__setitem__(slice(None), a[:i] + [a[m]] + a[i+1:m] + [a[i]] + a[m+1:]) or True) if m != i else False)(min(range(i, len(a)), key=lambda k: (a[k], k)))))(list(nums)),
 [t([3, 1, 2]), t([1, 2, 3, 4]), t([], c='Empty array', h=True), t([4, 3, 2, 1], c='Reversed', h=True), t([2, 2, 1, 1], c='Duplicates', h=True), t([-5, 10, -5, 0], c='Negatives', h=True), t(G('ints', 1500, lo=0, hi=50, seed=5), c='Bigger input', h=True)])
prob('insertion-sort', 'Sort a nearly sorted array', 'sortNearlySorted', [('nums', 'int[]'), ('k', 'int')], 'int[]',
 'Every element of nums is at most k positions away from where it belongs in sorted order. Return nums sorted in increasing order. Insertion sort does this in O(n·k).',
 lambda nums, k: sorted(nums),
 [t([6, 5, 3, 2, 8, 10, 9], 3), t([2, 1, 4, 3], 1), t([], 0, c='Empty array', h=True), t([1], 0, c='Single element', h=True), t([1, 2, 3], 0, c='Already sorted', h=True), t([3, -1, 2, -2], 3, c='Negatives', h=True)])
prob('merge-sort', 'Count inversions', 'countInversions', [('nums', 'int[]')], 'long',
 'An inversion is a pair of indexes i < j with nums[i] > nums[j]. Return the number of inversions. Inputs can have 100,000 numbers, so O(n²) is too slow: count them while merge sorting.',
 lambda nums: inv_count(nums),
 [t([8, 4, 2, 1]), t([3, 1, 2]), t([], c='Empty array', h=True), t([1, 2, 3, 4], c='Already sorted', h=True), t([2, 2, 2], c='Equal values are not inversions', h=True),
  t(G('ints', 100000, lo=-1000000, hi=1000000, seed=7), c='100,000 numbers (fast enough)', h=True)])
prob('quick-sort', 'Kth smallest (quickselect)', 'kthSmallest', [('nums', 'int[]'), ('k', 'int')], 'int',
 'Return the k-th smallest value in nums (k = 1 is the smallest). Use the partition step of quick sort so you only recurse into one side.',
 lambda nums, k: sorted(nums)[k - 1],
 [t([7, 10, 4, 3, 20, 15], 3), t([3, 2, 1, 5, 6, 4], 2), t([42], 1, c='Single element', h=True), t([5, 5, 5, 5], 3, c='All equal', h=True), t([-1, -3, -2], 1, c='Negatives', h=True),
  t(G('ints', 100000, lo=-1000000, hi=1000000, seed=21), 50000, c='100,000 numbers (fast enough)', h=True)])
prob('heap-sort', 'Sort largest first', 'sortDescending', [('nums', 'int[]')], 'int[]',
 'Return nums sorted from largest to smallest. Build a max-heap and keep moving the root to the end, or use a heap however you like.',
 lambda nums: sorted(nums, reverse=True),
 [t([3, 1, 4, 1, 5]), t([10, -2, 7]), t([], c='Empty array', h=True), t([9], c='Single element', h=True), t([2, 2, 2], c='All equal', h=True), t(G('ints', 100000, lo=-1000, hi=1000, seed=3), c='100,000 numbers (fast enough)', h=True)])
prob('counting-sort', 'Sort ages', 'sortAges', [('ages', 'int[]')], 'int[]',
 'Every age is between 0 and 120. Return the ages sorted in increasing order in O(n + 120) time by counting how many times each age appears.',
 lambda ages: sorted(ages),
 [t([25, 3, 40, 3, 18]), t([0, 120, 60]), t([], c='Empty array', h=True), t([30, 30, 30], c='All equal', h=True), t([120, 0], c='Smallest and largest ages', h=True), t(G('ints', 200000, lo=0, hi=120, seed=9), c='200,000 ages (fast enough)', h=True)])
prob('sorting-compared', 'Sort by frequency', 'frequencySort', [('nums', 'int[]')], 'int[]',
 'Sort nums so that values that appear fewer times come first. If two values appear the same number of times, put the larger value first. Return the sorted array.',
 lambda nums: sorted(nums, key=lambda x: (Counter(nums)[x], -x)),
 [t([1, 1, 2, 2, 2, 3]), t([2, 3, 1, 3, 2]), t([], c='Empty array', h=True), t([5], c='Single element', h=True), t([-1, 1, -6, 4, 5, -6, 1, 4, 1], c='Negatives and ties', h=True)])

# ================= Searching =================
prob('linear-search', 'Every index of a value', 'allIndexes', [('nums', 'int[]'), ('target', 'int')], 'int[]',
 'Return every index where target appears in nums, from left to right. Return an empty array if it never appears.',
 lambda nums, target: [i for i, x in enumerate(nums) if x == target],
 [t([4, 7, 1, 7, 9, 7], 7), t([1, 2, 3], 5), t([], 1, c='Empty array', h=True), t([2, 2, 2], 2, c='Every element matches', h=True), t([-3, 0, -3], -3, c='Negatives', h=True)])
prob('binary-search', 'Binary search', 'search', [('nums', 'int[]'), ('target', 'int')], 'int',
 'nums is sorted in increasing order and has no duplicates. Return the index of target, or -1 if it is not there, in O(log n).',
 lambda nums, target: nums.index(target) if target in nums else -1,
 [t([-1, 0, 3, 5, 9, 12], 9), t([-1, 0, 3, 5, 9, 12], 2), t([], 4, c='Empty array', h=True), t([5], 5, c='Single element', h=True), t([1, 3, 5, 7], 1, c='First and last positions', h=True), t([1, 3, 5, 7], 7, c='First and last positions', h=True),
  t(G('range', 200000, start=0, step=2), 199998, c='200,000 numbers (fast enough)', h=True)])
prob('lower-upper-bound', 'First and last position', 'searchRange', [('nums', 'int[]'), ('target', 'int')], 'int[]',
 'nums is sorted in increasing order and may have duplicates. Return [first, last], the first and last index of target, or [-1, -1] if it is missing. Use two binary searches (lower and upper bound).',
 lambda nums, target: [bisect.bisect_left(nums, target), bisect.bisect_right(nums, target) - 1] if target in nums else [-1, -1],
 [t([5, 7, 7, 8, 8, 10], 8), t([5, 7, 7, 8, 8, 10], 6), t([], 0, c='Empty array', h=True), t([2, 2, 2, 2], 2, c='All equal', h=True), t([1, 2, 3], 3, c='At the edges', h=True), t([1, 2, 3], 1, c='At the edges', h=True),
  t(G('ints', 200000, lo=0, hi=1000, seed=4, sorted=True), 500, c='200,000 numbers (fast enough)', h=True)])
prob('binary-search-answer', 'Smallest ship capacity', 'shipWithinDays', [('weights', 'int[]'), ('days', 'int')], 'int',
 'Packages must be shipped in the given order. Each day the ship carries packages until adding the next one would exceed its capacity. Return the smallest capacity that ships everything within days days.',
 lambda weights, days: (lambda ok: next(c for c in [bisect.bisect_left(range(max(weights), sum(weights) + 1), True, key=ok) + max(weights)]))(lambda c: (lambda d, s: d)(*__import__('functools').reduce(lambda acc, w: (acc[0] + 1, w) if acc[1] + w > c else (acc[0], acc[1] + w), weights, (1, 0))) <= days),
 [t([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 5), t([3, 2, 2, 4, 1, 4], 3), t([1, 2, 3, 1, 1], 4), t([7], 1, c='Single package', h=True), t([5, 5, 5], 3, c='One package a day', h=True), t([5, 5, 5], 1, c='Everything in one day', h=True),
  t(G('ints', 50000, lo=1, hi=500, seed=8), 25, c='50,000 packages (fast enough)', h=True)])
prob('modified-binary-search', 'Search a rotated array', 'searchRotated', [('nums', 'int[]'), ('target', 'int')], 'int',
 'A sorted array of distinct numbers was rotated at some unknown point, for example [0, 1, 2, 4, 5, 6, 7] became [4, 5, 6, 7, 0, 1, 2]. Return the index of target or -1, in O(log n).',
 lambda nums, target: nums.index(target) if target in nums else -1,
 [t([4, 5, 6, 7, 0, 1, 2], 0), t([4, 5, 6, 7, 0, 1, 2], 3), t([1], 0, c='Single element', h=True), t([1, 2, 3, 4], 4, c='Not rotated', h=True), t([5, 1, 3], 5, c='Target at the rotation point', h=True), t([3, 1], 1, c='Two elements', h=True),
  t(G('concat', parts=[G('range', 100000, start=100000, step=1), G('range', 100000, start=0, step=1)]), 99999, c='200,000 numbers (fast enough)', h=True)])
def _sel(nums):
    a, c = list(nums), 0
    for i in range(len(a)):
        m = i
        for j in range(i + 1, len(a)):
            if a[j] < a[m]: m = j
        if m != i: a[i], a[m] = a[m], a[i]; c += 1
    return c
def _ship(weights, days):
    def need(c):
        d, s = 1, 0
        for w in weights:
            if s + w > c: d += 1; s = 0
            s += w
        return d
    lo, hi = max(weights), sum(weights)
    while lo < hi:
        m = (lo + hi) // 2
        if need(m) <= days: hi = m
        else: lo = m + 1
    return lo
P['selection-sort']['ref'] = _sel
P['binary-search-answer']['ref'] = _ship
