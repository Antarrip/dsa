// Each problem is solved in JavaScript and checked in the browser against `tests`.
// - compare: 'unordered'        -> result array order doesn't matter
//            'nested-unordered' -> order doesn't matter at either level
// - adapter: 'list' | 'tree'    -> first arg is built into a ListNode/TreeNode,
//                                  and a node result is converted back to an array
export const problems = [
  // ───────────── Arrays ─────────────
  {
    slug: 'best-time-to-buy-and-sell-stock',
    title: 'Best Time to Buy and Sell Stock',
    topic: 'arrays',
    difficulty: 'Easy',
    videoId: '1pkOgXD63yU',
    description:
      'You are given an array prices where prices[i] is the price of a stock on day i.\n\nChoose a single day to buy and a different day in the future to sell. Return the maximum profit you can achieve. If you cannot make any profit, return 0.',
    examples: [
      { input: 'prices = [7,1,5,3,6,4]', output: '5', explanation: 'Buy on day 2 (price 1) and sell on day 5 (price 6).' },
      { input: 'prices = [7,6,4,3,1]', output: '0', explanation: 'Prices only fall, so no profit is possible.' },
    ],
    constraints: ['1 ≤ prices.length ≤ 10⁵', '0 ≤ prices[i] ≤ 10⁴'],
    hints: ['Track the minimum price seen so far.', 'At each day, the best sale is today’s price minus that minimum.'],
    functionName: 'maxProfit',
    starterCode: 'function maxProfit(prices) {\n  // your code here\n}\n',
    solution:
      'function maxProfit(prices) {\n  let min = Infinity, best = 0;\n  for (const p of prices) {\n    min = Math.min(min, p);\n    best = Math.max(best, p - min);\n  }\n  return best;\n}\n',
    tests: [
      { args: [[7, 1, 5, 3, 6, 4]], expected: 5 },
      { args: [[7, 6, 4, 3, 1]], expected: 0 },
      { args: [[2, 4, 1]], expected: 2 },
      { args: [[1]], expected: 0 },
    ],
  },
  {
    slug: 'maximum-subarray',
    title: 'Maximum Subarray',
    topic: 'arrays',
    difficulty: 'Medium',
    videoId: '5WZl3MMT0Eg',
    description:
      'Given an integer array nums, find the contiguous subarray (containing at least one number) with the largest sum and return that sum.',
    examples: [
      { input: 'nums = [-2,1,-3,4,-1,2,1,-5,4]', output: '6', explanation: '[4,-1,2,1] has the largest sum = 6.' },
      { input: 'nums = [5,4,-1,7,8]', output: '23' },
    ],
    constraints: ['1 ≤ nums.length ≤ 10⁵', '-10⁴ ≤ nums[i] ≤ 10⁴'],
    hints: ['If the running sum becomes negative, it can only hurt the next subarray.', 'This is Kadane’s algorithm — O(n) time, O(1) space.'],
    functionName: 'maxSubArray',
    starterCode: 'function maxSubArray(nums) {\n  // your code here\n}\n',
    solution:
      'function maxSubArray(nums) {\n  let best = nums[0], cur = 0;\n  for (const n of nums) {\n    cur = Math.max(n, cur + n);\n    best = Math.max(best, cur);\n  }\n  return best;\n}\n',
    tests: [
      { args: [[-2, 1, -3, 4, -1, 2, 1, -5, 4]], expected: 6 },
      { args: [[1]], expected: 1 },
      { args: [[5, 4, -1, 7, 8]], expected: 23 },
      { args: [[-3, -1, -2]], expected: -1 },
    ],
  },

  // ───────────── Strings ─────────────
  {
    slug: 'valid-anagram',
    title: 'Valid Anagram',
    topic: 'strings',
    difficulty: 'Easy',
    videoId: '9UtInBqnCgA',
    description:
      'Given two strings s and t, return true if t is an anagram of s, and false otherwise.\n\nAn anagram uses all the original letters exactly once, in any order.',
    examples: [
      { input: 's = "anagram", t = "nagaram"', output: 'true' },
      { input: 's = "rat", t = "car"', output: 'false' },
    ],
    constraints: ['1 ≤ s.length, t.length ≤ 5 × 10⁴', 's and t consist of lowercase English letters.'],
    hints: ['If the lengths differ, they can’t be anagrams.', 'Count each character in s, then subtract counts using t.'],
    functionName: 'isAnagram',
    starterCode: 'function isAnagram(s, t) {\n  // your code here\n}\n',
    solution:
      'function isAnagram(s, t) {\n  if (s.length !== t.length) return false;\n  const count = {};\n  for (const c of s) count[c] = (count[c] || 0) + 1;\n  for (const c of t) {\n    if (!count[c]) return false;\n    count[c]--;\n  }\n  return true;\n}\n',
    tests: [
      { args: ['anagram', 'nagaram'], expected: true },
      { args: ['rat', 'car'], expected: false },
      { args: ['a', 'ab'], expected: false },
      { args: ['listen', 'silent'], expected: true },
    ],
  },
  {
    slug: 'valid-palindrome',
    title: 'Valid Palindrome',
    topic: 'strings',
    difficulty: 'Easy',
    description:
      'A phrase is a palindrome if, after converting all uppercase letters to lowercase and removing all non-alphanumeric characters, it reads the same forward and backward.\n\nGiven a string s, return true if it is a palindrome, or false otherwise.',
    examples: [
      { input: 's = "A man, a plan, a canal: Panama"', output: 'true', explanation: '"amanaplanacanalpanama" is a palindrome.' },
      { input: 's = "race a car"', output: 'false' },
    ],
    constraints: ['1 ≤ s.length ≤ 2 × 10⁵'],
    hints: ['Use two pointers, one at each end.', 'Skip characters that are not letters or digits.'],
    functionName: 'isPalindrome',
    starterCode: 'function isPalindrome(s) {\n  // your code here\n}\n',
    solution:
      'function isPalindrome(s) {\n  const clean = s.toLowerCase().replace(/[^a-z0-9]/g, "");\n  let i = 0, j = clean.length - 1;\n  while (i < j) {\n    if (clean[i++] !== clean[j--]) return false;\n  }\n  return true;\n}\n',
    tests: [
      { args: ['A man, a plan, a canal: Panama'], expected: true },
      { args: ['race a car'], expected: false },
      { args: [' '], expected: true },
      { args: ['0P'], expected: false },
    ],
  },
  {
    slug: 'longest-common-prefix',
    title: 'Longest Common Prefix',
    topic: 'strings',
    difficulty: 'Easy',
    description:
      'Write a function to find the longest common prefix string amongst an array of strings.\n\nIf there is no common prefix, return an empty string "".',
    examples: [
      { input: 'strs = ["flower","flow","flight"]', output: '"fl"' },
      { input: 'strs = ["dog","racecar","car"]', output: '""' },
    ],
    constraints: ['1 ≤ strs.length ≤ 200', '0 ≤ strs[i].length ≤ 200'],
    hints: ['Start with the first string as the prefix.', 'Shorten it until every other string starts with it.'],
    functionName: 'longestCommonPrefix',
    starterCode: 'function longestCommonPrefix(strs) {\n  // your code here\n}\n',
    solution:
      'function longestCommonPrefix(strs) {\n  let prefix = strs[0];\n  for (const s of strs) {\n    while (!s.startsWith(prefix)) prefix = prefix.slice(0, -1);\n  }\n  return prefix;\n}\n',
    tests: [
      { args: [['flower', 'flow', 'flight']], expected: 'fl' },
      { args: [['dog', 'racecar', 'car']], expected: '' },
      { args: [['alone']], expected: 'alone' },
    ],
  },

  // ───────────── Hashing ─────────────
  {
    slug: 'two-sum',
    title: 'Two Sum',
    topic: 'hashing',
    difficulty: 'Easy',
    videoId: 'KLlXCFG5TnA',
    compare: 'unordered',
    description:
      'Given an array of integers nums and an integer target, return the indices of the two numbers that add up to target.\n\nEach input has exactly one solution, and you may not use the same element twice. You can return the answer in any order.',
    examples: [
      { input: 'nums = [2,7,11,15], target = 9', output: '[0,1]', explanation: 'nums[0] + nums[1] == 9' },
      { input: 'nums = [3,2,4], target = 6', output: '[1,2]' },
    ],
    constraints: ['2 ≤ nums.length ≤ 10⁴', 'Only one valid answer exists.'],
    hints: ['A brute-force double loop is O(n²). Can you do it in one pass?', 'Store each number’s index in a map, and look up target - num.'],
    functionName: 'twoSum',
    starterCode: 'function twoSum(nums, target) {\n  // your code here\n}\n',
    solution:
      'function twoSum(nums, target) {\n  const seen = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const need = target - nums[i];\n    if (seen.has(need)) return [seen.get(need), i];\n    seen.set(nums[i], i);\n  }\n}\n',
    tests: [
      { args: [[2, 7, 11, 15], 9], expected: [0, 1] },
      { args: [[3, 2, 4], 6], expected: [1, 2] },
      { args: [[3, 3], 6], expected: [0, 1] },
    ],
  },
  {
    slug: 'contains-duplicate',
    title: 'Contains Duplicate',
    topic: 'hashing',
    difficulty: 'Easy',
    videoId: '3OamzN90kPg',
    description:
      'Given an integer array nums, return true if any value appears at least twice in the array, and return false if every element is distinct.',
    examples: [
      { input: 'nums = [1,2,3,1]', output: 'true' },
      { input: 'nums = [1,2,3,4]', output: 'false' },
    ],
    constraints: ['1 ≤ nums.length ≤ 10⁵'],
    hints: ['A Set only keeps unique values.'],
    functionName: 'containsDuplicate',
    starterCode: 'function containsDuplicate(nums) {\n  // your code here\n}\n',
    solution: 'function containsDuplicate(nums) {\n  return new Set(nums).size !== nums.length;\n}\n',
    tests: [
      { args: [[1, 2, 3, 1]], expected: true },
      { args: [[1, 2, 3, 4]], expected: false },
      { args: [[1, 1, 1, 3, 3, 4, 3, 2, 4, 2]], expected: true },
    ],
  },
  {
    slug: 'group-anagrams',
    title: 'Group Anagrams',
    topic: 'hashing',
    difficulty: 'Medium',
    compare: 'nested-unordered',
    description:
      'Given an array of strings strs, group the anagrams together. You can return the answer in any order.',
    examples: [
      { input: 'strs = ["eat","tea","tan","ate","nat","bat"]', output: '[["bat"],["nat","tan"],["ate","eat","tea"]]' },
      { input: 'strs = [""]', output: '[[""]]' },
    ],
    constraints: ['1 ≤ strs.length ≤ 10⁴', 'strs[i] consists of lowercase English letters.'],
    hints: ['Anagrams share the same sorted string.', 'Use the sorted string as a key in a map of arrays.'],
    functionName: 'groupAnagrams',
    starterCode: 'function groupAnagrams(strs) {\n  // your code here\n}\n',
    solution:
      'function groupAnagrams(strs) {\n  const groups = new Map();\n  for (const s of strs) {\n    const key = [...s].sort().join("");\n    if (!groups.has(key)) groups.set(key, []);\n    groups.get(key).push(s);\n  }\n  return [...groups.values()];\n}\n',
    tests: [
      { args: [['eat', 'tea', 'tan', 'ate', 'nat', 'bat']], expected: [['bat'], ['nat', 'tan'], ['ate', 'eat', 'tea']] },
      { args: [['']], expected: [['']] },
      { args: [['a']], expected: [['a']] },
    ],
  },

  // ───────────── Searching ─────────────
  {
    slug: 'binary-search',
    title: 'Binary Search',
    topic: 'searching',
    difficulty: 'Easy',
    videoId: 's4DPM8ct1pI',
    description:
      'Given a sorted (ascending) array of integers nums and an integer target, return the index of target if it exists, otherwise return -1.\n\nYour algorithm must run in O(log n) time.',
    examples: [
      { input: 'nums = [-1,0,3,5,9,12], target = 9', output: '4' },
      { input: 'nums = [-1,0,3,5,9,12], target = 2', output: '-1' },
    ],
    constraints: ['1 ≤ nums.length ≤ 10⁴', 'All values in nums are unique.'],
    hints: ['Keep two pointers lo and hi and check the middle element.', 'Discard the half that cannot contain the target.'],
    functionName: 'search',
    starterCode: 'function search(nums, target) {\n  // your code here\n}\n',
    solution:
      'function search(nums, target) {\n  let lo = 0, hi = nums.length - 1;\n  while (lo <= hi) {\n    const mid = (lo + hi) >> 1;\n    if (nums[mid] === target) return mid;\n    if (nums[mid] < target) lo = mid + 1;\n    else hi = mid - 1;\n  }\n  return -1;\n}\n',
    tests: [
      { args: [[-1, 0, 3, 5, 9, 12], 9], expected: 4 },
      { args: [[-1, 0, 3, 5, 9, 12], 2], expected: -1 },
      { args: [[5], 5], expected: 0 },
    ],
  },
  {
    slug: 'search-insert-position',
    title: 'Search Insert Position',
    topic: 'searching',
    difficulty: 'Easy',
    description:
      'Given a sorted array of distinct integers and a target value, return the index if the target is found. If not, return the index where it would be inserted in order.',
    examples: [
      { input: 'nums = [1,3,5,6], target = 5', output: '2' },
      { input: 'nums = [1,3,5,6], target = 2', output: '1' },
    ],
    constraints: ['1 ≤ nums.length ≤ 10⁴'],
    hints: ['This is binary search — when the loop ends, lo is the insert position.'],
    functionName: 'searchInsert',
    starterCode: 'function searchInsert(nums, target) {\n  // your code here\n}\n',
    solution:
      'function searchInsert(nums, target) {\n  let lo = 0, hi = nums.length - 1;\n  while (lo <= hi) {\n    const mid = (lo + hi) >> 1;\n    if (nums[mid] === target) return mid;\n    if (nums[mid] < target) lo = mid + 1;\n    else hi = mid - 1;\n  }\n  return lo;\n}\n',
    tests: [
      { args: [[1, 3, 5, 6], 5], expected: 2 },
      { args: [[1, 3, 5, 6], 2], expected: 1 },
      { args: [[1, 3, 5, 6], 7], expected: 4 },
      { args: [[1, 3, 5, 6], 0], expected: 0 },
    ],
  },

  // ───────────── Sorting ─────────────
  {
    slug: 'sort-an-array',
    title: 'Sort an Array',
    topic: 'sorting',
    difficulty: 'Medium',
    videoId: '4VqmGXwpLqc',
    description:
      'Given an array of integers nums, sort it in ascending order and return it.\n\nDo not use the built-in sort — implement merge sort, quick sort or another O(n log n) algorithm yourself.',
    examples: [
      { input: 'nums = [5,2,3,1]', output: '[1,2,3,5]' },
      { input: 'nums = [5,1,1,2,0,0]', output: '[0,0,1,1,2,5]' },
    ],
    constraints: ['1 ≤ nums.length ≤ 5 × 10⁴'],
    hints: ['Merge sort: split in half, sort each half, then merge two sorted arrays.'],
    functionName: 'sortArray',
    starterCode: 'function sortArray(nums) {\n  // your code here\n}\n',
    solution:
      'function sortArray(nums) {\n  if (nums.length <= 1) return nums;\n  const mid = nums.length >> 1;\n  const left = sortArray(nums.slice(0, mid));\n  const right = sortArray(nums.slice(mid));\n  const out = [];\n  let i = 0, j = 0;\n  while (i < left.length && j < right.length) {\n    out.push(left[i] <= right[j] ? left[i++] : right[j++]);\n  }\n  return out.concat(left.slice(i), right.slice(j));\n}\n',
    tests: [
      { args: [[5, 2, 3, 1]], expected: [1, 2, 3, 5] },
      { args: [[5, 1, 1, 2, 0, 0]], expected: [0, 0, 1, 1, 2, 5] },
      { args: [[-4, 10, 0, -4]], expected: [-4, -4, 0, 10] },
    ],
  },
  {
    slug: 'merge-sorted-arrays',
    title: 'Merge Two Sorted Arrays',
    topic: 'sorting',
    difficulty: 'Easy',
    description:
      'Given two integer arrays a and b, each sorted in ascending order, return a single array containing all elements of both, also sorted in ascending order.\n\nThis is the "merge" step of merge sort.',
    examples: [
      { input: 'a = [1,2,4], b = [1,3,4]', output: '[1,1,2,3,4,4]' },
      { input: 'a = [], b = [0]', output: '[0]' },
    ],
    constraints: ['0 ≤ a.length, b.length ≤ 10⁴'],
    hints: ['Walk both arrays with two pointers and always take the smaller value.'],
    functionName: 'mergeSorted',
    starterCode: 'function mergeSorted(a, b) {\n  // your code here\n}\n',
    solution:
      'function mergeSorted(a, b) {\n  const out = [];\n  let i = 0, j = 0;\n  while (i < a.length && j < b.length) out.push(a[i] <= b[j] ? a[i++] : b[j++]);\n  return out.concat(a.slice(i), b.slice(j));\n}\n',
    tests: [
      { args: [[1, 2, 4], [1, 3, 4]], expected: [1, 1, 2, 3, 4, 4] },
      { args: [[], [0]], expected: [0] },
      { args: [[2, 9], []], expected: [2, 9] },
    ],
  },

  // ───────────── Stack & Queue ─────────────
  {
    slug: 'valid-parentheses',
    title: 'Valid Parentheses',
    topic: 'stack-queue',
    difficulty: 'Easy',
    videoId: 'WTzjTskDFMg',
    description:
      'Given a string s containing just the characters ( ) { } [ ], determine if the input string is valid.\n\nOpen brackets must be closed by the same type of bracket, and in the correct order.',
    examples: [
      { input: 's = "()[]{}"', output: 'true' },
      { input: 's = "(]"', output: 'false' },
    ],
    constraints: ['1 ≤ s.length ≤ 10⁴'],
    hints: ['Push opening brackets onto a stack.', 'On a closing bracket, the top of the stack must be its match.'],
    functionName: 'isValid',
    starterCode: 'function isValid(s) {\n  // your code here\n}\n',
    solution:
      'function isValid(s) {\n  const pairs = { ")": "(", "]": "[", "}": "{" };\n  const stack = [];\n  for (const c of s) {\n    if (!pairs[c]) stack.push(c);\n    else if (stack.pop() !== pairs[c]) return false;\n  }\n  return stack.length === 0;\n}\n',
    tests: [
      { args: ['()'], expected: true },
      { args: ['()[]{}'], expected: true },
      { args: ['(]'], expected: false },
      { args: ['([)]'], expected: false },
      { args: ['{[]}'], expected: true },
      { args: ['('], expected: false },
    ],
  },
  {
    slug: 'evaluate-reverse-polish-notation',
    title: 'Evaluate Reverse Polish Notation',
    topic: 'stack-queue',
    difficulty: 'Medium',
    description:
      'You are given an array of strings tokens representing an arithmetic expression in Reverse Polish Notation. Evaluate it and return the integer result.\n\nValid operators are +, -, * and /. Division truncates toward zero.',
    examples: [
      { input: 'tokens = ["2","1","+","3","*"]', output: '9', explanation: '((2 + 1) * 3) = 9' },
      { input: 'tokens = ["4","13","5","/","+"]', output: '6', explanation: '(4 + (13 / 5)) = 6' },
    ],
    constraints: ['1 ≤ tokens.length ≤ 10⁴'],
    hints: ['Push numbers on a stack.', 'On an operator, pop two values (careful with the order!) and push the result.'],
    functionName: 'evalRPN',
    starterCode: 'function evalRPN(tokens) {\n  // your code here\n}\n',
    solution:
      'function evalRPN(tokens) {\n  const stack = [];\n  const ops = {\n    "+": (a, b) => a + b,\n    "-": (a, b) => a - b,\n    "*": (a, b) => a * b,\n    "/": (a, b) => Math.trunc(a / b),\n  };\n  for (const t of tokens) {\n    if (ops[t]) {\n      const b = stack.pop(), a = stack.pop();\n      stack.push(ops[t](a, b));\n    } else stack.push(Number(t));\n  }\n  return stack[0];\n}\n',
    tests: [
      { args: [['2', '1', '+', '3', '*']], expected: 9 },
      { args: [['4', '13', '5', '/', '+']], expected: 6 },
      { args: [['10', '6', '9', '3', '+', '-11', '*', '/', '*', '17', '+', '5', '+']], expected: 22 },
    ],
  },

  // ───────────── Linked List ─────────────
  {
    slug: 'reverse-linked-list',
    title: 'Reverse Linked List',
    topic: 'linked-list',
    difficulty: 'Easy',
    videoId: 'G0_I-ZF0S38',
    adapter: 'list',
    description:
      'Given the head of a singly linked list, reverse the list and return the new head.\n\nNodes look like: { val, next }. A ListNode class is available as ListNode(val, next).',
    examples: [
      { input: 'head = [1,2,3,4,5]', output: '[5,4,3,2,1]' },
      { input: 'head = []', output: '[]' },
    ],
    constraints: ['0 ≤ number of nodes ≤ 5000'],
    hints: ['Keep prev = null and walk the list.', 'For each node: save next, point node.next to prev, move forward.'],
    functionName: 'reverseList',
    starterCode: 'function reverseList(head) {\n  // your code here\n}\n',
    solution:
      'function reverseList(head) {\n  let prev = null;\n  while (head) {\n    const next = head.next;\n    head.next = prev;\n    prev = head;\n    head = next;\n  }\n  return prev;\n}\n',
    tests: [
      { args: [[1, 2, 3, 4, 5]], expected: [5, 4, 3, 2, 1] },
      { args: [[1, 2]], expected: [2, 1] },
      { args: [[]], expected: [] },
    ],
  },
  {
    slug: 'middle-of-the-linked-list',
    title: 'Middle of the Linked List',
    topic: 'linked-list',
    difficulty: 'Easy',
    adapter: 'list',
    description:
      'Given the head of a singly linked list, return the middle node. If there are two middle nodes, return the second one.',
    examples: [
      { input: 'head = [1,2,3,4,5]', output: '[3,4,5]' },
      { input: 'head = [1,2,3,4,5,6]', output: '[4,5,6]' },
    ],
    constraints: ['1 ≤ number of nodes ≤ 100'],
    hints: ['Use a slow pointer (1 step) and a fast pointer (2 steps).'],
    functionName: 'middleNode',
    starterCode: 'function middleNode(head) {\n  // your code here\n}\n',
    solution:
      'function middleNode(head) {\n  let slow = head, fast = head;\n  while (fast && fast.next) {\n    slow = slow.next;\n    fast = fast.next.next;\n  }\n  return slow;\n}\n',
    tests: [
      { args: [[1, 2, 3, 4, 5]], expected: [3, 4, 5] },
      { args: [[1, 2, 3, 4, 5, 6]], expected: [4, 5, 6] },
      { args: [[1]], expected: [1] },
    ],
  },

  // ───────────── Recursion ─────────────
  {
    slug: 'fibonacci-number',
    title: 'Fibonacci Number',
    topic: 'recursion',
    difficulty: 'Easy',
    videoId: 'IJDJ0kBx2LM',
    description:
      'The Fibonacci numbers are defined as F(0) = 0, F(1) = 1, and F(n) = F(n - 1) + F(n - 2) for n > 1.\n\nGiven n, calculate F(n).',
    examples: [
      { input: 'n = 2', output: '1' },
      { input: 'n = 4', output: '3' },
    ],
    constraints: ['0 ≤ n ≤ 30'],
    hints: ['Write the base cases first.', 'Plain recursion is O(2ⁿ) — try memoizing it.'],
    functionName: 'fib',
    starterCode: 'function fib(n) {\n  // your code here\n}\n',
    solution: 'function fib(n, memo = {}) {\n  if (n < 2) return n;\n  if (memo[n]) return memo[n];\n  return (memo[n] = fib(n - 1, memo) + fib(n - 2, memo));\n}\n',
    tests: [
      { args: [0], expected: 0 },
      { args: [2], expected: 1 },
      { args: [4], expected: 3 },
      { args: [30], expected: 832040 },
    ],
  },
  {
    slug: 'power-of-two',
    title: 'Power of Two',
    topic: 'recursion',
    difficulty: 'Easy',
    description: 'Given an integer n, return true if it is a power of two. Otherwise, return false.',
    examples: [
      { input: 'n = 16', output: 'true', explanation: '2⁴ = 16' },
      { input: 'n = 3', output: 'false' },
    ],
    constraints: ['-2³¹ ≤ n ≤ 2³¹ - 1'],
    hints: ['Base cases: n === 1 is true, n < 1 or odd is false.', 'Otherwise recurse on n / 2.'],
    functionName: 'isPowerOfTwo',
    starterCode: 'function isPowerOfTwo(n) {\n  // your code here\n}\n',
    solution: 'function isPowerOfTwo(n) {\n  if (n === 1) return true;\n  if (n < 1 || n % 2 !== 0) return false;\n  return isPowerOfTwo(n / 2);\n}\n',
    tests: [
      { args: [1], expected: true },
      { args: [16], expected: true },
      { args: [3], expected: false },
      { args: [0], expected: false },
      { args: [-8], expected: false },
    ],
  },

  // ───────────── Trees ─────────────
  {
    slug: 'maximum-depth-of-binary-tree',
    title: 'Maximum Depth of Binary Tree',
    topic: 'trees',
    difficulty: 'Easy',
    videoId: 'fAAZixBzIAI',
    adapter: 'tree',
    description:
      'Given the root of a binary tree, return its maximum depth — the number of nodes along the longest path from the root down to a leaf.\n\nNodes look like: { val, left, right }. Trees in examples are written in level order.',
    examples: [
      { input: 'root = [3,9,20,null,null,15,7]', output: '3' },
      { input: 'root = [1,null,2]', output: '2' },
    ],
    constraints: ['0 ≤ number of nodes ≤ 10⁴'],
    hints: ['Depth of a node = 1 + max(depth(left), depth(right)).', 'An empty tree has depth 0.'],
    functionName: 'maxDepth',
    starterCode: 'function maxDepth(root) {\n  // your code here\n}\n',
    solution: 'function maxDepth(root) {\n  if (!root) return 0;\n  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));\n}\n',
    tests: [
      { args: [[3, 9, 20, null, null, 15, 7]], expected: 3 },
      { args: [[1, null, 2]], expected: 2 },
      { args: [[]], expected: 0 },
    ],
  },
  {
    slug: 'invert-binary-tree',
    title: 'Invert Binary Tree',
    topic: 'trees',
    difficulty: 'Easy',
    videoId: 'OnSn2XEQ4MY',
    adapter: 'tree',
    description: 'Given the root of a binary tree, invert the tree (mirror it left ↔ right) and return its root.',
    examples: [
      { input: 'root = [4,2,7,1,3,6,9]', output: '[4,7,2,9,6,3,1]' },
      { input: 'root = [2,1,3]', output: '[2,3,1]' },
    ],
    constraints: ['0 ≤ number of nodes ≤ 100'],
    hints: ['Swap left and right, then invert each subtree recursively.'],
    functionName: 'invertTree',
    starterCode: 'function invertTree(root) {\n  // your code here\n}\n',
    solution:
      'function invertTree(root) {\n  if (!root) return null;\n  [root.left, root.right] = [invertTree(root.right), invertTree(root.left)];\n  return root;\n}\n',
    tests: [
      { args: [[4, 2, 7, 1, 3, 6, 9]], expected: [4, 7, 2, 9, 6, 3, 1] },
      { args: [[2, 1, 3]], expected: [2, 3, 1] },
      { args: [[]], expected: [] },
    ],
  },

  // ───────────── Graphs ─────────────
  {
    slug: 'number-of-islands',
    title: 'Number of Islands',
    topic: 'graphs',
    difficulty: 'Medium',
    videoId: 'pV2kpPD66nE',
    description:
      'Given an m × n grid of "1"s (land) and "0"s (water), return the number of islands.\n\nAn island is surrounded by water and formed by connecting adjacent land horizontally or vertically.',
    examples: [
      { input: 'grid = [["1","1","0"],["1","0","0"],["0","0","1"]]', output: '2' },
    ],
    constraints: ['1 ≤ m, n ≤ 300'],
    hints: ['Loop over every cell. When you find unvisited land, count it and flood-fill (DFS/BFS) the whole island.'],
    functionName: 'numIslands',
    starterCode: 'function numIslands(grid) {\n  // your code here\n}\n',
    solution:
      'function numIslands(grid) {\n  let count = 0;\n  const sink = (r, c) => {\n    if (r < 0 || c < 0 || r >= grid.length || c >= grid[0].length || grid[r][c] !== "1") return;\n    grid[r][c] = "0";\n    sink(r + 1, c); sink(r - 1, c); sink(r, c + 1); sink(r, c - 1);\n  };\n  for (let r = 0; r < grid.length; r++)\n    for (let c = 0; c < grid[0].length; c++)\n      if (grid[r][c] === "1") { count++; sink(r, c); }\n  return count;\n}\n',
    tests: [
      { args: [[['1', '1', '0'], ['1', '0', '0'], ['0', '0', '1']]], expected: 2 },
      { args: [[['1', '1', '1', '1', '0'], ['1', '1', '0', '1', '0'], ['1', '1', '0', '0', '0'], ['0', '0', '0', '0', '0']]], expected: 1 },
      { args: [[['1', '1', '0', '0', '0'], ['1', '1', '0', '0', '0'], ['0', '0', '1', '0', '0'], ['0', '0', '0', '1', '1']]], expected: 3 },
    ],
  },

  // ───────────── Dynamic Programming ─────────────
  {
    slug: 'climbing-stairs',
    title: 'Climbing Stairs',
    topic: 'dp',
    difficulty: 'Easy',
    videoId: 'Y0lT9Fck7qI',
    description:
      'You are climbing a staircase that takes n steps to reach the top. Each time you can climb 1 or 2 steps.\n\nIn how many distinct ways can you climb to the top?',
    examples: [
      { input: 'n = 2', output: '2', explanation: '1+1, or 2' },
      { input: 'n = 3', output: '3', explanation: '1+1+1, 1+2, or 2+1' },
    ],
    constraints: ['1 ≤ n ≤ 45'],
    hints: ['ways(n) = ways(n-1) + ways(n-2). Look familiar?', 'You only need the last two values.'],
    functionName: 'climbStairs',
    starterCode: 'function climbStairs(n) {\n  // your code here\n}\n',
    solution:
      'function climbStairs(n) {\n  let a = 1, b = 1;\n  for (let i = 0; i < n; i++) [a, b] = [b, a + b];\n  return a;\n}\n',
    tests: [
      { args: [1], expected: 1 },
      { args: [2], expected: 2 },
      { args: [3], expected: 3 },
      { args: [10], expected: 89 },
    ],
  },
  {
    slug: 'house-robber',
    title: 'House Robber',
    topic: 'dp',
    difficulty: 'Medium',
    description:
      'Houses along a street each hold some money, given by nums. You cannot take from two adjacent houses.\n\nReturn the maximum amount you can collect.',
    examples: [
      { input: 'nums = [1,2,3,1]', output: '4', explanation: 'Take house 1 (1) and house 3 (3).' },
      { input: 'nums = [2,7,9,3,1]', output: '12', explanation: '2 + 9 + 1 = 12' },
    ],
    constraints: ['1 ≤ nums.length ≤ 100'],
    hints: ['At each house: skip it (best so far) or take it (best two houses back + this one).'],
    functionName: 'rob',
    starterCode: 'function rob(nums) {\n  // your code here\n}\n',
    solution:
      'function rob(nums) {\n  let prev = 0, cur = 0;\n  for (const n of nums) [prev, cur] = [cur, Math.max(cur, prev + n)];\n  return cur;\n}\n',
    tests: [
      { args: [[1, 2, 3, 1]], expected: 4 },
      { args: [[2, 7, 9, 3, 1]], expected: 12 },
      { args: [[2, 1, 1, 2]], expected: 4 },
    ],
  },
]

export const getProblem = (slug) => problems.find((p) => p.slug === slug)
export const getProblemsByTopic = (topic) => problems.filter((p) => p.topic === topic)
