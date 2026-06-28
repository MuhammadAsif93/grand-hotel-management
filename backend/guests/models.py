from django.db import models

class Guest(models.Model):
    name = models.CharField(max_length=150)
    phone = models.CharField(max_length=20)
    email = models.EmailField(blank=True)
    cnic = models.CharField(max_length=20, blank=True, verbose_name='CNIC/ID')
    address = models.TextField(blank=True)
    nationality = models.CharField(max_length=60, default='Pakistani')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name

    class Meta:
        ordering = ['name']
