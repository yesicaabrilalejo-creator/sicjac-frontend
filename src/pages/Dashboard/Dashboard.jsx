import { Badge, Col, ProgressBar, Row, Table } from 'react-bootstrap'
import { motion } from 'framer-motion'
import {
  FiActivity,
  FiAlertCircle,
  FiBarChart2,
  FiBox,
  FiDatabase,
  FiDollarSign,
  FiPackage,
  FiShoppingCart,
  FiUsers,
} from 'react-icons/fi'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { StatCard } from '../../components'
import { useDocumentTitle } from '../../hooks'

const stats = [
  { label: 'Ingresos del mes', value: 'Bs 84.2k', icon: FiDollarSign, trend: '+18%' },
  { label: 'Pedidos activos', value: '76', icon: FiShoppingCart, trend: '+9%' },
  { label: 'Clientes registrados', value: '1.248', icon: FiUsers, trend: '+24' },
  { label: 'Productos en stock', value: '342', icon: FiBox, trend: '96%' },
]

const salesByMonth = [
  { month: 'Ene', ventas: 42000, compras: 26000 },
  { month: 'Feb', ventas: 51000, compras: 31000 },
  { month: 'Mar', ventas: 47000, compras: 29000 },
  { month: 'Abr', ventas: 63000, compras: 37000 },
  { month: 'May', ventas: 74000, compras: 42000 },
  { month: 'Jun', ventas: 84200, compras: 46500 },
]

const moduleUsage = [
  { name: 'Ventas', value: 38 },
  { name: 'Inventario', value: 26 },
  { name: 'Clientes', value: 21 },
  { name: 'Reportes', value: 15 },
]

const stockAlerts = [
  { product: 'Licencia ERP Comercial', category: 'Software', stock: 12, status: 'Disponible' },
  { product: 'Modulo Inventario Pro', category: 'Software', stock: 5, status: 'Bajo' },
  { product: 'Soporte Premium', category: 'Servicio', stock: 18, status: 'Disponible' },
  { product: 'Integracion API', category: 'Servicio', stock: 3, status: 'Critico' },
]

const recentOrders = [
  { id: 'PED-1045', client: 'Comercial Norte', amount: 'Bs 12.500', status: 'Confirmado' },
  { id: 'PED-1046', client: 'Distribuidora Central', amount: 'Bs 8.900', status: 'Revision' },
  { id: 'PED-1047', client: 'Servicios Integrales', amount: 'Bs 15.200', status: 'Facturado' },
  { id: 'PED-1048', client: 'Grupo Empresarial Sur', amount: 'Bs 6.450', status: 'Pendiente' },
]

const moduleProgress = [
  { name: 'Ventas', status: 'Operativo', progress: 86 },
  { name: 'Inventario', status: 'Sincronizado', progress: 78 },
  { name: 'Clientes', status: 'Activo', progress: 91 },
  { name: 'Reportes', status: 'En mejora', progress: 68 },
]

const COLORS = ['#1d4ed8', '#1f9d55', '#f59e0b', '#64748b']

function statusVariant(status) {
  const variants = {
    Confirmado: 'success',
    Revision: 'warning',
    Facturado: 'primary',
    Pendiente: 'secondary',
    Disponible: 'success',
    Bajo: 'warning',
    Critico: 'danger',
  }

  return variants[status] || 'secondary'
}

export function Dashboard() {
  useDocumentTitle('Dashboard')

  return (
    <div className="dashboard-page admin-dashboard-page">
      <motion.header initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.35 }}>
        <div>
          <span className="professional-eyebrow">Dashboard administrativo</span>
          <h1>Centro de control para ventas, inventario, clientes y reportes.</h1>
          <p>Datos mock preparados para reemplazarse por endpoints reales usando Axios y servicios API.</p>
        </div>
        <div className="dashboard-api-state">
          <FiDatabase aria-hidden="true" />
          <span>API ready</span>
        </div>
      </motion.header>

      <Row className="g-3">
        {stats.map((stat) => (
          <Col md={6} xl={3} key={stat.label}>
            <StatCard label={stat.label} value={stat.value} icon={stat.icon} trend={stat.trend} />
          </Col>
        ))}
      </Row>

      <Row className="g-4">
        <Col xl={8}>
          <section className="dashboard-panel chart-panel">
            <div className="dashboard-panel-title">
              <FiBarChart2 /> Ventas y compras mensuales
            </div>
            <ResponsiveContainer width="100%" height={320}>
              <AreaChart data={salesByMonth}>
                <defs>
                  <linearGradient id="ventasGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1d4ed8" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#1d4ed8" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => `Bs ${value.toLocaleString('es-BO')}`} />
                <Legend />
                <Area type="monotone" dataKey="ventas" stroke="#1d4ed8" fill="url(#ventasGradient)" strokeWidth={3} />
                <Area type="monotone" dataKey="compras" stroke="#1f9d55" fill="#1f9d5530" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </section>
        </Col>

        <Col xl={4}>
          <section className="dashboard-panel chart-panel">
            <div className="dashboard-panel-title">
              <FiActivity /> Uso por modulo
            </div>
            <ResponsiveContainer width="100%" height={320}>
              <PieChart>
                <Pie data={moduleUsage} dataKey="value" nameKey="name" innerRadius={72} outerRadius={112} paddingAngle={4}>
                  {moduleUsage.map((entry, index) => (
                    <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value}%`} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </section>
        </Col>
      </Row>

      <Row className="g-4">
        <Col xl={7}>
          <section className="dashboard-panel">
            <div className="dashboard-panel-title">
              <FiShoppingCart /> Pedidos recientes
            </div>
            <Table responsive hover className="mb-0 align-middle admin-table">
              <thead>
                <tr>
                  <th>Codigo</th>
                  <th>Cliente</th>
                  <th>Monto</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id}>
                    <td className="fw-semibold">{order.id}</td>
                    <td>{order.client}</td>
                    <td>{order.amount}</td>
                    <td>
                      <Badge bg={statusVariant(order.status)}>{order.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </section>
        </Col>

        <Col xl={5}>
          <section className="dashboard-panel">
            <div className="dashboard-panel-title">
              <FiPackage /> Alertas de inventario
            </div>
            <Table responsive hover className="mb-0 align-middle admin-table">
              <thead>
                <tr>
                  <th>Producto</th>
                  <th>Stock</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {stockAlerts.map((item) => (
                  <tr key={item.product}>
                    <td>
                      <strong>{item.product}</strong>
                      <span className="d-block text-muted small">{item.category}</span>
                    </td>
                    <td>{item.stock}</td>
                    <td>
                      <Badge bg={statusVariant(item.status)}>{item.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </section>
        </Col>
      </Row>

      <Row className="g-4">
        <Col lg={7}>
          <section className="dashboard-panel">
            <div className="dashboard-panel-title">
              <FiBarChart2 /> Rendimiento por modulo
            </div>
            <div className="module-progress-list">
              {moduleProgress.map((module) => (
                <div key={module.name}>
                  <div>
                    <strong>{module.name}</strong>
                    <Badge bg="success">{module.status}</Badge>
                  </div>
                  <ProgressBar now={module.progress} label={`${module.progress}%`} />
                </div>
              ))}
            </div>
          </section>
        </Col>
        <Col lg={5}>
          <section className="dashboard-panel chart-panel">
            <div className="dashboard-panel-title">
              <FiAlertCircle /> Operacion semanal
            </div>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={salesByMonth.slice(-4)}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="ventas" fill="#1d4ed8" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </section>
        </Col>
      </Row>
    </div>
  )
}
