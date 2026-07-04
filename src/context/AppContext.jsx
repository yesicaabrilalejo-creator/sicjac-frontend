import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { jwtDecode } from 'jwt-decode'
import { APP_NAME } from '../constants'
import { tokenStorage } from '../services/axiosConfig'

const AppContext = createContext(null)

function getUserFromToken(token) {
  if (!token) {
    return null
  }

  try {
    const decoded = jwtDecode(token)

    if (decoded.exp && decoded.exp * 1000 < Date.now()) {
      tokenStorage.removeToken()
      return null
    }

    return {
      id: decoded.sub ?? decoded.id ?? decoded.userId ?? 'authenticated-user',
      name: decoded.name ?? decoded.username ?? decoded.email ?? 'Usuario SICJAC',
      email: decoded.email ?? '',
      roles: decoded.roles ?? decoded.authorities ?? [],
      token,
    }
  } catch {
    tokenStorage.removeToken()
    return null
  }
}

export function AppProvider({ children }) {
  const [user, setUser] = useState(() => getUserFromToken(tokenStorage.getToken()))

  const login = useCallback((token, remember = false) => {
    tokenStorage.setToken(token, remember)
    const authenticatedUser = getUserFromToken(token)
    setUser(authenticatedUser)
    return authenticatedUser
  }, [])

  const logout = useCallback(() => {
    tokenStorage.removeToken()
    setUser(null)
  }, [])

  const value = useMemo(
    () => ({
      appName: APP_NAME,
      user,
      setUser,
      login,
      logout,
      isAuthenticated: Boolean(user),
    }),
    [login, logout, user],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useAppContext() {
  const context = useContext(AppContext)

  if (!context) {
    throw new Error('useAppContext debe usarse dentro de AppProvider')
  }

  return context
}
