export default function TestResults({ result, running }) {
  if (running) return <p className="p-4 text-sm text-slate-400">Running tests…</p>
  if (!result) return <p className="p-4 text-sm text-slate-500">Run your code to see test results. Shortcut: ⌘/Ctrl + Enter</p>

  const passed = result.results.filter((r) => r.passed).length
  const total = result.results.length
  const allPassed = !result.error && total > 0 && passed === total

  return (
    <div className="space-y-3 p-4 text-sm">
      {result.error ? (
        <p className="rounded-lg bg-rose-500/10 p-3 font-mono text-rose-400">{result.error}</p>
      ) : (
        <p className={`text-base font-semibold ${allPassed ? 'text-emerald-400' : 'text-rose-400'}`}>
          {allPassed ? '🎉 Accepted — ' : 'Wrong answer — '}
          {passed}/{total} tests passed
        </p>
      )}

      {result.results.map((r) => (
        <details key={r.index} open={!r.passed} className="rounded-lg border border-slate-800 bg-slate-900/60">
          <summary className="cursor-pointer px-3 py-2 font-medium">
            <span className={r.passed ? 'text-emerald-400' : 'text-rose-400'}>{r.passed ? '✓' : '✗'}</span> Test {r.index + 1}
          </summary>
          <div className="space-y-1 border-t border-slate-800 px-3 py-2 font-mono text-xs">
            <p><span className="text-slate-500">Input:    </span>{r.input}</p>
            <p><span className="text-slate-500">Expected: </span><span className="text-emerald-300">{r.expected}</span></p>
            <p><span className="text-slate-500">Output:   </span><span className={r.passed ? 'text-emerald-300' : 'text-rose-300'}>{r.actual}</span></p>
          </div>
        </details>
      ))}

      {result.logs?.length > 0 && (
        <div>
          <p className="mb-1 text-xs font-semibold tracking-wide text-slate-500 uppercase">Console</p>
          <pre className="max-h-40 overflow-auto rounded-lg bg-black/40 p-3 font-mono text-xs text-slate-300">{result.logs.join('\n')}</pre>
        </div>
      )}
    </div>
  )
}
