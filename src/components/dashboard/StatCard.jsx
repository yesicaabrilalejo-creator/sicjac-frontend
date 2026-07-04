export function StatCard({ label, value, icon: Icon, trend }) {
  return (
    <article className="stat-card">
      <div className="stat-card-top">
        <span>{label}</span>
        {Icon ? <Icon aria-hidden="true" /> : null}
      </div>
      <strong>{value}</strong>
      {trend ? <small>{trend} vs periodo anterior</small> : null}
    </article>
  )
}
