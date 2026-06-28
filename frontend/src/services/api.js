// Central API layer — talks to Django REST backend
// Set VITE_API_URL in .env file: VITE_API_URL=http://localhost:8000/api

export const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'

// ─── Token helpers ────────────────────────────────────────────────────────────
function getAccessToken() {
  return localStorage.getItem('hms_access_token')
}

function getRefreshToken() {
  return localStorage.getItem('hms_refresh_token')
}

function saveTokens(access, refresh) {
  localStorage.setItem('hms_access_token', access)
  if (refresh) localStorage.setItem('hms_refresh_token', refresh)
}

function clearTokens() {
  localStorage.removeItem('hms_access_token')
  localStorage.removeItem('hms_refresh_token')
  localStorage.removeItem('hms_session')
}

// ─── Auto refresh token if expired ───────────────────────────────────────────
async function refreshAccessToken() {
  const refresh = getRefreshToken()
  if (!refresh) throw new Error('No refresh token')

  const res = await fetch(`${BASE_URL}/auth/token/refresh/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refresh }),
  })

  if (!res.ok) {
    clearTokens()
    window.location.href = '/login'
    throw new Error('Session expired. Please login again.')
  }

  const data = await res.json()
  saveTokens(data.access, null)
  return data.access
}

// ─── Core fetch wrapper ───────────────────────────────────────────────────────
export async function apiFetch(path, options = {}) {
  const url = `${BASE_URL}${path}`
  let token = getAccessToken()

  const makeRequest = async (accessToken) => {
    const headers = {
      'Content-Type': 'application/json',
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      ...options.headers,
    }
    return fetch(url, { ...options, headers })
  }

  let res = await makeRequest(token)

  // Token expired — try refresh once
  if (res.status === 401 && getRefreshToken()) {
    try {
      token = await refreshAccessToken()
      res = await makeRequest(token)
    } catch {
      throw new Error('Session expired')
    }
  }

  if (!res.ok) {
    let errMsg = `Request failed: ${res.status}`
    try {
      const errData = await res.json()
      // Django REST Framework error format
      errMsg = errData.detail || errData.non_field_errors?.[0] || JSON.stringify(errData)
    } catch {}
    throw new Error(errMsg)
  }

  // 204 No Content
  if (res.status === 204) return null

  return res.json()
}

// ─── Exported helpers used by service files ───────────────────────────────────
export { saveTokens, clearTokens, getAccessToken }

// ─── Generic REST db object (same interface as old mock — drop-in replacement) ─
// Maps collection names to backend URL segments
const COLLECTION_MAP = {
  rooms:    '/rooms/',
  guests:   '/guests/',
  bookings: '/bookings/',
  bills:    '/billing/',
  users:    '/auth/users/',
}

function endpoint(collection, id) {
  const base = COLLECTION_MAP[collection]
  if (!base) throw new Error(`Unknown collection: ${collection}`)
  return id !== undefined ? `${base}${id}/` : base
}

export const db = {
  async list(collection) {
    const data = await apiFetch(endpoint(collection))
    // DRF pagination returns { count, results } — unwrap it
    return Array.isArray(data) ? data : (data.results ?? [])
  },

  async get(collection, id) {
    return apiFetch(endpoint(collection, id))
  },

  async create(collection, payload) {
    return apiFetch(endpoint(collection), {
      method: 'POST',
      body: JSON.stringify(payload),
    })
  },

  async update(collection, id, payload) {
    return apiFetch(endpoint(collection, id), {
      method: 'PATCH',
      body: JSON.stringify(payload),
    })
  },

  async remove(collection, id) {
    await apiFetch(endpoint(collection, id), { method: 'DELETE' })
    return true
  },
}