import hotelLogo from '../assets/icons/hotel.png'
import roomsIcon from '../assets/icons/rooms.png'
import guestsIcon from '../assets/icons/guests.png'
import bookingsIcon from '../assets/icons/bookings.png'
import checkinIcon from '../assets/icons/checkin.png'
import checkoutIcon from '../assets/icons/checkout.png'
import billingIcon from '../assets/icons/billing.png'
import reportsIcon from '../assets/icons/reports.png'

export const ROOM_STATUS = ['Available', 'Occupied', 'Maintenance']
export const BOOKING_STATUS = ['Booked', 'CheckedIn', 'CheckedOut', 'Cancelled']
export const BILL_STATUS = ['Pending', 'Paid']
export const ROOM_TYPES = ['Single', 'Double', 'Deluxe', 'Suite']
export const NAV_LINKS = [
  { to: '/', label: 'Dashboard', icon: hotelLogo },
  { to: '/rooms', label: 'Rooms', icon: roomsIcon },
  { to: '/guests', label: 'Guests', icon: guestsIcon },
  { to: '/bookings', label: 'Bookings', icon: bookingsIcon },
  { to: '/checkin', label: 'Check-In', icon: checkinIcon },
  { to: '/checkout', label: 'Check-Out', icon: checkoutIcon },
  { to: '/billing', label: 'Billing', icon: billingIcon },
  { to: '/reports', label: 'Reports', icon: reportsIcon },
]