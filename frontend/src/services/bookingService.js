import { db, apiFetch } from './api.js'

export const getBookings  = ()       => db.list('bookings')
export const getBooking   = (id)     => db.get('bookings', id)
export const createBooking = (data)  => db.create('bookings', data)
export const updateBooking = (id, data) => db.update('bookings', id, data)
export const deleteBooking = (id)    => db.remove('bookings', id)

// These now call the dedicated backend endpoints instead of updating two tables manually
export const checkInBooking  = (id) => apiFetch(`/bookings/${id}/checkin/`,  { method: 'POST' })
export const checkOutBooking = (id) => apiFetch(`/bookings/${id}/checkout/`, { method: 'POST' })