import { useState } from 'react'
import { Link } from 'react-router-dom'
import Logo from '../common/Logo.jsx'

const links = [
  { href: '#features', label: 'Features' },
  { href: '#how-it-works', label: 'How it works' },
  { href: '#roadmap', label: 'Roadmap' },
  { href: '#videos', label: 'Videos' },
]

export default function LandingNavbar({ loggedIn }) {
  const [open, setOpen] = useState(false)
  const cta = loggedIn
    ? { to: '/dashboard', label: 'Go to dashboard' }
    : { to: '/login', label: 'Log in' }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/60 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Logo to="/" />
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-slate-400 transition hover:text-white">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link to={cta.to} className="rounded-xl bg-brand-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-500">
            {cta.label}
          </Link>
          <button onClick={() => setOpen((o) => !o)} className="rounded-lg p-2 text-slate-300 hover:bg-slate-800 md:hidden" aria-label="Toggle menu">
            {open ? '✕' : '☰'}
          </button>
        </div>
      </div>
      {open && (
        <nav className="flex flex-col border-t border-slate-800 px-4 py-2 md:hidden">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-2.5 text-slate-300">
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
