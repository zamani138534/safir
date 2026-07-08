import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Truck, ShieldCheck, PenTool, Clock, ImageOff } from 'lucide-react'
import { fetchCategories, fetchProducts } from '../api/products'
import CategoryCard from '../components/common/CategoryCard'
import ProductCard from '../components/common/ProductCard'
import Loader from '../components/common/Loader'

// عکس‌های واقعی خودتان را با همین نام‌ها در پوشه frontend/public/images/ جایگزین کنید:
// banner-1.jpg و banner-2.jpg (کادرهای هیرو) و banner-3.jpg (کادر تبلیغاتی زیر دسته‌بندی‌ها)
const heroPhoto1 = '/images/banner-1.jpg'
const heroPhoto2 = '/images/banner-2.jpg'
const promoPhoto = '/images/banner-3.jpg'

const PERKS = [
  { icon: PenTool, title: 'طراحی اختصاصی', desc: 'تیم گرافیک ما طرح شما را حرفه‌ای طراحی می‌کند' },
  { icon: ShieldCheck, title: 'ضمانت کیفیت چاپ', desc: 'چاپ با دستگاه‌های روز و جوهر باکیفیت' },
  { icon: Truck, title: 'ارسال سریع', desc: 'ارسال به سراسر کشور با پست پیشتاز' },
  { icon: Clock, title: 'تحویل به‌موقع', desc: 'زمان تحویل دقیق از لحظه ثبت سفارش' },
]

export default function Home() {
  const [categories, setCategories] = useState([])
  const [productsByCategory, setProductsByCategory] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([fetchCategories(), fetchProducts()])
      .then(([catRes, prodRes]) => {
        const cats = catRes.results || catRes
        const products = prodRes.results || prodRes
        setCategories(cats)

        const grouped = {}
        products.forEach((p) => {
          if (!grouped[p.category_slug]) grouped[p.category_slug] = []
          grouped[p.category_slug].push(p)
        })
        setProductsByCategory(grouped)
      })
      .finally(() => setLoading(false))
  }, [])

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink-800 text-white">
        <div className="absolute inset-0 bg-ticket-dots opacity-10" style={{ backgroundSize: '18px 18px' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-block text-gold font-ticket text-xs tracking-widest border border-gold/40 rounded-full px-3 py-1 mb-5">
              سفارش آنلاین چاپ و تبلیغات
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight mb-5">
              از ایده تا چاپ،
              <span className="text-gold"> در یک سفارش.</span>
            </h1>
            <p className="text-white/70 text-base sm:text-lg leading-8 mb-8 max-w-xl">
              بنر، پوستر، کارت ویزیت، تراکت و کاتالوگ را آنلاین سفارش دهید؛ فایل طرح خودتان را بفرستید یا از تیم
              گرافیک ما بخواهید طرحی اختصاصی برایتان بسازد.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/shop" className="inline-flex items-center gap-2 bg-gold hover:bg-gold-600 transition-colors font-bold px-6 py-3 rounded-xl">
                مشاهده محصولات <ArrowLeft size={18} />
              </Link>
              <Link to="/contact" className="inline-flex items-center gap-2 border border-white/25 hover:bg-white/10 transition-colors font-bold px-6 py-3 rounded-xl">
                درخواست مشاوره رایگان
              </Link>
            </div>
          </div>
          <div className="hidden lg:flex justify-center">
            <div className="relative w-full max-w-sm grid grid-cols-1 gap-4">
              <PhotoBox src={heroPhoto1} alt="نمونه کار چاپ - بنر و تابلو" className="aspect-[4/3] rotate-1" />
              <PhotoBox src={heroPhoto2} alt="نمونه کار چاپ - کارت ویزیت و هدایا" className="aspect-[4/3] -rotate-2 -mt-4 mr-8" />
            </div>
          </div>
        </div>
      </section>

      {/* Perks */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <div className="bg-white rounded-2xl shadow-card grid grid-cols-2 md:grid-cols-4 divide-x divide-x-reverse divide-paper-dark">
          {PERKS.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="p-5 flex flex-col items-center text-center gap-2">
              <Icon size={24} className="text-gold" />
              <h4 className="text-sm font-bold text-ink-800">{title}</h4>
              <p className="text-xs text-ink-400 leading-5 hidden sm:block">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex items-end justify-between mb-6">
          <div>
            <span className="text-gold font-bold text-xs">دسته‌بندی‌ها</span>
            <h2 className="text-2xl font-black text-ink-800">چه چیزی می‌خواهید چاپ کنید؟</h2>
          </div>
        </div>
        {loading ? <Loader /> : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((cat) => <CategoryCard key={cat.id} category={cat} />)}
          </div>
        )}
      </section>

      {/* Promo banner - عکس واقعی کارگاه/نمونه‌کار شما */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
        <div className="relative rounded-2xl overflow-hidden shadow-card-hover">
          <PhotoBox src={promoPhoto} alt="کارگاه چاپ ما" className="aspect-[21/9] rounded-2xl" fill>
            <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-ink-900/20 to-transparent flex flex-col justify-end p-6 sm:p-10">
              <span className="text-gold font-bold text-xs mb-2">با ما تماس بگیرید</span>
              <h3 className="text-white text-xl sm:text-2xl font-black mb-3 max-w-md">
                برای سفارش‌های اختصاصی تر با ما تماس بگیرید
              </h3>
              <Link
                to="/contact"
                className="inline-flex w-fit items-center gap-2 bg-gold hover:bg-gold-600 transition-colors font-bold px-5 py-2.5 rounded-xl text-sm"
              >
                درخواست مشاوره <ArrowLeft size={16} />
              </Link>
            </div>
          </PhotoBox>
        </div>
      </section>

      {/* هر دسته‌بندی، یک بخش جدا با عنوان و محصولات مربوط به خودش */}
      {loading ? (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16"><Loader /></div>
      ) : (
        categories
          .filter((cat) => productsByCategory[cat.slug]?.length > 0)
          .map((cat) => (
            <CategorySection key={cat.id} category={cat} products={productsByCategory[cat.slug]} />
          ))
      )}
    </div>
  )
}

function PhotoBox({ src, alt, className = '', children, fill = false }) {
  const [errored, setErrored] = useState(false)
  return (
    <div className={`relative bg-ink-100 overflow-hidden ${fill ? '' : 'ticket-card shadow-card-hover'} ${className}`}>
      {!errored ? (
        <img
          src={src}
          alt={alt}
          onError={() => setErrored(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center text-ink-300 gap-2 bg-ink-50">
          <ImageOff size={28} strokeWidth={1.5} />
          <span className="text-[11px] text-ink-400">تصویر جایگزین کنید</span>
        </div>
      )}
      {children}
    </div>
  )
}

function CategorySection({ category, products }) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
      <div className="flex items-end justify-between mb-6">
        <div>
          <h2 className="text-2xl font-black text-ink-800">{category.name}</h2>
          {category.description && (
            <p className="text-sm text-ink-400 mt-1 max-w-lg leading-6">{category.description}</p>
          )}
        </div>
        <Link
          to={`/shop?category=${category.slug}`}
          className="shrink-0 text-sm font-semibold text-ink-600 hover:text-gold flex items-center gap-1"
        >
          مشاهده همه <ArrowLeft size={15} />
        </Link>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {products.slice(0, 4).map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </section>
  )
}
