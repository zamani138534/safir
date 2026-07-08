from django.core.exceptions import ValidationError


MAX_FILE_SIZE_BYTES = 50 * 1024 * 1024


def validate_file_size(file):
    if file and getattr(file, 'size', 0) > MAX_FILE_SIZE_BYTES:
        raise ValidationError('حجم فایل بیش از حد مجاز است. حداکثر حجم مجاز ۵۰ مگابایت است.')


def validate_file_extension(allowed_extensions):
    allowed = [ext.lower().lstrip('.') for ext in allowed_extensions]

    def validator(file):
        if not file:
            return

        ext = (file.name or '').split('.')[-1].lower() if hasattr(file, 'name') else ''
        if ext and ext not in allowed:
            raise ValidationError(
                f"فرمت این فایل مجاز نیست. فرمت‌های مجاز: {', '.join(allowed)}"
            )

    return validator
