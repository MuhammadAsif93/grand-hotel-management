from django.urls import path
from .views import RoomListCreateView, RoomDetailView

urlpatterns = [
    path('', RoomListCreateView.as_view(), name='rooms'),
    path('<int:pk>/', RoomDetailView.as_view(), name='room-detail'),
]
