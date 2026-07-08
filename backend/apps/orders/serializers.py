from rest_framework import serializers
from django.core.exceptions import ValidationError as DjangoValidationError
from django.db import transaction
from .models import Order, OrderItem
from apps.products.models import Product, ProductVariant


class OrderItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderItem
        fields = [
            'id', 'product', 'product_name', 'variant_title', 'unit_price',
            'quantity', 'design_option', 'design_file', 'design_notes',
        ]
        read_only_fields = ['product_name', 'unit_price']


class OrderItemCreateSerializer(serializers.Serializer):
    """آیتم ورودی هنگام ثبت سفارش از سبد خرید فرانت‌اند (بدون فایل؛ فایل طرح در مرحله بعد آپلود می‌شود)"""
    product_id = serializers.IntegerField()
    variant_id = serializers.IntegerField(required=False, allow_null=True)
    quantity = serializers.IntegerField(min_value=1)
    design_option = serializers.ChoiceField(choices=OrderItem.DESIGN_CHOICES, default=OrderItem.DESIGN_NONE)
    design_notes = serializers.CharField(required=False, allow_blank=True)


class OrderListSerializer(serializers.ModelSerializer):
    items_count = serializers.IntegerField(source='items.count', read_only=True)
    status_display = serializers.CharField(source='get_status_display', read_only=True)
    customer_name = serializers.CharField(source='user.get_full_name', read_only=True)

    class Meta:
        model = Order
        fields = [
            'id', 'order_code', 'status', 'status_display', 'total_price',
            'items_count', 'customer_name', 'created_at',
        ]


class OrderDetailSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)
    status_display = serializers.CharField(source='get_status_display', read_only=True)
    customer_name = serializers.CharField(source='user.get_full_name', read_only=True)
    customer_phone = serializers.CharField(source='user.phone_number', read_only=True)

    class Meta:
        model = Order
        fields = [
            'id', 'order_code', 'status', 'status_display', 'full_name', 'phone_number',
            'address', 'city', 'postal_code', 'customer_note', 'total_price',
            'items', 'customer_name', 'customer_phone', 'created_at', 'updated_at',
        ]


class OrderCreateSerializer(serializers.ModelSerializer):
    """ثبت سفارش نهایی هنگام تسویه حساب (checkout)"""
    items = OrderItemCreateSerializer(many=True, write_only=True)

    class Meta:
        model = Order
        fields = [
            'full_name', 'phone_number', 'address', 'city',
            'postal_code', 'customer_note', 'items',
        ]

    def validate_items(self, items):
        if not items:
            raise serializers.ValidationError('سبد خرید نمی‌تواند خالی باشد.')
        return items

    @transaction.atomic
    def create(self, validated_data):
        items_data = validated_data.pop('items')
        user = self.context['request'].user
        order = Order.objects.create(user=user, **validated_data)

        total = 0
        for item in items_data:
            product = Product.objects.get(pk=item['product_id'])
            variant = None
            unit_price = product.base_price
            variant_title = ''
            if item.get('variant_id'):
                variant = ProductVariant.objects.get(pk=item['variant_id'], product=product)
                unit_price = variant.price
                variant_title = variant.title

            if item['design_option'] == 'custom':
                unit_price += product.custom_design_fee

            OrderItem.objects.create(
                order=order,
                product=product,
                product_name=product.name,
                variant_title=variant_title,
                unit_price=unit_price,
                quantity=item['quantity'],
                design_option=item['design_option'],
                design_notes=item.get('design_notes', ''),
            )
            total += unit_price * item['quantity']

        order.total_price = total
        order.save(update_fields=['total_price'])
        return order


class OrderStatusUpdateSerializer(serializers.ModelSerializer):
    """بروزرسانی وضعیت سفارش - فقط ادمین"""

    class Meta:
        model = Order
        fields = ['status']


class OrderItemDesignUploadSerializer(serializers.ModelSerializer):
    """آپلود فایل طرح برای یک قلم سفارش، بعد از ثبت سفارش"""

    def validate_design_file(self, value):
        if value:
            field = OrderItem._meta.get_field('design_file')
            try:
                field.clean(value, OrderItem())
            except DjangoValidationError as exc:
                raise serializers.ValidationError(exc.messages)
        return value

    class Meta:
        model = OrderItem
        fields = ['id', 'design_file']
