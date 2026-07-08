import { NavLink, Outlet, Link } from 'react-router-dom'
import { LayoutDashboard, Package, Tags, ClipboardList, Users, Printer, ArrowRight } from 'lucide-react'

const LINKS = [
  { to: '/admin', label: 'داشبورد', icon: LayoutDashboard, end: true },
  { to: '/admin/products', label: 'محصولات', icon: Package },
  { to: '/admin/categories', label: 'دسته‌بندی‌ها', icon: Tags },
  { to: '/admin/orders', label: 'سفارش‌ها', icon: ClipboardList },
  { to: '/admin/users', label: 'کاربران', icon: Users },
]

export default function AdminLayout() {
  return (
    <div className="min-h-screen bg-paper flex" dir="rtl">
      <aside className="w-64 bg-ink-800 text-white flex-col hidden lg:flex shrink-0">
        <div className="h-16 flex items-center gap-2 px-5 font-extrabold border-b border-white/10">
          <span className="w-8 h-8 rounded-lg bg-gold flex items-center justify-center">
            <Printer size={16} />
          </span>
          پنل مدیریت چاپ سفیر
        </div>
        <nav className="flex-1 p-3 flex flex-col gap-1">
          {LINKS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  isActive ? 'bg-white/10 text-gold' : 'text-white/80 hover:bg-white/5'
                }`
              }
            >
              <Icon size={17} /> {label}
            </NavLink>
          ))}
        </nav>
        <Link to="/" className="flex items-center gap-2 px-5 py-4 text-sm text-white/60 hover:text-white border-t border-white/10">
          <ArrowRight size={16} /> بازگشت به فروشگاه
        </Link>
      </aside>

      <div className="flex-1 min-w-0">
        <div className="lg:hidden bg-ink-800 text-white h-14 flex items-center px-4 font-bold gap-2">
          <Printer size={18} className="text-gold" /> پنل مدیریت چاپ سفیر
        </div>
        <div className="lg:hidden bg-white border-b flex overflow-x-auto scrollbar-thin px-2">
          {LINKS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-1.5 px-3.5 py-3 text-xs font-semibold whitespace-nowrap border-b-2 ${
                  isActive ? 'border-gold text-ink-800' : 'border-transparent text-ink-400'
                }`
              }
            >
              <Icon size={15} /> {label}
            </NavLink>
          ))}
        </div>
        <main className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
