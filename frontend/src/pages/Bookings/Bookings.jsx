import { useState } from 'react'
import { useApi } from '../../hooks/useApi.js'
import { getBookings, createBooking, deleteBooking } from '../../services/bookingService.js'
import { getGuests } from '../../services/guestService.js'
import { getRooms } from '../../services/roomService.js'
import DataTable from '../../components/Tables/DataTable.jsx'
import StatusPill from '../../components/Forms/StatusPill.jsx'
import Button from '../../components/Buttons/Button.jsx'
import Modal from '../../components/Modal/Modal.jsx'
import Loader from '../../components/Loader/Loader.jsx'
import { formatDate } from '../../utils/formatters.js'

export default function Bookings() {
  const { data: bookings, loading: l1, reload } = useApi(getBookings, [])
  const { data: guests, loading: l2 } = useApi(getGuests, [])
  const { data: rooms, loading: l3, reload: reloadRooms } = useApi(getRooms, [])
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState({ guestId: '', roomId: '', checkIn: '', checkOut: '' })

  if (l1 || l2 || l3) return <Loader label="Loading bookings…" />

  const availableRooms = (rooms || []).filter((r) => r.status === 'Available')

  // Backend snake_case fields handle karo
  const rows = (bookings || []).map((b) => ({
    ...b,
    bookingCode: b.booking_code  || b.bookingCode,
    guestName:   b.guest_detail?.name   || '—',
    roomNumber:  b.room_detail?.number  || '—',
    checkIn:     b.check_in     || b.checkIn,
    checkOut:    b.check_out    || b.checkOut,
  }))

  async function handleSave(e) {
    e.preventDefault()
    await createBooking({
      guest:     Number(form.guestId),
      room:      Number(form.roomId),
      check_in:  form.checkIn,
      check_out: form.checkOut,
      status:    'Booked',
    })
    setModalOpen(false)
    setForm({ guestId: '', roomId: '', checkIn: '', checkOut: '' })
    reload(); reloadRooms()
  }

  async function handleCancel(b) {
    if (!confirm('Cancel this booking?')) return
    await deleteBooking(b.id)
    reload(); reloadRooms()
  }

  const columns = [
    { key: 'bookingCode', label: 'Booking ID' },
    { key: 'guestName',   label: 'Guest Name' },
    { key: 'roomNumber',  label: 'Room No.' },
    { key: 'checkIn',     label: 'Check-In',  render: (r) => formatDate(r.checkIn)  },
    { key: 'checkOut',    label: 'Check-Out', render: (r) => formatDate(r.checkOut) },
    { key: 'status',      label: 'Status',    render: (r) => <StatusPill status={r.status} /> },
    {
      key: 'actions', label: 'Actions',
      render: (r) => r.status === 'Booked'
        ? <Button variant="danger" size="sm" onClick={() => handleCancel(r)}>Cancel</Button>
        : null,
    },
  ]

  return (
    <>
      <div className="page-head" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <span className="eyebrow">Reservations</span>
          <h2 style={{ fontSize: 26 }}>Bookings</h2>
          <p>Reserve a room ahead of arrival.</p>
        </div>
        <Button onClick={() => setModalOpen(true)}>+ New Booking</Button>
      </div>

      <div className="panel">
        <DataTable columns={columns} rows={rows} emptyMessage="No bookings yet." />
      </div>

      {modalOpen && (
        <Modal title="New Booking" onClose={() => setModalOpen(false)}>
          <form onSubmit={handleSave}>
            <div className="field">
              <label>Guest</label>
              <select required value={form.guestId} onChange={(e) => setForm({ ...form, guestId: e.target.value })}>
                <option value="">Select guest…</option>
                {(guests || []).map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
              </select>
            </div>
            <div className="field">
              <label>Room</label>
              <select required value={form.roomId} onChange={(e) => setForm({ ...form, roomId: e.target.value })}>
                <option value="">Select available room…</option>
                {availableRooms.map((r) => <option key={r.id} value={r.id}>{r.number} — {r.type}</option>)}
              </select>
            </div>
            <div className="form-grid">
              <div className="field">
                <label>Check-In</label>
                <input required type="date" value={form.checkIn} onChange={(e) => setForm({ ...form, checkIn: e.target.value })} />
              </div>
              <div className="field">
                <label>Check-Out</label>
                <input required type="date" value={form.checkOut} onChange={(e) => setForm({ ...form, checkOut: e.target.value })} />
              </div>
            </div>
            <div className="btn-row">
              <Button variant="primary" type="submit">Confirm Booking</Button>
              <Button variant="outline" type="button" onClick={() => setModalOpen(false)}>Cancel</Button>
            </div>
          </form>
        </Modal>
      )}
    </>
  )
}