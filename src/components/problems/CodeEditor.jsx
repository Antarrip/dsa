// Lightweight editor: textarea with line numbers and Tab-to-indent.
export default function CodeEditor({ value, onChange, onRun }) {
  const lines = value.split('\n').length

  const handleKeyDown = (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault()
      onRun?.()
      return
    }
    if (e.key === 'Tab') {
      e.preventDefault()
      const { selectionStart: s, selectionEnd: end } = e.target
      const next = value.slice(0, s) + '  ' + value.slice(end)
      onChange(next)
      requestAnimationFrame(() => e.target.setSelectionRange(s + 2, s + 2))
    }
  }

  return (
    <div className="flex h-full overflow-auto bg-[#0b1020] font-mono text-sm leading-6">
      <div aria-hidden className="select-none border-r border-slate-800 px-3 py-3 text-right text-slate-600">
        {Array.from({ length: lines }, (_, i) => (
          <div key={i}>{i + 1}</div>
        ))}
      </div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
        className="min-h-full flex-1 resize-none bg-transparent px-4 py-3 text-slate-200 outline-none"
        style={{ height: `${Math.max(lines, 12) * 24 + 24}px` }}
      />
    </div>
  )
}
