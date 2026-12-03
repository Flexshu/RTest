import { useState } from 'react'
import { AuthContext } from './auth-context.js'

function loadUser() {
  try {
    const saved = localStorage.getItem('auth')
    if (!saved) {
      return null
    }
    const parsed = JSON.parse(saved)
    return parsed ? parsed : null
  } catch {
    return null
  }
}

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(loadUser)

  function login(userData) {
    setUser(userData)
    localStorage.setItem('auth', JSON.stringify(userData))
  }

  function logout() {
    setUser(null)
    localStorage.removeItem('auth')
  }

  const value = {
    user,
    isAuth: Boolean(user),
    login,
    logout
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}