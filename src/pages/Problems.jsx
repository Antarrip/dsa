import { useMemo, useState } from 'react'
import PageHeader from '../components/common/PageHeader.jsx'
import ProblemRow from '../components/problems/ProblemRow.jsx'
import { useProgress } from '../context/ProgressContext.jsx'
import { problems } from '../data/problems.js'
import { topics } from '../data/topics.js'

const selectCls =
  'rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-200 outline-none focus:border-brand-500'

export default function Problems() {
  const { isSolved, isBookmarked } = useProgress()
  const [query, setQuery] = useState('')
  const [topic, setTopic] = useState('all')
  const [difficulty, setDifficulty] = useState('all')
  const [status, setStatus] = useState('all')

  const filtered = useMemo(
    () =>
      problems.filter((p) => {
        if (query && !p.title.toLowerCase().includes(query.toLowerCase())) return false
        if (topic !== 'all' && p.topic !== topic) return false
        if (difficulty !== 'all' && p.difficulty !== difficulty) return false
        if (status === 'solved' && !isSolved(p.slug)) return false
        if (status === 'unsolved' && isSolved(p.slug)) return false
        if (status === 'bookmarked' && !isBookmarked(p.slug)) return false
        return true
      }),
    [query, topic, difficulty, status, isSolved, isBookmarked],
  )

  return (
    <>
      <PageHeader title="Practice Problems" subtitle="Write JavaScript, run it against test cases, and get instant feedback." />

      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search problems…"
          className={`${selectCls} sm:w-64`}
        />
        <select value={topic} onChange={(e) => setTopic(e.target.value)} className={selectCls}>
          <option value="all">All topics</option>
          {topics.map((t) => (
            <option key={t.slug} value={t.slug}>{t.name}</option>
          ))}
        </select>
        <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)} className={selectCls}>
          <option value="all">All difficulties</option>
          <option>Easy</option>
          <option>Medium</option>
          <option>Hard</option>
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className={selectCls}>
          <option value="all">All statuses</option>
          <option value="unsolved">Unsolved</option>
          <option value="solved">Solved</option>
          <option value="bookmarked">Bookmarked</option>
        </select>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/60">
        {filtered.length ? (
          filtered.map((p) => <ProblemRow key={p.slug} problem={p} index={problems.indexOf(p)} />)
        ) : (
          <p className="p-6 text-center text-slate-400">No problems match your filters.</p>
        )}
      </div>
      <p className="mt-3 text-sm text-slate-500">Showing {filtered.length} of {problems.length} problems</p>
    </>
  )
}
