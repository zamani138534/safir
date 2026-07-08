import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { PackageSearch, Clock, CheckCircle2, ArrowLeft } from 'lucide-react'
import { fetchMyOrders } from '../../api/orders'
import { useAuth } from '../../context/AuthContext'
import StatusBadge from '../../components/common/StatusBadge'
import Loader from '../../components/common/Loader'
import { formatToman, formatDate } from '../../utils/format'

export default function UserDashboard() {
  const { user } = useAuth()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchMyOrders().then((data) => setOrders(data.results || data)).finally(() => setLoading(false))
  }, [])

  const pendingCount = orders.filter((o) => !['delivered', 'cancelled'].includes(o.status)).length
  const deliveredCount = orders.filter((o) => o.status === 'delivered').length

  return (
    <div>
      <h1 className="text-xl font-black text-ink-800 mb-1">سلام {user?.first_name || user?.username} 👋</h1>
      <p className="text-sm text-ink-400 mb-6">خلاصه فعالیت حساب کاربری شما</p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <StatCard icon={PackageSearch} label="کل سفارش‌ها" value={orders.length} />
        <StatCard icon={Clock} label="در حال پیگیری" value={pendingCount} />
        <StatCard icon={CheckCircle2} label="تحویل شده" value={deliveredCount} />
      </div>

      <div className="bg-white rounded-2xl shadow-card p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-ink-800">آخرین سفارش‌ها</h3>
          <Link to="/account/orders" className="text-sm text-gold font-semibold flex items-center gap-1">
            مشاهده همه <ArrowLeft size={14} />
          </Link>
        </div>
        {loading ? <Loader /> : orders.length === 0 ? (
          <p className="text-sm text-ink-400 py-6 text-center">هنوز سفارشی ثبت نکرده‌اید.</p>
        ) : (
          <div className="space-y-2">
            {orders.slice(0, 5).map((order) => (
              <Link
                key={order.id}
                to={`/account/orders/${order.id}`}
                className="flex items-center justify-between p-3 rounded-xl hover:bg-paper transition-colors"
              >
                <div>
                  <span className="font-ticket text-sm font-bold text-ink-800">#{order.order_code}</span>
                  <p className="text-xs text-ink-400">{formatDate(order.created_at)}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-ticket text-sm">{formatToman(order.total_price)}</span>
                  <StatusBadge status={order.status} label={order.status_display} />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function StatCard({ icon: Icon, label, value }) {
  return (
    <div className="bg-white rounded-2xl shadow-card p-5 flex items-center gap-4">
      <div className="w-11 h-11 rounded-xl bg-ink-50 text-ink-700 flex items-center justify-center shrink-0">
        <Icon size={20} />
      </div>
      <div>
        <p className="text-xs text-ink-400">{label}</p>
        <p className="text-xl font-black text-ink-800 font-ticket">{value}</p>
      </div>
    </div>
  )
}
