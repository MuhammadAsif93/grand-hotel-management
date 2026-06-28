from rest_framework import generics, status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from django.utils import timezone
from .models import Booking
from .serializers import BookingSerializer
from rooms.models import Room

class BookingListCreateView(generics.ListCreateAPIView):
    queryset = Booking.objects.select_related('guest', 'room').all()
    serializer_class = BookingSerializer

    def get_queryset(self):
        qs = super().get_queryset()
        status_filter = self.request.query_params.get('status')
        if status_filter:
            qs = qs.filter(status=status_filter)
        return qs

    def perform_create(self, serializer):
        booking = serializer.save()
        booking.room.status = 'Booked'
        booking.room.save()

class BookingDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Booking.objects.select_related('guest', 'room').all()
    serializer_class = BookingSerializer

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def checkin_booking(request, pk):
    try:
        booking = Booking.objects.get(pk=pk)
    except Booking.DoesNotExist:
        return Response({'error': 'Booking not found'}, status=404)
    if booking.status != 'Booked':
        return Response({'error': f'Cannot check in a booking with status: {booking.status}'}, status=400)
    booking.status = 'CheckedIn'
    booking.save()
    booking.room.status = 'Occupied'
    booking.room.save()
    return Response(BookingSerializer(booking).data)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def checkout_booking(request, pk):
    try:
        booking = Booking.objects.get(pk=pk)
    except Booking.DoesNotExist:
        return Response({'error': 'Booking not found'}, status=404)
    if booking.status != 'CheckedIn':
        return Response({'error': f'Cannot check out a booking with status: {booking.status}'}, status=400)
    booking.status = 'CheckedOut'
    booking.save()
    booking.room.status = 'Available'
    booking.room.save()
    return Response(BookingSerializer(booking).data)
