from django.db import models


class ContactMessage(models.Model):
    """پیام‌های ارسالی از فرم «تماس با ما» در سایت"""

    name = models.CharField('نام', max_length=150)
    phone_number = models.CharField('شماره تماس', max_length=20)
    message = models.TextField('پیام')
    is_read = models.BooleanField('خوانده شده', default=False)
    created_at = models.DateTimeField('تاریخ ارسال', auto_now_add=True)

    class Meta:
        verbose_name = 'پیام تماس با ما'
        verbose_name_plural = 'پیام‌های تماس با ما'
        ordering = ['-created_at']

    def __str__(self):
        return f'{self.name} - {self.created_at:%Y-%m-%d %H:%M}'
