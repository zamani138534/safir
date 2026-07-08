import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { fetchOrder, updateOrderStatus } from '../../api/orders'
import OrderDetailCard from '../../components/common/OrderDetailCard'
import Loader from '../../components/common/Loader'

export default function AdminOrderDetail() {
  const { id } = useParams()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState(false)

  useEffect(() => {
    fetchOrder(id).then(setOrder).finally(() => setLoading(false))
  }, [id])

  const handleStatusChange = async (status) => {
    setUpdating(true)
    try {
      const updated = await updateOrderStatus(id, status)
      setOrder((prev) => ({ ...prev, status: updated.status }))
    } finally {
      setUpdating(false)
    }
  }

  if (loading) return <Loader />
  if (!order) return <p className="text-center text-ink-400 py-16">سفارش پیدا نشد.</p>

  return (
    <div>
      <Link to="/admin/orders" className="inline-flex items-center gap-1.5 text-sm text-ink-500 hover:text-gold mb-4">
        <ArrowRight size={15} /> بازگشت به سفارش‌ها
      </Link>
      <OrderDetailCard order={order} isAdmin onStatusChange={handleStatusChange} statusUpdating={updating} />
    </div>
  )
}
