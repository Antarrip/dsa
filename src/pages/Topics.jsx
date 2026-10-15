import { Link } from 'react-router-dom'
import PageHeader from '../components/common/PageHeader.jsx'
import ProgressBar from '../components/common/ProgressBar.jsx'
import { useProgress } from '../context/ProgressContext.jsx'
import { getProblemsByTopic } from '../data/problems.js'
import { topics } from '../data/topics.js'
import { getVideosByTopic } from '../data/videos.js'
import { percent } from '../utils/helpers.js'

const levelStyle = {
  Beginner: 'text-emerald-400',
  Intermediate: 'text-amber-400',
  Advanced: 'text-rose-400',
}

export default function Topics() {
  const { isSolved } = useProgress()

  return (
    <>
      <PageHeader title="Learn Topics" subtitle="Follow the roadmap top to bottom: watch the lessons, then practice the problems." />
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {topics.map((t, i) => {
          const probs = getProblemsByTopic(t.slug)
          const done = probs.filter((p) => isSolved(p.slug)).length
          return (
            <Link
              key={t.slug}
              to={`/topics/${t.slug}`}
              className="group flex flex-col rounded-2xl border border-slate-800 bg-slate-900/60 p-5 transition hover:-translate-y-0.5 hover:border-brand-500/50"
            >
              <div className="flex items-start justify-between">
                <span className="text-3xl">{t.icon}</span>
                <span className="text-xs text-slate-500">Step {i + 1}</span>
              </div>
              <h3 className="mt-4 font-semibold text-white group-hover:text-brand-400">{t.name}</h3>
              <p className={`text-xs font-medium ${levelStyle[t.level]}`}>{t.level}</p>
              <p className="mt-2 flex-1 text-sm text-slate-400">{t.description}</p>
              <div className="mt-5 flex justify-between text-xs text-slate-500">
                <span>🎬 {getVideosByTopic(t.slug).length} videos</span>
                <span>💻 {done}/{probs.length} solved</span>
              </div>
              <div className="mt-2">
                <ProgressBar value={percent(done, probs.length)} />
              </div>
            </Link>
          )
        })}
      </div>
    </>
  )
}
