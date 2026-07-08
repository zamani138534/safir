import { Link } from 'react-router-dom'
import { ArrowLeft, Frown } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <Frown size={56} className="text-ink-200 mb-4" />
      <h1 className="text-3xl font-black text-ink-800 mb-2">۴۰۴</h1>
      <p className="text-ink-400 mb-6">صفحه مورد نظر پیدا نشد.</p>
      <Link to="/" className="inline-flex items-center gap-2 bg-ink-800 text-white font-bold px-6 py-3 rounded-xl">
        بازگشت به خانه <ArrowLeft size={16} />
      </Link>
    </div>
  )
}
