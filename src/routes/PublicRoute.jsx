import { Navigate, Outlet } from 'react-router-dom'
import { useAppContext } from '../context'

export function PublicRoute() {
  const { isAuthenticated } = useAppContext()

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }

  return <Outlet />
}
