export function LoadingState({ message = 'Cargando contenido...' }) {
  return (
    <div className="content-panel" role="status" aria-live="polite">
      {message}
    </div>
  )
}
