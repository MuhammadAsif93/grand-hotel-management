import { apiFetch } from './api.js'

export async function getSummary() {
  return apiFetch('/reports/summary/')
}

export async function getRoomReport() {
  return apiFetch('/reports/rooms/')
}

export async function getBookingReport(status = null) {
  const query = status ? `?status=${status}` : ''
  return apiFetch(`/reports/bookings/${query}`)
}

export async function getRevenueReport() {
  return apiFetch('/reports/revenue/')
}