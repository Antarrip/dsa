import { createContext, useContext, useState } from 'react'
import { storage } from '../services/storage.js'
import { useAuth } from './AuthContext.jsx'

const ProgressContext = createContext(null)
const empty = { solved: [], bookmarked: [], watched: [], code: {} }

// Tracks solved problems, bookmarks, watched videos and saved code per user.
// Stored in localStorage for now; move to the backend later.
export function ProgressProvider({ children }) {
  const { user } = useAuth()
  const key = user ? `dsa-portal:progress:${user.id}` : null
  const load = (k) => (k ? { ...empty, ...storage.get(k, empty) } : empty)
  const [state, setState] = useState(() => ({ key, data: load(key) }))

  // Reload when the logged-in user changes (adjusting state during render)
  if (state.key !== key) setState({ key, data: load(key) })
  const progress = state.key === key ? state.data : load(key)

  const update = (fn) =>
    setState((prev) => {
      const next = fn(prev.data)
      if (prev.key) storage.set(prev.key, next)
      return { ...prev, data: next }
    })

  const toggle = (list, id) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id])

  const value = {
    ...progress,
    isSolved: (id) => progress.solved.includes(id),
    isBookmarked: (id) => progress.bookmarked.includes(id),
    isWatched: (id) => progress.watched.includes(id),
    markSolved: (id) =>
      update((p) => (p.solved.includes(id) ? p : { ...p, solved: [...p.solved, id] })),
    toggleSolved: (id) => update((p) => ({ ...p, solved: toggle(p.solved, id) })),
    toggleBookmark: (id) => update((p) => ({ ...p, bookmarked: toggle(p.bookmarked, id) })),
    toggleWatched: (id) => update((p) => ({ ...p, watched: toggle(p.watched, id) })),
    saveCode: (id, code) => update((p) => ({ ...p, code: { ...p.code, [id]: code } })),
    resetProgress: () => update(() => empty),
  }

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useProgress = () => useContext(ProgressContext)
