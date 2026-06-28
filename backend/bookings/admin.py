from django.contrib import admin
from .models import Booking

@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    list_display = ['booking_code', 'guest', 'room', 'check_in', 'check_out', 'status']
    list_filter = ['status']
    search_fields = ['booking_code', 'guest__name']