from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from django.db.models import Sum, Count, Q
from rooms.models import Room
from guests.models import Guest
from bookings.models import Booking
from billing.models import Bill

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def summary(request):
    rooms = Room.objects.all()
    total_rooms = rooms.count()
    occupied = rooms.filter(status='Occupied').count()
    available = rooms.filter(status='Available').count()
    booked = rooms.filter(status='Booked').count()

    total_guests = Guest.objects.count()
    total_bookings = Booking.objects.count()
    active_bookings = Booking.objects.filter(status__in=['Booked', 'CheckedIn']).count()

    revenue = Bill.objects.filter(status='Paid').aggregate(total=Sum('amount'))['total'] or 0
    pending = Bill.objects.filter(status='Pending').aggregate(total=Sum('amount'))['total'] or 0

    return Response({
        'totalRooms': total_rooms,
        'occupiedRooms': occupied,
        'availableRooms': available,
        'bookedRooms': booked,
        'totalGuests': total_guests,
        'totalBookings': total_bookings,
        'activeBookings': active_bookings,
        'revenue': float(revenue),
        'pendingRevenue': float(pending),
        'occupancyRate': round((occupied / total_rooms * 100) if total_rooms else 0, 1),
    })

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def room_status_report(request):
    rooms = Room.objects.all()
    data = {
        'Available': rooms.filter(status='Available').count(),
        'Occupied': rooms.filter(status='Occupied').count(),
        'Booked': rooms.filter(status='Booked').count(),
        'Maintenance': rooms.filter(status='Maintenance').count(),
    }
    return Response(data)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def booking_report(request):
    bookings = Booking.objects.select_related('guest', 'room').all()
    status_filter = request.query_params.get('status')
    if status_filter:
        bookings = bookings.filter(status=status_filter)
    from bookings.serializers import BookingSerializer
    return Response(BookingSerializer(bookings, many=True).data)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def revenue_report(request):
    bills = Bill.objects.select_related('booking', 'booking__guest', 'booking__room').all()
    from billing.serializers import BillSerializer
    return Response({
        'bills': BillSerializer(bills, many=True).data,
        'total_paid': float(bills.filter(status='Paid').aggregate(Sum('amount'))['amount__sum'] or 0),
        'total_pending': float(bills.filter(status='Pending').aggregate(Sum('amount'))['amount__sum'] or 0),
    })
