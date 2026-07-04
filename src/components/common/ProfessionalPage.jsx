import { Button, Col, Row } from 'react-bootstrap'
import { motion } from 'framer-motion'
import { FiArrowRight, FiCheckCircle } from 'react-icons/fi'
import { Link } from 'react-router-dom'

const pageMotion = {
  hidden: { y: 22, opacity: 0 },
  visible: { y: 0, opacity: 1 },
}

export function ProfessionalPage({
  eyebrow,
  title,
  description,
  primaryAction,
  secondaryAction,
  stats = [],
  sections = [],
  highlights = [],
}) {
  return (
    <div className="professional-page">
      <motion.section
        className="professional-hero"
        initial="hidden"
        animate="visible"
        variants={pageMotion}
        transition={{ duration: 0.4 }}
      >
        <Row className="align-items-center g-4">
          <Col lg={7}>
            <span className="professional-eyebrow">{eyebrow}</span>
            <h1>{title}</h1>
            <p>{description}</p>
            <div className="professional-actions">
              {primaryAction ? (
                <Button as={Link} to={primaryAction.to}>
                  {primaryAction.label} <FiArrowRight aria-hidden="true" />
                </Button>
              ) : null}
              {secondaryAction ? (
                <Button as={Link} to={secondaryAction.to} variant="outline-primary">
                  {secondaryAction.label}
                </Button>
              ) : null}
            </div>
          </Col>
          <Col lg={5}>
            <div className="professional-summary">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </Col>
        </Row>
      </motion.section>

      {sections.length ? (
        <section className="professional-grid">
          {sections.map((section) => {
            const Icon = section.icon
            return (
              <motion.article
                className="professional-card"
                key={section.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                variants={pageMotion}
                transition={{ duration: 0.35 }}
              >
                {Icon ? <Icon aria-hidden="true" /> : null}
                <h2>{section.title}</h2>
                <p>{section.description}</p>
              </motion.article>
            )
          })}
        </section>
      ) : null}

      {highlights.length ? (
        <section className="professional-panel">
          <Row className="g-3">
            {highlights.map((highlight) => (
              <Col md={6} key={highlight}>
                <div className="professional-check">
                  <FiCheckCircle aria-hidden="true" />
                  <span>{highlight}</span>
                </div>
              </Col>
            ))}
          </Row>
        </section>
      ) : null}
    </div>
  )
}
