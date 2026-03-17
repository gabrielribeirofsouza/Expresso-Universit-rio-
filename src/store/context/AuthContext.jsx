import { createContext, useContext, useState } from 'react'
import { login as loginService } from '../../services/api/auth.service.js'



const AuthContext = createContext(null)


export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  

  async function signIn({ cpf, password }) {
    setLoading(true)
    setError(null)

    try {
      const response = await loginService({ cpf, password })

      // response.data vem do mock (ou API real futuramente)
      setUser(response.data) // valida response
      console.log(response.status)
      return true
    } catch (err) {
      setError(err.message || 'Erro ao autenticar')
      return false
    } finally {
      setLoading(false)
    }
  }

  function signOut() {
    setUser(null)

  }

  const value = {
    user,
    isAuthenticated: !!user,
    loading,
    error,
    signIn,
    signOut,
    setLoading,
    
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}


export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth deve ser usado dentro de AuthProvider')
  }

  return context
}