import { FiBriefcase, FiMessageSquare, FiUsers } from 'react-icons/fi'
import { ProfessionalPage } from '../../components'
import { useDocumentTitle } from '../../hooks'

export function Clientes() {
  useDocumentTitle('Clientes')

  return (
    <ProfessionalPage
      eyebrow="Clientes"
      title="Experiencias pensadas para empresas que necesitan informacion confiable."
      description="La plataforma esta preparada para atender equipos comerciales, administrativos, gerenciales y operativos con flujos claros y acceso rapido a datos relevantes."
      primaryAction={{ label: 'Contactar', to: '/contacto' }}
      secondaryAction={{ label: 'Ver noticias', to: '/noticias' }}
      stats={[
        { value: 'B2B', label: 'Orientacion empresarial' },
        { value: '4', label: 'Rubros objetivo' },
        { value: '360', label: 'Seguimiento integral' },
      ]}
      sections={[
        {
          icon: FiBriefcase,
          title: 'Empresas comerciales',
          description: 'Soporte para ventas, pedidos, cartera de clientes y gestion de oportunidades.',
        },
        {
          icon: FiUsers,
          title: 'Equipos administrativos',
          description: 'Base para ordenar tareas internas, documentos, responsables y trazabilidad.',
        },
        {
          icon: FiMessageSquare,
          title: 'Atencion y seguimiento',
          description: 'Preparado para historiales, contacto recurrente y respuestas oportunas.',
        },
      ]}
      highlights={[
        'Informacion organizada para toma de decisiones',
        'Interfaz amigable para usuarios recurrentes',
        'Secciones listas para conectar datos reales',
        'Diseno responsive para trabajo de escritorio y movil',
      ]}
    />
  )
}