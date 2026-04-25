import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import { apiRequest } from '../lib/apiClient'
import { clearAuthToken, getAuthToken, setAuthToken } from './storage'

type AuthUser = {
  email: string
  name: string
}

type LoginResponse = {
  token: string
  user: AuthUser
}

type AuthContextValue = {
  isAuthenticated: boolean
  user: AuthUser | null
  login: (email: string, password: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

type AuthProviderProps = {
  children: ReactNode
}

function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [token, setTokenState] = useState<string | null>(() => getAuthToken())

  const login = async (email: string, password: string) => {
    const result = await apiRequest<LoginResponse>('/api/auth/login', {
      method: 'POST',
      body: { email, password },
    })

    setAuthToken(result.token)
    setTokenState(result.token)
    setUser(result.user)
  }

  const logout = () => {
    clearAuthToken()
    setTokenState(null)
    setUser(null)
  }

  const value = useMemo<AuthContextValue>(
    () => ({
      isAuthenticated: Boolean(token),
      user,
      login,
      logout,
    }),
    [token, user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

function useAuth(): AuthContextValue {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider')
  }

  return context
}

export { AuthProvider, useAuth }
