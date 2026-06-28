import { useApi } from '../../hooks/useApi.js'
import { getBills, markBillPaid } from '../../services/billingService.js'
import DataTable from '../../components/Tables/DataTable.jsx'
import StatusPill from '../../components/Forms/StatusPill.jsx'
import Button from '../../components/Buttons/Button.jsx'
import Loader from '../../components/Loader/Loader.jsx'
import { formatCurrency } from '../../utils/formatters.js'

export default function Billing() {
  const { data: bills, loading, reload } = useApi(getBills, [])

  if (loading) return <Loader label="Loading invoices…" />

  // Backend billing mein booking_detail nested hota hai
  const rows = (bills || []).map((bill) => ({
    ...bill,
    bookingCode: bill.booking_detail?.booking_code || bill.booking_detail?.bookingCode || '—',
    guestName:   bill.booking_detail?.guest_detail?.name   || '—',
    roomNumber:  bill.booking_detail?.room_detail?.number  || '—',
  }))

  async function handleMarkPaid(id) {
    await markBillPaid(id)
    reload()
  }

  const totalPending = (bills || [])
    .filter((r) => r.status === 'Pending')
    .reduce((s, r) => s + Number(r.amount), 0)

  const columns = [
    { key: 'bookingCode', label: 'Booking ID' },
    { key: 'guestName',   label: 'Guest Name' },
    { key: 'roomNumber',  label: 'Room No.' },
    { key: 'amount',      label: 'Amount', render: (r) => formatCurrency(r.amount) },
    { key: 'status',      label: 'Status', render: (r) => <StatusPill status={r.status} /> },
    {
      key: 'actions', label: 'Actions',
      render: (r) => r.status === 'Pending'
        ? <Button variant="gold" size="sm" onClick={() => handleMarkPaid(r.id)}>Mark Paid</Button>
        : <span style={{ fontSize: 12, color: 'rgba(21,48,31,0.5)' }}>Settled</span>,
    },
  ]

  return (
    <>
      <div className="page-head">
        <span className="eyebrow">Invoices</span>
        <h2 style={{ fontSize: 26 }}>Billing</h2>
        <p>Generated automatically at check-out — {formatCurrency(totalPending)} pending collection.</p>
      </div>
      <div className="panel">
        <DataTable columns={columns} rows={rows} emptyMessage="No bills generated yet." />
      </div>
    </>
  )
}