import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { LogIn, Loader2, Printer } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ username: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const user = await login(form.username, form.password)
      const from = location.state?.from?.pathname || (user.is_staff ? '/admin' : '/account')
      navigate(from, { replace: true })
    } catch {
      setError('نام کاربری یا رمز عبور اشتباه است.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <span className="w-12 h-12 rounded-xl bg-ink-800 text-gold flex items-center justify-center mx-auto mb-3">
            <Printer size={22} />
          </span>
          <h1 className="text-xl font-black text-ink-800">ورود به حساب کاربری</h1>
          <p className="text-sm text-ink-400 mt-1">به چاپ سفیر خوش آمدید</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-card p-6 space-y-4">
          <label className="block">
            <span className="text-xs font-bold text-ink-600 mb-1 block">نام کاربری</span>
            <input
              value={form.username}
              onChange={(e) => setForm((f) => ({ ...f, username: e.target.value }))}
              required
              className="w-full border border-paper-dark rounded-xl px-3 py-2.5 text-sm outline-none focus:border-gold"
            />
          </label>
          <label className="block">
            <span className="text-xs font-bold text-ink-600 mb-1 block">رمز عبور</span>
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
              required
              className="w-full border border-paper-dark rounded-xl px-3 py-2.5 text-sm outline-none focus:border-gold"
            />
          </label>

          {error && <p className="text-sm text-rose-600 bg-rose-50 rounded-lg p-3">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-ink-800 hover:bg-ink-700 disabled:opacity-60 transition-colors text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 size={18} className="animate-spin" /> : <LogIn size={18} />}
            ورود
          </button>
        </form>

        <p className="text-center text-sm text-ink-500 mt-5">
          حساب کاربری ندارید؟ <Link to="/register" className="text-gold font-bold">ثبت‌نام کنید</Link>
        </p>
       
      </div>
    </div>
  )
}
