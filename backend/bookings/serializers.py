from rest_framework import serializers
from .models import Booking
from guests.serializers import GuestSerializer
from rooms.serializers import RoomSerializer

class BookingSerializer(serializers.ModelSerializer):
    guest_detail = GuestSerializer(source='guest', read_only=True)
    room_detail = RoomSerializer(source='room', read_only=True)
    nights = serializers.SerializerMethodField()
    total_amount = serializers.SerializerMethodField()

    class Meta:
        model = Booking
        fields = ['id', 'booking_code', 'guest', 'room', 'guest_detail', 'room_detail',
                  'check_in', 'check_out', 'status', 'notes', 'nights', 'total_amount', 'created_at']
        read_only_fields = ['id', 'booking_code', 'created_at']

    def get_nights(self, obj):
        return obj.nights()

    def get_total_amount(self, obj):
        return obj.total_amount()
