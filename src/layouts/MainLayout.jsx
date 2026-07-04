import { Container } from 'react-bootstrap'
import { Outlet } from 'react-router-dom'
import { AppFooter, AppNavbar } from '../components'

export function MainLayout() {
  return (
    <>
      <AppNavbar />
      <main className="page-shell">
        <Container>
          <Outlet />
        </Container>
      </main>
      <AppFooter />
    </>
  )
}
