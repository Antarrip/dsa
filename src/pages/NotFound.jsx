import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="grid min-h-[60vh] place-items-center text-center">
      <div>
        <p className="font-mono text-6xl font-bold text-brand-400">404</p>
        <p className="mt-3 text-slate-400">This page doesn’t exist — like a bug in an O(1) solution.</p>
        <Link to="/dashboard" className="mt-6 inline-block rounded-lg bg-brand-600 px-4 py-2 text-sm text-white hover:bg-brand-500">
          Back to dashboard
        </Link>
      </div>
    </div>
  )
}
