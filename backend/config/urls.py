from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/auth/', include('accounts.urls')),
    path('api/rooms/', include('rooms.urls')),
    path('api/guests/', include('guests.urls')),
    path('api/bookings/', include('bookings.urls')),
    path('api/billing/', include('billing.urls')),
    path('api/reports/', include('reports.urls')),
]
