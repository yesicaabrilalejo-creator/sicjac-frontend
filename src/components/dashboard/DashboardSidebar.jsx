import { NavLink } from 'react-router-dom'
import {
  FiBarChart2,
  FiBox,
  FiDownloadCloud,
  FiGrid,
  FiSettings,
  FiShoppingCart,
  FiUsers,
} from 'react-icons/fi'
import { APP_NAME } from '../../constants'

const dashboardLinks = [
  { label: 'Resumen', to: '/dashboard', icon: FiGrid },
  { label: 'Ventas', to: '/dashboard', icon: FiShoppingCart },
  { label: 'Inventario', to: '/dashboard', icon: FiBox },
  { label: 'Clientes', to: '/dashboard', icon: FiUsers },
  { label: 'Reportes', to: '/dashboard', icon: FiBarChart2 },
  { label: 'Descargas', to: '/descargas', icon: FiDownloadCloud },
  { label: 'Configuracion', to: '/dashboard', icon: FiSettings },
]

export function DashboardSidebar() {
  return (
    <aside className="admin-sidebar">
      <div className="admin-sidebar-brand">
        <span className="app-brand-mark">S</span>
        <div>
          <strong>{APP_NAME}</strong>
          <small>Admin ERP</small>
        </div>
      </div>

      <nav className="admin-sidebar-nav" aria-label="Navegacion administrativa">
        {dashboardLinks.map((item) => {
          const Icon = item.icon
          return (
            <NavLink key={item.label} to={item.to} end={item.to === '/dashboard'}>
              <Icon aria-hidden="true" />
              <span>{item.label}</span>
            </NavLink>
          )
        })}
      </nav>
    </aside>
  )
}
