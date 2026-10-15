const features = [
  { icon: '🎬', title: 'Curated video lessons', text: 'Hand-picked YouTube tutorials for every topic, embedded right next to the problems they explain.' },
  { icon: '💻', title: 'Code in the browser', text: 'Write JavaScript in the built-in editor and run it against test cases. No installs, no setup.' },
  { icon: '⚡', title: 'Instant feedback', text: 'See which tests pass, what your code returned, and your console.log output in under a second.' },
  { icon: '💡', title: 'Hints before answers', text: 'Unlock hints one at a time, so you get unstuck without having the whole solution spoiled.' },
  { icon: '🗺️', title: 'Structured roadmap', text: 'Twelve topics ordered from Big-O basics to dynamic programming. Always know what to learn next.' },
  { icon: '📈', title: 'Track your progress', text: 'Solved problems, watched videos and bookmarks are saved, and your code autosaves as you type.' },
]

export default function Features() {
  return (
    <section id="features" className="scroll-mt-20 border-t border-slate-800/60 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow="Features" title="Everything you need to get interview-ready" />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition hover:border-brand-500/40">
              <span className="grid size-11 place-items-center rounded-xl bg-brand-500/10 text-xl">{f.icon}</span>
              <h3 className="mt-4 font-semibold text-white">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-sm font-semibold tracking-wide text-brand-400 uppercase">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-4 text-slate-400">{subtitle}</p>}
    </div>
  )
}
