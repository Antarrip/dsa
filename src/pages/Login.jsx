import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Login() {
  const { user, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  if (user) return <Navigate to="/dashboard" replace />

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login(email, password)
      navigate(location.state?.from?.pathname || '/dashboard', { replace: true })
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Left: pitch */}
      <div className="relative hidden overflow-hidden bg-gradient-to-br from-brand-600 via-indigo-700 to-fuchsia-700 p-12 lg:flex lg:flex-col lg:justify-between">
        <Link to="/" className="flex items-center gap-2.5 text-white">
          <span className="grid size-10 place-items-center rounded-xl bg-white/15 font-mono font-bold">{'{}'}</span>
          <span className="text-xl font-semibold">DSAPrep</span>
        </Link>
        <div>
          <h1 className="text-4xl leading-tight font-bold text-white">
            Learn Data Structures &amp; Algorithms.
            <br />
            Practice until it clicks.
          </h1>
          <ul className="mt-8 space-y-3 text-indigo-100">
            <li>🎬 Curated YouTube lessons for every topic</li>
            <li>💻 Solve problems in the browser with instant test results</li>
            <li>📈 Track your progress across 12 core topics</li>
          </ul>
        </div>
        <pre className="rounded-xl bg-black/25 p-4 font-mono text-sm text-indigo-100">
{`function twoSum(nums, target) {
  const seen = new Map();
  // ✓ 3/3 tests passed
}`}
        </pre>
      </div>

      {/* Right: form */}
      <div className="flex items-center justify-center p-6">
        <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-5">
          <Link to="/" className="text-sm text-slate-400 hover:text-slate-200">← Back to home</Link>
          <div>
            <h2 className="text-2xl font-semibold text-white">Welcome back 👋</h2>
            <p className="mt-1 text-slate-400">Log in to continue your practice.</p>
          </div>

          {error && <p className="rounded-lg bg-rose-500/10 px-3 py-2 text-sm text-rose-400">{error}</p>}

          <label className="block">
            <span className="text-sm text-slate-300">Email</span>
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-slate-100 outline-none placeholder:text-slate-600 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30"
            />
          </label>

          <label className="block">
            <span className="text-sm text-slate-300">Password</span>
            <div className="relative mt-1.5">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 pr-16 text-slate-100 outline-none placeholder:text-slate-600 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                className="absolute inset-y-0 right-3 text-xs text-slate-400 hover:text-slate-200"
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </label>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-brand-600 py-2.5 font-medium text-white transition hover:bg-brand-500 disabled:opacity-60"
          >
            {loading ? 'Logging in…' : 'Log in'}
          </button>
        </form>
      </div>
    </div>
  )
}
