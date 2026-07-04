import { AppProvider } from './context'
import { AppRoutes } from './routes'
import { ToastContainer } from 'react-toastify'

function App() {
  return (
    <AppProvider>
      <AppRoutes />
      <ToastContainer position="top-right" autoClose={3200} newestOnTop theme="colored" />
    </AppProvider>
  )
}

export default App
