import { useState } from 'react'
import { useApi } from '../../hooks/useApi.js'
import { getGuests, createGuest, updateGuest, deleteGuest } from '../../services/guestService.js'
import DataTable from '../../components/Tables/DataTable.jsx'
import Button from '../../components/Buttons/Button.jsx'
import Modal from '../../components/Modal/Modal.jsx'
import Loader from '../../components/Loader/Loader.jsx'
import { validateForm, required, isEmail, isPhone } from '../../utils/validators.js'

const empty = { name: '', phone: '', email: '', cnic: '' }

export default function Guests() {
  const { data: guests, loading, reload } = useApi(getGuests, [])
  const [search, setSearch] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})

  if (loading) return <Loader label="Loading guests…" />

  const filtered = (guests || []).filter((g) =>
    g.name.toLowerCase().includes(search.toLowerCase()) || g.phone.includes(search)
  )

  function openCreate() {
    setEditing(null); setForm(empty); setErrors({}); setModalOpen(true)
  }
  function openEdit(g) {
    setEditing(g); setForm(g); setErrors({}); setModalOpen(true)
  }

  async function handleSave(e) {
    e.preventDefault()
    const validationErrors = validateForm(form, {
      name: [(v) => required(v) || 'Name is required'],
      phone: [(v) => required(v) || 'Phone is required', (v) => isPhone(v) || 'Enter a valid phone number'],
      email: [(v) => !v || isEmail(v) || 'Enter a valid email'],
    })
    if (Object.keys(validationErrors).length) return setErrors(validationErrors)

    if (editing) await updateGuest(editing.id, form)
    else await createGuest(form)
    setModalOpen(false)
    reload()
  }

  async function handleDelete(id) {
    if (!confirm('Remove this guest record?')) return
    await deleteGuest(id)
    reload()
  }

  const columns = [
    { key: 'name', label: 'Guest Name' },
    { key: 'phone', label: 'Phone' },
    { key: 'email', label: 'Email' },
    { key: 'cnic', label: 'CNIC' },
    {
      key: 'actions',
      label: 'Actions',
      render: (g) => (
        <div className="btn-row">
          <Button variant="outline" size="sm" onClick={() => openEdit(g)}>Edit</Button>
          <Button variant="danger" size="sm" onClick={() => handleDelete(g.id)}>Delete</Button>
        </div>
      ),
    },
  ]

  return (
    <>
      <div className="page-head" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <span className="eyebrow">Guest register</span>
          <h2 style={{ fontSize: 26 }}>Guests</h2>
          <p>Keep contact details on file for every guest who stays.</p>
        </div>
        <Button onClick={openCreate}>+ Add Guest</Button>
      </div>

      <div className="panel">
        <input
          className="search-bar"
          placeholder="Search by name or phone…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid var(--line)', width: '100%' }}
        />
        <DataTable columns={columns} rows={filtered} emptyMessage="No guests found." />
      </div>

      {modalOpen && (
        <Modal title={editing ? 'Edit Guest' : 'Add Guest'} onClose={() => setModalOpen(false)}>
          <form onSubmit={handleSave}>
            <div className="field">
              <label>Full Name</label>
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              {errors.name && <span style={{ color: '#b3502f', fontSize: 12 }}>{errors.name}</span>}
            </div>
            <div className="field">
              <label>Phone</label>
              <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              {errors.phone && <span style={{ color: '#b3502f', fontSize: 12 }}>{errors.phone}</span>}
            </div>
            <div className="field">
              <label>Email</label>
              <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              {errors.email && <span style={{ color: '#b3502f', fontSize: 12 }}>{errors.email}</span>}
            </div>
            <div className="field">
              <label>CNIC</label>
              <input value={form.cnic} onChange={(e) => setForm({ ...form, cnic: e.target.value })} />
            </div>
            <div className="btn-row">
              <Button variant="primary">Save Guest</Button>
              <Button variant="outline" type="button" onClick={() => setModalOpen(false)}>Cancel</Button>
            </div>
          </form>
        </Modal>
      )}
    </>
  )
}
