import { Link, useNavigate } from 'react-router-dom'
import { Trash2, Minus, Plus, ShoppingBag, ArrowLeft, FileCheck2, PenTool } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { formatToman } from '../utils/format'
import { BASE_URL } from '../api/axios'

export default function Cart() {
  const { items, updateItem, removeFromCart, cartTotal, unitPrice } = useCart()
  const navigate = useNavigate()

  const resolveImg = (path) => (path ? (path.startsWith('http') ? path : `${BASE_URL}${path}`) : null)

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <ShoppingBag size={56} className="mx-auto text-ink-200 mb-4" />
        <h1 className="text-xl font-bold text-ink-800 mb-2">سبد خرید شما خالی است</h1>
        <p className="text-ink-400 mb-6">هنوز محصولی به سبد خرید اضافه نکرده‌اید.</p>
        <Link to="/shop" className="inline-flex items-center gap-2 bg-ink-800 text-white font-bold px-6 py-3 rounded-xl">
          مشاهده محصولات <ArrowLeft size={16} />
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-2xl font-black text-ink-800 mb-6">سبد خرید</h1>
      <div className="grid lg:grid-cols-[1fr_320px] gap-8">
        <div className="space-y-4">
          {items.map((item) => (
            <div key={item.cartItemId} className="bg-white rounded-2xl shadow-card p-4 flex gap-4">
              <div className="w-20 h-20 rounded-xl bg-ink-50 overflow-hidden shrink-0">
                {item.product.thumbnail ? (
                  <img src={resolveImg(item.product.thumbnail)} alt="" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-ink-200">
                    <ShoppingBag size={24} />
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="font-bold text-ink-800 truncate">{item.product.name}</h3>
                    {item.variant && <p className="text-xs text-ink-400">{item.variant.title}</p>}
                    {item.designOption === 'upload' && (
                      <p className="text-xs text-emerald-600 flex items-center gap-1 mt-1">
                        <FileCheck2 size={13} /> {item.designFile?.name || item.designFileName || 'فایل طرح ضمیمه شد'}
                      </p>
                    )}
                    {item.designOption === 'custom' && (
                      <p className="text-xs text-purple-600 flex items-center gap-1 mt-1">
                        <PenTool size={13} /> درخواست طراحی اختصاصی
                      </p>
                    )}
                  </div>
                  <button onClick={() => removeFromCart(item.cartItemId)} className="text-ink-300 hover:text-rose-500 shrink-0">
                    <Trash2 size={18} />
                  </button>
                </div>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateItem(item.cartItemId, { quantity: Math.max(1, item.quantity - 1) })}
                      className="w-7 h-7 rounded-md bg-paper flex items-center justify-center"
                    >
                      <Minus size={13} />
                    </button>
                    <span className="font-ticket text-sm w-5 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateItem(item.cartItemId, { quantity: item.quantity + 1 })}
                      className="w-7 h-7 rounded-md bg-paper flex items-center justify-center"
                    >
                      <Plus size={13} />
                    </button>
                  </div>
                  <span className="font-ticket font-bold text-ink-800">{formatToman(unitPrice(item) * item.quantity)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-card p-5 h-fit lg:sticky lg:top-24">
          <h3 className="font-bold text-ink-800 mb-4">خلاصه سفارش</h3>
          <div className="flex justify-between text-sm text-ink-500 mb-2">
            <span>جمع اقلام</span>
            <span className="font-ticket">{formatToman(cartTotal)}</span>
          </div>
          <div className="flex justify-between text-sm text-ink-500 mb-4">
            <span>هزینه ارسال</span>
            <span>پس از ثبت سفارش</span>
          </div>
          <div className="ticket-perforation mb-4" />
          <div className="flex justify-between font-bold text-ink-800 mb-5">
            <span>مبلغ قابل پرداخت</span>
            <span className="font-ticket text-lg">{formatToman(cartTotal)}</span>
          </div>
          <button
            onClick={() => navigate('/checkout')}
            className="w-full bg-gold hover:bg-gold-600 transition-colors text-white font-bold py-3 rounded-xl"
          >
            ادامه فرآیند خرید
          </button>
        </div>
      </div>
    </div>
  )
}
