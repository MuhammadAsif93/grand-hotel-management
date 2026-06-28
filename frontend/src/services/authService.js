import { BASE_URL, saveTokens, clearTokens } from './api.js'

export async function login(username, password) {
  const res = await fetch(`${BASE_URL}/auth/login/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  })

  if (!res.ok) {
    const err = await res.json()
    throw new Error(err.detail || 'Invalid username or password')
  }

  const data = await res.json()
  saveTokens(data.access, data.refresh)
  const session = {
    id:       data.user.id,
    username: data.user.username,
    name:     `${data.user.first_name} ${data.user.last_name}`.trim() || data.user.username,
    role:     data.user.role,
  }
  localStorage.setItem('hms_session', JSON.stringify(session))
  return session
}

export function logout() {
  clearTokens()
}

export function getSession() {
  const raw = localStorage.getItem('hms_session')
  return raw ? JSON.parse(raw) : null
}