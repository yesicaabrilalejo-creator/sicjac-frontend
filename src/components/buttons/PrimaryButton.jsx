import Button from 'react-bootstrap/Button'

export function PrimaryButton({ children, ...props }) {
  return (
    <Button variant="primary" {...props}>
      {children}
    </Button>
  )
}
