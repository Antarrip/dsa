import { useEffect } from 'react'
import { useProgress } from '../../context/ProgressContext.jsx'
import VideoPlayer from './VideoPlayer.jsx'

export default function VideoModal({ video, onClose }) {
  const { isWatched, toggleWatched } = useProgress()

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  if (!video) return null
  const watched = isWatched(video.id)

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/80 p-4 backdrop-blur-sm" onClick={onClose}>
      <div className="w-full max-w-4xl rounded-2xl border border-slate-800 bg-slate-900 p-4" onClick={(e) => e.stopPropagation()}>
        <VideoPlayer videoId={video.id} title={video.title} />
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-semibold text-white">{video.title}</h3>
            <p className="text-sm text-slate-400">{video.channel}</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => toggleWatched(video.id)}
              className={`rounded-lg px-4 py-2 text-sm font-medium ${watched ? 'bg-emerald-500/15 text-emerald-400' : 'bg-brand-600 text-white hover:bg-brand-500'}`}
            >
              {watched ? '✓ Watched' : 'Mark as watched'}
            </button>
            <button onClick={onClose} className="rounded-lg bg-slate-800 px-4 py-2 text-sm text-slate-300 hover:bg-slate-700">
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
