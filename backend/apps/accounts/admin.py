from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import User


@admin.register(User)
class CustomUserAdmin(UserAdmin):
    list_display = ('username', 'phone_number', 'get_full_name', 'company_name', 'is_staff', 'created_at')
    search_fields = ('username', 'phone_number', 'email', 'first_name', 'last_name', 'company_name')
    list_filter = ('is_staff', 'is_active', 'created_at')
    ordering = ('-created_at',)

    fieldsets = UserAdmin.fieldsets + (
        ('اطلاعات تکمیلی', {
            'fields': ('phone_number', 'address', 'city', 'postal_code', 'company_name', 'avatar')
        }),
    )
    add_fieldsets = UserAdmin.add_fieldsets + (
        ('اطلاعات تکمیلی', {
            'fields': ('phone_number', 'email')
        }),
    )

    @admin.display(description='نام کامل')
    def get_full_name(self, obj):
        return obj.get_full_name() or '-'
