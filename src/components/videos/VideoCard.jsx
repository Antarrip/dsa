import { useProgress } from '../../context/ProgressContext.jsx'
import { ytThumb } from '../../utils/helpers.js'

export default function VideoCard({ video, onPlay }) {
  const { isWatched } = useProgress()
  return (
    <button
      onClick={() => onPlay(video)}
      className="group overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 text-left transition hover:border-brand-500/50"
    >
      <div className="relative aspect-video overflow-hidden">
        <img src={ytThumb(video.id)} alt="" loading="lazy" className="size-full object-cover transition duration-300 group-hover:scale-105" />
        <div className="absolute inset-0 grid place-items-center bg-black/30 opacity-0 transition group-hover:opacity-100">
          <span className="grid size-14 place-items-center rounded-full bg-red-600 text-xl text-white shadow-lg">▶</span>
        </div>
        {isWatched(video.id) && (
          <span className="absolute top-2 right-2 rounded-md bg-emerald-500 px-2 py-0.5 text-xs font-semibold text-white">Watched</span>
        )}
      </div>
      <div className="p-4">
        <h3 className="line-clamp-2 font-medium text-slate-100">{video.title}</h3>
        <p className="mt-1 text-sm text-slate-400">{video.channel}</p>
      </div>
    </button>
  )
}
