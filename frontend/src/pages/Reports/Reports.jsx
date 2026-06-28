import { useApi } from '../../hooks/useApi.js'
import { getSummary } from '../../services/reportService.js'
import { getRooms } from '../../services/roomService.js'
import StatCard from '../../components/Cards/StatCard.jsx'
import DataTable from '../../components/Tables/DataTable.jsx'
import StatusPill from '../../components/Forms/StatusPill.jsx'
import Button from '../../components/Buttons/Button.jsx'
import Loader from '../../components/Loader/Loader.jsx'
import { formatCurrency } from '../../utils/formatters.js'

function exportCSV(rows) {
  const header = Object.keys(rows[0] || {}).join(',')
  const body = rows.map((r) => Object.values(r).join(',')).join('\n')
  const blob = new Blob([header + '\n' + body], { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'rooms-report.csv'
  a.click()
  URL.revokeObjectURL(url)
}

export default function Reports() {
  const { data: summary, loading: l1 } = useApi(getSummary, [])
  const { data: rooms, loading: l2 } = useApi(getRooms, [])

  if (l1 || l2) return <Loader label="Crunching numbers…" />

  const columns = [
    { key: 'number', label: 'Room No.' },
    { key: 'type',   label: 'Type' },
    { key: 'rate',   label: 'Rate',   render: (r) => formatCurrency(r.rate) },
    { key: 'status', label: 'Status', render: (r) => <StatusPill status={r.status} /> },
  ]

  return (
    <>
      <div className="page-head" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <span className="eyebrow">Performance</span>
          <h2 style={{ fontSize: 26 }}>Reports</h2>
          <p>Occupancy and revenue snapshot.</p>
        </div>
        <Button variant="outline" onClick={() => exportCSV(rooms || [])}>Export Room List (CSV)</Button>
      </div>

      <div className="stat-grid">
        <StatCard label="Revenue Collected"  value={formatCurrency(summary?.revenue        ?? 0)} />
        <StatCard label="Pending Collection" value={formatCurrency(summary?.pendingRevenue ?? 0)} />
        <StatCard label="Total Bookings"     value={summary?.totalBookings  ?? '—'} />
        <StatCard label="Occupied Rooms"     value={summary?.occupiedRooms  ?? '—'} />
      </div>

      <div className="panel">
        <div className="panel-head"><h3>Room Status Breakdown</h3></div>
        <DataTable columns={columns} rows={rooms || []} />
      </div>
    </>
  )
}