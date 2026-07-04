import { Button } from 'react-bootstrap'
import { motion } from 'framer-motion'
import { FiAlertTriangle, FiArrowLeft, FiHome } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { useDocumentTitle } from '../../hooks'

export function NotFound() {
  useDocumentTitle('404')

  return (
    <motion.section className="not-found-page" initial={{ scale: 0.98, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.35 }}>
      <FiAlertTriangle className="not-found-icon" aria-hidden="true" />
      <span>Error 404</span>
      <h1>La pagina que buscas no esta disponible.</h1>
      <p>Puede que la ruta haya cambiado, que el enlace este incompleto o que el modulo todavia no exista.</p>
      <div className="not-found-actions">
        <Button as={Link} to="/"><FiHome /> Ir al inicio</Button>
        <Button as={Link} to="/contacto" variant="outline-primary"><FiArrowLeft /> Contactar soporte</Button>
      </div>
    </motion.section>
  )
}