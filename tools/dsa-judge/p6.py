# ================= Dynamic programming =================
def _climb(n):
    a, b = 1, 1
    for _ in range(n): a, b = b, a + b
    return a
def _rob(nums):
    p = q = 0
    for x in nums: p, q = q, max(q, p + x)
    return q
def _knap(w, v, cap):
    dp = [0] * (cap + 1)
    for i in range(len(w)):
        for c in range(cap, w[i] - 1, -1): dp[c] = max(dp[c], dp[c - w[i]] + v[i])
    return dp[cap]
def _coins(coins, amt):
    INF = 10**9; dp = [0] + [INF] * amt
    for x in range(1, amt + 1):
        for c in coins:
            if c <= x and dp[x - c] + 1 < dp[x]: dp[x] = dp[x - c] + 1
    return dp[amt] if dp[amt] < INF else -1
def _lcs(a, b):
    prev = [0] * (len(b) + 1)
    for i in range(1, len(a) + 1):
        cur = [0] * (len(b) + 1)
        for j in range(1, len(b) + 1):
            cur[j] = prev[j - 1] + 1 if a[i - 1] == b[j - 1] else max(prev[j], cur[j - 1])
        prev = cur
    return prev[-1]
def _lis(a):
    t_ = []
    for x in a:
        i = bisect.bisect_left(t_, x); t_[i:i + 1] = [x]
    return len(t_)
def _mps(g):
    R, C = len(g), len(g[0]); d = [row[:] for row in g]
    for i in range(R):
        for j in range(C):
            if i == 0 and j == 0: continue
            d[i][j] += min(d[i - 1][j] if i else 10**18, d[i][j - 1] if j else 10**18)
    return d[-1][-1]
def _lps(s):
    n = len(s)
    if n == 0: return 0
    d = [[0] * n for _ in range(n)]
    for i in range(n - 1, -1, -1):
        d[i][i] = 1
        for j in range(i + 1, n): d[i][j] = d[i + 1][j - 1] + 2 if s[i] == s[j] else max(d[i + 1][j], d[i][j - 1])
    return d[0][n - 1]
def _cuts(n, cuts):
    c = [0] + sorted(cuts) + [n]; m = len(c); d = [[0] * m for _ in range(m)]
    for ln in range(2, m):
        for i in range(m - ln):
            j = i + ln; d[i][j] = min(d[i][k] + d[k][j] for k in range(i + 1, j)) + c[j] - c[i]
    return d[0][m - 1]
def _cool(p):
    hold, sold, rest = float('-inf'), 0, 0
    for x in p: hold, sold, rest = max(hold, rest - x), hold + x, max(rest, sold)
    return max(sold, rest)
def _robt(a):
    def go(n):
        if not n: return (0, 0)
        l, r = go(n.left), go(n.right)
        return (max(l) + max(r), n.val + l[0] + r[0])
    return max(go(mk(a)))
def _wb(s, words):
    ws = set(words); dp = [True] + [False] * len(s)
    for i in range(1, len(s) + 1):
        dp[i] = any(dp[j] and s[j:i] in ws for j in range(max(0, i - 25), i))
    return dp[-1]
prob('memoization', 'Climbing stairs', 'climbStairs', [('n', 'int')], 'long',
 'You climb a staircase of n steps, 1 or 2 steps at a time. Return the number of different ways to reach the top (n ≤ 90). Plain recursion repeats work; remember each answer the first time you compute it.',
 _climb,
 [t(2), t(3), t(5), t(0, c='Zero steps', h=True), t(1, c='One step', h=True), t(90, c='n = 90 (needs memoization)', h=True)])
prob('tabulation', 'House robber', 'rob', [('nums', 'int[]')], 'long',
 'Houses in a row hold nums[i] money. You cannot rob two neighbouring houses. Return the most you can take. Fill the answers from left to right.',
 _rob,
 [t([1, 2, 3, 1]), t([2, 7, 9, 3, 1]), t([], c='No houses', h=True), t([5], c='One house', h=True), t([2, 1, 1, 2], c='Skip two in a row', h=True), t(G('ints', 100000, lo=0, hi=400, seed=22), c='100,000 houses (fast enough)', h=True)])
prob('knapsack-01', '0/1 knapsack', 'knapsack', [('weights', 'int[]'), ('values', 'int[]'), ('capacity', 'int')], 'int',
 'Each item i has weights[i] and values[i] and can be taken at most once. Return the largest total value with total weight at most capacity. Loop capacity downwards so each item is used once.',
 _knap,
 [t([1, 3, 4, 5], [1, 4, 5, 7], 7), t([10, 20, 30], [60, 100, 120], 50), t([], [], 10, c='No items', h=True), t([5], [10], 4, c='Nothing fits', h=True), t([2, 2, 2], [5, 5, 5], 4, c='Identical items', h=True), t(G('ints', 200, lo=1, hi=100, seed=23), G('ints', 200, lo=1, hi=1000, seed=24), 5000, c='200 items, capacity 5,000 (fast enough)', h=True)])
prob('unbounded-knapsack', 'Fewest coins', 'coinChange', [('coins', 'int[]'), ('amount', 'int')], 'int',
 'You have unlimited coins of each value in coins. Return the fewest coins that make exactly amount, or -1 if it cannot be made.',
 _coins,
 [t([1, 2, 5], 11), t([2], 3), t([1], 0, c='Amount zero', h=True), t([5, 10], 3, c='Impossible', h=True), t([186, 419, 83, 408], 6249, c='Greedy fails here', h=True), t([3, 7, 405, 436], 8839, c='Bigger amount (fast enough)', h=True)])
prob('lcs', 'Longest common subsequence', 'lcs', [('a', 'String'), ('b', 'String')], 'int',
 'Return the length of the longest sequence of characters that appears in both strings in the same order (not necessarily next to each other).',
 _lcs,
 [t('abcde', 'ace'), t('abc', 'abc'), t('abc', 'def', c='Nothing in common', h=True), t('', 'abc', c='Empty string', h=True), t('aaaa', 'aa', c='Repeated letters', h=True), t(G('str', 1500, alpha='acgt', seed=25), G('str', 1500, alpha='acgt', seed=26), c='1,500 characters each (fast enough)', h=True)])
prob('lis', 'Longest increasing subsequence', 'lengthOfLIS', [('nums', 'int[]')], 'int',
 'Return the length of the longest strictly increasing subsequence. Inputs can have 100,000 numbers, so aim for O(n log n) with a tails array and binary search.',
 _lis,
 [t([10, 9, 2, 5, 3, 7, 101, 18]), t([0, 1, 0, 3, 2, 3]), t([7, 7, 7, 7], c='All equal', h=True), t([], c='Empty array', h=True), t([5, 4, 3, 2, 1], c='Decreasing', h=True), t(G('ints', 100000, lo=-1000000, hi=1000000, seed=27), c='100,000 numbers (fast enough)', h=True)])
prob('grid-dp', 'Minimum path sum', 'minPathSum', [('grid', 'int[][]')], 'int',
 'Moving only right or down from the top-left cell to the bottom-right cell, return the smallest possible sum of the cells you pass through (including both ends).',
 _mps,
 [t([[1, 3, 1], [1, 5, 1], [4, 2, 1]]), t([[1, 2, 3], [4, 5, 6]]), t([[7]], c='Single cell', h=True), t([[1, 2, 3]], c='Single row', h=True), t([[1], [9], [1]], c='Single column', h=True), t([[(i * 31 + j * 17) % 10 for j in range(150)] for i in range(150)], c='150 x 150 grid (fast enough)', h=True)])
prob('palindrome-dp', 'Longest palindromic subsequence', 'longestPalSubseq', [('s', 'String')], 'int',
 'Return the length of the longest subsequence of s that reads the same forwards and backwards. dp[i][j] is the answer for s[i..j].',
 _lps,
 [t('bbbab'), t('cbbd'), t('', c='Empty string', h=True), t('a', c='Single character', h=True), t('abcde', c='No repeats', h=True), t(G('str', 1200, alpha='abc', seed=28), c='1,200 characters (fast enough)', h=True)])
prob('interval-dp', 'Cheapest way to cut a stick', 'minCutCost', [('n', 'int'), ('cuts', 'int[]')], 'int',
 'A stick of length n must be cut at every position in cuts, in any order you choose. Each cut costs the length of the piece being cut. Return the smallest total cost. dp[i][j] is the best cost between two cut points.',
 _cuts,
 [t(7, [1, 3, 4, 5]), t(9, [5, 6, 1, 4, 2]), t(5, [], c='No cuts', h=True), t(10, [5], c='One cut', h=True), t(1000, list(range(5, 1000, 9)), c='111 cuts (fast enough)', h=True)])
prob('state-machine-dp', 'Stocks with a cooldown', 'maxProfit', [('prices', 'int[]')], 'int',
 'prices[i] is the price on day i. You may buy and sell as many times as you like, holding at most one share, but after selling you must wait one day before buying again. Return the best profit. Track the best money for each state: holding, just sold, resting.',
 _cool,
 [t([1, 2, 3, 0, 2]), t([1]), t([], c='No days', h=True), t([5, 4, 3, 2], c='Prices only fall', h=True), t([1, 4, 2, 7], c='Cooldown matters', h=True), t(G('ints', 100000, lo=1, hi=1000, seed=29), c='100,000 days (fast enough)', h=True)])
prob('tree-dp', 'House robber on a tree', 'robTree', [('root', 'TreeNode')], 'int',
 'Houses form a binary tree, each holding some money. You cannot rob a house and its direct parent on the same night. Return the most you can take. Let each subtree return two answers: best if this house is robbed, and best if it is not.',
 _robt,
 [t([3, 2, 3, None, 3, None, 1]), t([3, 4, 5, 1, 3, None, 1]), t([], c='Empty tree', h=True), t([7], c='Single house', h=True), t([4, 1, None, 2, None, 3], c='A straight line', h=True), t([i % 50 for i in range(1, 4096)], c='4,095 houses', h=True)])
prob('partition-dp', 'Word break', 'wordBreak', [('s', 'String'), ('words', 'String[]')], 'boolean',
 'Return true if s can be split into a sequence of one or more words from words (words can be reused). dp[i] says whether the first i characters can be split.',
 _wb,
 [t('leetcode', ['leet', 'code']), t('applepenapple', ['apple', 'pen']), t('catsandog', ['cats', 'dog', 'sand', 'and', 'cat']), t('', ['a'], c='Empty string', h=True), t('aaaa', ['a', 'aa'], c='Reusing words', h=True), t('a' * 3000 + 'b', ['a', 'aa', 'aaa', 'aaaa'], c='3,001 characters (fast enough)', h=True)])

# ================= Strings =================
def _strstr(h, n):
    return h.find(n)
def _repeated(s, k):
    seen, rep = set(), set()
    for i in range(len(s) - k + 1):
        x = s[i:i + k]
        if x in seen: rep.add(x)
        seen.add(x)
    return sorted(rep)
def _longest_pal(s):
    best = (0, 0)
    for i in range(len(s)):
        for l, r in ((i, i), (i, i + 1)):
            while l >= 0 and r < len(s) and s[l] == s[r]: l -= 1; r += 1
            if r - l - 1 > best[1]: best = (l + 1, r - l - 1)
    return s[best[0]:best[0] + best[1]]
def _anag(s, p):
    k, need, out = len(p), Counter(p), []
    win = Counter()
    for i, ch in enumerate(s):
        win[ch] += 1
        if i >= k:
            win[s[i - k]] -= 1
            if win[s[i - k]] == 0: del win[s[i - k]]
        if i >= k - 1 and win == need: out.append(i - k + 1)
    return out
prob('kmp', 'Find a pattern', 'strStr', [('text', 'String'), ('pattern', 'String')], 'int',
 'Return the index of the first place pattern appears in text, or -1. An empty pattern is found at index 0. Inputs can be long and repetitive, so aim for O(n + m) with KMP.',
 _strstr,
 [t('sadbutsad', 'sad'), t('leetcode', 'leeto'), t('abc', '', c='Empty pattern', h=True), t('', 'a', c='Empty text', h=True), t('aaab', 'aab', c='Overlapping partial match', h=True), t(G('concat', parts=[G('srep', 100000, s='a'), 'b']), 'a' * 5000 + 'b', c='100,000 characters, repetitive (fast enough)', h=True)])
prob('rabin-karp', 'Repeated substrings', 'repeatedSubstrings', [('s', 'String'), ('k', 'int')], 'String[]',
 'Return every substring of length k that appears more than once in s (overlaps count), sorted alphabetically, each listed once. A rolling hash lets you move the window in O(1).',
 _repeated,
 [t('AAAAACCCCCAAAAACCCCCCAAAAAGGGTTT', 10), t('AAAAAAAAAAAAA', 10), t('abc', 5, c='k longer than the string', h=True), t('abcd', 1, c='No repeats', h=True), t('abab', 2, c='Overlapping repeats', h=True), t(G('str', 100000, alpha='ACGT', seed=30), 10, c='100,000 characters (fast enough)', h=True)])
prob('trie', 'Count words by prefix', 'countPrefixes', [('words', 'String[]'), ('prefixes', 'String[]')], 'int[]',
 'For each string in prefixes, return how many words start with it. Build a trie once and store at each node how many words pass through it.',
 lambda words, prefixes: [sum(w.startswith(p) for w in words) for p in prefixes],
 [t(['apple', 'app', 'apply', 'ape', 'bat'], ['ap', 'app', 'b', 'c']), t(['car', 'card'], ['car', 'cards']), t([], ['a'], c='No words', h=True), t(['a', 'a'], ['a'], c='Duplicate words', h=True), t(['abc'], [''], c='Empty prefix matches everything', h=True)])
prob('expand-center', 'Longest palindromic substring', 'longestPalindrome', [('s', 'String')], 'String',
 'Return the longest substring of s that is a palindrome. If several have the same length, return the one that starts first. Expand around each of the 2n - 1 centres.',
 _longest_pal,
 [t('babad'), t('cbbd'), t('', c='Empty string', h=True), t('a', c='Single character', h=True), t('abc', c='No palindrome longer than 1', h=True), t('forgeeksskeegfor', c='Even-length palindrome', h=True), t(G('str', 3000, alpha='ab', seed=31), c='3,000 characters (fast enough)', h=True)])
prob('anagram-window', 'Find all anagrams', 'findAnagrams', [('s', 'String'), ('p', 'String')], 'int[]',
 'Return every start index in s where the next len(p) characters are an anagram of p, in increasing order. Slide a window of letter counts.',
 _anag,
 [t('cbaebabacd', 'abc'), t('abab', 'ab'), t('a', 'ab', c='Pattern longer than text', h=True), t('aaaa', 'a', c='Single letter pattern', h=True), t('', 'a', c='Empty text', h=True), t(G('str', 100000, alpha='abc', seed=32), 'abcab', c='100,000 characters (fast enough)', h=True)])
