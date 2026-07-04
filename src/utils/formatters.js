import { format } from 'date-fns'
import { es } from 'date-fns/locale'

export const formatDate = (date, pattern = 'dd MMM yyyy') =>
  format(new Date(date), pattern, { locale: es })

export const formatCurrency = (value, currency = 'BOB') =>
  new Intl.NumberFormat('es-BO', {
    style: 'currency',
    currency,
  }).format(value)
