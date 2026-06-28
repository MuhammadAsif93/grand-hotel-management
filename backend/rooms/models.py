from django.db import models

class Room(models.Model):
    TYPE_CHOICES = [
        ('Single', 'Single'),
        ('Double', 'Double'),
        ('Deluxe', 'Deluxe'),
        ('Suite', 'Suite'),
    ]
    STATUS_CHOICES = [
        ('Available', 'Available'),
        ('Occupied', 'Occupied'),
        ('Booked', 'Booked'),
        ('Maintenance', 'Maintenance'),
    ]

    number = models.CharField(max_length=10, unique=True)
    type = models.CharField(max_length=20, choices=TYPE_CHOICES)
    rate = models.DecimalField(max_digits=10, decimal_places=2)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='Available')
    floor = models.PositiveIntegerField(default=1)
    description = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Room {self.number} ({self.type})"

    class Meta:
        ordering = ['number']
