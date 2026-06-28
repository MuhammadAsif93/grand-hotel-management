from django.urls import path
from .views import summary, room_status_report, booking_report, revenue_report

urlpatterns = [
    path('summary/', summary, name='report-summary'),
    path('rooms/', room_status_report, name='report-rooms'),
    path('bookings/', booking_report, name='report-bookings'),
    path('revenue/', revenue_report, name='report-revenue'),
]
