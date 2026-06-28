import { useApi } from '../../hooks/useApi.js'
import { getBookings, checkOutBooking } from '../../services/bookingService.js'
import DataTable from '../../components/Tables/DataTable.jsx'
import Button from '../../components/Buttons/Button.jsx'
import Loader from '../../components/Loader/Loader.jsx'
import { formatDate } from '../../utils/formatters.js'

export default function CheckOut() {
  const { data: bookings, loading, reload } = useApi(getBookings, [])

  if (loading) return <Loader label="Loading departures…" />

  const pending = (bookings || [])
    .filter((b) => b.status === 'CheckedIn')
    .map((b) => ({
      ...b,
      bookingCode: b.booking_code || b.bookingCode,
      guestName:   b.guest_detail?.name   || '—',
      roomNumber:  b.room_detail?.number  || '—',
      checkOut:    b.check_out || b.checkOut,
    }))

  async function handleCheckOut(b) {
    await checkOutBooking(b.id)
    reload()
  }

  const columns = [
    { key: 'bookingCode', label: 'Booking ID' },
    { key: 'guestName',   label: 'Guest Name' },
    { key: 'roomNumber',  label: 'Room No.' },
    { key: 'checkOut',    label: 'Expected Check-Out', render: (r) => formatDate(r.checkOut) },
    {
      key: 'actions', label: 'Actions',
      render: (r) => <Button variant="danger" size="sm" onClick={() => handleCheckOut(r)}>Check Out</Button>,
    },
  ]

  return (
    <>
      <div className="page-head">
        <span className="eyebrow">Departures</span>
        <h2 style={{ fontSize: 26 }}>Check-Out Guest</h2>
        <p>Process departure and free up the room.</p>
      </div>
      <div className="panel">
        <DataTable columns={columns} rows={pending} emptyMessage="No guests checking out today." />
      </div>
    </>
  )
}