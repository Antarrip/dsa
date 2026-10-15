import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import DifficultyBadge from '../components/common/DifficultyBadge.jsx'
import CodeEditor from '../components/problems/CodeEditor.jsx'
import TestResults from '../components/problems/TestResults.jsx'
import VideoPlayer from '../components/videos/VideoPlayer.jsx'
import { useProgress } from '../context/ProgressContext.jsx'
import { getProblem, problems } from '../data/problems.js'
import { getTopic } from '../data/topics.js'
import { getVideo } from '../data/videos.js'
import { runCode } from '../utils/runCode.js'
import NotFound from './NotFound.jsx'

export default function ProblemDetail() {
  const { slug } = useParams()
  const problem = getProblem(slug)
  // Remount on slug change so all local state resets cleanly
  return problem ? <Workspace key={slug} problem={problem} /> : <NotFound />
}

function Workspace({ problem }) {
  const progress = useProgress()
  const [code, setCode] = useState(() => progress.code[problem.slug] ?? problem.starterCode)
  const [tab, setTab] = useState('description')
  const [hintsShown, setHintsShown] = useState(0)
  const [result, setResult] = useState(null)
  const [running, setRunning] = useState(false)
  const solved = progress.isSolved(problem.slug)
  const video = problem.videoId && getVideo(problem.videoId)

  // Debounced autosave
  useEffect(() => {
    const t = setTimeout(() => progress.saveCode(problem.slug, code), 500)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [code, problem.slug])

  const handleRun = async () => {
    setRunning(true)
    const res = await runCode({ code, functionName: problem.functionName, tests: problem.tests, adapter: problem.adapter, compare: problem.compare })
    setResult(res)
    setRunning(false)
    if (!res.error && res.results.length && res.results.every((r) => r.passed)) progress.markSolved(problem.slug)
  }

  const handleReset = () => {
    if (confirm('Reset your code to the starter template?')) {
      setCode(problem.starterCode)
      setResult(null)
    }
  }

  const idx = problems.indexOf(problem)
  const prev = problems[idx - 1]
  const next = problems[idx + 1]

  const tabs = [
    ['description', 'Description'],
    ['hints', `Hints (${problem.hints.length})`],
    ...(video ? [['video', '▶ Video']] : []),
    ['solution', 'Solution'],
  ]

  return (
    <div className="flex h-screen flex-col">
      {/* Top bar */}
      <header className="flex items-center gap-3 border-b border-slate-800 bg-slate-950 px-4 py-2.5">
        <Link to="/problems" className="text-sm text-slate-400 hover:text-slate-200">← Problems</Link>
        <div className="ml-auto flex items-center gap-2">
          {prev && <Link to={`/problems/${prev.slug}`} className="rounded-lg bg-slate-800 px-3 py-1.5 text-sm text-slate-300 hover:bg-slate-700" title={prev.title}>‹ Prev</Link>}
          {next && <Link to={`/problems/${next.slug}`} className="rounded-lg bg-slate-800 px-3 py-1.5 text-sm text-slate-300 hover:bg-slate-700" title={next.title}>Next ›</Link>}
        </div>
      </header>

      <div className="grid min-h-0 flex-1 lg:grid-cols-2">
        {/* Left: problem info */}
        <section className="flex min-h-0 flex-col border-slate-800 lg:border-r">
          <div className="flex gap-1 overflow-x-auto border-b border-slate-800 px-3">
            {tabs.map(([key, label]) => (
              <button
                key={key}
                onClick={() => setTab(key)}
                className={`border-b-2 px-3 py-2.5 text-sm whitespace-nowrap ${tab === key ? 'border-brand-500 text-white' : 'border-transparent text-slate-400 hover:text-slate-200'}`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto p-5">
            {tab === 'description' && (
              <>
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="text-xl font-semibold text-white">{idx + 1}. {problem.title}</h1>
                  {solved && <span className="text-sm text-emerald-400">✓ Solved</span>}
                </div>
                <div className="mt-2 flex items-center gap-3 text-sm">
                  <DifficultyBadge difficulty={problem.difficulty} />
                  <Link to={`/topics/${problem.topic}`} className="text-slate-400 hover:text-brand-400">{getTopic(problem.topic)?.name}</Link>
                  <button onClick={() => progress.toggleBookmark(problem.slug)} className={progress.isBookmarked(problem.slug) ? 'text-amber-400' : 'text-slate-500 hover:text-slate-300'}>
                    {progress.isBookmarked(problem.slug) ? '★ Bookmarked' : '☆ Bookmark'}
                  </button>
                </div>
                <div className="mt-5 space-y-3 leading-relaxed whitespace-pre-line text-slate-300">{problem.description}</div>

                {problem.examples.map((ex, i) => (
                  <div key={i} className="mt-5">
                    <p className="mb-1.5 font-semibold text-white">Example {i + 1}</p>
                    <div className="space-y-1 rounded-lg border-l-2 border-slate-700 bg-slate-900 p-3 font-mono text-sm">
                      <p><span className="text-slate-500">Input: </span>{ex.input}</p>
                      <p><span className="text-slate-500">Output: </span>{ex.output}</p>
                      {ex.explanation && <p className="font-sans text-slate-400"><span className="text-slate-500">Explanation: </span>{ex.explanation}</p>}
                    </div>
                  </div>
                ))}

                <p className="mt-6 mb-2 font-semibold text-white">Constraints</p>
                <ul className="list-inside list-disc space-y-1 font-mono text-sm text-slate-400">
                  {problem.constraints.map((c) => <li key={c}>{c}</li>)}
                </ul>
              </>
            )}

            {tab === 'hints' && (
              <div className="space-y-3">
                <p className="text-sm text-slate-400">Try to solve it yourself first. Reveal hints one at a time.</p>
                {problem.hints.slice(0, hintsShown).map((h, i) => (
                  <div key={i} className="rounded-lg border border-amber-500/20 bg-amber-500/5 p-3 text-amber-100">
                    💡 <span className="font-medium">Hint {i + 1}:</span> {h}
                  </div>
                ))}
                {hintsShown < problem.hints.length && (
                  <button onClick={() => setHintsShown((n) => n + 1)} className="rounded-lg bg-slate-800 px-4 py-2 text-sm text-slate-200 hover:bg-slate-700">
                    Show hint {hintsShown + 1}
                  </button>
                )}
              </div>
            )}

            {tab === 'video' && video && (
              <>
                <VideoPlayer videoId={video.id} title={video.title} />
                <p className="mt-3 font-medium text-white">{video.title}</p>
                <p className="text-sm text-slate-400">{video.channel} · explained in Python, the idea is the same in JavaScript</p>
              </>
            )}

            {tab === 'solution' && <Solution problem={problem} />}
          </div>
        </section>

        {/* Right: editor + results */}
        <section className="flex min-h-[70vh] flex-col lg:min-h-0">
          <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2">
            <span className="text-sm text-slate-400">JavaScript</span>
            <div className="flex gap-2">
              <button onClick={handleReset} className="rounded-lg px-3 py-1.5 text-sm text-slate-400 hover:bg-slate-800 hover:text-slate-200">Reset</button>
              <button
                onClick={handleRun}
                disabled={running}
                className="rounded-lg bg-emerald-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-emerald-500 disabled:opacity-60"
              >
                {running ? 'Running…' : '▶ Run tests'}
              </button>
            </div>
          </div>
          <div className="min-h-0 flex-[3] overflow-hidden">
            <CodeEditor value={code} onChange={setCode} onRun={handleRun} />
          </div>
          <div className="min-h-0 flex-[2] overflow-y-auto border-t border-slate-800 bg-slate-950">
            <TestResults result={result} running={running} />
          </div>
        </section>
      </div>
    </div>
  )
}

function Solution({ problem }) {
  const [show, setShow] = useState(false)
  if (!show)
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-900 p-6 text-center">
        <p className="text-slate-300">Struggled for a while? It’s okay to peek — then close it and write it yourself.</p>
        <button onClick={() => setShow(true)} className="mt-4 rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-500">
          Reveal solution
        </button>
      </div>
    )
  return <pre className="overflow-x-auto rounded-xl bg-[#0b1020] p-4 font-mono text-sm text-slate-200">{problem.solution}</pre>
}
