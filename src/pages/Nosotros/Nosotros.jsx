import { FiAward, FiCompass, FiTarget } from 'react-icons/fi'
import { ProfessionalPage } from '../../components'
import { useDocumentTitle } from '../../hooks'

export function Nosotros() {
  useDocumentTitle('Nosotros')

  return (
    <ProfessionalPage
      eyebrow="Nosotros"
      title="Construimos bases digitales para empresas que necesitan control y crecimiento."
      description="SICJAC Frontend presenta una estructura preparada para sistemas empresariales modernos, con enfoque en gestion, claridad operativa y escalabilidad tecnica."
      primaryAction={{ label: 'Conocer productos', to: '/productos' }}
      secondaryAction={{ label: 'Contactar equipo', to: '/contacto' }}
      stats={[
        { value: 'ERP', label: 'Enfoque empresarial' },
        { value: '360', label: 'Vision operativa' },
        { value: '24/7', label: 'Base preparada para soporte' },
      ]}
      sections={[
        {
          icon: FiCompass,
          title: 'Proposito',
          description: 'Ordenar procesos comerciales, administrativos y operativos desde interfaces simples y confiables.',
        },
        {
          icon: FiTarget,
          title: 'Vision',
          description: 'Impulsar plataformas empresariales capaces de crecer junto con nuevas areas, usuarios y datos.',
        },
        {
          icon: FiAward,
          title: 'Criterio tecnico',
          description: 'Arquitectura modular, rutas claras, componentes reutilizables y experiencia responsive.',
        },
      ]}
      highlights={[
        'Diseno propio inspirado en necesidades empresariales reales',
        'Preparado para integracion con backend y autenticacion',
        'Estructura compatible con desarrollo progresivo en IntelliJ IDEA',
        'Base visual consistente para continuar las siguientes entregas',
      ]}
    />
  )
}