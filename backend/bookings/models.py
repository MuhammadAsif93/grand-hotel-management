from django.db import models
from guests.models import Guest
from rooms.models import Room

class Booking(models.Model):
    STATUS_CHOICES = [
        ('Booked', 'Booked'),
        ('CheckedIn', 'Checked In'),
        ('CheckedOut', 'Checked Out'),
        ('Cancelled', 'Cancelled'),
    ]

    booking_code = models.CharField(max_length=20, unique=True, blank=True)
    guest = models.ForeignKey(Guest, on_delete=models.PROTECT, related_name='bookings')
    room = models.ForeignKey(Room, on_delete=models.PROTECT, related_name='bookings')
    check_in = models.DateField()
    check_out = models.DateField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='Booked')
    notes = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def save(self, *args, **kwargs):
        if not self.booking_code:
            last = Booking.objects.order_by('-id').first()
            num = (last.id + 1) if last else 1
            self.booking_code = f"BK{num:04d}"
        super().save(*args, **kwargs)

    def nights(self):
        return (self.check_out - self.check_in).days

    def total_amount(self):
        return self.nights() * float(self.room.rate)

    def __str__(self):
        return f"{self.booking_code} - {self.guest.name}"

    class Meta:
        ordering = ['-created_at']
