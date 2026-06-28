from django.contrib import admin
from .models import Room

@admin.register(Room)
class RoomAdmin(admin.ModelAdmin):
    list_display = ['number', 'type', 'rate', 'status', 'floor']
    list_filter = ['status', 'type']
    search_fields = ['number']