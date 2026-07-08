const MAX_FILE_SIZE_BYTES = 50 * 1024 * 1024

export function validateFile(file, { maxSizeMB = 50, allowedExtensions = [] } = {}) {
  if (!file) {
    return { valid: false, error: 'فایل انتخاب نشده است.' }
  }

  const maxSizeBytes = maxSizeMB * 1024 * 1024
  if (file.size > maxSizeBytes) {
    return {
      valid: false,
      error: 'حجم فایل بیش از حد مجاز است. حداکثر حجم مجاز ۵۰ مگابایت است.',
    }
  }

  const extension = (file.name?.split('.').pop() || '').toLowerCase()
  const allowed = allowedExtensions.map((ext) => ext.toLowerCase())
  if (allowed.length > 0 && extension && !allowed.includes(extension)) {
    return {
      valid: false,
      error: `فرمت این فایل مجاز نیست. فرمت‌های مجاز: ${allowed.join('، ')}`,
    }
  }

  return { valid: true, error: null }
}
