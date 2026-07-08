import { NavLink, Outlet } from 'react-router-dom'
import { LayoutDashboard, PackageSearch, UserCog } from 'lucide-react'

const LINKS = [
  { to: '/account', label: 'داشبورد', icon: LayoutDashboard, end: true },
  { to: '/account/orders', label: 'سفارش‌های من', icon: PackageSearch },
  { to: '/account/profile', label: 'اطلاعات حساب', icon: UserCog },
]

export default function UserLayout() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 md:grid-cols-[240px_1fr] gap-6">
      <aside className="bg-white rounded-2xl shadow-card p-3 h-fit md:sticky md:top-24">
        <nav className="flex md:flex-col gap-1 overflow-x-auto scrollbar-thin">
          {LINKS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-colors ${
                  isActive ? 'bg-ink-800 text-white' : 'text-ink-600 hover:bg-paper'
                }`
              }
            >
              <Icon size={17} /> {label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <main className="min-w-0">
        <Outlet />
      </main>
    </div>
  )
}
