import { PenTool, Printer, Truck, ShieldCheck } from 'lucide-react'

export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <span className="text-gold font-bold text-xs">درباره ما</span>
      <h1 className="text-2xl sm:text-3xl font-black text-ink-800 mb-5">دفتر خدمات تبلیغاتی چاپ سفیر</h1>
      <p className="text-ink-500 leading-8 mb-6">
        چاپ سفیر با سال‌ها تجربه در زمینه طراحی گرافیک و چاپ، خدماتی از جمله ساخت بنر، پوستر، کارت ویزیت،
        تراکت و کاتالوگ را به‌صورت آنلاین ارائه می‌دهد. هدف ما ساده‌کردن مسیر تبلیغات کسب‌وکار شماست؛
        از طراحی اولیه تا چاپ نهایی و ارسال به درب منزل یا محل کار.
      </p>
      <div className="grid sm:grid-cols-2 gap-5">
        {[
          { icon: PenTool, title: 'طراحی حرفه‌ای', desc: 'تیم طراحی ما با درک نیاز برند شما طرحی متناسب می‌سازد.' },
          { icon: Printer, title: 'چاپ باکیفیت', desc: 'استفاده از دستگاه‌های روز دنیا برای چاپی واضح و ماندگار.' },
          { icon: Truck, title: 'ارسال سریع', desc: 'ارسال به سراسر ایران با پست پیشتاز و تیپاکس.' },
          { icon: ShieldCheck, title: 'ضمانت رضایت', desc: 'در صورت وجود ایراد چاپ، سفارش شما مجددا و رایگان چاپ می‌شود.' },
        ].map(({ icon: Icon, title, desc }) => (
          <div key={title} className="bg-white rounded-2xl shadow-card p-5 flex gap-3">
            <Icon className="text-gold shrink-0" size={22} />
            <div>
              <h3 className="font-bold text-ink-800 mb-1">{title}</h3>
              <p className="text-sm text-ink-500 leading-6">{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
