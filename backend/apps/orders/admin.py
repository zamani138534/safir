from django.contrib import admin
from .models import Order, OrderItem


class OrderItemInline(admin.TabularInline):
    model = OrderItem
    extra = 0
    readonly_fields = ('product_name', 'variant_title', 'unit_price', 'quantity', 'design_option', 'design_file', 'design_notes')
    can_delete = False


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ('order_code', 'full_name', 'phone_number', 'status', 'total_price', 'created_at')
    list_filter = ('status', 'created_at')
    search_fields = ('order_code', 'full_name', 'phone_number')
    readonly_fields = ('order_code', 'total_price', 'created_at', 'updated_at')
    inlines = [OrderItemInline]
    list_editable = ('status',)
