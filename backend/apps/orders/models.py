import uuid
from django.db import models
from django.conf import settings
from apps.core.validators import validate_file_extension, validate_file_size
from apps.products.models import Product


class Order(models.Model):
    STATUS_PENDING = 'pending'
    STATUS_CONFIRMED = 'confirmed'
    STATUS_DESIGN = 'design_review'
    STATUS_PRINTING = 'printing'
    STATUS_SHIPPED = 'shipped'
    STATUS_DELIVERED = 'delivered'
    STATUS_CANCELLED = 'cancelled'

    STATUS_CHOICES = [
        (STATUS_PENDING, 'در انتظار پرداخت'),
        (STATUS_CONFIRMED, 'تایید شده'),
        (STATUS_DESIGN, 'در حال بررسی طرح'),
        (STATUS_PRINTING, 'در حال چاپ/تولید'),
        (STATUS_SHIPPED, 'ارسال شده'),
        (STATUS_DELIVERED, 'تحویل داده شده'),
        (STATUS_CANCELLED, 'لغو شده'),
    ]

    order_code = models.CharField('کد سفارش', max_length=12, unique=True, editable=False)
    user = models.ForeignKey(settings.AUTH_USER_MODEL, verbose_name='مشتری', related_name='orders', on_delete=models.CASCADE)
    status = models.CharField('وضعیت', max_length=20, choices=STATUS_CHOICES, default=STATUS_PENDING)

    full_name = models.CharField('نام گیرنده', max_length=150)
    phone_number = models.CharField('شماره تماس', max_length=15)
    address = models.TextField('آدرس تحویل')
    city = models.CharField('شهر', max_length=100)
    postal_code = models.CharField('کد پستی', max_length=20, blank=True)
    customer_note = models.TextField('توضیحات مشتری', blank=True)

    total_price = models.PositiveIntegerField('مبلغ کل (تومان)', default=0)

    created_at = models.DateTimeField('تاریخ ثبت', auto_now_add=True)
    updated_at = models.DateTimeField('آخرین بروزرسانی', auto_now=True)

    class Meta:
        verbose_name = 'سفارش'
        verbose_name_plural = 'سفارش‌ها'
        ordering = ['-created_at']

    def __str__(self):
        return f'سفارش #{self.order_code}'

    def save(self, *args, **kwargs):
        if not self.order_code:
            self.order_code = uuid.uuid4().hex[:8].upper()
        super().save(*args, **kwargs)

    def recalculate_total(self):
        total = sum(item.subtotal for item in self.items.all())
        self.total_price = total
        self.save(update_fields=['total_price'])


class OrderItem(models.Model):
    DESIGN_NONE = 'none'
    DESIGN_UPLOAD = 'upload'
    DESIGN_CUSTOM = 'custom'

    DESIGN_CHOICES = [
        (DESIGN_NONE, 'بدون نیاز به طرح'),
        (DESIGN_UPLOAD, 'مشتری فایل طرح را آپلود می‌کند'),
        (DESIGN_CUSTOM, 'درخواست طراحی اختصاصی توسط تیم گرافیک'),
    ]

    order = models.ForeignKey(Order, related_name='items', on_delete=models.CASCADE)
    product = models.ForeignKey(Product, verbose_name='محصول', related_name='order_items', on_delete=models.SET_NULL, null=True)

    # اسنپ‌شات اطلاعات محصول در لحظه سفارش (اگر محصول بعدا تغییر/حذف شود)
    product_name = models.CharField('نام محصول', max_length=200)
    variant_title = models.CharField('تنوع انتخابی', max_length=150, blank=True)
    unit_price = models.PositiveIntegerField('قیمت واحد (تومان)')
    quantity = models.PositiveIntegerField('تعداد', default=1)

    design_option = models.CharField('نحوه تامین طرح', max_length=10, choices=DESIGN_CHOICES, default=DESIGN_NONE)
    design_file = models.FileField(
        'فایل طرح آپلودی',
        upload_to='order_designs/',
        blank=True,
        null=True,
        validators=[
            validate_file_size,
            validate_file_extension(['pdf', 'jpg', 'jpeg', 'png', 'ai', 'psd']),
        ],
    )
    design_notes = models.TextField('توضیحات طرح درخواستی', blank=True)

    class Meta:
        verbose_name = 'قلم سفارش'
        verbose_name_plural = 'اقلام سفارش'
        ordering = ['id']

    def __str__(self):
        return f'{self.product_name} × {self.quantity}'

    @property
    def subtotal(self):
        return self.unit_price * self.quantity
