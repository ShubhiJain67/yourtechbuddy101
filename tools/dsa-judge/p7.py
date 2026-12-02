# ================= Bit manipulation =================
def _cnt_sub(nums, target):
    n = len(nums); return sum(1 for m in range(1 << n) if sum(nums[i] for i in range(n) if m >> i & 1) == target)
prob('bit-basics', 'Counting bits', 'countBits', [('n', 'int')], 'int[]',
 'Return an array where position i holds the number of 1 bits in i, for every i from 0 to n. Try O(n): bits(i) = bits(i >> 1) + (i & 1).',
 lambda n: [bin(i).count('1') for i in range(n + 1)],
 [t(2), t(5), t(0, c='n = 0', h=True), t(1, c='n = 1', h=True), t(100000, c='n = 100,000 (fast enough)', h=True)])
prob('xor-tricks', 'The single number', 'singleNumber', [('nums', 'int[]')], 'int',
 'Every value appears exactly twice except one, which appears once. Return that value in O(n) time and O(1) extra space. XOR makes every pair cancel out.',
 lambda nums: [x for x, c in Counter(nums).items() if c == 1][0],
 [t([2, 2, 1]), t([4, 1, 2, 1, 2]), t([7], c='Single number', h=True), t([-3, 5, 5], c='Negative answer', h=True), t(G('concat', parts=[G('pairs', 50000), [123456]]), c='100,001 numbers (fast enough)', h=True)])
prob('bitmask-subsets', 'Subsets with a given sum', 'countSubsets', [('nums', 'int[]'), ('target', 'int')], 'int',
 'nums has at most 18 numbers. Count the subsets (including the empty one) whose sum equals target. Loop over every bitmask from 0 to 2^n - 1; bit i says whether nums[i] is in the subset.',
 _cnt_sub,
 [t([3, 4, 6, 7], 10), t([1, 1, 1], 2), t([], 0, c='Empty array', h=True), t([5], 3, c='No subset works', h=True), t([-1, 1, 2], 0, c='Negatives', h=True), t(list(range(1, 19)), 40, c='18 numbers (262,144 subsets)', h=True)])

# ================= Math =================
from functools import reduce
def _primes(n):
    if n < 3: return 0
    s = bytearray([1]) * n; s[0] = s[1] = 0
    for p in range(2, int(n ** 0.5) + 1):
        if s[p]: s[p * p::p] = bytearray(len(s[p * p::p]))
    return sum(s)
prob('gcd', 'GCD of an array', 'gcdOfArray', [('nums', 'int[]')], 'int',
 'nums has at least one positive number. Return the greatest common divisor of all of them. Use Euclid: gcd(a, b) = gcd(b, a mod b).',
 lambda nums: reduce(math.gcd, nums),
 [t([12, 18, 30]), t([7, 5]), t([42], c='Single number', h=True), t([8, 8, 8], c='All equal', h=True), t([1000000000, 999999999], c='Big numbers', h=True), t(G('range', 100000, start=6, step=6), c='100,000 numbers (fast enough)', h=True)])
prob('sieve', 'Count the primes', 'countPrimes', [('n', 'int')], 'int',
 'Return how many prime numbers are less than n. Use the sieve of Eratosthenes: cross out the multiples of each prime, starting at p × p.',
 _primes,
 [t(10), t(30), t(0, c='n = 0', h=True), t(2, c='n = 2 (no primes below it)', h=True), t(3, c='n = 3', h=True), t(1000000, c='n = 1,000,000 (fast enough)', h=True)])
prob('fast-power', 'Modular power', 'powMod', [('base', 'long'), ('exp', 'long'), ('mod', 'long')], 'long',
 'Return base^exp mod mod, where 0 ≤ base, 1 ≤ mod ≤ 10^9 + 7 and exp can be as large as 10^18. Square the base and halve the exponent each step.',
 lambda b, e, m: pow(b, e, m),
 [t(2, 10, 1000), t(3, 200, 1000000007), t(5, 0, 7, c='Exponent zero', h=True), t(0, 5, 7, c='Base zero', h=True), t(10, 3, 1, c='mod = 1', h=True), t(123456789, 10**18, 1000000007, c='Exponent 10^18 (fast enough)', h=True)])

# ================= Problems =================
prob('merge-without-extra-space', 'Merge two sorted arrays in place', 'mergeInPlace', [('a', 'int[]'), ('b', 'int[]')], 'int[]',
 'a and b are sorted. Rearrange their values so that a holds the smallest len(a) values and b holds the rest, both still sorted, using O(1) extra space (gap method). Return a followed by b as one array.',
 lambda a, b: sorted(a + b),
 [t([1, 4, 7, 8, 10], [2, 3, 9]), t([1, 5, 9, 10, 15, 20], [2, 3, 8, 13]), t([], [1, 2], c='First array empty', h=True), t([3], [1], c='One element each', h=True), t([1, 2], [3, 4], c='Already in place', h=True)])
prob('merge-two-sorted-lists', 'Merge two sorted lists', 'mergeTwoLists', [('l1', 'ListNode'), ('l2', 'ListNode')], 'ListNode',
 'Both linked lists are sorted. Merge them into one sorted list by relinking the existing nodes and return its head.',
 lambda a, b: sorted(a + b),
 [t([1, 2, 4], [1, 3, 4]), t([], [0]), t([], [], c='Both empty', h=True), t([5], [1, 2, 3], c='Different lengths', h=True), t([-3, -1], [-2], c='Negatives', h=True), t(G('range', 50000, start=0, step=2), G('range', 50000, start=1, step=2), c='100,000 nodes (fast enough)', h=True)])

# ================= Rate limiters =================
def _token(cap, rate, times):
    tokens, last, out = cap, None, []
    for t_ in times:
        if last is not None: tokens = min(cap, tokens + (t_ - last) * rate)
        last = t_
        if tokens >= 1: tokens -= 1; out.append(True)
        else: out.append(False)
    return out
def _leaky(cap, leak, times):
    level, last, out = 0, None, []
    for t_ in times:
        if last is not None: level = max(0, level - (t_ - last) * leak)
        last = t_
        if level + 1 <= cap: level += 1; out.append(True)
        else: out.append(False)
    return out
def _fixed(limit, w, times):
    cnt, out = Counter(), []
    for t_ in times:
        k = t_ // w
        if cnt[k] < limit: cnt[k] += 1; out.append(True)
        else: out.append(False)
    return out
def _slog(limit, w, times):
    log, out = deque(), []
    for t_ in times:
        while log and log[0] <= t_ - w: log.popleft()
        if len(log) < limit: log.append(t_); out.append(True)
        else: out.append(False)
    return out
def _scnt(limit, w, times):
    cnt, out = Counter(), []
    for t_ in times:
        k = t_ // w
        est = cnt[k - 1] * (w - t_ % w) / w + cnt[k]
        if est < limit: cnt[k] += 1; out.append(True)
        else: out.append(False)
    return out
RL = [1, 1, 1, 2, 2, 3, 5, 5, 5, 5, 6, 10, 10, 11, 20]
prob('token-bucket', 'Token bucket', 'tokenBucket', [('capacity', 'int'), ('rate', 'int'), ('times', 'int[]')], 'boolean[]',
 'The bucket starts full with capacity tokens and gains rate tokens per second (never more than capacity). times are request times in seconds, in non-decreasing order. Before each request, add the tokens earned since the previous request; allow the request if a token is available and remove it. Return allowed or not for each request.',
 _token,
 [t(3, 1, RL), t(1, 1, [0, 0, 1, 1, 3]), t(2, 1, [], c='No requests', h=True), t(5, 10, [0] * 6, c='Burst bigger than capacity', h=True), t(2, 1, [0, 0, 0, 100, 100, 100], c='Long gap refills fully', h=True), t(10, 2, G('ints', 100000, lo=0, hi=50000, seed=33, sorted=True), c='100,000 requests (fast enough)', h=True)])
prob('leaky-bucket', 'Leaky bucket', 'leakyBucket', [('capacity', 'int'), ('leakRate', 'int'), ('times', 'int[]')], 'boolean[]',
 'The bucket starts empty, holds at most capacity requests and leaks leakRate requests per second (never below 0). Before each request, apply the leak since the previous request; allow the request if there is room and add it to the bucket. Return allowed or not for each request.',
 _leaky,
 [t(3, 1, RL), t(1, 1, [0, 0, 1, 1, 3]), t(2, 1, [], c='No requests', h=True), t(4, 1, [0] * 6, c='Burst bigger than capacity', h=True), t(2, 1, [0, 0, 0, 100, 100, 100], c='Long gap drains fully', h=True), t(10, 2, G('ints', 100000, lo=0, hi=50000, seed=34, sorted=True), c='100,000 requests (fast enough)', h=True)])
prob('fixed-window', 'Fixed window counter', 'fixedWindow', [('limit', 'int'), ('window', 'int'), ('times', 'int[]')], 'boolean[]',
 'Time is cut into windows [0, window), [window, 2 × window), ... Allow at most limit requests in each window. times are in non-decreasing order. Return allowed or not for each request.',
 _fixed,
 [t(3, 5, RL), t(2, 10, [0, 9, 9, 10, 19, 19]), t(1, 5, [], c='No requests', h=True), t(1, 1, [0, 0, 1, 1], c='Window of one second', h=True), t(2, 10, [8, 9, 10, 11], c='Boundary burst is allowed', h=True), t(50, 60, G('ints', 100000, lo=0, hi=100000, seed=35, sorted=True), c='100,000 requests (fast enough)', h=True)])
prob('sliding-window-log', 'Sliding window log', 'slidingLog', [('limit', 'int'), ('window', 'int'), ('times', 'int[]')], 'boolean[]',
 'Allow a request at time t if fewer than limit allowed requests happened in (t - window, t]. Only allowed requests are remembered. times are in non-decreasing order. Return allowed or not for each request.',
 _slog,
 [t(3, 5, RL), t(2, 10, [0, 9, 9, 10, 19, 19]), t(1, 5, [], c='No requests', h=True), t(2, 10, [8, 9, 10, 11, 18, 19], c='No boundary burst', h=True), t(1, 1, [0, 0, 1, 1], c='Window of one second', h=True), t(50, 60, G('ints', 100000, lo=0, hi=100000, seed=36, sorted=True), c='100,000 requests (fast enough)', h=True)])
prob('sliding-window-counter', 'Sliding window counter', 'slidingCounter', [('limit', 'int'), ('window', 'int'), ('times', 'int[]')], 'boolean[]',
 'Keep a count of allowed requests per fixed window [k × window, (k + 1) × window). For a request at time t in window k, estimate = count(k - 1) × (window - t mod window) / window + count(k). Allow it (and add it to count(k)) if estimate < limit. Return allowed or not for each request.',
 _scnt,
 [t(3, 5, RL), t(2, 10, [0, 9, 9, 10, 15, 19, 25]), t(1, 5, [], c='No requests', h=True), t(4, 10, [5, 6, 7, 8, 12, 14, 16, 18], c='Previous window still counts', h=True), t(1, 1, [0, 0, 1, 1, 2], c='Window of one second', h=True), t(50, 60, G('ints', 100000, lo=0, hi=100000, seed=37, sorted=True), c='100,000 requests (fast enough)', h=True)], tol=None)
