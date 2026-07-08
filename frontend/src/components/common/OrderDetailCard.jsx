import { FileDown, PenTool, Ban, Truck, User } from 'lucide-react'
import StatusBadge from './StatusBadge'
import { formatToman, formatDate } from '../../utils/format'
import { BASE_URL } from '../../api/axios'

const STATUS_OPTIONS = [
  ['pending', 'در انتظار پرداخت'],
  ['confirmed', 'تایید شده'],
  ['design_review', 'در حال بررسی طرح'],
  ['printing', 'در حال چاپ/تولید'],
  ['shipped', 'ارسال شده'],
  ['delivered', 'تحویل داده شده'],
  ['cancelled', 'لغو شده'],
]

export default function OrderDetailCard({ order, isAdmin = false, onStatusChange, statusUpdating }) {
  if (!order) return null
  const resolveUrl = (path) => (path?.startsWith('http') ? path : `${BASE_URL}${path}`)

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-card p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="font-ticket text-lg font-black text-ink-800">سفارش #{order.order_code}</span>
          <p className="text-xs text-ink-400 mt-1">ثبت شده در {formatDate(order.created_at)}</p>
        </div>
        {isAdmin ? (
          <select
            value={order.status}
            disabled={statusUpdating}
            onChange={(e) => onStatusChange?.(e.target.value)}
            className="border border-paper-dark rounded-xl px-3 py-2 text-sm font-semibold outline-none focus:border-gold disabled:opacity-50"
          >
            {STATUS_OPTIONS.map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        ) : (
          <StatusBadge status={order.status} label={order.status_display} />
        )}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-card p-5">
          <h3 className="font-bold text-ink-800 mb-3 flex items-center gap-2"><Truck size={16} className="text-gold" /> اطلاعات ارسال</h3>
          <dl className="text-sm text-ink-600 space-y-1.5">
            <div className="flex justify-between"><dt className="text-ink-400">گیرنده</dt><dd className="font-semibold">{order.full_name}</dd></div>
            <div className="flex justify-between"><dt className="text-ink-400">تماس</dt><dd className="font-ticket">{order.phone_number}</dd></div>
            <div className="flex justify-between"><dt className="text-ink-400">شهر</dt><dd>{order.city}</dd></div>
            <div className="flex justify-between"><dt className="text-ink-400">کد پستی</dt><dd className="font-ticket">{order.postal_code || '-'}</dd></div>
            <div className="pt-1"><dt className="text-ink-400 mb-1">آدرس</dt><dd>{order.address}</dd></div>
            {order.customer_note && <div className="pt-1"><dt className="text-ink-400 mb-1">توضیحات</dt><dd>{order.customer_note}</dd></div>}
          </dl>
        </div>

        {isAdmin && (
          <div className="bg-white rounded-2xl shadow-card p-5">
            <h3 className="font-bold text-ink-800 mb-3 flex items-center gap-2"><User size={16} className="text-gold" /> اطلاعات مشتری</h3>
            <dl className="text-sm text-ink-600 space-y-1.5">
              <div className="flex justify-between"><dt className="text-ink-400">نام کاربری/نام</dt><dd className="font-semibold">{order.customer_name || '-'}</dd></div>
              <div className="flex justify-between"><dt className="text-ink-400">تلفن ثبت‌شده</dt><dd className="font-ticket">{order.customer_phone || '-'}</dd></div>
            </dl>
          </div>
        )}
      </div>

      <div className="bg-white rounded-2xl shadow-card p-5">
        <h3 className="font-bold text-ink-800 mb-4">اقلام سفارش</h3>
        <div className="divide-y divide-paper-dark">
          {order.items?.map((item) => (
            <div key={item.id} className="py-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-semibold text-ink-800">{item.product_name}</p>
                {item.variant_title && <p className="text-xs text-ink-400">{item.variant_title} · {item.quantity} عدد</p>}
                {item.design_option === 'upload' && item.design_file && (
                  <a
                    href={resolveUrl(item.design_file)}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-emerald-600 flex items-center gap-1 mt-1 font-semibold"
                  >
                    <FileDown size={13} /> دانلود فایل طرح
                  </a>
                )}
                {item.design_option === 'upload' && !item.design_file && (
                  <p className="text-xs text-amber-600 flex items-center gap-1 mt-1"><Ban size={13} /> منتظر آپلود فایل طرح</p>
                )}
                {item.design_option === 'custom' && (
                  <p className="text-xs text-purple-600 flex items-center gap-1 mt-1"><PenTool size={13} /> {item.design_notes || 'درخواست طراحی اختصاصی'}</p>
                )}
              </div>
              <span className="font-ticket font-semibold text-ink-800">{formatToman(item.unit_price * item.quantity)}</span>
            </div>
          ))}
        </div>
        <div className="ticket-perforation my-4" />
        <div className="flex justify-between font-bold text-ink-800">
          <span>مبلغ کل</span>
          <span className="font-ticket text-lg">{formatToman(order.total_price)}</span>
        </div>
      </div>
    </div>
  )
}
