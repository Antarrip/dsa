import { Link } from 'react-router-dom'

export default function Logo({ to = '/dashboard' }) {
  return (
    <Link to={to} className="flex items-center gap-2.5">
      <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-brand-400 to-fuchsia-500 font-mono text-sm font-bold text-white">
        {'{}'}
      </span>
      <span className="text-lg font-semibold tracking-tight text-white">
        DSA<span className="text-brand-400">Prep</span>
      </span>
    </Link>
  )
}
