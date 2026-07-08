import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Pencil, Trash2, Layers } from 'lucide-react'
import { fetchProducts, deleteProduct } from '../../api/products'
import { formatToman } from '../../utils/format'
import { BASE_URL } from '../../api/axios'
import Loader from '../../components/common/Loader'

export default function AdminProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  const load = () => fetchProducts().then((data) => setProducts(data.results || data)).finally(() => setLoading(false))

  useEffect(() => { load() }, [])

  const handleDelete = async (product) => {
    if (!confirm(`آیا از حذف محصول «${product.name}» مطمئن هستید؟`)) return
    await deleteProduct(product.slug)
    load()
  }

  if (loading) return <Loader />

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-black text-ink-800">محصولات</h1>
        <Link to="/admin/products/new" className="flex items-center gap-2 bg-gold hover:bg-gold-600 transition-colors text-white font-bold px-4 py-2.5 rounded-xl text-sm">
          <Plus size={17} /> محصول جدید
        </Link>
      </div>

      <div className="bg-white rounded-2xl shadow-card overflow-x-auto">
        <table className="w-full text-sm min-w-[640px]">
          <thead>
            <tr className="text-right text-ink-400 border-b border-paper-dark">
              <th className="p-4 font-semibold">محصول</th>
              <th className="p-4 font-semibold">دسته‌بندی</th>
              <th className="p-4 font-semibold">قیمت پایه</th>
              <th className="p-4 font-semibold">وضعیت</th>
              <th className="p-4 font-semibold"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-paper-dark">
            {products.map((p) => (
              <tr key={p.id}>
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-lg bg-ink-50 overflow-hidden shrink-0 flex items-center justify-center text-ink-200">
                      {p.thumbnail ? (
                        <img src={p.thumbnail.startsWith('http') ? p.thumbnail : `${BASE_URL}${p.thumbnail}`} alt="" className="w-full h-full object-cover" />
                      ) : <Layers size={18} />}
                    </span>
                    <span className="font-semibold text-ink-800">{p.name}</span>
                  </div>
                </td>
                <td className="p-4 text-ink-500">{p.category_name || '-'}</td>
                <td className="p-4 font-ticket">{formatToman(p.base_price)}</td>
                <td className="p-4">
                  <span className={`text-xs font-bold px-2 py-1 rounded-full ${p.is_active ? 'bg-emerald-50 text-emerald-700' : 'bg-gray-100 text-gray-500'}`}>
                    {p.is_active ? 'فعال' : 'غیرفعال'}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-1 justify-end">
                    <Link to={`/admin/products/${p.slug}/edit`} className="p-2 text-ink-400 hover:text-gold rounded-lg hover:bg-paper"><Pencil size={16} /></Link>
                    <button onClick={() => handleDelete(p)} className="p-2 text-ink-400 hover:text-rose-500 rounded-lg hover:bg-paper"><Trash2 size={16} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {products.length === 0 && <p className="text-center text-ink-400 py-10 text-sm">محصولی ثبت نشده است.</p>}
      </div>
    </div>
  )
}
