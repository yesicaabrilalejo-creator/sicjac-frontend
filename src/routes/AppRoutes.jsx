import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { DashboardLayout, MainLayout } from '../layouts'
import {
  Clientes,
  Contacto,
  Dashboard,
  Descargas,
  Distribuidores,
  Home,
  Login,
  Nosotros,
  NotFound,
  Noticias,
  Productos,
} from '../pages'
import { ProtectedRoute } from './ProtectedRoute'
import { PublicRoute } from './PublicRoute'

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="nosotros" element={<Nosotros />} />
          <Route path="productos" element={<Productos />} />
          <Route path="clientes" element={<Clientes />} />
          <Route path="distribuidores" element={<Distribuidores />} />
          <Route path="descargas" element={<Descargas />} />
          <Route path="noticias" element={<Noticias />} />
          <Route path="contacto" element={<Contacto />} />
          <Route element={<PublicRoute />}>
            <Route path="login" element={<Login />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route element={<DashboardLayout />}>
            <Route path="dashboard" element={<Dashboard />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
