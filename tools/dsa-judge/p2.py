# ================= Building blocks =================
def _two_ptr(nums, target):
    l, r = 0, len(nums) - 1
    while l < r:
        s = nums[l] + nums[r]
        if s == target: return [l, r]
        if s < target: l += 1
        else: r -= 1
    return [-1, -1]
def _longest_unique(s):
    seen, l, best = {}, 0, 0
    for r, ch in enumerate(s):
        if ch in seen and seen[ch] >= l: l = seen[ch] + 1
        seen[ch] = r; best = max(best, r - l + 1)
    return best
def _subarray_k(nums, k):
    c, run, cnt = Counter({0: 1}), 0, 0
    for x in nums:
        run += x; cnt += c[run - k]; c[run] += 1
    return cnt
def _kadane(nums):
    cur = best = nums[0]
    for x in nums[1:]:
        cur = max(x, cur + x); best = max(best, cur)
    return best
def _two_sum(nums, target):
    seen = {}
    for i, x in enumerate(nums):
        if target - x in seen: return [seen[target - x], i]
        seen.setdefault(x, i)
    return [-1, -1]
def _fmp(nums):
    s = set(nums); i = 1
    while i in s: i += 1
    return i
def _flights(bookings, n):
    r = [0] * n
    for f, l, s in bookings:
        for i in range(f - 1, l): r[i] += s
    return r
def _pes(nums):
    n = len(nums); out = [1] * n; p = 1
    for i in range(n): out[i] = p; p *= nums[i]
    p = 1
    for i in range(n - 1, -1, -1): out[i] *= p; p *= nums[i]
    return out
prob('merge-algorithm', 'Merge two sorted arrays', 'mergeSorted', [('a', 'int[]'), ('b', 'int[]')], 'int[]',
 'a and b are each sorted in increasing order. Return one sorted array with every element of both, in O(n + m), by repeatedly taking the smaller front element.',
 lambda a, b: sorted(a + b),
 [t([1, 4, 7], [2, 3, 8]), t([1, 2, 3], [4, 5]), t([], [], c='Both empty', h=True), t([], [1, 2], c='One empty', h=True), t([2, 2], [2], c='Duplicates', h=True), t([-5, 0], [-6, 10], c='Negatives', h=True),
  t(G('ints', 100000, lo=-1000000, hi=1000000, seed=2, sorted=True), G('ints', 100000, lo=-1000000, hi=1000000, seed=3, sorted=True), c='100,000 each (fast enough)', h=True)])
prob('partition', 'Partition around a pivot', 'partitionStable', [('nums', 'int[]'), ('pivot', 'int')], 'int[]',
 'Rearrange nums so every value less than pivot comes first, then every value equal to pivot, then every value greater. Inside each group keep the original order. Return the result.',
 lambda nums, pivot: [x for x in nums if x < pivot] + [x for x in nums if x == pivot] + [x for x in nums if x > pivot],
 [t([9, 12, 5, 10, 14, 3, 10], 10), t([-3, 4, 3, 2], 2), t([], 1, c='Empty array', h=True), t([5, 5], 5, c='All equal to pivot', h=True), t([1, 2], 9, c='Everything smaller', h=True), t(G('ints', 100000, lo=-1000, hi=1000, seed=6), 0, c='100,000 numbers (fast enough)', h=True)])
prob('sort-012', 'Sort 0s, 1s and 2s', 'sortColors', [('nums', 'int[]')], 'int[]',
 'nums contains only 0, 1 and 2. Return it sorted, in one pass and O(1) extra space, using three pointers (low, mid, high).',
 lambda nums: sorted(nums),
 [t([2, 0, 2, 1, 1, 0]), t([2, 0, 1]), t([], c='Empty array', h=True), t([1], c='Single element', h=True), t([2, 2, 2], c='Only one colour', h=True), t(G('ints', 200000, lo=0, hi=2, seed=12), c='200,000 numbers (fast enough)', h=True)])
prob('two-pointers', 'Pair with target sum', 'pairSum', [('nums', 'int[]'), ('target', 'int')], 'int[]',
 'nums is sorted in increasing order. Return [i, j] with i < j and nums[i] + nums[j] == target, or [-1, -1] if there is no such pair. Tests have at most one valid pair. Use O(1) extra space.',
 _two_ptr,
 [t([1, 2, 3, 4, 6], 6), t([2, 5, 9, 11], 11), t([1, 2, 3], 10, c='No valid pair', h=True), t([], 0, c='Empty array', h=True), t([-3, -1, 4, 8], 7, c='Negatives', h=True), t([5], 10, c='Single element', h=True)])
prob('sliding-window-fixed', 'Best sum of k neighbours', 'maxSumOfK', [('nums', 'int[]'), ('k', 'int')], 'long',
 'Return the largest sum of any k neighbouring numbers (a window of size k). 1 ≤ k ≤ length of nums. Keep a running window sum instead of re-adding k numbers.',
 lambda nums, k: max(sum(nums[i:i + k]) for i in range(len(nums) - k + 1)) if len(nums) < 5000 else (lambda: (lambda s: max(s))(None))(),
 [t([2, 1, 5, 1, 3, 2], 3), t([2, 3, 4, 1, 5], 2), t([7], 1, c='Window of one', h=True), t([1, 2, 3], 3, c='Window is the whole array', h=True), t([-5, -2, -9, -1], 2, c='All negative', h=True),
  t(G('ints', 100000, lo=-10000, hi=10000, seed=13), 5000, c='100,000 numbers (fast enough)', h=True)])
prob('sliding-window-variable', 'Longest substring without repeats', 'longestUnique', [('s', 'String')], 'int',
 'Return the length of the longest substring of s with no repeated character. Grow the window on the right and shrink it from the left when a character repeats.',
 _longest_unique,
 [t('abcabcbb'), t('bbbbb'), t('pwwkew'), t('', c='Empty string', h=True), t('a', c='Single character', h=True), t('abcdef', c='No repeats at all', h=True), t('abba', c='Repeat inside the window', h=True),
  t(G('str', 200000, alpha='abcdefghijklmnopqrstuvwxyz', seed=5), c='200,000 characters (fast enough)', h=True)])
prob('prefix-sum', 'Subarrays that sum to k', 'countSubarrays', [('nums', 'int[]'), ('k', 'int')], 'long',
 'Return how many contiguous subarrays of nums add up to exactly k. Numbers can be negative, so a sliding window does not work: use prefix sums with a hash map.',
 _subarray_k,
 [t([1, 1, 1], 2), t([1, 2, 3], 3), t([], 0, c='Empty array', h=True), t([0, 0, 0], 0, c='Zeros', h=True), t([1, -1, 1, -1], 0, c='Negatives', h=True), t(G('ints', 100000, lo=-5, hi=5, seed=14), 3, c='100,000 numbers (fast enough)', h=True)])
prob('kadane', 'Maximum subarray sum', 'maxSubarray', [('nums', 'int[]')], 'long',
 'nums has at least one number. Return the largest sum of a non-empty contiguous subarray, in one pass.',
 _kadane,
 [t([-2, 1, -3, 4, -1, 2, 1, -5, 4]), t([5, 4, -1, 7, 8]), t([1], c='Single element', h=True), t([-3, -1, -2], c='All negative', h=True), t([0, 0], c='Zeros', h=True), t(G('ints', 200000, lo=-10000, hi=10000, seed=15), c='200,000 numbers (fast enough)', h=True)])
prob('hashing', 'Two sum (unsorted)', 'twoSum', [('nums', 'int[]'), ('target', 'int')], 'int[]',
 'Return [i, j] with i < j and nums[i] + nums[j] == target, or [-1, -1] if none exists. nums is not sorted and tests have at most one valid pair. Do it in one pass with a hash map.',
 _two_sum,
 [t([2, 7, 11, 15], 9), t([3, 2, 4], 6), t([3, 3], 6, c='Same value twice', h=True), t([1, 2, 3], 7, c='No valid pair', h=True), t([], 1, c='Empty array', h=True), t([-4, 9, 1, -2], -6, c='Negatives', h=True)])
prob('cyclic-sort', 'First missing positive', 'firstMissingPositive', [('nums', 'int[]')], 'int',
 'Return the smallest positive integer that does not appear in nums, in O(n) time and O(1) extra space. Place each value v in 1..n at index v - 1 (cyclic sort), then scan.',
 _fmp,
 [t([1, 2, 0]), t([3, 4, -1, 1]), t([7, 8, 9, 11, 12]), t([], c='Empty array', h=True), t([1], c='Single element', h=True), t([1, 1, 2, 2], c='Duplicates', h=True), t(G('range', 100000, start=1, step=1), c='100,000 numbers (fast enough)', h=True)])
prob('difference-array', 'Flight bookings', 'flightBookings', [('bookings', 'int[][]'), ('n', 'int')], 'int[]',
 'Flights are numbered 1 to n. Each booking [first, last, seats] reserves seats on every flight from first to last. Return the total seats booked on each flight. Use a difference array so each booking costs O(1).',
 _flights,
 [t([[1, 2, 10], [2, 3, 20], [2, 5, 25]], 5), t([[1, 2, 10], [2, 2, 15]], 2), t([], 3, c='No bookings', h=True), t([[1, 1, 5]], 1, c='Single flight', h=True), t([[1, 4, 1], [1, 4, 1]], 4, c='Same range twice', h=True)])
prob('index-marking', 'Find all duplicates', 'findDuplicates', [('nums', 'int[]')], 'int[]',
 'Every value is between 1 and n (the length of nums), and each appears once or twice. Return the values that appear twice, sorted in increasing order. Mark a value v as seen by making nums[v - 1] negative.',
 lambda nums: sorted(x for x, c in Counter(nums).items() if c == 2),
 [t([4, 3, 2, 7, 8, 2, 3, 1]), t([1, 1, 2]), t([1], c='Single element', h=True), t([1, 2, 3], c='No duplicates', h=True), t([2, 2, 1, 1], c='Everything duplicated', h=True)])
prob('prefix-suffix', 'Product of everything else', 'productExceptSelf', [('nums', 'int[]')], 'int[]',
 'Return an array where position i holds the product of every number except nums[i], without using division, in O(n). Products fit in a 32-bit integer.',
 _pes,
 [t([1, 2, 3, 4]), t([-1, 1, 0, -3, 3]), t([5, 7], c='Two numbers', h=True), t([0, 0, 2], c='Two zeros', h=True), t([2, -3, 4], c='Negatives', h=True)])
prob('boyer-moore', 'Majority element', 'majorityElement', [('nums', 'int[]')], 'int',
 'One value appears more than half the time. Return it, in O(n) time and O(1) extra space (Boyer-Moore voting).',
 lambda nums: Counter(nums).most_common(1)[0][0],
 [t([3, 2, 3]), t([2, 2, 1, 1, 1, 2, 2]), t([9], c='Single element', h=True), t([-1, -1, 4], c='Negatives', h=True), t(G('concat', parts=[G('const', 50001, value=1), G('const', 49999, value=2)]), c='100,000 numbers (fast enough)', h=True)])
def _maxk(nums, k):
    s = sum(nums[:k]); b = s
    for i in range(k, len(nums)): s += nums[i] - nums[i - k]; b = max(b, s)
    return b
P['sliding-window-fixed']['ref'] = _maxk
