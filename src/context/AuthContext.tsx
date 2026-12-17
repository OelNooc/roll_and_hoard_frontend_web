import { createContext, useContext, useState, type ReactNode } from 'react'

// TEMPORAL: sesión simulada en memoria. Reemplazar por la autenticación real de la API.
interface Auth {
  isAuthenticated: boolean
  login: () => void
  logout: () => void
}

const AuthContext = createContext<Auth | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setAuth] = useState(false)
  return (
    <AuthContext value={{ isAuthenticated, login: () => setAuth(true), logout: () => setAuth(false) }}>
      {children}
    </AuthContext>
  )
}

export function useAuth() {
  const auth = useContext(AuthContext)
  if (!auth) throw new Error('useAuth requiere AuthProvider')
  return auth
}
