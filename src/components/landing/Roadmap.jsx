import { SectionHeading } from './Features.jsx'

const levels = [
  { name: 'Beginner', color: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/5' },
  { name: 'Intermediate', color: 'text-amber-400 border-amber-500/30 bg-amber-500/5' },
  { name: 'Advanced', color: 'text-rose-400 border-rose-500/30 bg-rose-500/5' },
]

export default function Roadmap({ topics }) {
  return (
    <section id="roadmap" className="scroll-mt-20 border-t border-slate-800/60 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Roadmap"
          title={`${topics.length} topics, beginner to advanced`}
          subtitle="Follow the path in order. Each topic builds on the one before it."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {levels.map((level) => (
            <div key={level.name} className={`rounded-2xl border p-6 ${level.color}`}>
              <h3 className="font-semibold">{level.name}</h3>
              <ul className="mt-4 space-y-3">
                {topics
                  .filter((t) => t.level === level.name)
                  .map((t) => (
                    <li key={t.slug} className="flex items-center gap-3 rounded-xl bg-slate-950/60 px-3 py-2.5">
                      <span className="text-xl">{t.icon}</span>
                      <span className="text-sm font-medium text-slate-200">{t.name}</span>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
