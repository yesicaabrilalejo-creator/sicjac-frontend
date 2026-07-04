import { Badge, Button, Col, Row } from 'react-bootstrap'
import { motion } from 'framer-motion'
import {
  FiArrowRight,
  FiBox,
  FiCheckCircle,
  FiCloud,
  FiHeadphones,
  FiLayers,
  FiMail,
  FiPieChart,
  FiShield,
  FiShoppingCart,
  FiTrendingUp,
  FiUsers,
} from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { useDocumentTitle } from '../../hooks'

const fadeUp = {
  hidden: { y: 24, opacity: 0 },
  visible: { y: 0, opacity: 1 },
}

const services = [
  {
    icon: FiLayers,
    title: 'Implementacion ERP',
    description: 'Configuracion modular para ventas, inventario, compras, clientes y operaciones.',
  },
  {
    icon: FiCloud,
    title: 'Integracion en la nube',
    description: 'Servicios preparados para conectar backend, APIs, reportes y procesos empresariales.',
  },
  {
    icon: FiHeadphones,
    title: 'Acompanamiento tecnico',
    description: 'Base frontend organizada para evolucionar con soporte, seguridad y mantenibilidad.',
  },
]

const products = [
  { icon: FiShoppingCart, title: 'Gestion Comercial', text: 'Ventas, cotizaciones, pedidos y seguimiento.' },
  { icon: FiBox, title: 'Inventario', text: 'Control de stock, movimientos y disponibilidad.' },
  { icon: FiPieChart, title: 'Reportes', text: 'Indicadores claros para decisiones operativas.' },
]

const advantages = [
  'Arquitectura escalable con React Router',
  'Componentes reutilizables y responsive',
  'Preparado para autenticacion y dashboard',
  'Base visual profesional con Bootstrap',
]

const clients = ['Industria', 'Comercio', 'Distribucion', 'Servicios']

const news = [
  {
    title: 'Digitalizacion de procesos administrativos',
    date: '04 Jul 2026',
    text: 'Las empresas reducen errores cuando centralizan operaciones y reportes en una sola plataforma.',
  },
  {
    title: 'ERP moderno para equipos comerciales',
    date: '04 Jul 2026',
    text: 'Un frontend claro permite que ventas, almacen y gerencia trabajen con informacion compartida.',
  },
]

export function Home() {
  useDocumentTitle('Inicio')

  return (
    <div className="home-page">
      <section className="home-hero">
        <Row className="align-items-center g-4">
          <Col lg={6}>
            <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.45 }}>
              <Badge bg="light" text="primary" className="home-eyebrow">
                Software empresarial ERP
              </Badge>
              <h1>Gestiona operaciones, clientes y datos desde una plataforma moderna.</h1>
              <p>
                Una base frontend profesional para construir un sistema ERP claro, rapido y preparado
                para crecer con las necesidades de una empresa real.
              </p>
              <div className="home-actions">
                <Button as={Link} to="/productos" size="lg">
                  Ver productos <FiArrowRight aria-hidden="true" />
                </Button>
                <Button as={Link} to="/contacto" size="lg" variant="outline-primary">
                  Contactar
                </Button>
              </div>
            </motion.div>
          </Col>
          <Col lg={6}>
            <motion.div
              className="erp-preview"
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="erp-preview-header">
                <span />
                <span />
                <span />
              </div>
              <div className="erp-preview-grid">
                <div className="erp-metric">
                  <FiTrendingUp />
                  <strong>87%</strong>
                  <span>Eficiencia</span>
                </div>
                <div className="erp-metric">
                  <FiUsers />
                  <strong>1.2k</strong>
                  <span>Clientes</span>
                </div>
                <div className="erp-chart">
                  <span style={{ height: '46%' }} />
                  <span style={{ height: '72%' }} />
                  <span style={{ height: '58%' }} />
                  <span style={{ height: '86%' }} />
                  <span style={{ height: '64%' }} />
                </div>
                <div className="erp-list">
                  <span>Ventas actualizadas</span>
                  <span>Inventario sincronizado</span>
                  <span>Reportes disponibles</span>
                </div>
              </div>
            </motion.div>
          </Col>
        </Row>
      </section>

      <motion.section
        className="home-banner"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.35 }}
        variants={fadeUp}
        transition={{ duration: 0.45 }}
      >
        <div>
          <span>Arquitectura lista para integrarse con backend, autenticacion y modulos administrativos.</span>
        </div>
        <Button as={Link} to="/dashboard" variant="light">
          Explorar dashboard
        </Button>
      </motion.section>

      <section className="home-section">
        <div className="home-section-heading">
          <span>Servicios</span>
          <h2>Soluciones para ordenar la operacion empresarial</h2>
        </div>
        <Row className="g-3">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <Col md={4} key={service.title}>
                <motion.article className="home-card" whileHover={{ y: -6 }}>
                  <Icon className="home-card-icon" aria-hidden="true" />
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </motion.article>
              </Col>
            )
          })}
        </Row>
      </section>

      <section className="home-section">
        <Row className="g-4 align-items-center">
          <Col lg={5}>
            <div className="home-section-heading">
              <span>Productos</span>
              <h2>Modulos pensados para equipos que necesitan informacion confiable</h2>
            </div>
          </Col>
          <Col lg={7}>
            <Row className="g-3">
              {products.map((product) => {
                const Icon = product.icon
                return (
                  <Col md={4} key={product.title}>
                    <article className="product-tile">
                      <Icon aria-hidden="true" />
                      <h3>{product.title}</h3>
                      <p>{product.text}</p>
                    </article>
                  </Col>
                )
              })}
            </Row>
          </Col>
        </Row>
      </section>

      <section className="home-section advantages-section">
        <Row className="g-4">
          <Col lg={6}>
            <div className="home-section-heading">
              <span>Ventajas</span>
              <h2>Una base tecnica preparada para crecer sin perder claridad</h2>
            </div>
          </Col>
          <Col lg={6}>
            <div className="advantage-list">
              {advantages.map((advantage) => (
                <div key={advantage}>
                  <FiCheckCircle aria-hidden="true" />
                  <span>{advantage}</span>
                </div>
              ))}
            </div>
          </Col>
        </Row>
      </section>

      <section className="home-section">
        <div className="home-section-heading">
          <span>Clientes</span>
          <h2>Preparado para distintos rubros empresariales</h2>
        </div>
        <div className="client-strip">
          {clients.map((client) => (
            <div key={client}>
              <FiShield aria-hidden="true" />
              {client}
            </div>
          ))}
        </div>
      </section>

      <section className="home-section">
        <div className="home-section-heading">
          <span>Noticias</span>
          <h2>Ideas para evolucionar la gestion empresarial</h2>
        </div>
        <Row className="g-3">
          {news.map((item) => (
            <Col md={6} key={item.title}>
              <article className="news-card">
                <span>{item.date}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            </Col>
          ))}
        </Row>
      </section>

      <section className="home-contact">
        <Row className="align-items-center g-4">
          <Col lg={8}>
            <span>Contacto</span>
            <h2>Conecta esta interfaz con tu backend y empieza a construir los flujos reales.</h2>
            <p>La estructura ya esta lista para formularios, servicios API y panel administrativo.</p>
          </Col>
          <Col lg={4} className="text-lg-end">
            <Button as={Link} to="/contacto" size="lg" variant="light">
              <FiMail aria-hidden="true" /> Solicitar informacion
            </Button>
          </Col>
        </Row>
      </section>
    </div>
  )
}
