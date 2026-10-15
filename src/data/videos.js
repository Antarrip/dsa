// All IDs verified against YouTube oEmbed.
export const videos = [
  // Full courses
  { id: 'RBSGKlAvoiM', title: 'Data Structures Easy to Advanced Course', channel: 'freeCodeCamp.org', topic: 'full-course' },
  { id: '8hly31xKli0', title: 'Algorithms and Data Structures Tutorial – Full Course for Beginners', channel: 'freeCodeCamp.org', topic: 'full-course' },
  { id: 'zg9ih6SVACc', title: 'Data Structures – Computer Science Course for Beginners', channel: 'freeCodeCamp.org', topic: 'full-course' },
  { id: 'B31LgI4Y4DQ', title: 'Data Structures – Full Course Using C and C++', channel: 'freeCodeCamp.org', topic: 'full-course' },

  // Complexity
  { id: 'D6xkbGLQesk', title: 'Introduction to Big O Notation and Time Complexity', channel: 'CS Dojo', topic: 'complexity' },
  { id: '__vX2sjlpXU', title: 'Big-O Notation in 5 Minutes', channel: 'Michael Sambol', topic: 'complexity' },

  // Arrays & strings
  { id: '1pkOgXD63yU', title: 'Sliding Window: Best Time to Buy and Sell Stock', channel: 'NeetCode', topic: 'arrays' },
  { id: '5WZl3MMT0Eg', title: 'Maximum Subarray (Kadane’s Algorithm)', channel: 'NeetCode', topic: 'arrays' },
  { id: '9UtInBqnCgA', title: 'Valid Anagram', channel: 'NeetCode', topic: 'strings' },

  // Hashing
  { id: 'shs0KM3wKv8', title: 'Data Structures: Hash Tables', channel: 'HackerRank', topic: 'hashing' },
  { id: 'KyUTuwz_b7Q', title: 'Hash Tables and Hash Functions', channel: 'Computer Science Lessons', topic: 'hashing' },
  { id: 'KLlXCFG5TnA', title: 'Two Sum – HashMap', channel: 'NeetCode', topic: 'hashing' },
  { id: '3OamzN90kPg', title: 'Contains Duplicate', channel: 'NeetCode', topic: 'hashing' },

  // Searching & sorting
  { id: 'MFhxShGxHWc', title: 'Binary Search Algorithm in 100 Seconds', channel: 'Fireship', topic: 'searching' },
  { id: 's4DPM8ct1pI', title: 'Binary Search – LeetCode 704', channel: 'NeetCode', topic: 'searching' },
  { id: 'xli_FI7CuzA', title: 'Bubble Sort in 2 Minutes', channel: 'Michael Sambol', topic: 'sorting' },
  { id: '4VqmGXwpLqc', title: 'Merge Sort in 3 Minutes', channel: 'Michael Sambol', topic: 'sorting' },
  { id: 'Hoixgm4-P4M', title: 'Quick Sort in 4 Minutes', channel: 'Michael Sambol', topic: 'sorting' },

  // Stack / queue / linked list
  { id: 'wjI1WNcIntg', title: 'Data Structures: Stacks and Queues', channel: 'HackerRank', topic: 'stack-queue' },
  { id: 'WTzjTskDFMg', title: 'Valid Parentheses – Stack', channel: 'NeetCode', topic: 'stack-queue' },
  { id: 'Hj_rA0dhr2I', title: 'Linked Lists for Technical Interviews', channel: 'freeCodeCamp.org', topic: 'linked-list' },
  { id: 'G0_I-ZF0S38', title: 'Reverse Linked List – Iterative and Recursive', channel: 'NeetCode', topic: 'linked-list' },

  // Recursion / trees / graphs / DP
  { id: 'IJDJ0kBx2LM', title: 'Recursion in Programming – Full Course', channel: 'freeCodeCamp.org', topic: 'recursion' },
  { id: 'fAAZixBzIAI', title: 'Binary Tree Algorithms for Technical Interviews', channel: 'freeCodeCamp.org', topic: 'trees' },
  { id: 'OnSn2XEQ4MY', title: 'Invert Binary Tree – DFS', channel: 'NeetCode', topic: 'trees' },
  { id: 'tWVWeAqZ0WU', title: 'Graph Algorithms for Technical Interviews', channel: 'freeCodeCamp.org', topic: 'graphs' },
  { id: 'pV2kpPD66nE', title: 'Number of Islands', channel: 'NeetCode', topic: 'graphs' },
  { id: 'oBt53YbR9Kk', title: 'Dynamic Programming – Learn to Solve Algorithmic Problems', channel: 'freeCodeCamp.org', topic: 'dp' },
  { id: 'Y0lT9Fck7qI', title: 'Climbing Stairs – Dynamic Programming', channel: 'NeetCode', topic: 'dp' },
]

export const getVideo = (id) => videos.find((v) => v.id === id)
export const getVideosByTopic = (topic) => videos.filter((v) => v.topic === topic)
