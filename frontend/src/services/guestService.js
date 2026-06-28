import { db } from './api.js'

export const getGuests = () => db.list('guests')
export const getGuest = (id) => db.get('guests', id)
export const createGuest = (data) => db.create('guests', data)
export const updateGuest = (id, data) => db.update('guests', id, data)
export const deleteGuest = (id) => db.remove('guests', id)
