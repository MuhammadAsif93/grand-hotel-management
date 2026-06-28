import { createContext, useContext, useState } from 'react'
import { login as loginApi, logout as logoutApi, getSession } from '../services/authService.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getSession())

  async function login(username, password) {
    const session = await loginApi(username, password)
    setUser(session)
    return session
  }

  function logout() {
    logoutApi()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuthContext() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuthContext must be used within AuthProvider')
  return ctx
}
