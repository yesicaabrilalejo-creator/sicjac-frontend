import { Button, Container, Nav, Navbar } from 'react-bootstrap'
import { motion } from 'framer-motion'
import { FiLogIn, FiLogOut, FiMenu } from 'react-icons/fi'
import { NavLink, useNavigate } from 'react-router-dom'
import Swal from 'sweetalert2'
import { toast } from 'react-toastify'
import { APP_NAME, privateNavigation, publicNavigation } from '../../constants'
import { useAppContext } from '../../context'

export function AppNavbar() {
  const { isAuthenticated, logout } = useAppContext()
  const navigate = useNavigate()

  const handleLogout = async () => {
    const result = await Swal.fire({
      icon: 'question',
      title: 'Cerrar sesion',
      text: 'Se eliminara el token de autenticacion de este navegador.',
      showCancelButton: true,
      confirmButtonText: 'Cerrar sesion',
      cancelButtonText: 'Cancelar',
    })

    if (result.isConfirmed) {
      logout()
      toast.info('Sesion cerrada correctamente.')
      navigate('/login', { replace: true })
    }
  }

  return (
    <Navbar expand="lg" bg="white" className="app-navbar border-bottom" sticky="top">
      <Container>
        <Navbar.Brand as={NavLink} to="/" className="app-brand">
          <motion.span
            className="app-brand-mark"
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.25 }}
          >
            S
          </motion.span>
          <span>{APP_NAME}</span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-navigation" className="app-navbar-toggle">
          <FiMenu aria-hidden="true" />
        </Navbar.Toggle>
        <Navbar.Collapse id="main-navigation">
          <Nav className="ms-auto align-items-lg-center gap-lg-1">
            {publicNavigation.map((item) => (
              <Nav.Link key={item.path} as={NavLink} to={item.path} className="app-nav-link">
                {item.label}
              </Nav.Link>
            ))}
            {isAuthenticated
              ? (
                  <>
                    {privateNavigation.map((item) => (
                      <Nav.Link key={item.path} as={NavLink} to={item.path} className="app-nav-link">
                        {item.label}
                      </Nav.Link>
                    ))}
                    <Button type="button" className="app-logout-link" onClick={handleLogout}>
                      <FiLogOut aria-hidden="true" />
                      Cerrar sesion
                    </Button>
                  </>
                )
              : (
                  <Nav.Link as={NavLink} to="/login" className="app-login-link">
                    <FiLogIn aria-hidden="true" />
                    Login
                  </Nav.Link>
                )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}
