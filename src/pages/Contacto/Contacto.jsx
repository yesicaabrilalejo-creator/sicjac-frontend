import { Button, Card, Col, Form, Row } from 'react-bootstrap'
import { motion } from 'framer-motion'
import { FiClock, FiMail, FiMapPin, FiPhone, FiSend } from 'react-icons/fi'
import { useDocumentTitle } from '../../hooks'

export function Contacto() {
  useDocumentTitle('Contacto')

  return (
    <div className="contact-page">
      <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.4 }}>
        <span className="professional-eyebrow">Contacto</span>
        <h1>Conversemos sobre la implementacion de tu plataforma empresarial.</h1>
        <p>Completa el formulario o utiliza los canales directos para solicitar informacion comercial, soporte o una demostracion.</p>
      </motion.div>

      <Row className="g-4">
        <Col lg={7}>
          <Card className="contact-card">
            <Card.Body>
              <Form>
                <Row className="g-3">
                  <Col md={6}>
                    <Form.Group controlId="contactName">
                      <Form.Label>Nombre</Form.Label>
                      <Form.Control placeholder="Nombre completo" />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group controlId="contactCompany">
                      <Form.Label>Empresa</Form.Label>
                      <Form.Control placeholder="Nombre de la empresa" />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group controlId="contactEmail">
                      <Form.Label>Correo</Form.Label>
                      <Form.Control type="email" placeholder="correo@empresa.com" />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group controlId="contactPhone">
                      <Form.Label>Telefono</Form.Label>
                      <Form.Control placeholder="+591 70000000" />
                    </Form.Group>
                  </Col>
                  <Col xs={12}>
                    <Form.Group controlId="contactMessage">
                      <Form.Label>Mensaje</Form.Label>
                      <Form.Control as="textarea" rows={5} placeholder="Cuentanos que modulo o servicio necesitas." />
                    </Form.Group>
                  </Col>
                </Row>
                <Button className="mt-4" type="button">
                  <FiSend aria-hidden="true" /> Enviar solicitud
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={5}>
          <div className="contact-info-list">
            <div><FiMapPin /><span>Santa Cruz de la Sierra, Bolivia</span></div>
            <div><FiPhone /><span>+591 70000000</span></div>
            <div><FiMail /><span>contacto@sicjac.com</span></div>
            <div><FiClock /><span>Lunes a viernes, 08:30 a 18:00</span></div>
          </div>
          <div className="contact-map">Mapa comercial referencial</div>
        </Col>
      </Row>
    </div>
  )
}