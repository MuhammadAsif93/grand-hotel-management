export default function Loader({ label = 'Loading…' }) {
  return (
    <div className="loader-wrap" role="status" aria-live="polite">
      <div style={{ textAlign: 'center' }}>
        <div className="loader-key" />
        <p style={{ marginTop: 10, fontSize: 13, color: 'rgba(21,48,31,0.6)' }}>{label}</p>
      </div>
    </div>
  )
}
