import { Link } from 'react-router-dom'

export default function Hero({ ctaTo, stats }) {
  return (
    <section className="relative overflow-hidden">
      {/* Background glow */}
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-brand-600/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pt-16 pb-20 sm:px-6 lg:grid-cols-2 lg:pt-24">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-3 py-1 text-xs font-medium text-brand-400">
            <span className="size-1.5 rounded-full bg-brand-400" /> Free for students
          </span>
          <h1 className="mt-6 text-4xl leading-tight font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Master DSA,
            <br />
            <span className="bg-gradient-to-r from-brand-400 to-fuchsia-400 bg-clip-text text-transparent">one problem at a time.</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg text-slate-400">
            Watch short video lessons, then solve real interview-style problems right in your browser with instant test feedback. No setup needed.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to={ctaTo} className="rounded-xl bg-brand-600 px-6 py-3 text-center font-medium text-white shadow-lg shadow-brand-600/25 transition hover:bg-brand-500">
              Start practicing →
            </Link>
            <a href="#roadmap" className="rounded-xl border border-slate-700 px-6 py-3 text-center font-medium text-slate-200 transition hover:bg-slate-800">
              View roadmap
            </a>
          </div>
          <dl className="mt-10 grid max-w-md grid-cols-3 gap-6">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="text-xs text-slate-500">{s.label}</dt>
                <dd className="mt-1 text-2xl font-semibold text-white">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Editor mockup */}
        <div className="relative">
          <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl shadow-black/50">
            <div className="flex items-center gap-2 border-b border-slate-800 px-4 py-3">
              <span className="size-3 rounded-full bg-rose-500/70" />
              <span className="size-3 rounded-full bg-amber-500/70" />
              <span className="size-3 rounded-full bg-emerald-500/70" />
              <span className="ml-3 text-xs text-slate-500">valid-parentheses.js</span>
              <span className="ml-auto rounded-md bg-emerald-600 px-2.5 py-1 text-xs font-medium text-white">▶ Run tests</span>
            </div>
            <pre className="overflow-x-auto bg-[#0b1020] p-5 font-mono text-[13px] leading-6 text-slate-300">
              <code>
                <span className="text-fuchsia-400">function</span> <span className="text-sky-300">isValid</span>(s) {'{\n'}
                {'  '}<span className="text-fuchsia-400">const</span> pairs = {'{ '}<span className="text-emerald-300">")"</span>: <span className="text-emerald-300">"("</span>, <span className="text-emerald-300">"]"</span>: <span className="text-emerald-300">"["</span>, <span className="text-emerald-300">"{'}'}"</span>: <span className="text-emerald-300">"{'{'}"</span>{' };\n'}
                {'  '}<span className="text-fuchsia-400">const</span> stack = [];{'\n'}
                {'  '}<span className="text-fuchsia-400">for</span> (<span className="text-fuchsia-400">const</span> c <span className="text-fuchsia-400">of</span> s) {'{\n'}
                {'    '}<span className="text-fuchsia-400">if</span> (!pairs[c]) stack.<span className="text-sky-300">push</span>(c);{'\n'}
                {'    '}<span className="text-fuchsia-400">else if</span> (stack.<span className="text-sky-300">pop</span>() !== pairs[c]) <span className="text-fuchsia-400">return</span> <span className="text-amber-300">false</span>;{'\n'}
                {'  }\n'}
                {'  '}<span className="text-fuchsia-400">return</span> stack.length === <span className="text-amber-300">0</span>;{'\n'}
                {'}'}
              </code>
            </pre>
            <div className="space-y-1.5 border-t border-slate-800 p-4 text-sm">
              <p className="font-semibold text-emerald-400">🎉 Accepted · 6/6 tests passed</p>
              <p className="font-mono text-xs text-slate-500">✓ "()"  ✓ "()[]{'{}'}"  ✓ "(]"  ✓ "([)]"  ✓ "{'{[]}'}"  ✓ "("</p>
            </div>
          </div>
          <div className="absolute -top-6 -right-4 hidden rounded-xl border border-slate-800 bg-slate-900 px-4 py-3 shadow-xl sm:block">
            <p className="text-xs text-slate-500">Progress</p>
            <p className="text-sm font-semibold text-white">Stacks &amp; Queues · 2/2 ✓</p>
          </div>
        </div>
      </div>
    </section>
  )
}
