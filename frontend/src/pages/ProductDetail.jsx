import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { Upload, PenTool, Ban, Minus, Plus, ShoppingCart, CheckCircle2, Layers } from 'lucide-react'
import { fetchProduct } from '../api/products'
import { useCart } from '../context/CartContext'
import { formatToman } from '../utils/format'
import { BASE_URL } from '../api/axios'
import Loader from '../components/common/Loader'
import { validateFile } from '../utils/fileValidation'

export default function ProductDetail() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [activeImage, setActiveImage] = useState(null)
  const [variant, setVariant] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [widthCm, setWidthCm] = useState('')
  const [heightCm, setHeightCm] = useState('')
  const [designOption, setDesignOption] = useState('none')
  const [designFile, setDesignFile] = useState(null)
  const [designNotes, setDesignNotes] = useState('')
  const [designError, setDesignError] = useState('')
  const [added, setAdded] = useState(false)

  useEffect(() => {
    setLoading(true)
    fetchProduct(slug).then((data) => {
      setProduct(data)
      setActiveImage(data.thumbnail)
      const defaultVariant = data.variants?.find((v) => v.is_default) || data.variants?.[0] || null
      setVariant(defaultVariant)
      setDesignOption(data.allow_design_upload ? 'upload' : data.allow_custom_design_request ? 'custom' : 'none')
    }).finally(() => setLoading(false))
  }, [slug])

  if (loading) return <Loader label="در حال بارگذاری محصول..." />
  if (!product) return null

  const isPricedByArea = product.is_priced_by_area
  const width = parseFloat(widthCm) || 0
  const height = parseFloat(heightCm) || 0
  const rawArea = (width / 100) * (height / 100)
  const minArea = parseFloat(product.min_area) || 1
  const area = rawArea > 0 ? Math.max(rawArea, minArea) : 0
  const areaUnitBase = area > 0 ? Math.ceil(area * product.price_per_meter) : 0

  const unitBase = isPricedByArea ? areaUnitBase : (variant?.price ?? product.base_price)
  const designFee = designOption === 'custom' ? product.custom_design_fee : 0
  const unitPrice = unitBase + designFee
  const totalPrice = unitPrice * quantity
  const sizeIsValid = !isPricedByArea || (width > 0 && height > 0)

  const resolveImg = (path) => (path?.startsWith('http') ? path : `${BASE_URL}${path}`)

  const handleAddToCart = () => {
    addToCart({
      product,
      variant: isPricedByArea
        ? { title: `متراژ سفارشی: ${width}×${height} سانتی‌متر (${area.toFixed(2)} متر مربع)`, price: areaUnitBase }
        : variant,
      widthCm: isPricedByArea ? width : null,
      heightCm: isPricedByArea ? height : null,
      quantity,
      designOption,
      designFile: designOption === 'upload' ? designFile : null,
      designNotes: designOption === 'custom' ? designNotes : '',
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 2500)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <nav className="text-xs text-ink-400 mb-6 flex items-center gap-1.5">
        <Link to="/" className="hover:text-gold">خانه</Link> /
        <Link to="/shop" className="hover:text-gold">فروشگاه</Link> /
        <span className="text-ink-700">{product.name}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-10">
        {/* Gallery */}
        <div>
          <div className="ticket-card aspect-[4/3] bg-ink-50 shadow-card overflow-hidden mb-3">
            {activeImage ? (
              <img src={resolveImg(activeImage)} alt={product.name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-ink-200">
                <Layers size={64} strokeWidth={1} />
              </div>
            )}
          </div>
          {product.images?.length > 0 && (
            <div className="flex gap-2">
              {[{ image: product.thumbnail }, ...product.images].map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(img.image)}
                  className={`w-16 h-16 rounded-lg overflow-hidden border-2 ${activeImage === img.image ? 'border-gold' : 'border-transparent'}`}
                >
                  <img src={resolveImg(img.image)} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info & options */}
        <div>
          <span className="text-xs font-bold text-gold">{product.category?.name}</span>
          <h1 className="text-2xl sm:text-3xl font-black text-ink-800 mt-1 mb-3">{product.name}</h1>
          <p className="text-ink-500 leading-7 mb-6">{product.description || product.short_description}</p>

          {/* Area-based (متراژ) calculator for banners/tabelo */}
          {isPricedByArea && (
            <div className="mb-6 bg-white rounded-2xl shadow-card p-4">
              <h3 className="text-sm font-bold text-ink-800 mb-1">تعیین متراژ سفارش</h3>
              <p className="text-xs text-ink-400 mb-3">
                عرض و ارتفاع مورد نظرتان را به سانتی‌متر وارد کنید تا قیمت کل محاسبه شود
                {minArea > 0 && ` (حداقل سفارش: ${minArea} متر مربع)`}.
              </p>
              <div className="grid grid-cols-2 gap-3 mb-3">
                <label className="block">
                  <span className="text-xs font-bold text-ink-600 mb-1 block">عرض (سانتی‌متر)</span>
                  <input
                    type="number"
                    min="1"
                    inputMode="decimal"
                    value={widthCm}
                    onChange={(e) => setWidthCm(e.target.value)}
                    placeholder="مثلا ۱۰۰"
                    className="w-full border border-paper-dark rounded-xl px-3 py-2.5 text-sm outline-none focus:border-gold"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-bold text-ink-600 mb-1 block">ارتفاع (سانتی‌متر)</span>
                  <input
                    type="number"
                    min="1"
                    inputMode="decimal"
                    value={heightCm}
                    onChange={(e) => setHeightCm(e.target.value)}
                    placeholder="مثلا ۷۰"
                    className="w-full border border-paper-dark rounded-xl px-3 py-2.5 text-sm outline-none focus:border-gold"
                  />
                </label>
              </div>
              {area > 0 ? (
                <div className="flex items-center justify-between text-sm bg-paper rounded-xl px-3 py-2">
                  <span className="text-ink-500">متراژ محاسبه‌شده</span>
                  <span className="font-ticket font-bold text-ink-800">{area.toFixed(2)} متر مربع</span>
                </div>
              ) : (
                <p className="text-xs text-ink-400">قیمت هر متر مربع: {formatToman(product.price_per_meter)}</p>
              )}
            </div>
          )}

          {/* Variants */}
          {!isPricedByArea && product.variants?.length > 0 && (
            <div className="mb-6">
              <h3 className="text-sm font-bold text-ink-800 mb-2">انتخاب سایز / جنس</h3>
              <select
                value={variant?.id ?? ''}
                onChange={(e) => {
                  const v = product.variants.find((x) => String(x.id) === e.target.value)
                  setVariant(v)
                }}
                className="w-full border border-paper-dark rounded-xl px-3 py-2.5 text-sm outline-none focus:border-gold bg-white"
              >
                {product.variants.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.title} — {formatToman(v.price)}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Design option */}
          <div className="mb-6">
            <h3 className="text-sm font-bold text-ink-800 mb-2">نحوه تامین فایل طرح</h3>
            <div className="flex flex-col gap-2">
              {product.allow_design_upload && (
                <label className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer ${designOption === 'upload' ? 'border-gold bg-gold/5' : 'border-paper-dark'}`}>
                  <input type="radio" name="design" className="mt-1" checked={designOption === 'upload'} onChange={() => setDesignOption('upload')} />
                  <div className="flex-1">
                    <span className="flex items-center gap-1.5 text-sm font-semibold text-ink-800"><Upload size={15} /> فایل طرح خودم را آپلود می‌کنم</span>
                    {designOption === 'upload' && (
                      <input
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png,.ai,.psd"
                        onChange={(e) => {
                          const file = e.target.files?.[0] || null
                          const result = validateFile(file, {
                            allowedExtensions: ['pdf', 'jpg', 'jpeg', 'png', 'ai', 'psd'],
                          })
                          if (!result.valid) {
                            setDesignError(result.error)
                            setDesignFile(null)
                            e.target.value = ''
                            return
                          }
                          setDesignError('')
                          setDesignFile(file)
                        }}
                        className="mt-2 text-xs w-full"
                      />
                    )}
                  </div>
                </label>
              )}
              {product.allow_custom_design_request && (
                <label className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer ${designOption === 'custom' ? 'border-gold bg-gold/5' : 'border-paper-dark'}`}>
                  <input type="radio" name="design" className="mt-1" checked={designOption === 'custom'} onChange={() => setDesignOption('custom')} />
                  <div className="flex-1">
                    <span className="flex items-center gap-1.5 text-sm font-semibold text-ink-800">
                      <PenTool size={15} /> طراحی اختصاصی توسط تیم گرافیک ({formatToman(product.custom_design_fee)})
                    </span>
                    {designOption === 'custom' && (
                      <textarea
                        value={designNotes}
                        onChange={(e) => setDesignNotes(e.target.value)}
                        placeholder="توضیح دهید چه چیزی می‌خواهید (متن، رنگ، سبک مورد نظر و...)"
                        rows={3}
                        className="mt-2 w-full text-sm border border-paper-dark rounded-lg p-2 outline-none focus:border-gold"
                      />
                    )}
                  </div>
                </label>
              )}
              <label className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer ${designOption === 'none' ? 'border-gold bg-gold/5' : 'border-paper-dark'}`}>
                <input type="radio" name="design" checked={designOption === 'none'} onChange={() => setDesignOption('none')} />
                <span className="flex items-center gap-1.5 text-sm font-semibold text-ink-800"><Ban size={15} /> فعلا نیازی نیست / بعدا هماهنگ می‌کنم</span>
              </label>
            </div>
          </div>

          {/* Quantity + price + add to cart */}
          <div className="bg-white rounded-2xl shadow-card p-5">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-bold text-ink-800">تعداد</span>
              <div className="flex items-center gap-3">
                <button onClick={() => setQuantity((q) => Math.max(1, q - 1))} className="w-8 h-8 rounded-lg bg-paper flex items-center justify-center">
                  <Minus size={15} />
                </button>
                <span className="font-ticket font-bold w-6 text-center">{quantity}</span>
                <button onClick={() => setQuantity((q) => q + 1)} className="w-8 h-8 rounded-lg bg-paper flex items-center justify-center">
                  <Plus size={15} />
                </button>
              </div>
            </div>
            <div className="ticket-perforation mb-4" />
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-ink-400">مبلغ قابل پرداخت</span>
              <span className="font-ticket text-xl font-bold text-ink-800">{formatToman(totalPrice)}</span>
            </div>
            <button
              onClick={handleAddToCart}
              disabled={(designOption === 'upload' && !designFile) || !sizeIsValid}
              className="w-full bg-gold hover:bg-gold-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2"
            >
              {added ? <><CheckCircle2 size={18} /> به سبد خرید اضافه شد</> : <><ShoppingCart size={18} /> افزودن به سبد خرید</>}
            </button>
            {designOption === 'upload' && !designFile && (
              <p className="text-xs text-rose-500 mt-2 text-center">لطفا ابتدا فایل طرح خود را انتخاب کنید.</p>
            )}
            {!sizeIsValid && (
              <p className="text-xs text-rose-500 mt-2 text-center">لطفا عرض و ارتفاع مورد نظر را وارد کنید.</p>
            )}
            {designError && <p className="text-sm text-rose-600 bg-rose-50 rounded-lg p-3 mt-3">{designError}</p>}
          </div>
        </div>
      </div>
    </div>
  )
}
