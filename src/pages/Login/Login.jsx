import { useState } from 'react'
import { Alert, Button, Card, Col, Form, Row, Spinner } from 'react-bootstrap'
import { yupResolver } from '@hookform/resolvers/yup'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { FiLock, FiLogIn, FiMail, FiShield } from 'react-icons/fi'
import { useLocation, useNavigate } from 'react-router-dom'
import Swal from 'sweetalert2'
import { toast } from 'react-toastify'
import * as yup from 'yup'
import { useAppContext } from '../../context'
import { useDocumentTitle } from '../../hooks'
import { authService } from '../../services'

const loginSchema = yup.object({
  email: yup.string().email('Ingresa un correo valido.').required('El correo es obligatorio.'),
  password: yup
    .string()
    .min(6, 'La contrasena debe tener al menos 6 caracteres.')
    .required('La contrasena es obligatoria.'),
  remember: yup.boolean().default(false),
})

function getTokenFromResponse(response) {
  return (
    response?.data?.token ||
    response?.data?.accessToken ||
    response?.data?.jwt ||
    response?.data?.data?.token ||
    response?.data?.data?.accessToken ||
    null
  )
}

function getApiErrorMessage(error) {
  return (
    error?.response?.data?.message ||
    error?.response?.data?.error ||
    'No se pudo iniciar sesion. Verifica tus credenciales o que el backend este activo.'
  )
}

export function Login() {
  useDocumentTitle('Login')

  const [serverError, setServerError] = useState('')
  const { login } = useAppContext()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/dashboard'

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
      remember: false,
    },
  })

  const onSubmit = async (values) => {
    setServerError('')

    try {
      const response = await authService.login({
        email: values.email,
        password: values.password,
      })
      const token = getTokenFromResponse(response)

      if (!token) {
        throw new Error('La respuesta del servidor no contiene un token JWT.')
      }

      login(token, values.remember)

      await Swal.fire({
        icon: 'success',
        title: 'Sesion iniciada',
        text: 'Bienvenido al panel administrativo.',
        confirmButtonText: 'Continuar',
      })

      toast.success('Autenticacion correcta.')
      navigate(from, { replace: true })
    } catch (error) {
      const message = error.message || getApiErrorMessage(error)
      setServerError(message)
      toast.error(message)
      Swal.fire({
        icon: 'error',
        title: 'No se pudo iniciar sesion',
        text: message,
        confirmButtonText: 'Revisar',
      })
    }
  }

  return (
    <Row className="login-page align-items-center g-4">
      <Col lg={6}>
        <motion.div initial={{ x: -18, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.4 }}>
          <span className="professional-eyebrow">Acceso seguro</span>
          <h1>Ingresa al panel administrativo de SICJAC.</h1>
          <p>
            Autenticacion preparada con JWT, rutas privadas, validaciones profesionales y
            almacenamiento configurable con la opcion Recordarme.
          </p>
          <div className="login-feature">
            <FiShield /> Sesiones protegidas con Bearer Token
          </div>
          <div className="login-feature">
            <FiLock /> Validacion de credenciales antes de enviar
          </div>
        </motion.div>
      </Col>
      <Col lg={5} className="ms-lg-auto">
        <Card className="login-card">
          <Card.Body>
            <h2>Iniciar sesion</h2>
            {serverError ? <Alert variant="danger">{serverError}</Alert> : null}
            <Form noValidate onSubmit={handleSubmit(onSubmit)}>
              <Form.Group className="mb-3" controlId="loginEmail">
                <Form.Label>Correo electronico</Form.Label>
                <div className="input-with-icon">
                  <FiMail />
                  <Form.Control
                    type="email"
                    placeholder="usuario@sicjac.com"
                    isInvalid={Boolean(errors.email)}
                    {...register('email')}
                  />
                  <Form.Control.Feedback type="invalid">{errors.email?.message}</Form.Control.Feedback>
                </div>
              </Form.Group>

              <Form.Group className="mb-3" controlId="loginPassword">
                <Form.Label>Contrasena</Form.Label>
                <div className="input-with-icon">
                  <FiLock />
                  <Form.Control
                    type="password"
                    placeholder="********"
                    isInvalid={Boolean(errors.password)}
                    {...register('password')}
                  />
                  <Form.Control.Feedback type="invalid">{errors.password?.message}</Form.Control.Feedback>
                </div>
              </Form.Group>

              <Form.Check
                className="mb-4"
                type="checkbox"
                id="rememberSession"
                label="Recordarme en este equipo"
                {...register('remember')}
              />

              <Button type="submit" className="w-100" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Spinner animation="border" size="sm" /> Validando...
                  </>
                ) : (
                  <>
                    <FiLogIn /> Ingresar
                  </>
                )}
              </Button>
            </Form>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  )
}
