import { runTests } from '../utils/testHarness.js'

self.onmessage = (e) => {
  self.postMessage(runTests(e.data))
}
