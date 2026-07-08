import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { ShoppingCart, Menu, X, User, LayoutDashboard, LogOut, Printer } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useCart } from '../../context/CartContext'
import { toPersianDigits } from '../../utils/format'

const NAV_LINKS = [
  { to: '/', label: 'خانه' },
  { to: '/shop', label: 'فروشگاه' },
  { to: '/about', label: 'درباره ما' },
  { to: '/contact', label: 'تماس با ما' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { user, isAuthenticated, isAdmin, logout } = useAuth()
  const { cartCount } = useCart()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    setMenuOpen(false)
    navigate('/')
  }

  return (
    <header className="sticky top-0 z-40 bg-ink-800 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 font-extrabold text-lg shrink-0">
            <span className="w-9 h-9 rounded-lg bg-gold flex items-center justify-center">
              <Printer size={18} />
            </span>
            چاپ سفیر
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `px-3.5 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive ? 'bg-white/10 text-gold' : 'text-white/85 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link to="/cart" className="relative p-2 rounded-md hover:bg-white/10 transition-colors" aria-label="سبد خرید">
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -left-1 bg-gold text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {toPersianDigits(cartCount)}
                </span>
              )}
            </Link>

            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setMenuOpen((v) => !v)}
                  className="flex items-center gap-2 p-2 rounded-md hover:bg-white/10 transition-colors"
                >
                  <User size={20} />
                  <span className="hidden sm:inline text-sm font-medium">{user?.first_name || user?.username}</span>
                </button>
                {menuOpen && (
                  <div
                    className="absolute left-0 mt-2 w-52 bg-white text-ink-800 rounded-xl shadow-card-hover py-2 text-sm"
                    onMouseLeave={() => setMenuOpen(false)}
                  >
                    {isAdmin && (
                      <Link to="/admin" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 px-4 py-2 hover:bg-paper">
                        <LayoutDashboard size={16} /> پنل مدیریت
                      </Link>
                    )}
                    <Link to="/account" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 px-4 py-2 hover:bg-paper">
                      <User size={16} /> پنل کاربری
                    </Link>
                    <button onClick={handleLogout} className="w-full flex items-center gap-2 px-4 py-2 hover:bg-paper text-rose-600 text-right">
                      <LogOut size={16} /> خروج از حساب
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="hidden sm:inline-flex bg-gold hover:bg-gold-600 transition-colors text-white text-sm font-semibold px-4 py-2 rounded-md">
                ورود / ثبت‌نام
              </Link>
            )}

            <button className="md:hidden p-2 rounded-md hover:bg-white/10" onClick={() => setOpen((v) => !v)} aria-label="منو">
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-white/10 px-4 py-3 flex flex-col gap-1 bg-ink-800">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `px-3 py-2.5 rounded-md text-sm font-medium ${isActive ? 'bg-white/10 text-gold' : 'text-white/85'}`
              }
            >
              {link.label}
            </NavLink>
          ))}
          {!isAuthenticated && (
            <Link to="/login" onClick={() => setOpen(false)} className="mt-1 bg-gold text-white text-sm font-semibold px-4 py-2.5 rounded-md text-center">
              ورود / ثبت‌نام
            </Link>
          )}
        </div>
      )}
    </header>
  )
}
