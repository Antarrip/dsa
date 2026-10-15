import { Link } from 'react-router-dom'
import { useProgress } from '../../context/ProgressContext.jsx'
import { getTopic } from '../../data/topics.js'
import DifficultyBadge from '../common/DifficultyBadge.jsx'

export default function ProblemRow({ problem, index, showTopic = true }) {
  const { isSolved, isBookmarked, toggleBookmark } = useProgress()
  const solved = isSolved(problem.slug)
  const bookmarked = isBookmarked(problem.slug)

  return (
    <div className="flex items-center gap-4 border-b border-slate-800/80 px-4 py-3.5 last:border-0 hover:bg-slate-800/30">
      <span
        title={solved ? 'Solved' : 'Not solved'}
        className={`grid size-6 shrink-0 place-items-center rounded-full text-xs ${solved ? 'bg-emerald-500/15 text-emerald-400' : 'border border-slate-700 text-slate-600'}`}
      >
        {solved ? '✓' : ''}
      </span>
      <div className="min-w-0 flex-1">
        <Link to={`/problems/${problem.slug}`} className="font-medium text-slate-100 hover:text-brand-400">
          {index != null && <span className="text-slate-500">{index + 1}. </span>}
          {problem.title}
        </Link>
        <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-slate-500">
          {showTopic && <span>{getTopic(problem.topic)?.name}</span>}
          {problem.videoId && <span className="text-red-400">▶ Video</span>}
        </div>
      </div>
      <DifficultyBadge difficulty={problem.difficulty} />
      <button
        onClick={() => toggleBookmark(problem.slug)}
        title={bookmarked ? 'Remove bookmark' : 'Bookmark'}
        className={`text-lg ${bookmarked ? 'text-amber-400' : 'text-slate-600 hover:text-slate-400'}`}
      >
        {bookmarked ? '★' : '☆'}
      </button>
    </div>
  )
}
