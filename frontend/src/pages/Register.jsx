import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { UserPlus, Loader2, Printer } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const initialForm = {
  username: '', first_name: '', last_name: '', email: '',
  phone_number: '', password: '', password_confirm: '',
}

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState(initialForm)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await register(form)
      navigate('/account', { replace: true })
    } catch (err) {
      const data = err.response?.data
      const firstError = data ? Object.values(data).flat()[0] : null
      setError(firstError || 'ثبت‌نام با خطا مواجه شد. اطلاعات را بررسی کنید.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <span className="w-12 h-12 rounded-xl bg-ink-800 text-gold flex items-center justify-center mx-auto mb-3">
            <Printer size={22} />
          </span>
          <h1 className="text-xl font-black text-ink-800">ساخت حساب کاربری جدید</h1>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-card p-6 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <Field label="نام" name="first_name" value={form.first_name} onChange={handleChange} />
            <Field label="نام خانوادگی" name="last_name" value={form.last_name} onChange={handleChange} />
          </div>
          <Field label="نام کاربری" name="username" value={form.username} onChange={handleChange} required />
          <Field label="شماره موبایل" name="phone_number" value={form.phone_number} onChange={handleChange} required />
          <Field label="ایمیل" name="email" type="email" value={form.email} onChange={handleChange} required />
          <div className="grid grid-cols-2 gap-3">
            <Field label="رمز عبور" name="password" type="password" value={form.password} onChange={handleChange} required />
            <Field label="تکرار رمز عبور" name="password_confirm" type="password" value={form.password_confirm} onChange={handleChange} required />
          </div>

          {error && <p className="text-sm text-rose-600 bg-rose-50 rounded-lg p-3">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gold hover:bg-gold-600 disabled:opacity-60 transition-colors text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 size={18} className="animate-spin" /> : <UserPlus size={18} />}
            ثبت‌نام
          </button>
        </form>

        <p className="text-center text-sm text-ink-500 mt-5">
          قبلا ثبت‌نام کرده‌اید؟ <Link to="/login" className="text-gold font-bold">وارد شوید</Link>
        </p>
      </div>
    </div>
  )
}

function Field({ label, name, value, onChange, type = 'text', required }) {
  return (
    <label className="block">
      <span className="text-xs font-bold text-ink-600 mb-1 block">{label}</span>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full border border-paper-dark rounded-xl px-3 py-2.5 text-sm outline-none focus:border-gold"
      />
    </label>
  )
}
