export const difficultyStyles = {
  Easy: 'text-emerald-400 bg-emerald-400/10 ring-emerald-400/20',
  Medium: 'text-amber-400 bg-amber-400/10 ring-amber-400/20',
  Hard: 'text-rose-400 bg-rose-400/10 ring-rose-400/20',
}

export const ytThumb = (id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`
export const ytEmbed = (id) => `https://www.youtube-nocookie.com/embed/${id}?rel=0`

export const percent = (part, total) => (total ? Math.round((part / total) * 100) : 0)
