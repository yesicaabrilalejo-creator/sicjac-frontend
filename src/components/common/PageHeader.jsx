export function PageHeader({ title, description }) {
  return (
    <header className="section-heading">
      <h1>{title}</h1>
      {description ? <p>{description}</p> : null}
    </header>
  )
}
