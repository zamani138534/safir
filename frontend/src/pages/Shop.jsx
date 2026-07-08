import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal } from 'lucide-react'
import { fetchCategories, fetchProducts } from '../api/products'
import ProductCard from '../components/common/ProductCard'
import Loader from '../components/common/Loader'

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [categories, setCategories] = useState([])
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState(searchParams.get('search') || '')

  const activeCategory = searchParams.get('category') || ''
  const ordering = searchParams.get('ordering') || ''

  useEffect(() => {
    fetchCategories().then((data) => setCategories(data.results || data))
  }, [])

  useEffect(() => {
    setLoading(true)
    const params = {}
    if (activeCategory) params.category = activeCategory
    if (searchParams.get('search')) params.search = searchParams.get('search')
    if (ordering) params.ordering = ordering

    fetchProducts(params)
      .then((data) => setProducts(data.results || data))
      .finally(() => setLoading(false))
  }, [activeCategory, ordering, searchParams])

  const applyCategory = (slug) => {
    const next = new URLSearchParams(searchParams)
    if (slug) next.set('category', slug); else next.delete('category')
    setSearchParams(next)
  }

  const applySearch = (e) => {
    e.preventDefault()
    const next = new URLSearchParams(searchParams)
    if (search) next.set('search', search); else next.delete('search')
    setSearchParams(next)
  }

  const applyOrdering = (value) => {
    const next = new URLSearchParams(searchParams)
    if (value) next.set('ordering', value); else next.delete('ordering')
    setSearchParams(next)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <span className="text-gold font-bold text-xs">فروشگاه</span>
        <h1 className="text-2xl sm:text-3xl font-black text-ink-800">همه محصولات چاپی</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-8">
        {/* Sidebar filters */}
        <aside className="space-y-6">
          <form onSubmit={applySearch} className="relative">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="جستجوی محصول..."
              className="w-full bg-white border border-paper-dark rounded-xl py-2.5 pr-10 pl-3 text-sm focus:border-gold outline-none"
            />
            <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-300" />
          </form>

          <div className="bg-white rounded-2xl shadow-card p-4">
            <h3 className="font-bold text-sm text-ink-800 mb-3">دسته‌بندی‌ها</h3>
            <div className="flex flex-col gap-1">
              <button
                onClick={() => applyCategory('')}
                className={`text-right px-3 py-2 rounded-lg text-sm ${!activeCategory ? 'bg-ink-800 text-white font-bold' : 'text-ink-600 hover:bg-paper'}`}
              >
                همه محصولات
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => applyCategory(cat.slug)}
                  className={`text-right px-3 py-2 rounded-lg text-sm flex justify-between ${activeCategory === cat.slug ? 'bg-ink-800 text-white font-bold' : 'text-ink-600 hover:bg-paper'}`}
                >
                  <span>{cat.name}</span>
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Product grid */}
        <div>
          <div className="flex items-center justify-between mb-5">
            <span className="text-sm text-ink-400">{loading ? 'در حال جستجو...' : `${products.length} محصول یافت شد`}</span>
            <div className="flex items-center gap-2 text-sm">
              <SlidersHorizontal size={15} className="text-ink-400" />
              <select
                value={ordering}
                onChange={(e) => applyOrdering(e.target.value)}
                className="bg-white border border-paper-dark rounded-lg px-2 py-1.5 text-sm outline-none focus:border-gold"
              >
                <option value="">جدیدترین</option>
                <option value="base_price">ارزان‌ترین</option>
                <option value="-base_price">گران‌ترین</option>
              </select>
            </div>
          </div>

          {loading ? <Loader /> : products.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-card p-12 text-center text-ink-400">
              محصولی با این مشخصات پیدا نشد. فیلترها را تغییر دهید.
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
              {products.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
