import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ClipboardList, Clock, Truck, Wallet, Users, ArrowLeft } from 'lucide-react'
import { fetchAdminStats } from '../../api/orders'
import StatusBadge from '../../components/common/StatusBadge'
import Loader from '../../components/common/Loader'
import { formatToman, formatDate } from '../../utils/format'

export default function AdminDashboard() {
  const [stats, setStats] = useState(null)

  useEffect(() => {
    fetchAdminStats().then(setStats)
  }, [])

  if (!stats) return <Loader />

  const cards = [
    { icon: ClipboardList, label: 'کل سفارش‌ها', value: stats.total_orders, color: 'text-ink-700' },
    { icon: Clock, label: 'در انتظار پرداخت', value: stats.pending_orders, color: 'text-amber-600' },
    { icon: Truck, label: 'در حال پردازش', value: stats.processing_orders, color: 'text-sky-600' },
    { icon: Wallet, label: 'مجموع فروش', value: formatToman(stats.total_revenue), color: 'text-emerald-600', wide: true },
    { icon: Users, label: 'تعداد مشتریان', value: stats.total_customers, color: 'text-purple-600' },
  ]

  return (
    <div>
      <h1 className="text-xl font-black text-ink-800 mb-6">داشبورد مدیریت</h1>
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        {cards.map(({ icon: Icon, label, value, color, wide }) => (
          <div key={label} className={`bg-white rounded-2xl shadow-card p-5 ${wide ? 'col-span-2' : ''}`}>
            <Icon size={20} className={color} />
            <p className={`font-ticket font-black mt-3 ${wide ? 'text-xl' : 'text-2xl'} text-ink-800`}>{value}</p>
            <p className="text-xs text-ink-400 mt-1">{label}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-card p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-ink-800">آخرین سفارش‌ها</h3>
          <Link to="/admin/orders" className="text-sm text-gold font-semibold flex items-center gap-1">
            مشاهده همه <ArrowLeft size={14} />
          </Link>
        </div>
        {stats.recent_orders.length === 0 ? (
          <p className="text-sm text-ink-400 py-6 text-center">هنوز سفارشی ثبت نشده است.</p>
        ) : (
          <div className="space-y-2">
            {stats.recent_orders.map((order) => (
              <Link
                key={order.id}
                to={`/admin/orders/${order.id}`}
                className="flex items-center justify-between p-3 rounded-xl hover:bg-paper transition-colors"
              >
                <div>
                  <span className="font-ticket text-sm font-bold text-ink-800">#{order.order_code}</span>
                  <p className="text-xs text-ink-400">{order.full_name} · {formatDate(order.created_at)}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-ticket text-sm">{formatToman(order.total_price)}</span>
                  <StatusBadge status={order.status} label={order.status} />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
