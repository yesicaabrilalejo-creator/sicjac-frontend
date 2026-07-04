import Form from 'react-bootstrap/Form'

export function TextInput({ label, name, type = 'text', error, ...props }) {
  return (
    <Form.Group className="mb-3" controlId={name}>
      <Form.Label>{label}</Form.Label>
      <Form.Control name={name} type={type} isInvalid={Boolean(error)} {...props} />
      {error ? <Form.Control.Feedback type="invalid">{error}</Form.Control.Feedback> : null}
    </Form.Group>
  )
}
