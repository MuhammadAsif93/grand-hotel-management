import { useApi } from '../../hooks/useApi.js'
import { getBookings, checkInBooking } from '../../services/bookingService.js'
import DataTable from '../../components/Tables/DataTable.jsx'
import Button from '../../components/Buttons/Button.jsx'
import Loader from '../../components/Loader/Loader.jsx'
import { formatDate } from '../../utils/formatters.js'

export default function CheckIn() {
  const { data: bookings, loading, reload } = useApi(getBookings, [])

  if (loading) return <Loader label="Loading arrivals…" />

  const pending = (bookings || [])
    .filter((b) => b.status === 'Booked')
    .map((b) => ({
      ...b,
      bookingCode: b.booking_code || b.bookingCode,
      guestName:   b.guest_detail?.name   || '—',
      roomNumber:  b.room_detail?.number  || '—',
      checkIn:     b.check_in  || b.checkIn,
    }))

  async function handleCheckIn(b) {
    await checkInBooking(b.id)
    reload()
  }

  const columns = [
    { key: 'bookingCode', label: 'Booking ID' },
    { key: 'guestName',   label: 'Guest Name' },
    { key: 'roomNumber',  label: 'Room No.' },
    { key: 'checkIn',     label: 'Expected Check-In', render: (r) => formatDate(r.checkIn) },
    {
      key: 'actions', label: 'Actions',
      render: (r) => <Button variant="gold" size="sm" onClick={() => handleCheckIn(r)}>Check In</Button>,
    },
  ]

  return (
    <>
      <div className="page-head">
        <span className="eyebrow">Arrivals</span>
        <h2 style={{ fontSize: 26 }}>Check-In Guest</h2>
        <p>Confirm arrival and move the booking to checked-in.</p>
      </div>
      <div className="panel">
        <DataTable columns={columns} rows={pending} emptyMessage="No guests waiting to check in." />
      </div>
    </>
  )
}