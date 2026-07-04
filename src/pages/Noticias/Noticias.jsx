import { FiCalendar, FiEdit3, FiTrendingUp } from 'react-icons/fi'
import { ProfessionalPage } from '../../components'
import { useDocumentTitle } from '../../hooks'

export function Noticias() {
  useDocumentTitle('Noticias')

  return (
    <ProfessionalPage
      eyebrow="Noticias"
      title="Actualidad, tendencias y mejoras para la gestion empresarial digital."
      description="Un espacio preparado para publicar comunicados, novedades de producto, consejos ERP y avances del sistema para usuarios y clientes."
      primaryAction={{ label: 'Hablar con nosotros', to: '/contacto' }}
      secondaryAction={{ label: 'Ver descargas', to: '/descargas' }}
      stats={[
        { value: 'Blog', label: 'Contenido editorial' },
        { value: 'ERP', label: 'Temas de gestion' },
        { value: 'News', label: 'Novedades futuras' },
      ]}
      sections={[
        {
          icon: FiTrendingUp,
          title: 'Transformacion digital',
          description: 'Ideas para mejorar procesos, reducir duplicidad y trabajar con informacion centralizada.',
        },
        {
          icon: FiEdit3,
          title: 'Novedades del sistema',
          description: 'Base para comunicar nuevas funciones, cambios de version y mejoras de experiencia.',
        },
        {
          icon: FiCalendar,
          title: 'Eventos y comunicados',
          description: 'Preparado para publicar fechas importantes, anuncios y contenido institucional.',
        },
      ]}
      highlights={[
        'Seccion lista para tarjetas de noticias reales',
        'Contenido profesional orientado a empresas',
        'Estructura compatible con datos desde API',
        'Diseno claro para lectura en cualquier dispositivo',
      ]}
    />
  )
}
