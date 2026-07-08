from django.contrib.auth import get_user_model
from django.db.models import Sum, Count, Q
from django.shortcuts import get_object_or_404
from rest_framework import viewsets, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.parsers import MultiPartParser, FormParser, JSONParser

from .models import Order, OrderItem
from .serializers import (
    OrderListSerializer, OrderDetailSerializer,
    OrderCreateSerializer, OrderStatusUpdateSerializer,
    OrderItemDesignUploadSerializer,
)

User = get_user_model()


class OrderViewSet(viewsets.ModelViewSet):
    """
    برای کاربر عادی: فقط سفارش‌های خودش (لیست/جزئیات/ثبت سفارش جدید)
    برای ادمین: تمام سفارش‌ها + امکان تغییر وضعیت
    """
    permission_classes = [permissions.IsAuthenticated]
    parser_classes = [MultiPartParser, FormParser, JSONParser]
    http_method_names = ['get', 'post', 'patch', 'head', 'options']

    def get_queryset(self):
        user = self.request.user
        if user.is_staff:
            qs = Order.objects.all().select_related('user').prefetch_related('items')
            status_filter = self.request.query_params.get('status')
            if status_filter:
                qs = qs.filter(status=status_filter)
            return qs
        return Order.objects.filter(user=user).prefetch_related('items')

    def get_serializer_class(self):
        if self.action == 'create':
            return OrderCreateSerializer
        if self.action == 'partial_update':
            return OrderStatusUpdateSerializer
        if self.action == 'list':
            return OrderListSerializer
        return OrderDetailSerializer

    def partial_update(self, request, *args, **kwargs):
        # فقط ادمین اجازه تغییر وضعیت سفارش را دارد
        if not request.user.is_staff:
            return Response({'detail': 'اجازه دسترسی ندارید.'}, status=status.HTTP_403_FORBIDDEN)
        return super().partial_update(request, *args, **kwargs)

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        order = serializer.save()
        output = OrderDetailSerializer(order, context=self.get_serializer_context())
        return Response(output.data, status=status.HTTP_201_CREATED)


class OrderItemDesignUploadView(APIView):
    """
    آپلود فایل طرح برای یک قلم سفارش، به‌عنوان مرحله دوم بعد از ثبت سفارش.
    فقط مالک سفارش (یا ادمین) اجازه آپلود دارد.
    """
    permission_classes = [permissions.IsAuthenticated]
    parser_classes = [MultiPartParser, FormParser]

    def patch(self, request, order_id, item_id):
        item = get_object_or_404(OrderItem, id=item_id, order_id=order_id)
        if item.order.user != request.user and not request.user.is_staff:
            return Response({'detail': 'اجازه دسترسی ندارید.'}, status=status.HTTP_403_FORBIDDEN)

        serializer = OrderItemDesignUploadSerializer(item, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)


class AdminDashboardStatsView(APIView):
    """آمار کلی برای داشبورد پنل ادمین"""
    permission_classes = [permissions.IsAdminUser]

    def get(self, request):
        orders = Order.objects.all()
        stats = {
            'total_orders': orders.count(),
            'pending_orders': orders.filter(status=Order.STATUS_PENDING).count(),
            'processing_orders': orders.filter(
                status__in=[Order.STATUS_CONFIRMED, Order.STATUS_DESIGN, Order.STATUS_PRINTING]
            ).count(),
            'delivered_orders': orders.filter(status=Order.STATUS_DELIVERED).count(),
            'total_revenue': orders.exclude(status=Order.STATUS_CANCELLED).aggregate(
                total=Sum('total_price'))['total'] or 0,
            'total_customers': User.objects.filter(is_staff=False).count(),
            'recent_orders': list(
                orders.order_by('-created_at')[:5].values(
                    'id', 'order_code', 'status', 'total_price', 'created_at', 'full_name'
                )
            ),
        }
        return Response(stats)
