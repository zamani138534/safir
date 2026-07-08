import { useEffect, useState } from 'react'
import { Users } from 'lucide-react'
import { fetchAllUsers } from '../../api/auth'
import { formatDate } from '../../utils/format'
import Loader from '../../components/common/Loader'

export default function AdminUsers() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAllUsers().then((data) => setUsers(data.results || data)).finally(() => setLoading(false))
  }, [])

  if (loading) return <Loader />

  return (
    <div>
      <h1 className="text-xl font-black text-ink-800 mb-6">کاربران</h1>
      <div className="bg-white rounded-2xl shadow-card overflow-x-auto">
        <table className="w-full text-sm min-w-[560px]">
          <thead>
            <tr className="text-right text-ink-400 border-b border-paper-dark">
              <th className="p-4 font-semibold">نام</th>
              <th className="p-4 font-semibold">نام کاربری</th>
              <th className="p-4 font-semibold">موبایل</th>
              <th className="p-4 font-semibold">نقش</th>
              <th className="p-4 font-semibold">تاریخ عضویت</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-paper-dark">
            {users.map((u) => (
              <tr key={u.id}>
                <td className="p-4 font-semibold text-ink-800 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-ink-50 text-ink-400 flex items-center justify-center"><Users size={14} /></span>
                  {u.first_name || u.last_name ? `${u.first_name} ${u.last_name}` : '-'}
                </td>
                <td className="p-4 text-ink-500">{u.username}</td>
                <td className="p-4 font-ticket text-ink-500">{u.phone_number}</td>
                <td className="p-4">
                  <span className={`text-xs font-bold px-2 py-1 rounded-full ${u.is_staff ? 'bg-gold/10 text-gold-600' : 'bg-ink-50 text-ink-500'}`}>
                    {u.is_staff ? 'مدیر' : 'مشتری'}
                  </span>
                </td>
                <td className="p-4 text-ink-400 text-xs">{formatDate(u.created_at)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {users.length === 0 && <p className="text-center text-ink-400 py-10 text-sm">کاربری یافت نشد.</p>}
      </div>
    </div>
  )
}
