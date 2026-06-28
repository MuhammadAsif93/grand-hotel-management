export function formatCurrency(amount) {
  return `Rs ${Number(amount || 0).toLocaleString('en-PK')}`
}

export function formatDate(dateStr) {
  if (!dateStr) return '—'
  const d = new Date(dateStr)
  if (isNaN(d)) return dateStr
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
}

export function nightsBetween(checkIn, checkOut) {
  const a = new Date(checkIn), b = new Date(checkOut)
  const diff = Math.ceil((b - a) / (1000 * 60 * 60 * 24))
  return diff > 0 ? diff : 1
}
