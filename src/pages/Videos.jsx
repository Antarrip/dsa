import { useState } from 'react'
import PageHeader from '../components/common/PageHeader.jsx'
import VideoCard from '../components/videos/VideoCard.jsx'
import VideoModal from '../components/videos/VideoModal.jsx'
import { topics } from '../data/topics.js'
import { videos } from '../data/videos.js'

const filters = [{ slug: 'all', name: 'All' }, { slug: 'full-course', name: 'Full courses' }, ...topics]

export default function Videos() {
  const [active, setActive] = useState('all')
  const [playing, setPlaying] = useState(null)
  const list = active === 'all' ? videos : videos.filter((v) => v.topic === active)

  return (
    <>
      <PageHeader title="Video Lessons" subtitle="Hand-picked YouTube tutorials from freeCodeCamp, NeetCode, CS Dojo and more." />

      <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
        {filters.map((f) => (
          <button
            key={f.slug}
            onClick={() => setActive(f.slug)}
            className={`shrink-0 rounded-full px-4 py-1.5 text-sm transition ${active === f.slug ? 'bg-brand-600 text-white' : 'bg-slate-800/70 text-slate-300 hover:bg-slate-700'}`}
          >
            {f.name}
          </button>
        ))}
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((v) => <VideoCard key={v.id} video={v} onPlay={setPlaying} />)}
      </div>

      {playing && <VideoModal video={playing} onClose={() => setPlaying(null)} />}
    </>
  )
}
