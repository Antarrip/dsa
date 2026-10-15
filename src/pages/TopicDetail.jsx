import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ProblemRow from '../components/problems/ProblemRow.jsx'
import VideoPlayer from '../components/videos/VideoPlayer.jsx'
import { useProgress } from '../context/ProgressContext.jsx'
import { getProblemsByTopic } from '../data/problems.js'
import { getTopic } from '../data/topics.js'
import { getVideosByTopic } from '../data/videos.js'
import { ytThumb } from '../utils/helpers.js'
import NotFound from './NotFound.jsx'

export default function TopicDetail() {
  const { slug } = useParams()
  const topic = getTopic(slug)
  const vids = getVideosByTopic(slug)
  const probs = getProblemsByTopic(slug)
  const [current, setCurrent] = useState(vids[0])
  const { isWatched, toggleWatched } = useProgress()

  if (!topic) return <NotFound />

  return (
    <>
      <Link to="/topics" className="text-sm text-slate-400 hover:text-slate-200">← All topics</Link>
      <div className="mt-4 mb-8 flex items-center gap-4">
        <span className="text-4xl">{topic.icon}</span>
        <div>
          <h1 className="text-2xl font-semibold text-white sm:text-3xl">{topic.name}</h1>
          <p className="text-slate-400">{topic.description}</p>
        </div>
      </div>

      {current && (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <VideoPlayer key={current.id} videoId={current.id} title={current.title} />
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-semibold text-white">{current.title}</h2>
                <p className="text-sm text-slate-400">{current.channel}</p>
              </div>
              <button
                onClick={() => toggleWatched(current.id)}
                className={`shrink-0 rounded-lg px-4 py-2 text-sm font-medium ${isWatched(current.id) ? 'bg-emerald-500/15 text-emerald-400' : 'bg-brand-600 text-white hover:bg-brand-500'}`}
              >
                {isWatched(current.id) ? '✓ Watched' : 'Mark as watched'}
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-slate-300">Lessons ({vids.length})</h3>
            {vids.map((v, i) => (
              <button
                key={v.id}
                onClick={() => setCurrent(v)}
                className={`flex w-full gap-3 rounded-xl p-2 text-left transition ${current.id === v.id ? 'bg-brand-500/15 ring-1 ring-brand-500/40' : 'hover:bg-slate-800/60'}`}
              >
                <img src={ytThumb(v.id)} alt="" className="aspect-video w-28 shrink-0 rounded-lg object-cover" />
                <div className="min-w-0">
                  <p className="line-clamp-2 text-sm font-medium text-slate-200">{i + 1}. {v.title}</p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {v.channel} {isWatched(v.id) && <span className="text-emerald-400">· ✓</span>}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      <section className="mt-10 rounded-2xl border border-slate-800 bg-slate-900/60">
        <h2 className="px-5 pt-5 pb-3 font-semibold text-white">Practice problems</h2>
        {probs.length ? (
          probs.map((p, i) => <ProblemRow key={p.slug} problem={p} index={i} showTopic={false} />)
        ) : (
          <p className="px-5 pb-5 text-sm text-slate-400">
            This topic is theory — it applies to every problem. Watch the lessons, then head to{' '}
            <Link to="/problems" className="text-brand-400 hover:underline">Practice</Link> and think about the Big-O of each solution.
          </p>
        )}
      </section>
    </>
  )
}
