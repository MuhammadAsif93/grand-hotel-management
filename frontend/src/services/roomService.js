import { db } from './api.js'

export const getRooms     = ()           => db.list('rooms')
export const getRoom      = (id)         => db.get('rooms', id)
export const createRoom   = (data)       => db.create('rooms', data)
export const updateRoom   = (id, data)   => db.update('rooms', id, data)
export const deleteRoom   = (id)         => db.remove('rooms', id)