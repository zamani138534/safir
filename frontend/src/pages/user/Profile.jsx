import { useState } from 'react'
import { Save, CheckCircle2, Loader2 } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { updateProfile } from '../../api/auth'

export default function Profile() {
  const { user, refreshProfile } = useAuth()
  const [form, setForm] = useState({
    first_name: user?.first_name || '',
    last_name: user?.last_name || '',
    email: user?.email || '',
    phone_number: user?.phone_number || '',
    company_name: user?.company_name || '',
    address: user?.address || '',
    city: user?.city || '',
    postal_code: user?.postal_code || '',
  })
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setSaved(false)
    try {
      await updateProfile(form)
      await refreshProfile()
      setSaved(true)
      setTimeout(() => setSaved(false), 2500)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div>
      <h1 className="text-xl font-black text-ink-800 mb-6">اطلاعات حساب کاربری</h1>
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-card p-6 space-y-4 max-w-2xl">
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="نام" name="first_name" value={form.first_name} onChange={handleChange} />
          <Field label="نام خانوادگی" name="last_name" value={form.last_name} onChange={handleChange} />
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="ایمیل" name="email" type="email" value={form.email} onChange={handleChange} />
          <Field label="شماره موبایل" name="phone_number" value={form.phone_number} onChange={handleChange} />
        </div>
        <Field label="نام شرکت / کسب‌وکار (اختیاری)" name="company_name" value={form.company_name} onChange={handleChange} />
        <Field label="آدرس" name="address" value={form.address} onChange={handleChange} textarea />
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="شهر" name="city" value={form.city} onChange={handleChange} />
          <Field label="کد پستی" name="postal_code" value={form.postal_code} onChange={handleChange} />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="bg-ink-800 hover:bg-ink-700 disabled:opacity-60 transition-colors text-white font-bold px-6 py-3 rounded-xl flex items-center gap-2"
        >
          {saving ? <Loader2 size={17} className="animate-spin" /> : saved ? <CheckCircle2 size={17} /> : <Save size={17} />}
          {saved ? 'ذخیره شد' : 'ذخیره تغییرات'}
        </button>
      </form>
    </div>
  )
}

function Field({ label, name, value, onChange, type = 'text', textarea }) {
  const Comp = textarea ? 'textarea' : 'input'
  return (
    <label className="block">
      <span className="text-xs font-bold text-ink-600 mb-1 block">{label}</span>
      <Comp
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        rows={textarea ? 3 : undefined}
        className="w-full border border-paper-dark rounded-xl px-3 py-2.5 text-sm outline-none focus:border-gold"
      />
    </label>
  )
}
