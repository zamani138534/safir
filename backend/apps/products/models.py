from django.db import models
from django.utils.text import slugify
import uuid
from apps.core.validators import validate_file_extension, validate_file_size


def unique_slugify(instance, value, slug_field_name='slug'):
    slug = slugify(value, allow_unicode=True) or uuid.uuid4().hex[:8]
    ModelClass = instance.__class__
    unique_slug = slug
    counter = 1
    while ModelClass.objects.filter(**{slug_field_name: unique_slug}).exclude(pk=instance.pk).exists():
        unique_slug = f'{slug}-{counter}'
        counter += 1
    return unique_slug


class Category(models.Model):
    """دسته‌بندی محصولات: بنر، پوستر، کارت ویزیت، تراکت، استیکر و ..."""
    name = models.CharField('نام دسته‌بندی', max_length=100)
    slug = models.SlugField('نامک', max_length=120, unique=True, blank=True, allow_unicode=True)
    description = models.TextField('توضیحات', blank=True)
    icon = models.CharField(
        'آیکون (نام آیکون Lucide)', max_length=50, default='LayoutGrid',
        help_text='نام یک آیکون از کتابخانه lucide-react، مثل Image، CreditCard، FileText'
    )
    image = models.ImageField(
        'تصویر دسته‌بندی',
        upload_to='categories/',
        blank=True,
        null=True,
        validators=[
            validate_file_size,
            validate_file_extension(['jpg', 'jpeg', 'png', 'webp']),
        ],
    )
    order = models.PositiveIntegerField('ترتیب نمایش', default=0)
    is_active = models.BooleanField('فعال', default=True)

    class Meta:
        verbose_name = 'دسته‌بندی'
        verbose_name_plural = 'دسته‌بندی‌ها'
        ordering = ['order', 'name']

    def __str__(self):
        return self.name

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = unique_slugify(self, self.name)
        super().save(*args, **kwargs)


class Product(models.Model):
    """یک محصول قابل سفارش، مثلا 'کارت ویزیت لمینت مات' یا 'بنر تبلیغاتی فلکس'"""
    category = models.ForeignKey(Category, verbose_name='دسته‌بندی', related_name='products', on_delete=models.CASCADE)
    name = models.CharField('نام محصول', max_length=200)
    slug = models.SlugField('نامک', max_length=220, unique=True, blank=True, allow_unicode=True)
    short_description = models.CharField('توضیح کوتاه', max_length=300, blank=True)
    description = models.TextField('توضیحات کامل', blank=True)
    thumbnail = models.ImageField(
        'تصویر اصلی',
        upload_to='products/',
        blank=True,
        null=True,
        validators=[
            validate_file_size,
            validate_file_extension(['jpg', 'jpeg', 'png', 'webp']),
        ],
    )
    base_price = models.PositiveIntegerField('قیمت پایه (تومان)')
    allow_design_upload = models.BooleanField('امکان آپلود فایل طرح توسط مشتری', default=True)
    allow_custom_design_request = models.BooleanField('امکان درخواست طراحی اختصاصی', default=True)
    custom_design_fee = models.PositiveIntegerField('هزینه طراحی اختصاصی (تومان)', default=150000)
    is_featured = models.BooleanField('محصول ویژه (نمایش در صفحه اصلی)', default=False)
    is_active = models.BooleanField('فعال / قابل فروش', default=True)
    created_at = models.DateTimeField('تاریخ ایجاد', auto_now_add=True)
    updated_at = models.DateTimeField('آخرین بروزرسانی', auto_now=True)

    class Meta:
        verbose_name = 'محصول'
        verbose_name_plural = 'محصولات'
        ordering = ['-created_at']

    def __str__(self):
        return self.name

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = unique_slugify(self, self.name)
        super().save(*args, **kwargs)

    @property
    def min_price(self):
        cheapest = self.variants.order_by('price').first()
        return cheapest.price if cheapest else self.base_price


class ProductImage(models.Model):
    """تصاویر گالری محصول (علاوه بر تصویر اصلی)"""
    product = models.ForeignKey(Product, related_name='images', on_delete=models.CASCADE)
    image = models.ImageField(
        'تصویر',
        upload_to='products/gallery/',
        validators=[
            validate_file_size,
            validate_file_extension(['jpg', 'jpeg', 'png', 'webp']),
        ],
    )
    order = models.PositiveIntegerField('ترتیب', default=0)

    class Meta:
        verbose_name = 'تصویر محصول'
        verbose_name_plural = 'تصاویر محصول'
        ordering = ['order']

    def __str__(self):
        return f'تصویر {self.product.name}'


class ProductVariant(models.Model):
    """
    تنوع محصول: مثلا سایز/جنس/گرماژ متفاوت با قیمت متفاوت
    مثال: 'A4 - گلاسه 250 گرمی' یا 'سایز 100x70 - فلکس براق'
    """
    product = models.ForeignKey(Product, related_name='variants', on_delete=models.CASCADE)
    title = models.CharField('عنوان تنوع', max_length=150, help_text='مثلا: سایز A4 - گلاسه 250 گرم')
    price = models.PositiveIntegerField('قیمت (تومان)')
    is_default = models.BooleanField('گزینه پیش‌فرض', default=False)
    stock = models.PositiveIntegerField('موجودی (در صورت محدود بودن)', null=True, blank=True)

    class Meta:
        verbose_name = 'تنوع محصول'
        verbose_name_plural = 'تنوع‌های محصول'
        ordering = ['price']

    def __str__(self):
        return f'{self.product.name} - {self.title}'
