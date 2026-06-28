export default function FormField({ label, error, children }) {
  return (
    <div className="field">
      <label>{label}</label>
      {children}
      {error && <span style={{ color: '#b3502f', fontSize: 12 }}>{error}</span>}
    </div>
  )
}
