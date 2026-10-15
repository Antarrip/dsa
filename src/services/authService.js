import { DEMO_USER, SESSION_KEY } from '../config/auth.js'
import { storage } from './storage.js'

// Mock auth service. Each function returns a Promise so swapping in real
// fetch() calls to the backend later won't change any calling code.
const delay = (ms) => new Promise((r) => setTimeout(r, ms))

export async function login(email, password) {
  await delay(400)
  const ok =
    email.trim().toLowerCase() === DEMO_USER.email && password === DEMO_USER.password
  if (!ok) throw new Error('Invalid email or password')

  const { password: _omit, ...user } = DEMO_USER
  storage.set(SESSION_KEY, user)
  return user
}

export async function logout() {
  storage.remove(SESSION_KEY)
}

export function getCurrentUser() {
  return storage.get(SESSION_KEY)
}
