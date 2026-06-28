from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import User

@admin.register(User)
class CustomUserAdmin(UserAdmin):
    list_display = ['username', 'first_name', 'last_name', 'email', 'role']
    fieldsets = UserAdmin.fieldsets + (
        ('Hotel Info', {'fields': ('role', 'phone')}),
    )