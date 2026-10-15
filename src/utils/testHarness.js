// Pure test-running logic, shared by the Web Worker (and easy to unit test).

export class ListNode {
  constructor(val = 0, next = null) {
    this.val = val
    this.next = next
  }
}

export class TreeNode {
  constructor(val = 0, left = null, right = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

const arrayToList = (arr) => arr.reduceRight((next, val) => new ListNode(val, next), null)

const listToArray = (head) => {
  const out = []
  for (let n = head, guard = 0; n && guard < 10000; n = n.next, guard++) out.push(n.val)
  return out
}

// Level-order array (LeetCode style, with nulls) -> TreeNode
const arrayToTree = (arr) => {
  if (!arr.length || arr[0] == null) return null
  const root = new TreeNode(arr[0])
  const queue = [root]
  let i = 1
  while (queue.length && i < arr.length) {
    const node = queue.shift()
    if (i < arr.length && arr[i] != null) queue.push((node.left = new TreeNode(arr[i])))
    i++
    if (i < arr.length && arr[i] != null) queue.push((node.right = new TreeNode(arr[i])))
    i++
  }
  return root
}

const treeToArray = (root) => {
  const out = []
  const queue = [root]
  while (queue.length) {
    const node = queue.shift()
    if (!node) {
      out.push(null)
      continue
    }
    out.push(node.val)
    queue.push(node.left, node.right)
  }
  while (out.length && out[out.length - 1] == null) out.pop()
  return out
}

const adapters = {
  list: { input: arrayToList, output: (r) => (r === null || r instanceof ListNode ? listToArray(r) : r) },
  tree: { input: arrayToTree, output: (r) => (r === null || r instanceof TreeNode ? treeToArray(r) : r) },
}

const sortKey = (x) => JSON.stringify(x)
const normalizers = {
  unordered: (v) => (Array.isArray(v) ? [...v].sort((a, b) => sortKey(a).localeCompare(sortKey(b))) : v),
  'nested-unordered': (v) =>
    Array.isArray(v)
      ? v.map((inner) => (Array.isArray(inner) ? [...inner].sort() : inner)).sort((a, b) => sortKey(a).localeCompare(sortKey(b)))
      : v,
}

export const format = (v) => (v === undefined ? 'undefined' : JSON.stringify(v))

export function runTests({ code, functionName, tests, adapter, compare }) {
  const logs = []
  const log = (...args) => logs.push(args.map((a) => (typeof a === 'string' ? a : format(a))).join(' '))
  const sandboxConsole = { log, info: log, warn: log, error: log }

  let fn
  try {
    fn = new Function('console', 'ListNode', 'TreeNode', `${code}\n;return typeof ${functionName} === 'function' ? ${functionName} : undefined;`)(
      sandboxConsole,
      ListNode,
      TreeNode,
    )
  } catch (err) {
    return { error: `${err.name}: ${err.message}`, results: [], logs }
  }
  if (!fn) return { error: `Function "${functionName}" was not found. Keep the original function name.`, results: [], logs }

  const ad = adapters[adapter]
  const norm = normalizers[compare] ?? ((v) => v)

  const results = tests.map((t, i) => {
    // Deep-clone args so a mutating solution can't affect the displayed input
    const args = structuredClone(t.args)
    if (ad) args[0] = ad.input(args[0])
    const started = performance.now()
    try {
      let actual = fn(...args)
      if (ad) actual = ad.output(actual)
      const passed = sortKey(norm(actual)) === sortKey(norm(t.expected))
      return { index: i, passed, input: t.args.map(format).join(', '), expected: format(t.expected), actual: format(actual), ms: performance.now() - started }
    } catch (err) {
      return { index: i, passed: false, input: t.args.map(format).join(', '), expected: format(t.expected), actual: `${err.name}: ${err.message}`, ms: 0 }
    }
  })

  return { results, logs }
}
