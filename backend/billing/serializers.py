from rest_framework import serializers
from .models import Bill
from bookings.serializers import BookingSerializer

class BillSerializer(serializers.ModelSerializer):
    booking_detail = BookingSerializer(source='booking', read_only=True)

    class Meta:
        model = Bill
        fields = '__all__'
        read_only_fields = ['id', 'created_at', 'paid_at']
