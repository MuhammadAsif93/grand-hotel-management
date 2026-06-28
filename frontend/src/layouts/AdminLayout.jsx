import { Outlet, useLocation } from 'react-router-dom'
import Sidebar from '../components/Sidebar/Sidebar.jsx'
import Navbar from '../components/Navbar/Navbar.jsx'
import Footer from '../components/Footer/Footer.jsx'

const TITLES = {
  '/': 'Dashboard',
  '/rooms': 'Rooms',
  '/guests': 'Guests',
  '/bookings': 'Bookings',
  '/checkin': 'Check-In',
  '/checkout': 'Check-Out',
  '/billing': 'Billing',
  '/reports': 'Reports',
}

export default function AdminLayout() {
  const { pathname } = useLocation()
  const title = TITLES[pathname] || 'Hotel Management System'

  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-area">
        <Navbar title={title} />
        <div className="page-content">
          <Outlet />
        </div>
        <Footer />
      </div>
    </div>
  )
}
