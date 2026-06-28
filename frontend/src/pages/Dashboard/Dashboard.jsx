import { useApi } from '../../hooks/useApi.js'
import { getSummary } from '../../services/reportService.js'
import { getBookings } from '../../services/bookingService.js'
import StatCard from '../../components/Cards/StatCard.jsx'
import DataTable from '../../components/Tables/DataTable.jsx'
import StatusPill from '../../components/Forms/StatusPill.jsx'
import Loader from '../../components/Loader/Loader.jsx'
import { formatDate } from '../../utils/formatters.js'

export default function Dashboard() {
  const { data: summary, loading: l1 } = useApi(getSummary, [])
  const { data: bookings, loading: l2 } = useApi(getBookings, [])
  if (l1 || l2) return <Loader label="Loading dashboard…" />
  const recent = (bookings || []).slice(0, 4).map((b) => ({
    ...b,
    guestName:  b.guest_detail?.name   || b.guestName  || '—',
    roomNumber: b.room_detail?.number  || b.roomNumber || '—',
    bookingCode: b.booking_code        || b.bookingCode,
    checkIn:    b.check_in             || b.checkIn,
    checkOut:   b.check_out            || b.checkOut,
  }))

  const columns = [
    { key: 'bookingCode', label: 'Booking ID' },
    { key: 'guestName',   label: 'Guest Name' },
    { key: 'roomNumber',  label: 'Room No.' },
    { key: 'checkIn',     label: 'Check-In',  render: (r) => formatDate(r.checkIn)  },
    { key: 'checkOut',    label: 'Check-Out', render: (r) => formatDate(r.checkOut) },
    { key: 'status',      label: 'Status',    render: (r) => <StatusPill status={r.status} /> },
  ]

  return (
    <>
      <div className="page-head">
        <span className="eyebrow">Front desk overview</span>
        <h2 style={{ fontSize: 26 }}>Today at a glance</h2>
      </div>

      <div className="stat-grid">
        <StatCard label="Total Rooms"        value={summary?.totalRooms      ?? '—'} />
        <StatCard label="Booked / Occupied"  value={summary?.occupiedRooms   ?? '—'} tag="live" />
        <StatCard label="Available Rooms"    value={summary?.availableRooms  ?? '—'} />
        <StatCard label="Total Guests"       value={summary?.totalGuests     ?? '—'} />
      </div>

      <div className="panel">
        <div className="panel-head">
          <h3>Recent Bookings</h3>
        </div>
        <DataTable columns={columns} rows={recent} emptyMessage="No bookings yet." />
      </div>
    </>
  )
}