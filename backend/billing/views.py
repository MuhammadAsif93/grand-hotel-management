from rest_framework import generics, status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from django.utils import timezone
from .models import Bill
from .serializers import BillSerializer

class BillListCreateView(generics.ListCreateAPIView):
    queryset = Bill.objects.select_related('booking', 'booking__guest', 'booking__room').all()
    serializer_class = BillSerializer

    def get_queryset(self):
        qs = super().get_queryset()
        status_filter = self.request.query_params.get('status')
        if status_filter:
            qs = qs.filter(status=status_filter)
        return qs

class BillDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Bill.objects.select_related('booking', 'booking__guest', 'booking__room').all()
    serializer_class = BillSerializer

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def mark_paid(request, pk):
    try:
        bill = Bill.objects.get(pk=pk)
    except Bill.DoesNotExist:
        return Response({'error': 'Bill not found'}, status=404)
    bill.status = 'Paid'
    bill.payment_method = request.data.get('payment_method', 'Cash')
    bill.paid_at = timezone.now()
    bill.save()
    return Response(BillSerializer(bill).data)
