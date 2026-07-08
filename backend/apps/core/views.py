from django.conf import settings
from django.core.mail import send_mail
import logging

from rest_framework import generics, permissions

from .models import ContactMessage
from .serializers import ContactMessageSerializer

logger = logging.getLogger(__name__)


class ContactMessageCreateView(generics.CreateAPIView):
    """دریافت پیام از فرم «تماس با ما» در سایت - ذخیره در دیتابیس + ارسال ایمیل به مدیر سایت"""
    queryset = ContactMessage.objects.all()
    serializer_class = ContactMessageSerializer
    permission_classes = [permissions.AllowAny]

    def perform_create(self, serializer):
        message = serializer.save()
        self._send_notification_email(message)

    def _send_notification_email(self, message):
        if not settings.CONTACT_NOTIFICATION_EMAIL:
            return
        try:
            send_mail(
                subject=f'پیام جدید از فرم تماس با ما - {message.name}',
                message=(
                    f'نام: {message.name}\n'
                    f'شماره تماس: {message.phone_number}\n\n'
                    f'پیام:\n{message.message}'
                ),
                from_email=settings.DEFAULT_FROM_EMAIL,
                recipient_list=[settings.CONTACT_NOTIFICATION_EMAIL],
                fail_silently=True,
            )
        except Exception:
            # نباید خطای ایمیل باعث شکست ثبت پیام در دیتابیس بشه
            logger.exception('ارسال ایمیل اعلان پیام تماس با ما با خطا مواجه شد.')
