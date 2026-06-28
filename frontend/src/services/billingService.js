import { db, apiFetch } from './api.js'

export const getBills    = ()           => db.list('bills')
export const createBill  = (data)       => db.create('bills', data)
export const updateBill  = (id, data)   => db.update('bills', id, data)
export const markBillPaid = (id, paymentMethod = 'Cash') =>
  apiFetch(`/billing/${id}/pay/`, {
    method: 'POST',
    body: JSON.stringify({ payment_method: paymentMethod }),
  })