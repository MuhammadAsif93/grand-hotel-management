from django.urls import path
from .views import BookingListCreateView, BookingDetailView, checkin_booking, checkout_booking

urlpatterns = [
    path('', BookingListCreateView.as_view(), name='bookings'),
    path('<int:pk>/', BookingDetailView.as_view(), name='booking-detail'),
    path('<int:pk>/checkin/', checkin_booking, name='booking-checkin'),
    path('<int:pk>/checkout/', checkout_booking, name='booking-checkout'),
]
