import { useState } from 'react'
import { useApi } from '../../hooks/useApi.js'
import { getRooms, createRoom, updateRoom, deleteRoom } from '../../services/roomService.js'
import DataTable from '../../components/Tables/DataTable.jsx'
import StatusPill from '../../components/Forms/StatusPill.jsx'
import Button from '../../components/Buttons/Button.jsx'
import Modal from '../../components/Modal/Modal.jsx'
import Loader from '../../components/Loader/Loader.jsx'
import { formatCurrency } from '../../utils/formatters.js'
import { ROOM_STATUS, ROOM_TYPES } from '../../utils/constants.js'

const empty = { number: '', type: 'Single', rate: '', status: 'Available' }

export default function Rooms() {
  const { data: rooms, loading, reload } = useApi(getRooms, [])
  const [search, setSearch] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(empty)
  const [error, setError] = useState('')

  if (loading) return <Loader label="Loading rooms…" />

  const filtered = (rooms || []).filter((r) =>
    r.number.toLowerCase().includes(search.toLowerCase())
  )

  function openCreate() {
    setEditing(null)
    setForm(empty)
    setError('')
    setModalOpen(true)
  }

  function openEdit(room) {
    setEditing(room)
    setForm(room)
    setError('')
    setModalOpen(true)
  }

  async function handleSave(e) {
    e.preventDefault()
    setError('')
    try {
      const payload = { ...form, rate: Number(form.rate) }
      if (editing) await updateRoom(editing.id, payload)
      else await createRoom(payload)
      setModalOpen(false)
      reload()
    } catch (err) {
      setError(err.message || 'Failed to save room')
    }
  }

  async function handleDelete(id) {
    if (!confirm('Remove this room?')) return
    try {
      await deleteRoom(id)
      reload()
    } catch (err) {
      alert(err.message || 'Failed to delete room')
    }
  }

  const columns = [
    { key: 'number', label: 'Room No.' },
    { key: 'type',   label: 'Type' },
    { key: 'rate',   label: 'Rate / Night', render: (r) => formatCurrency(r.rate) },
    { key: 'status', label: 'Status', render: (r) => <StatusPill status={r.status} /> },
    {
      key: 'actions', label: 'Actions',
      render: (r) => (
        <div className="btn-row">
          <Button variant="outline" size="sm" onClick={() => openEdit(r)}>Edit</Button>
          <Button variant="danger"  size="sm" onClick={() => handleDelete(r.id)}>Delete</Button>
        </div>
      ),
    },
  ]

  return (
    <>
      <div className="page-head" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <span className="eyebrow">Inventory</span>
          <h2 style={{ fontSize: 26 }}>Rooms</h2>
          <p>Add rooms, set rates, and track availability.</p>
        </div>
        <Button onClick={openCreate}>+ Add Room</Button>
      </div>

      <div className="panel">
        <input
          className="search-bar"
          placeholder="Search by room number…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid var(--line)', width: '100%' }}
        />
        <DataTable columns={columns} rows={filtered} emptyMessage="No rooms found." />
      </div>

      {modalOpen && (
        <Modal title={editing ? 'Edit Room' : 'Add Room'} onClose={() => setModalOpen(false)}>
          <form onSubmit={handleSave}>
            {error && (
              <p style={{ color: 'red', marginBottom: 12, fontSize: 13 }}>{error}</p>
            )}
            <div className="field">
              <label>Room Number</label>
              <input required value={form.number} onChange={(e) => setForm({ ...form, number: e.target.value })} />
            </div>
            <div className="field">
              <label>Type</label>
              <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                {ROOM_TYPES.map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div className="field">
              <label>Rate / Night</label>
              <input required type="number" value={form.rate} onChange={(e) => setForm({ ...form, rate: e.target.value })} />
            </div>
            <div className="field">
              <label>Status</label>
              <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                {ROOM_STATUS.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div className="btn-row">
              <Button type="submit" variant="primary">Save Room</Button>
              <Button variant="outline" type="button" onClick={() => setModalOpen(false)}>Cancel</Button>
            </div>
          </form>
        </Modal>
      )}
    </>
  )
}