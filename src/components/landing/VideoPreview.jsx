import { Link } from 'react-router-dom'
import { ytThumb } from '../../utils/helpers.js'
import { SectionHeading } from './Features.jsx'

export default function VideoPreview({ videos, ctaTo }) {
  return (
    <section id="videos" className="scroll-mt-20 border-t border-slate-800/60 bg-slate-900/30 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Video lessons"
          title="Learn from the best free teachers"
          subtitle="Lessons from freeCodeCamp, NeetCode, CS Dojo, Fireship and more, organised by topic."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map((v) => (
            <Link key={v.id} to={ctaTo} className="group overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 transition hover:border-brand-500/50">
              <div className="relative aspect-video overflow-hidden">
                <img src={ytThumb(v.id)} alt="" loading="lazy" className="size-full object-cover transition duration-300 group-hover:scale-105" />
                <span className="absolute inset-0 grid place-items-center bg-black/30">
                  <span className="grid size-12 place-items-center rounded-full bg-red-600 text-white shadow-lg">▶</span>
                </span>
              </div>
              <div className="p-4">
                <p className="line-clamp-2 font-medium text-slate-100">{v.title}</p>
                <p className="mt-1 text-sm text-slate-500">{v.channel}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
