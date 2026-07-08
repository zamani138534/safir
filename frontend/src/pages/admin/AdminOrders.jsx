import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { fetchMyOrders } from '../../api/orders'
import StatusBadge from '../../components/common/StatusBadge'
import Loader from '../../components/common/Loader'
import { formatToman, formatDate } from '../../utils/format'

const STATUS_FILTERS = [
  ['', 'همه'], ['pending', 'در انتظار پرداخت'], ['confirmed', 'تایید شده'],
  ['design_review', 'بررسی طرح'], ['printing', 'در حال چاپ'], ['shipped', 'ارسال شده'],
  ['delivered', 'تحویل شده'], ['cancelled', 'لغو شده'],
]

export default function AdminOrders() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const activeStatus = searchParams.get('status') || ''

  useEffect(() => {
    setLoading(true)
    const params = activeStatus ? { status: activeStatus } : {}
    fetchMyOrders(params).then((data) => setOrders(data.results || data)).finally(() => setLoading(false))
  }, [activeStatus])

  const setStatus = (status) => {
    const next = new URLSearchParams(searchParams)
    if (status) next.set('status', status); else next.delete('status')
    setSearchParams(next)
  }

  return (
    <div>
      <h1 className="text-xl font-black text-ink-800 mb-4">سفارش‌ها</h1>

      <div className="flex flex-wrap gap-2 mb-6">
        {STATUS_FILTERS.map(([value, label]) => (
          <button
            key={value}
            onClick={() => setStatus(value)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${
              activeStatus === value ? 'bg-ink-800 text-white' : 'bg-white text-ink-500 hover:bg-paper-dark'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {loading ? <Loader /> : orders.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-card p-10 text-center text-ink-400">سفارشی با این وضعیت پیدا نشد.</div>
      ) : (
        <div className="bg-white rounded-2xl shadow-card divide-y divide-paper-dark overflow-hidden">
          {orders.map((order) => (
            <Link
              key={order.id}
              to={`/admin/orders/${order.id}`}
              className="flex flex-wrap items-center justify-between gap-3 p-4 hover:bg-paper transition-colors"
            >
              <div>
                <span className="font-ticket font-bold text-ink-800">#{order.order_code}</span>
                <p className="text-xs text-ink-400 mt-0.5">{order.customer_name || '-'} · {formatDate(order.created_at)}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-ticket text-sm font-semibold">{formatToman(order.total_price)}</span>
                <StatusBadge status={order.status} label={order.status_display} />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
