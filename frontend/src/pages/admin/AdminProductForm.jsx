import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { Save, ArrowRight, Plus, Trash2, Loader2, ImagePlus } from 'lucide-react'
import { fetchCategories, fetchProduct, createProduct, updateProduct, addVariant, deleteVariant } from '../../api/products'
import { formatToman } from '../../utils/format'
import { BASE_URL } from '../../api/axios'
import Loader from '../../components/common/Loader'
import { validateFile } from '../../utils/fileValidation'

const emptyForm = {
  category: '', name: '', short_description: '', description: '', base_price: '',
  allow_design_upload: true, allow_custom_design_request: true, custom_design_fee: 150000,
  is_featured: false, is_active: true,
}

export default function AdminProductForm() {
  const { slug } = useParams()
  const isEditing = !!slug
  const navigate = useNavigate()

  const [categories, setCategories] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [thumbnailFile, setThumbnailFile] = useState(null)
  const [currentThumbnail, setCurrentThumbnail] = useState(null)
  const [thumbnailError, setThumbnailError] = useState('')
  const [variants, setVariants] = useState([])
  const [newVariant, setNewVariant] = useState({ title: '', price: '' })
  const [loading, setLoading] = useState(isEditing)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetchCategories().then((data) => setCategories(data.results || data))
  }, [])

  useEffect(() => {
    if (!isEditing) return
    fetchProduct(slug).then((data) => {
      setForm({
        category: data.category?.id || data.category,
        name: data.name,
        short_description: data.short_description,
        description: data.description,
        base_price: data.base_price,
        allow_design_upload: data.allow_design_upload,
        allow_custom_design_request: data.allow_custom_design_request,
        custom_design_fee: data.custom_design_fee,
        is_featured: data.is_featured,
        is_active: data.is_active,
      })
      setCurrentThumbnail(data.thumbnail)
      setVariants(data.variants || [])
    }).finally(() => setLoading(false))
  }, [slug])

  const handleChange = (field, value) => setForm((f) => ({ ...f, [field]: value }))

  const buildFormData = () => {
    const fd = new FormData()
    Object.entries(form).forEach(([key, value]) => fd.append(key, value))
    if (thumbnailFile) fd.append('thumbnail', thumbnailFile)
    return fd
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      const fd = buildFormData()
      if (isEditing) {
        await updateProduct(slug, fd)
        navigate('/admin/products')
      } else {
        const created = await createProduct(fd)
        navigate(`/admin/products/${created.slug}/edit`)
      }
    } finally {
      setSaving(false)
    }
  }

  const handleAddVariant = async () => {
    if (!newVariant.title || !newVariant.price) return
    const created = await addVariant(slug, { title: newVariant.title, price: Number(newVariant.price), is_default: variants.length === 0 })
    setVariants((v) => [...v, created])
    setNewVariant({ title: '', price: '' })
  }

  const handleDeleteVariant = async (id) => {
    await deleteVariant(id)
    setVariants((v) => v.filter((it) => it.id !== id))
  }

  if (loading) return <Loader />

  return (
    <div className="max-w-3xl">
      <Link to="/admin/products" className="inline-flex items-center gap-1.5 text-sm text-ink-500 hover:text-gold mb-4">
        <ArrowRight size={15} /> بازگشت به محصولات
      </Link>
      <h1 className="text-xl font-black text-ink-800 mb-6">{isEditing ? 'ویرایش محصول' : 'محصول جدید'}</h1>

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-card p-6 space-y-4 mb-6">
        <div className="grid sm:grid-cols-2 gap-4">
          <label className="block">
            <span className="text-xs font-bold text-ink-600 mb-1 block">دسته‌بندی</span>
            <select required value={form.category} onChange={(e) => handleChange('category', e.target.value)}
              className="w-full border border-paper-dark rounded-xl px-3 py-2.5 text-sm outline-none focus:border-gold">
              <option value="">انتخاب کنید</option>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </label>
          <label className="block">
            <span className="text-xs font-bold text-ink-600 mb-1 block">نام محصول</span>
            <input required value={form.name} onChange={(e) => handleChange('name', e.target.value)}
              className="w-full border border-paper-dark rounded-xl px-3 py-2.5 text-sm outline-none focus:border-gold" />
          </label>
        </div>

        <label className="block">
          <span className="text-xs font-bold text-ink-600 mb-1 block">توضیح کوتاه</span>
          <input value={form.short_description} onChange={(e) => handleChange('short_description', e.target.value)}
            className="w-full border border-paper-dark rounded-xl px-3 py-2.5 text-sm outline-none focus:border-gold" />
        </label>

        <label className="block">
          <span className="text-xs font-bold text-ink-600 mb-1 block">توضیحات کامل</span>
          <textarea rows={4} value={form.description} onChange={(e) => handleChange('description', e.target.value)}
            className="w-full border border-paper-dark rounded-xl px-3 py-2.5 text-sm outline-none focus:border-gold" />
        </label>

        <label className="block">
          <span className="text-xs font-bold text-ink-600 mb-1 block">تصویر اصلی محصول</span>
          <div className="flex items-center gap-3">
            {currentThumbnail && (
              <img src={currentThumbnail.startsWith('http') ? currentThumbnail : `${BASE_URL}${currentThumbnail}`} alt="" className="w-16 h-16 rounded-lg object-cover" />
            )}
            <label className="flex-1 border border-dashed border-paper-dark rounded-xl px-3 py-3 text-sm text-ink-400 flex items-center gap-2 cursor-pointer hover:border-gold">
              <ImagePlus size={16} /> {thumbnailFile ? thumbnailFile.name : 'انتخاب تصویر...'}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0] || null
                  const result = validateFile(file, {
                    allowedExtensions: ['jpg', 'jpeg', 'png', 'webp'],
                  })
                  if (!result.valid) {
                    setThumbnailError(result.error)
                    setThumbnailFile(null)
                    e.target.value = ''
                    return
                  }
                  setThumbnailError('')
                  setThumbnailFile(file)
                }}
              />
            </label>
          </div>
          {thumbnailError && <p className="text-sm text-rose-600 bg-rose-50 rounded-lg p-3 mt-3">{thumbnailError}</p>}
        </label>

        <label className="block">
          <span className="text-xs font-bold text-ink-600 mb-1 block">قیمت پایه (تومان)</span>
          <input type="number" required value={form.base_price} onChange={(e) => handleChange('base_price', e.target.value)}
            className="w-full border border-paper-dark rounded-xl px-3 py-2.5 text-sm outline-none focus:border-gold" />
        </label>

        <div className="grid sm:grid-cols-2 gap-3">
          <Checkbox label="امکان آپلود فایل طرح توسط مشتری" checked={form.allow_design_upload} onChange={(v) => handleChange('allow_design_upload', v)} />
          <Checkbox label="امکان درخواست طراحی اختصاصی" checked={form.allow_custom_design_request} onChange={(v) => handleChange('allow_custom_design_request', v)} />
          <Checkbox label="محصول ویژه (نمایش در صفحه اصلی)" checked={form.is_featured} onChange={(v) => handleChange('is_featured', v)} />
          <Checkbox label="فعال و قابل فروش" checked={form.is_active} onChange={(v) => handleChange('is_active', v)} />
        </div>

        {form.allow_custom_design_request && (
          <label className="block">
            <span className="text-xs font-bold text-ink-600 mb-1 block">هزینه طراحی اختصاصی (تومان)</span>
            <input type="number" value={form.custom_design_fee} onChange={(e) => handleChange('custom_design_fee', e.target.value)}
              className="w-full border border-paper-dark rounded-xl px-3 py-2.5 text-sm outline-none focus:border-gold" />
          </label>
        )}

        <button type="submit" disabled={saving} className="flex items-center gap-2 bg-gold hover:bg-gold-600 disabled:opacity-60 transition-colors text-white font-bold px-6 py-3 rounded-xl">
          {saving ? <Loader2 size={17} className="animate-spin" /> : <Save size={17} />}
          {isEditing ? 'ذخیره تغییرات' : 'ایجاد محصول و افزودن تنوع‌ها'}
        </button>
      </form>

      {isEditing && (
        <div className="bg-white rounded-2xl shadow-card p-6">
          <h3 className="font-bold text-ink-800 mb-4">تنوع‌های محصول (سایز / جنس)</h3>
          <div className="space-y-2 mb-4">
            {variants.map((v) => (
              <div key={v.id} className="flex items-center justify-between p-3 bg-paper rounded-xl">
                <span className="text-sm font-semibold text-ink-800">{v.title}</span>
                <div className="flex items-center gap-3">
                  <span className="font-ticket text-sm">{formatToman(v.price)}</span>
                  <button onClick={() => handleDeleteVariant(v.id)} className="text-ink-400 hover:text-rose-500"><Trash2 size={15} /></button>
                </div>
              </div>
            ))}
            {variants.length === 0 && <p className="text-sm text-ink-400">هنوز تنوعی اضافه نشده؛ محصول فقط با قیمت پایه فروخته می‌شود.</p>}
          </div>
          <div className="flex flex-wrap gap-2">
            <input
              placeholder="عنوان تنوع (مثلا: سایز A4)"
              value={newVariant.title}
              onChange={(e) => setNewVariant((v) => ({ ...v, title: e.target.value }))}
              className="flex-1 min-w-[180px] border border-paper-dark rounded-xl px-3 py-2 text-sm outline-none focus:border-gold"
            />
            <input
              type="number"
              placeholder="قیمت (تومان)"
              value={newVariant.price}
              onChange={(e) => setNewVariant((v) => ({ ...v, price: e.target.value }))}
              className="w-36 border border-paper-dark rounded-xl px-3 py-2 text-sm outline-none focus:border-gold"
            />
            <button type="button" onClick={handleAddVariant} className="flex items-center gap-1.5 bg-ink-800 text-white font-bold px-4 py-2 rounded-xl text-sm">
              <Plus size={15} /> افزودن
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

function Checkbox({ label, checked, onChange }) {
  return (
    <label className="flex items-center gap-2 bg-paper rounded-xl px-3 py-2.5 cursor-pointer">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span className="text-sm font-semibold text-ink-700">{label}</span>
    </label>
  )
}
