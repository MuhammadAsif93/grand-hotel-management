from django.urls import path
from .views import BillListCreateView, BillDetailView, mark_paid

urlpatterns = [
    path('', BillListCreateView.as_view(), name='bills'),
    path('<int:pk>/', BillDetailView.as_view(), name='bill-detail'),
    path('<int:pk>/pay/', mark_paid, name='bill-pay'),
]
