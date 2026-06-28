# Hotel Management System — Django Backend

## Tech Stack
- Python 3 + Django 4.2
- Django REST Framework
- JWT Authentication (SimpleJWT)
- SQLite (dev) — swap to PostgreSQL for production
- CORS enabled for frontend at localhost:5173

## Quick Start

```bash
# 1. Install dependencies
pip install -r requirements.txt

# 2. Run migrations
python manage.py migrate

# 3. Seed demo data
python seed_data.py

# 4. Start the server
python manage.py runserver
```

Default admin: **admin / admin123**

---

## API Endpoints

### Auth
| Method | URL | Description |
|--------|-----|-------------|
| POST | `/api/auth/login/` | Login → returns access + refresh tokens |
| POST | `/api/auth/token/refresh/` | Refresh access token |
| GET  | `/api/auth/me/` | Logged-in user info |
| GET/POST | `/api/auth/users/` | List / create staff users |
| GET/PUT/DELETE | `/api/auth/users/<id>/` | User detail |

### Rooms
| Method | URL | Description |
|--------|-----|-------------|
| GET/POST | `/api/rooms/` | List all rooms / Create room |
| GET/PUT/PATCH/DELETE | `/api/rooms/<id>/` | Room detail |
| **Query params** | `?status=Available` | Filter by status |
| | `?type=Suite` | Filter by type |

### Guests
| Method | URL | Description |
|--------|-----|-------------|
| GET/POST | `/api/guests/` | List / Create guest |
| GET/PUT/PATCH/DELETE | `/api/guests/<id>/` | Guest detail |
| **Query params** | `?search=rahul` | Search by name/phone/CNIC |

### Bookings
| Method | URL | Description |
|--------|-----|-------------|
| GET/POST | `/api/bookings/` | List / Create booking |
| GET/PUT/PATCH/DELETE | `/api/bookings/<id>/` | Booking detail |
| POST | `/api/bookings/<id>/checkin/` | Check in guest |
| POST | `/api/bookings/<id>/checkout/` | Check out guest |
| **Query params** | `?status=CheckedIn` | Filter by status |

### Billing
| Method | URL | Description |
|--------|-----|-------------|
| GET/POST | `/api/billing/` | List / Create bill |
| GET/PUT/PATCH/DELETE | `/api/billing/<id>/` | Bill detail |
| POST | `/api/billing/<id>/pay/` | Mark bill as paid |
| **Query params** | `?status=Pending` | Filter by status |

### Reports
| Method | URL | Description |
|--------|-----|-------------|
| GET | `/api/reports/summary/` | Dashboard stats |
| GET | `/api/reports/rooms/` | Room status breakdown |
| GET | `/api/reports/bookings/` | Booking report |
| GET | `/api/reports/revenue/` | Revenue report |

---

## Authentication

All endpoints require JWT token in header:
```
Authorization: Bearer <access_token>
```

### Login example
```js
const res = await fetch('http://localhost:8000/api/auth/login/', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ username: 'admin', password: 'admin123' })
})
const { access, refresh, user } = await res.json()
```

---

## Connect to Frontend

In your frontend `.env` file:
```
VITE_API_URL=http://localhost:8000/api
```

The frontend `src/services/api.js` already reads this variable. Switch from localStorage mock to real API calls by replacing the `db.*` helpers with real `fetch()` calls.

---

## Room Status Flow
```
Available → Booked (on booking create)
Booked → Occupied (on check-in)
Occupied → Available (on check-out)
```

## Booking Status Flow
```
Booked → CheckedIn → CheckedOut
       → Cancelled
```
