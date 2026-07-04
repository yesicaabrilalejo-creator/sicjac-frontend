import { FiBarChart2, FiBox, FiShoppingCart } from 'react-icons/fi'
import { ProfessionalPage } from '../../components'
import { useDocumentTitle } from '../../hooks'

export function Productos() {
  useDocumentTitle('Productos')

  return (
    <ProfessionalPage
      eyebrow="Productos"
      title="Modulos ERP para controlar ventas, inventario y reportes operativos."
      description="Una propuesta de productos digitales orientada a centralizar informacion, reducir tareas manuales y mejorar la visibilidad de cada area del negocio."
      primaryAction={{ label: 'Solicitar informacion', to: '/contacto' }}
      secondaryAction={{ label: 'Ver clientes', to: '/clientes' }}
      stats={[
        { value: '3+', label: 'Lineas funcionales' },
        { value: '100%', label: 'Responsive' },
        { value: 'API', label: 'Listo para integrarse' },
      ]}
      sections={[
        {
          icon: FiShoppingCart,
          title: 'Gestion comercial',
          description: 'Base para cotizaciones, ventas, pedidos, seguimiento comercial y relacion con clientes.',
        },
        {
          icon: FiBox,
          title: 'Control de inventario',
          description: 'Preparado para productos, stock, movimientos, almacenes y disponibilidad operativa.',
        },
        {
          icon: FiBarChart2,
          title: 'Analitica y reportes',
          description: 'Estructura visual para indicadores, tendencias, tableros y decisiones basadas en datos.',
        },
      ]}
      highlights={[
        'Componentes preparados para crecer por modulo',
        'Rutas independientes para catalogo y detalle futuro',
        'Integracion prevista con servicios mediante Axios',
        'Interfaz clara para usuarios administrativos y comerciales',
      ]}
    />
  )
}