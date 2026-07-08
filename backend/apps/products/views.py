from rest_framework import viewsets, permissions, filters
from rest_framework.decorators import action
from rest_framework.response import Response
from django_filters.rest_framework import DjangoFilterBackend

from .models import Category, Product, ProductImage, ProductVariant
from .serializers import (
    CategorySerializer, ProductListSerializer, ProductDetailSerializer,
    ProductAdminSerializer, ProductImageSerializer, ProductVariantSerializer,
)


class IsAdminOrReadOnly(permissions.BasePermission):
    """همه می‌توانند بخوانند، فقط ادمین می‌تواند ایجاد/ویرایش/حذف کند"""

    def has_permission(self, request, view):
        if request.method in permissions.SAFE_METHODS:
            return True
        return bool(request.user and request.user.is_staff)


class CategoryViewSet(viewsets.ModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [IsAdminOrReadOnly]
    lookup_field = 'slug'

    def get_queryset(self):
        qs = super().get_queryset()
        if not (self.request.user and self.request.user.is_staff):
            qs = qs.filter(is_active=True)
        return qs


class ProductViewSet(viewsets.ModelViewSet):
    """
    لیست/جزئیات محصولات برای فروشگاه (عمومی) + مدیریت کامل برای ادمین.
    فیلترها: ?category=<slug>&search=<متن>&is_featured=true&ordering=base_price
    """
    queryset = Product.objects.select_related('category').prefetch_related('images', 'variants')
    permission_classes = [IsAdminOrReadOnly]
    lookup_field = 'slug'
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['name', 'short_description', 'description']
    ordering_fields = ['base_price', 'created_at']

    def get_queryset(self):
        qs = super().get_queryset()
        if not (self.request.user and self.request.user.is_staff):
            qs = qs.filter(is_active=True)

        category_slug = self.request.query_params.get('category')
        if category_slug:
            qs = qs.filter(category__slug=category_slug)

        is_featured = self.request.query_params.get('is_featured')
        if is_featured is not None:
            qs = qs.filter(is_featured=is_featured.lower() == 'true')

        return qs

    def get_serializer_class(self):
        if self.request.user and self.request.user.is_staff:
            return ProductAdminSerializer
        if self.action == 'retrieve':
            return ProductDetailSerializer
        return ProductListSerializer

    @action(detail=True, methods=['post'], permission_classes=[permissions.IsAdminUser])
    def add_variant(self, request, slug=None):
        """افزودن یک تنوع (سایز/جنس) جدید به محصول - فقط ادمین"""
        product = self.get_object()
        serializer = ProductVariantSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save(product=product)
        return Response(serializer.data, status=201)

    @action(detail=True, methods=['post'], permission_classes=[permissions.IsAdminUser])
    def add_image(self, request, slug=None):
        """افزودن یک تصویر جدید به گالری محصول - فقط ادمین"""
        product = self.get_object()
        serializer = ProductImageSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save(product=product)
        return Response(serializer.data, status=201)


class ProductVariantAdminViewSet(viewsets.ModelViewSet):
    """حذف/ویرایش مستقیم یک تنوع محصول - فقط ادمین"""
    queryset = ProductVariant.objects.all()
    serializer_class = ProductVariantSerializer
    permission_classes = [permissions.IsAdminUser]


class ProductImageAdminViewSet(viewsets.ModelViewSet):
    """حذف/ویرایش مستقیم یک تصویر محصول - فقط ادمین"""
    queryset = ProductImage.objects.all()
    serializer_class = ProductImageSerializer
    permission_classes = [permissions.IsAdminUser]
