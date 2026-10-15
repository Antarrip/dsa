import Logo from '../common/Logo.jsx'

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="border-t border-slate-800/60 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
        <Logo to="/" />
        <p className="text-center text-sm text-slate-500">
          © {YEAR} DSAPrep. Video lessons belong to their YouTube creators.
        </p>
      </div>
    </footer>
  )
}
