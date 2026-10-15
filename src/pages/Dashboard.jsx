import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/common/PageHeader.jsx'
import ProgressBar from '../components/common/ProgressBar.jsx'
import StatCard from '../components/common/StatCard.jsx'
import ProblemRow from '../components/problems/ProblemRow.jsx'
import VideoCard from '../components/videos/VideoCard.jsx'
import VideoModal from '../components/videos/VideoModal.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useProgress } from '../context/ProgressContext.jsx'
import { problems } from '../data/problems.js'
import { topics } from '../data/topics.js'
import { videos } from '../data/videos.js'
import { percent } from '../utils/helpers.js'

export default function Dashboard() {
  const { user } = useAuth()
  const { solved, watched, bookmarked, isSolved } = useProgress()
  const [playing, setPlaying] = useState(null)

  const byDifficulty = ['Easy', 'Medium'].map((d) => {
    const all = problems.filter((p) => p.difficulty === d)
    return { d, total: all.length, done: all.filter((p) => isSolved(p.slug)).length }
  })
  const nextUp = problems.filter((p) => !isSolved(p.slug)).slice(0, 5)
  const bookmarkedProblems = problems.filter((p) => bookmarked.includes(p.slug))

  return (
    <>
      <PageHeader title={`Hi ${user.name} 👋`} subtitle="Keep the streak going — one problem a day adds up." />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Problems solved" value={`${solved.length}/${problems.length}`} sub={`${percent(solved.length, problems.length)}% complete`} accent="text-brand-400" />
        <StatCard label="Videos watched" value={`${watched.length}/${videos.length}`} accent="text-red-400" />
        <StatCard label="Topics" value={topics.length} sub="Beginner → Advanced" />
        <StatCard label="Bookmarked" value={bookmarked.length} accent="text-amber-400" />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <section className="rounded-2xl border border-slate-800 bg-slate-900/60 lg:col-span-2">
          <div className="flex items-center justify-between px-5 pt-5 pb-3">
            <h2 className="font-semibold text-white">Up next</h2>
            <Link to="/problems" className="text-sm text-brand-400 hover:underline">View all</Link>
          </div>
          {nextUp.length ? (
            nextUp.map((p) => <ProblemRow key={p.slug} problem={p} />)
          ) : (
            <p className="px-5 pb-5 text-slate-400">🎉 You’ve solved every problem. Amazing work!</p>
          )}
        </section>

        <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
          <h2 className="font-semibold text-white">Progress by difficulty</h2>
          <div className="mt-5 space-y-5">
            {byDifficulty.map(({ d, total, done }) => (
              <div key={d}>
                <div className="mb-1.5 flex justify-between text-sm">
                  <span className={d === 'Easy' ? 'text-emerald-400' : 'text-amber-400'}>{d}</span>
                  <span className="text-slate-400">{done}/{total}</span>
                </div>
                <ProgressBar value={percent(done, total)} className={d === 'Easy' ? 'bg-emerald-500' : 'bg-amber-500'} />
              </div>
            ))}
          </div>

          <h3 className="mt-8 mb-3 text-sm font-semibold text-slate-300">Bookmarked</h3>
          {bookmarkedProblems.length ? (
            <ul className="space-y-2 text-sm">
              {bookmarkedProblems.map((p) => (
                <li key={p.slug}>
                  <Link to={`/problems/${p.slug}`} className="text-slate-300 hover:text-brand-400">★ {p.title}</Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-slate-500">Star a problem to save it here.</p>
          )}
        </section>
      </div>

      <section className="mt-10">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-semibold text-white">Start with a full course</h2>
          <Link to="/videos" className="text-sm text-brand-400 hover:underline">All videos</Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {videos.filter((v) => v.topic === 'full-course').slice(0, 3).map((v) => (
            <VideoCard key={v.id} video={v} onPlay={setPlaying} />
          ))}
        </div>
      </section>

      {playing && <VideoModal video={playing} onClose={() => setPlaying(null)} />}
    </>
  )
}
