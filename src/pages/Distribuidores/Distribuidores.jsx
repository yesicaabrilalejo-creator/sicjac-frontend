import { FiMap, FiPackage, FiTruck } from 'react-icons/fi'
import { ProfessionalPage } from '../../components'
import { useDocumentTitle } from '../../hooks'

export function Distribuidores() {
  useDocumentTitle('Distribuidores')

  return (
    <ProfessionalPage
      eyebrow="Distribuidores"
      title="Gestion de cobertura, canales y aliados comerciales desde una base clara."
      description="Pagina preparada para mostrar zonas de atencion, distribuidores autorizados, procesos de venta indirecta y contacto comercial por region."
      primaryAction={{ label: 'Solicitar alianza', to: '/contacto' }}
      secondaryAction={{ label: 'Ver productos', to: '/productos' }}
      stats={[
        { value: 'Red', label: 'Canales comerciales' },
        { value: 'Geo', label: 'Cobertura por zona' },
        { value: 'CRM', label: 'Seguimiento futuro' },
      ]}
      sections={[
        {
          icon: FiMap,
          title: 'Cobertura regional',
          description: 'Estructura lista para listar zonas, sucursales, rutas y areas de atencion.',
        },
        {
          icon: FiTruck,
          title: 'Logistica comercial',
          description: 'Pensada para conectar pedidos, despacho, seguimiento y disponibilidad.',
        },
        {
          icon: FiPackage,
          title: 'Catalogo para aliados',
          description: 'Base visual para productos, condiciones comerciales y recursos para distribuidores.',
        },
      ]}
      highlights={[
        'Preparado para filtros por ciudad o zona',
        'Contenido profesional para red de aliados',
        'Compatible con mapas e integraciones futuras',
        'Experiencia clara en escritorio, tablet y movil',
      ]}
    />
  )
}