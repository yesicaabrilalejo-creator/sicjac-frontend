import { Col, Container, Row } from 'react-bootstrap'
import { motion } from 'framer-motion'
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaMapMarkerAlt, FaWhatsapp } from 'react-icons/fa'
import { FiMail, FiMapPin, FiPhone } from 'react-icons/fi'
import { NavLink } from 'react-router-dom'
import { APP_NAME, publicNavigation } from '../../constants'

export function AppFooter() {
  return (
    <footer className="app-footer">
      <Container>
        <Row className="g-4">
          <Col lg={4}>
            <motion.div
              initial={{ y: 12, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35 }}
            >
              <div className="footer-brand">
                <span className="app-brand-mark">S</span>
                <span>{APP_NAME}</span>
              </div>
              <p className="footer-text">
                Plataforma frontend preparada para mostrar informacion institucional,
                productos, clientes, distribuidores, noticias y recursos del sistema.
              </p>
              <div className="footer-socials" aria-label="Redes sociales">
                <a href="https://www.facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
                  <FaFacebookF />
                </a>
                <a href="https://www.instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
                  <FaInstagram />
                </a>
                <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <FaLinkedinIn />
                </a>
                <a href="https://wa.me/59170000000" target="_blank" rel="noreferrer" aria-label="WhatsApp">
                  <FaWhatsapp />
                </a>
              </div>
            </motion.div>
          </Col>

          <Col sm={6} lg={2}>
            <h2 className="footer-title">Mapa</h2>
            <nav className="footer-links" aria-label="Mapa del sitio">
              {publicNavigation.map((item) => (
                <NavLink key={item.path} to={item.path}>
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </Col>

          <Col sm={6} lg={3}>
            <h2 className="footer-title">Contacto</h2>
            <ul className="footer-contact">
              <li>
                <FiMapPin aria-hidden="true" />
                <span>Santa Cruz de la Sierra, Bolivia</span>
              </li>
              <li>
                <FiPhone aria-hidden="true" />
                <span>+591 70000000</span>
              </li>
              <li>
                <FiMail aria-hidden="true" />
                <span>contacto@sicjac.com</span>
              </li>
            </ul>
          </Col>

          <Col lg={3}>
            <h2 className="footer-title">Ubicacion</h2>
            <div className="footer-map" role="img" aria-label="Mapa referencial de ubicacion">
              <FaMapMarkerAlt aria-hidden="true" />
              <span>Mapa referencial</span>
            </div>
          </Col>
        </Row>

        <div className="footer-bottom">
          <span>Derechos Reservados © {new Date().getFullYear()} {APP_NAME}</span>
          <span>Desarrollado con React, Bootstrap y Framer Motion.</span>
        </div>
      </Container>
    </footer>
  )
}
