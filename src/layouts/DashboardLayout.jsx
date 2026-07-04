import { Button } from 'react-bootstrap'
import { FiBell, FiLogOut, FiSearch } from 'react-icons/fi'
import { Outlet } from 'react-router-dom'
import { DashboardSidebar } from '../components'
import { useAppContext } from '../context'

export function DashboardLayout() {
  const { user, logout } = useAppContext()

  return (
    <div className="admin-layout">
      <DashboardSidebar />
      <div className="admin-main">
        <header className="admin-topbar">
          <div>
            <span>Panel administrativo</span>
            <strong>{user?.name || 'Usuario SICJAC'}</strong>
          </div>
          <div className="admin-topbar-actions">
            <button type="button" aria-label="Buscar">
              <FiSearch aria-hidden="true" />
            </button>
            <button type="button" aria-label="Notificaciones">
              <FiBell aria-hidden="true" />
            </button>
            <Button type="button" variant="outline-danger" size="sm" onClick={logout}>
              <FiLogOut aria-hidden="true" /> Salir
            </Button>
          </div>
        </header>
        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
