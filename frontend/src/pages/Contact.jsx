import { useState } from 'react'
import { Phone, Mail, MapPin, Send, CheckCircle2 } from 'lucide-react'
import { sendContactMessage } from '../api/contact'

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone_number: '', message: '' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await sendContactMessage(form)
      setSent(true)
    } catch (err) {
      const data = err.response?.data
      const firstError = data && typeof data === 'object' ? Object.values(data).flat()[0] : null
      setError(firstError || 'ارسال پیام با خطا مواجه شد. لطفا دوباره تلاش کنید.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid md:grid-cols-2 gap-10">
      <div>
        <span className="text-gold font-bold text-xs">تماس با ما</span>
        <h1 className="text-2xl sm:text-3xl font-black text-ink-800 mb-5">در ارتباط باشید</h1>
        <p className="text-ink-500 leading-7 mb-6">
          سوالی درباره سفارش یا نیاز به مشاوره برای طراحی دارید؟ همکاران ما آماده پاسخگویی هستند.
        </p>
        <ul className="space-y-4 text-sm">
          <li className="flex items-center gap-3"><Phone size={18} className="text-gold" /> 025-37776505</li>
           <li className="flex items-center gap-3"><Phone size={18} className="text-gold" /> 09300828289</li>
          <li className="flex items-center gap-3"><Mail size={18} className="text-gold" /> info@chapsafir.ir</li>
          <li className="flex items-center gap-3"><MapPin size={18} className="text-gold" /> قم بلوار15خرداد,خیابان روحانی بین کوچه 46 و 48</li>
        </ul>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-card p-6 space-y-4 h-fit">
        {sent ? (
          <div className="text-center py-8">
            <CheckCircle2 size={40} className="text-emerald-500 mx-auto mb-3" />
            <p className="font-bold text-ink-800">پیام شما ارسال شد</p>
            <p className="text-sm text-ink-400 mt-1">به‌زودی با شما تماس خواهیم گرفت.</p>
          </div>
        ) : (
          <>
            {error && <p className="text-sm text-rose-600 bg-rose-50 rounded-lg p-3">{error}</p>}
            <label className="block">
              <span className="text-xs font-bold text-ink-600 mb-1 block">نام شما</span>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full border border-paper-dark rounded-xl px-3 py-2.5 text-sm outline-none focus:border-gold"
              />
            </label>
            <label className="block">
              <span className="text-xs font-bold text-ink-600 mb-1 block">شماره تماس</span>
              <input
                name="phone_number"
                value={form.phone_number}
                onChange={handleChange}
                required
                className="w-full border border-paper-dark rounded-xl px-3 py-2.5 text-sm outline-none focus:border-gold"
              />
            </label>
            <label className="block">
              <span className="text-xs font-bold text-ink-600 mb-1 block">پیام شما</span>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={4}
                required
                className="w-full border border-paper-dark rounded-xl px-3 py-2.5 text-sm outline-none focus:border-gold"
              />
            </label>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-ink-800 hover:bg-ink-700 disabled:opacity-50 transition-colors text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2"
            >
              <Send size={17} /> {loading ? 'در حال ارسال...' : 'ارسال پیام'}
            </button>
          </>
        )}
      </form>
    </div>
  )
}
