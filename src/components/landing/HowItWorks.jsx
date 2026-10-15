import { SectionHeading } from './Features.jsx'

const steps = [
  { n: '01', title: 'Watch the lesson', text: 'Pick a topic from the roadmap and watch a short video to understand the core idea.' },
  { n: '02', title: 'Solve the problem', text: 'Open a practice problem, read the examples, and write your solution in the editor.' },
  { n: '03', title: 'Run and improve', text: 'Run the tests, use hints if you’re stuck, and compare with the reference solution.' },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-20 border-t border-slate-800/60 bg-slate-900/30 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow="How it works" title="Learn → Practice → Repeat" />
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.n} className="relative rounded-2xl border border-slate-800 bg-slate-950 p-6">
              <span className="font-mono text-4xl font-bold text-brand-500/40">{s.n}</span>
              <h3 className="mt-3 text-lg font-semibold text-white">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{s.text}</p>
              {i < steps.length - 1 && (
                <span aria-hidden className="absolute top-1/2 -right-5 hidden text-2xl text-slate-700 md:block">→</span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
