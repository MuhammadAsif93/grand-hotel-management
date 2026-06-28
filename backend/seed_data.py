"""
Run: python seed_data.py
Seeds the database with initial demo data matching the frontend mock data.
"""
import os
import django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from accounts.models import User
from rooms.models import Room
from guests.models import Guest
from bookings.models import Booking
from billing.models import Bill
from datetime import date

print("Seeding database...")

# Admin user
if not User.objects.filter(username='admin').exists():
    User.objects.create_superuser(
        username='admin', password='admin123',
        first_name='Front Desk', last_name='Admin',
        email='admin@hotel.com', role='admin'
    )
    print("✓ Admin user created (admin / admin123)")

# Rooms
rooms_data = [
    {'number': '101', 'type': 'Single', 'rate': 4500, 'status': 'Occupied', 'floor': 1},
    {'number': '102', 'type': 'Double', 'rate': 6500, 'status': 'Occupied', 'floor': 1},
    {'number': '201', 'type': 'Deluxe', 'rate': 9500, 'status': 'Available', 'floor': 2},
    {'number': '202', 'type': 'Suite',  'rate': 15000, 'status': 'Booked',   'floor': 2},
    {'number': '203', 'type': 'Single', 'rate': 4500, 'status': 'Available', 'floor': 2},
    {'number': '301', 'type': 'Double', 'rate': 6500, 'status': 'Available', 'floor': 3},
    {'number': '302', 'type': 'Deluxe', 'rate': 9500, 'status': 'Available', 'floor': 3},
    {'number': '303', 'type': 'Suite',  'rate': 15000, 'status': 'Available', 'floor': 3},
]
for r in rooms_data:
    Room.objects.get_or_create(number=r['number'], defaults=r)
print(f"✓ {len(rooms_data)} rooms created")

# Guests
guests_data = [
    {'name': 'Rahul Sharma',  'phone': '0301-1234567', 'email': 'rahul@example.com',  'cnic': '35202-1111111-1'},
    {'name': 'Priya Singh',   'phone': '0302-2345678', 'email': 'priya@example.com',  'cnic': '35202-2222222-2'},
    {'name': 'Amit Verma',    'phone': '0303-3456789', 'email': 'amit@example.com',   'cnic': '35202-3333333-3'},
    {'name': 'Neha Gupta',    'phone': '0304-4567890', 'email': 'neha@example.com',   'cnic': '35202-4444444-4'},
    {'name': 'Sara Ahmed',    'phone': '0305-5678901', 'email': 'sara@example.com',   'cnic': '35202-5555555-5'},
]
guest_objs = []
for g in guests_data:
    obj, _ = Guest.objects.get_or_create(phone=g['phone'], defaults=g)
    guest_objs.append(obj)
print(f"✓ {len(guests_data)} guests created")

# Bookings
room = lambda n: Room.objects.get(number=n)
bookings_data = [
    {'guest': guest_objs[0], 'room': room('101'), 'check_in': date(2026, 6, 25), 'check_out': date(2026, 6, 27), 'status': 'CheckedIn'},
    {'guest': guest_objs[1], 'room': room('102'), 'check_in': date(2026, 6, 26), 'check_out': date(2026, 6, 28), 'status': 'CheckedIn'},
    {'guest': guest_objs[2], 'room': room('201'), 'check_in': date(2026, 6, 20), 'check_out': date(2026, 6, 22), 'status': 'CheckedOut'},
    {'guest': guest_objs[3], 'room': room('202'), 'check_in': date(2026, 6, 28), 'check_out': date(2026, 6, 30), 'status': 'Booked'},
]
booking_objs = []
for b in bookings_data:
    existing = Booking.objects.filter(guest=b['guest'], check_in=b['check_in']).first()
    if not existing:
        obj = Booking.objects.create(**b)
        booking_objs.append(obj)
    else:
        booking_objs.append(existing)
print(f"✓ {len(bookings_data)} bookings created")

# Bills
bills_data = [
    {'booking': booking_objs[0], 'amount': 9000,  'status': 'Pending'},
    {'booking': booking_objs[2], 'amount': 19000, 'status': 'Paid'},
]
for b in bills_data:
    Bill.objects.get_or_create(booking=b['booking'], defaults=b)
print(f"✓ {len(bills_data)} bills created")

print("\n✅ Database seeded successfully!")
print("   Login: admin / admin123")
print("   API:   http://localhost:8000/api/")
