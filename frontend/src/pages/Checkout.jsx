import { useState } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import { Loader2 } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { createOrder, uploadDesignFile } from '../api/orders'
import { formatToman } from '../utils/format'

export default function Checkout() {
  const { items, cartTotal, unitPrice, clearCart } = useCart()
  const { user, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    full_name: user ? `${user.first_name || ''} ${user.last_name || ''}`.trim() : '',
    phone_number: user?.phone_number || '',
    address: user?.address || '',
    city: user?.city || '',
    postal_code: user?.postal_code || '',
    customer_note: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: { pathname: '/checkout' } }} replace />
  }
  if (items.length === 0) {
    return <Navigate to="/cart" replace />
  }

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setError('')
    try {
      // مرحله ۱: ثبت سفارش (JSON، بدون فایل)
      const payload = {
        ...form,
        items: items.map((it) => ({
          product_id: it.product.id,
          variant_id: it.variant?.id || null,
          quantity: it.quantity,
          design_option: it.designOption,
          design_notes: it.designNotes || '',
        })),
      }
      const order = await createOrder(payload)

      // مرحله ۲: آپلود فایل طرح برای اقلامی که فایل انتخاب کرده‌اند
      // (ترتیب items در پاسخ سرور با ترتیب ارسالی یکسان است چون OrderItem بر اساس id مرتب می‌شود)
      const uploadTasks = items
        .map((it, idx) => ({ file: it.designFile, orderItem: order.items[idx] }))
        .filter((t) => t.file && t.orderItem)
        .map((t) => uploadDesignFile(order.id, t.orderItem.id, t.file))

      if (uploadTasks.length > 0) {
        await Promise.all(uploadTasks)
      }

      clearCart()
      navigate(`/account/orders/${order.id}`, { state: { justPlaced: true } })
    } catch (err) {
      setError(err.response?.data?.detail || 'ثبت سفارش با خطا مواجه شد. لطفا دوباره تلاش کنید.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-2xl font-black text-ink-800 mb-6">تکمیل خرید و اطلاعات ارسال</h1>
      <div className="grid lg:grid-cols-[1fr_320px] gap-8">
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-card p-6 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="نام و نام خانوادگی گیرنده" name="full_name" value={form.full_name} onChange={handleChange} required />
            <Field label="شماره تماس" name="phone_number" value={form.phone_number} onChange={handleChange} required />
          </div>
          <Field label="آدرس کامل" name="address" value={form.address} onChange={handleChange} required textarea />
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="شهر" name="city" value={form.city} onChange={handleChange} required />
            <Field label="کد پستی" name="postal_code" value={form.postal_code} onChange={handleChange} />
          </div>
          <Field label="توضیحات تکمیلی (اختیاری)" name="customer_note" value={form.customer_note} onChange={handleChange} textarea />

          {error && <p className="text-sm text-rose-600 bg-rose-50 rounded-lg p-3">{error}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-gold hover:bg-gold-600 disabled:opacity-60 transition-colors text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2"
          >
            {submitting && <Loader2 size={18} className="animate-spin" />}
            {submitting ? 'در حال ثبت سفارش...' : 'ثبت نهایی سفارش'}
          </button>
        </form>

        <div className="bg-white rounded-2xl shadow-card p-5 h-fit lg:sticky lg:top-24">
          <h3 className="font-bold text-ink-800 mb-4">خلاصه سفارش</h3>
          <div className="space-y-2 mb-4 max-h-64 overflow-y-auto scrollbar-thin">
            {items.map((it) => (
              <div key={it.cartItemId} className="flex justify-between text-sm">
                <span className="text-ink-600 truncate ml-2">{it.product.name} × {it.quantity}</span>
                <span className="font-ticket shrink-0">{formatToman(unitPrice(it) * it.quantity)}</span>
              </div>
            ))}
          </div>
          <div className="ticket-perforation mb-4" />
          <div className="flex justify-between font-bold text-ink-800">
            <span>مبلغ قابل پرداخت</span>
            <span className="font-ticket text-lg">{formatToman(cartTotal)}</span>
          </div>
          <p className="text-[11px] text-ink-400 mt-3 leading-5">
            پس از ثبت سفارش، همکاران ما جهت هماهنگی پرداخت و تحویل با شما تماس خواهند گرفت.
          </p>
        </div>
      </div>
    </div>
  )
}

function Field({ label, name, value, onChange, required, textarea }) {
  const Comp = textarea ? 'textarea' : 'input'
  return (
    <label className="block">
      <span className="text-xs font-bold text-ink-600 mb-1 block">{label}</span>
      <Comp
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        rows={textarea ? 3 : undefined}
        className="w-full border border-paper-dark rounded-xl px-3 py-2.5 text-sm outline-none focus:border-gold"
      />
    </label>
  )
}
