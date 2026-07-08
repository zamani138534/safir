from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    """
    کاربر سفارشی سایت. علاوه بر فیلدهای پیش‌فرض جنگو (username, email, password, ...)
    فیلدهای مورد نیاز فروشگاه ایرانی مثل شماره موبایل و آدرس را هم دارد.
    """
    phone_number = models.CharField('شماره موبایل', max_length=15, unique=True)
    address = models.TextField('آدرس', blank=True)
    city = models.CharField('شهر', max_length=100, blank=True)
    postal_code = models.CharField('کد پستی', max_length=20, blank=True)
    company_name = models.CharField('نام شرکت / کسب‌وکار', max_length=150, blank=True)
    avatar = models.ImageField('تصویر پروفایل', upload_to='avatars/', blank=True, null=True)
    created_at = models.DateTimeField('تاریخ عضویت', auto_now_add=True)

    REQUIRED_FIELDS = ['email', 'phone_number']

    class Meta:
        verbose_name = 'کاربر'
        verbose_name_plural = 'کاربران'

    def __str__(self):
        return f'{self.get_full_name() or self.username} ({self.phone_number})'
