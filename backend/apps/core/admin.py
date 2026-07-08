from django.contrib import admin
from .models import ContactMessage


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ['name', 'phone_number', 'created_at', 'is_read']
    list_filter = ['is_read', 'created_at']
    search_fields = ['name', 'phone_number', 'message']
    readonly_fields = ['name', 'phone_number', 'message', 'created_at']
    list_editable = ['is_read']
    ordering = ['-created_at']
