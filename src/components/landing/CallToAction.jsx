import { Link } from 'react-router-dom'

export default function CallToAction({ ctaTo }) {
  return (
    <section className="border-t border-slate-800/60 py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="rounded-3xl bg-gradient-to-br from-brand-600 via-indigo-700 to-fuchsia-700 px-6 py-14 text-center sm:px-12">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">Ready to solve your first problem?</h2>
          <p className="mx-auto mt-4 max-w-xl text-indigo-100">
            Log in and start with Two Sum. It takes about ten minutes and teaches you the most useful trick in DSA: the hash map.
          </p>
          <Link to={ctaTo} className="mt-8 inline-block rounded-xl bg-white px-6 py-3 font-semibold text-brand-600 transition hover:bg-indigo-50">
            Start practicing →
          </Link>
        </div>
      </div>
    </section>
  )
}
