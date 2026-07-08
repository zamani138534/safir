const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹']

export function toPersianDigits(input) {
  return String(input).replace(/[0-9]/g, (d) => persianDigits[d])
}

export function formatToman(amount) {
  if (amount === null || amount === undefined) return '-'
  const formatted = Number(amount).toLocaleString('en-US')
  return `${toPersianDigits(formatted)} تومان`
}

export function formatDate(isoString) {
  if (!isoString) return '-'
  try {
    return new Intl.DateTimeFormat('fa-IR', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(isoString))
  } catch {
    return isoString
  }
}
