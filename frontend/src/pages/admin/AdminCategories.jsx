import { useEffect, useState } from 'react'
import { Plus, Pencil, Trash2, X, Check } from 'lucide-react'
import { fetchCategories, createCategory, updateCategory, deleteCategory } from '../../api/products'
import { getIcon } from '../../utils/icons'
import Loader from '../../components/common/Loader'

const ICON_CHOICES = ['LayoutGrid', 'Image', 'CreditCard', 'FileText', 'FileImage', 'Sticker', 'Stamp', 'Package', 'ShoppingBag', 'Megaphone', 'BookOpen', 'Gift']
const emptyForm = { name: '', description: '', icon: 'LayoutGrid', order: 0, is_active: true }

export default function AdminCategories() {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingSlug, setEditingSlug] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)

  const load = () => fetchCategories().then((data) => setCategories(data.results || data)).finally(() => setLoading(false))

  useEffect(() => { load() }, [])

  const startCreate = () => {
    setForm(emptyForm)
    setEditingSlug(null)
    setShowForm(true)
  }

  const startEdit = (cat) => {
    setForm({ name: cat.name, description: cat.description, icon: cat.icon, order: cat.order, is_active: cat.is_active })
    setEditingSlug(cat.slug)
    setShowForm(true)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      if (editingSlug) {
        await updateCategory(editingSlug, form)
      } else {
        await createCategory(form)
      }
      setShowForm(false)
      await load()
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (cat) => {
    if (!confirm(`آیا از حذف دسته‌بندی «${cat.name}» مطمئن هستید؟`)) return
    await deleteCategory(cat.slug)
    load()
  }

  if (loading) return <Loader />

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-black text-ink-800">دسته‌بندی‌ها</h1>
        <button onClick={startCreate} className="flex items-center gap-2 bg-gold hover:bg-gold-600 transition-colors text-white font-bold px-4 py-2.5 rounded-xl text-sm">
          <Plus size={17} /> دسته‌بندی جدید
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-card p-5 mb-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-ink-800">{editingSlug ? 'ویرایش دسته‌بندی' : 'دسته‌بندی جدید'}</h3>
            <button type="button" onClick={() => setShowForm(false)} className="text-ink-400 hover:text-rose-500"><X size={18} /></button>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="text-xs font-bold text-ink-600 mb-1 block">نام دسته‌بندی</span>
              <input required value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                className="w-full border border-paper-dark rounded-xl px-3 py-2.5 text-sm outline-none focus:border-gold" />
            </label>
            <label className="block">
              <span className="text-xs font-bold text-ink-600 mb-1 block">آیکون</span>
              <select value={form.icon} onChange={(e) => setForm((f) => ({ ...f, icon: e.target.value }))}
                className="w-full border border-paper-dark rounded-xl px-3 py-2.5 text-sm outline-none focus:border-gold">
                {ICON_CHOICES.map((ic) => <option key={ic} value={ic}>{ic}</option>)}
              </select>
            </label>
          </div>
          <label className="block">
            <span className="text-xs font-bold text-ink-600 mb-1 block">توضیحات</span>
            <textarea value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} rows={2}
              className="w-full border border-paper-dark rounded-xl px-3 py-2.5 text-sm outline-none focus:border-gold" />
          </label>
          <div className="grid sm:grid-cols-2 gap-4 items-end">
            <label className="block">
              <span className="text-xs font-bold text-ink-600 mb-1 block">ترتیب نمایش</span>
              <input type="number" value={form.order} onChange={(e) => setForm((f) => ({ ...f, order: Number(e.target.value) }))}
                className="w-full border border-paper-dark rounded-xl px-3 py-2.5 text-sm outline-none focus:border-gold" />
            </label>
            <label className="flex items-center gap-2 pb-2.5">
              <input type="checkbox" checked={form.is_active} onChange={(e) => setForm((f) => ({ ...f, is_active: e.target.checked }))} />
              <span className="text-sm font-semibold text-ink-700">فعال و قابل نمایش</span>
            </label>
          </div>
          <button type="submit" disabled={saving} className="flex items-center gap-2 bg-ink-800 text-white font-bold px-5 py-2.5 rounded-xl text-sm disabled:opacity-60">
            <Check size={16} /> {saving ? 'در حال ذخیره...' : 'ذخیره دسته‌بندی'}
          </button>
        </form>
      )}

      <div className="bg-white rounded-2xl shadow-card divide-y divide-paper-dark overflow-hidden">
        {categories.map((cat) => {
          const Icon = getIcon(cat.icon)
          return (
            <div key={cat.id} className="flex items-center justify-between gap-3 p-4">
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-10 h-10 rounded-xl bg-ink-50 text-ink-700 flex items-center justify-center shrink-0">
                  <Icon size={18} />
                </span>
                <div className="min-w-0">
                  <p className="font-bold text-ink-800 truncate">{cat.name}</p>
                  <p className="text-xs text-ink-400">{cat.product_count ?? 0} محصول {!cat.is_active && '· غیرفعال'}</p>
                </div>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button onClick={() => startEdit(cat)} className="p-2 text-ink-400 hover:text-gold rounded-lg hover:bg-paper"><Pencil size={16} /></button>
                <button onClick={() => handleDelete(cat)} className="p-2 text-ink-400 hover:text-rose-500 rounded-lg hover:bg-paper"><Trash2 size={16} /></button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
