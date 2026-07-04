export function InfoCard({ title, description }) {
  return (
    <article className="content-panel h-100">
      <h2 className="h5 mb-2">{title}</h2>
      <p className="mb-0 text-muted">{description}</p>
    </article>
  )
}
