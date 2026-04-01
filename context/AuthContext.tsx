'use client'
import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { User, Role } from '@/types'
import { MOCK_USERS } from '@/utils/mockData'

interface AuthContextType {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<{ success: boolean; role?: Role; error?: string }>
  logout: () => void
  isManager: boolean
  isStoreKeeper: boolean
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem('slooze_user')
    if (stored) {
      try { setUser(JSON.parse(stored)) } catch { localStorage.removeItem('slooze_user') }
    }
    setLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    const found = MOCK_USERS.find(u => u.email === email && u.password === password)
    if (!found) return { success: false, error: 'Invalid email or password' }
    const userData: User = { id: found.id, name: found.name, email: found.email, role: found.role, token: found.token }
    setUser(userData)
    localStorage.setItem('slooze_user', JSON.stringify(userData))
    localStorage.setItem('slooze_token', found.token)
    return { success: true, role: found.role }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('slooze_user')
    localStorage.removeItem('slooze_token')
  }

  return (
    <AuthContext.Provider value={{
      user, loading, login, logout,
      isManager: user?.role === 'MANAGER',
      isStoreKeeper: user?.role === 'STORE_KEEPER',
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}