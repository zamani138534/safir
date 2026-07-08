import { Link } from 'react-router-dom'
import { getIcon } from '../../utils/icons'

export default function CategoryCard({ category }) {
  const Icon = getIcon(category.icon)
  return (
    <Link
      to={`/shop?category=${category.slug}`}
      className="group flex flex-col items-center gap-3 bg-white rounded-2xl p-5 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
    >
      <div className="w-14 h-14 rounded-xl bg-ink-50 text-ink-700 flex items-center justify-center group-hover:bg-gold group-hover:text-white transition-colors duration-300">
        <Icon size={26} strokeWidth={1.6} />
      </div>
      <span className="text-sm font-bold text-ink-800 text-center">{category.name}</span>
      {typeof category.product_count === 'number' && (
        <span className="text-[11px] text-ink-400 font-ticket">{category.product_count} محصول</span>
      )}
    </Link>
  )
}
