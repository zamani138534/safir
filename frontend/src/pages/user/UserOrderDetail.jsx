import { useEffect, useState } from 'react'
import { useParams, useLocation, Link } from 'react-router-dom'
import { ArrowRight, PartyPopper } from 'lucide-react'
import { fetchOrder } from '../../api/orders'
import OrderDetailCard from '../../components/common/OrderDetailCard'
import Loader from '../../components/common/Loader'

export default function UserOrderDetail() {
  const { id } = useParams()
  const location = useLocation()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchOrder(id).then(setOrder).finally(() => setLoading(false))
  }, [id])

  if (loading) return <Loader />
  if (!order) return <p className="text-center text-ink-400 py-16">سفارش پیدا نشد.</p>

  return (
    <div>
      <Link to="/account/orders" className="inline-flex items-center gap-1.5 text-sm text-ink-500 hover:text-gold mb-4">
        <ArrowRight size={15} /> بازگشت به سفارش‌ها
      </Link>
      {location.state?.justPlaced && (
        <div className="bg-emerald-50 text-emerald-700 rounded-xl p-4 mb-5 flex items-center gap-2 text-sm font-semibold">
          <PartyPopper size={18} /> سفارش شما با موفقیت ثبت شد! به‌زودی همکاران ما با شما تماس می‌گیرند.
        </div>
      )}
      <OrderDetailCard order={order} />
    </div>
  )
}
