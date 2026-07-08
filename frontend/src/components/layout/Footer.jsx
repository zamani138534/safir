import { Link } from 'react-router-dom'
import { Printer, Phone, Mail, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-ink-900 text-white/80 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2 font-extrabold text-lg text-white mb-3">
            <span className="w-8 h-8 rounded-lg bg-gold flex items-center justify-center">
              <Printer size={16} />
            </span>
            چاپ سفیر
          </div>
          <p className="text-sm leading-6 text-white/60">
            دفتر خدمات تبلیغاتی و چاپ «چاپ سفیر»؛ از طراحی گرافیک تا چاپ و تحویل، همه در یک سفارش آنلاین.
          </p>
        </div>

        <div>
          <h4 className="text-white font-bold mb-3 text-sm">دسترسی سریع</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/shop" className="hover:text-gold transition-colors">فروشگاه</Link></li>
            <li><Link to="/about" className="hover:text-gold transition-colors">درباره ما</Link></li>
            <li><Link to="/contact" className="hover:text-gold transition-colors">تماس با ما</Link></li>
            <li><Link to="/account" className="hover:text-gold transition-colors">پیگیری سفارش</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-3 text-sm">دسته‌بندی‌های محبوب</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/shop?search=کارت ویزیت" className="hover:text-gold transition-colors">کارت ویزیت</Link></li>
            <li><Link to="/shop?search=بنر" className="hover:text-gold transition-colors">بنر تبلیغاتی</Link></li>
            <li><Link to="/shop?search=پوستر" className="hover:text-gold transition-colors">پوستر و پلاکارد</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-3 text-sm">ارتباط با ما</h4>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2"><Phone size={15} /> 025-37776505</li>
            <li className="flex items-center gap-2"><Phone size={15} /> 09300828289</li>
            <li className="flex items-center gap-2"><Mail size={15} /> info@chapsafir.ir</li>
            <li className="flex items-center gap-2"><MapPin size={15} /> قم,بلوار15 خرداد,خیابان روحانی بین کوچه 46 و 48</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/50">
        © تمامی حقوق برای دفتر تبلیغاتی چاپ سفیر محفوظ است.
      </div>
    </footer>
  )
}
