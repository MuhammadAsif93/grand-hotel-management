export default function StatCard({ label, value, tag }) {
  return (
    <div className="stat-card">
      {tag && <span className="tag">{tag}</span>}
      <div className="label">{label}</div>
      <div className="value">{value}</div>
    </div>
  )
}
