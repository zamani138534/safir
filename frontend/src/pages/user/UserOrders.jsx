import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { PackageSearch } from 'lucide-react'
import { fetchMyOrders } from '../../api/orders'
import StatusBadge from '../../components/common/StatusBadge'
import Loader from '../../components/common/Loader'
import { formatToman, formatDate } from '../../utils/format'

export default function UserOrders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchMyOrders().then((data) => setOrders(data.results || data)).finally(() => setLoading(false))
  }, [])

  if (loading) return <Loader />

  return (
    <div>
      <h1 className="text-xl font-black text-ink-800 mb-6">سفارش‌های من</h1>
      {orders.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-card p-12 text-center">
          <PackageSearch size={40} className="text-ink-200 mx-auto mb-3" />
          <p className="text-ink-400">هنوز سفارشی ثبت نکرده‌اید.</p>
          <Link to="/shop" className="inline-block mt-4 text-gold font-bold text-sm">مشاهده محصولات</Link>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-card divide-y divide-paper-dark overflow-hidden">
          {orders.map((order) => (
            <Link
              key={order.id}
              to={`/account/orders/${order.id}`}
              className="flex flex-wrap items-center justify-between gap-3 p-4 hover:bg-paper transition-colors"
            >
              <div>
                <span className="font-ticket font-bold text-ink-800">سفارش #{order.order_code}</span>
                <p className="text-xs text-ink-400 mt-0.5">{formatDate(order.created_at)} · {order.items_count} قلم</p>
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
