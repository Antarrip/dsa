const TIMEOUT_MS = 3000

// Runs user code in a Web Worker so an infinite loop can be killed
// without freezing the page.
export function runCode(payload) {
  return new Promise((resolve) => {
    const worker = new Worker(new URL('../workers/codeRunner.worker.js', import.meta.url), { type: 'module' })
    const timer = setTimeout(() => {
      worker.terminate()
      resolve({ error: `Time limit exceeded (${TIMEOUT_MS / 1000}s). Check for an infinite loop.`, results: [], logs: [] })
    }, TIMEOUT_MS)

    worker.onmessage = (e) => {
      clearTimeout(timer)
      worker.terminate()
      resolve(e.data)
    }
    worker.onerror = (e) => {
      clearTimeout(timer)
      worker.terminate()
      resolve({ error: e.message || 'Unexpected error while running code', results: [], logs: [] })
    }
    worker.postMessage(payload)
  })
}
