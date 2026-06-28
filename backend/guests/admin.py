from django.contrib import admin
from .models import Guest

@admin.register(Guest)
class GuestAdmin(admin.ModelAdmin):
    list_display = ['name', 'phone', 'email', 'cnic']
    search_fields = ['name', 'phone', 'cnic']