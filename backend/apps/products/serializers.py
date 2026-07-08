from rest_framework import serializers
from django.core.exceptions import ValidationError as DjangoValidationError
from .models import Category, Product, ProductImage, ProductVariant


class CategorySerializer(serializers.ModelSerializer):
    product_count = serializers.IntegerField(source='products.count', read_only=True)

    def validate_image(self, value):
        if value:
            field = Category._meta.get_field('image')
            try:
                field.clean(value, Category())
            except DjangoValidationError as exc:
                raise serializers.ValidationError(exc.messages)
        return value

    class Meta:
        model = Category
        fields = ['id', 'name', 'slug', 'description', 'icon', 'image', 'order', 'is_active', 'product_count']


class ProductImageSerializer(serializers.ModelSerializer):
    def validate_image(self, value):
        if value:
            field = ProductImage._meta.get_field('image')
            try:
                field.clean(value, ProductImage())
            except DjangoValidationError as exc:
                raise serializers.ValidationError(exc.messages)
        return value

    class Meta:
        model = ProductImage
        fields = ['id', 'image', 'order']


class ProductVariantSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductVariant
        fields = ['id', 'title', 'price', 'is_default', 'stock']


class ProductListSerializer(serializers.ModelSerializer):
    """سریالایزر خلاصه برای لیست محصولات (صفحه فروشگاه)"""
    category_name = serializers.CharField(source='category.name', read_only=True)
    category_slug = serializers.CharField(source='category.slug', read_only=True)
    min_price = serializers.IntegerField(read_only=True)

    class Meta:
        model = Product
        fields = [
            'id', 'name', 'slug', 'short_description', 'thumbnail',
            'base_price', 'min_price', 'is_featured', 'category_name', 'category_slug',
        ]


class ProductDetailSerializer(serializers.ModelSerializer):
    """سریالایزر کامل برای صفحه جزئیات محصول"""
    images = ProductImageSerializer(many=True, read_only=True)
    variants = ProductVariantSerializer(many=True, read_only=True)
    category = CategorySerializer(read_only=True)

    class Meta:
        model = Product
        fields = [
            'id', 'name', 'slug', 'short_description', 'description', 'thumbnail',
            'images', 'variants', 'category', 'base_price',
            'allow_design_upload', 'allow_custom_design_request', 'custom_design_fee',
            'is_featured', 'is_active',
        ]


class ProductAdminSerializer(serializers.ModelSerializer):
    """سریالایزر کامل برای پنل ادمین (ایجاد/ویرایش محصول)"""
    images = ProductImageSerializer(many=True, read_only=True)
    variants = ProductVariantSerializer(many=True, read_only=True)
    category_name = serializers.CharField(source='category.name', read_only=True)
    category_slug = serializers.CharField(source='category.slug', read_only=True)
    min_price = serializers.IntegerField(read_only=True)

    def validate_thumbnail(self, value):
        if value:
            field = Product._meta.get_field('thumbnail')
            try:
                field.clean(value, Product())
            except DjangoValidationError as exc:
                raise serializers.ValidationError(exc.messages)
        return value

    class Meta:
        model = Product
        fields = [
            'id', 'category', 'category_name', 'category_slug', 'name', 'slug',
            'short_description', 'description', 'thumbnail', 'images', 'variants',
            'base_price', 'min_price', 'allow_design_upload', 'allow_custom_design_request',
            'custom_design_fee', 'is_featured', 'is_active', 'created_at', 'updated_at',
        ]
        read_only_fields = ['slug', 'created_at', 'updated_at']
