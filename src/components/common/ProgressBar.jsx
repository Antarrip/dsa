export default function ProgressBar({ value, className = 'bg-brand-500' }) {
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
      <div className={`h-full rounded-full transition-all duration-500 ${className}`} style={{ width: `${value}%` }} />
    </div>
  )
}
