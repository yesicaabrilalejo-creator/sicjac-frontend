import { FiDownloadCloud, FiFileText, FiShield } from 'react-icons/fi'
import { ProfessionalPage } from '../../components'
import { useDocumentTitle } from '../../hooks'

export function Descargas() {
  useDocumentTitle('Descargas')

  return (
    <ProfessionalPage
      eyebrow="Descargas"
      title="Recursos digitales para usuarios, clientes y equipos comerciales."
      description="Seccion preparada para manuales, fichas tecnicas, catalogos, formatos empresariales y documentos de soporte descargables."
      primaryAction={{ label: 'Contactar soporte', to: '/contacto' }}
      secondaryAction={{ label: 'Ver productos', to: '/productos' }}
      stats={[
        { value: 'PDF', label: 'Documentos futuros' },
        { value: 'UX', label: 'Acceso ordenado' },
        { value: 'Safe', label: 'Control de recursos' },
      ]}
      sections={[
        {
          icon: FiFileText,
          title: 'Documentacion',
          description: 'Espacio para manuales, guias, fichas y material institucional organizado.',
        },
        {
          icon: FiDownloadCloud,
          title: 'Recursos descargables',
          description: 'Preparado para enlaces, categorias, versiones y archivos publicados.',
        },
        {
          icon: FiShield,
          title: 'Acceso confiable',
          description: 'Base para manejar recursos publicos y documentos protegidos por autenticacion.',
        },
      ]}
      highlights={[
        'Contenido no vacio y listo para ampliarse',
        'Estructura adecuada para documentos reales',
        'Diseno responsive para consulta rapida',
        'Preparado para estados de carga y descarga futura',
      ]}
    />
  )
}
