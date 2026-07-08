import { Link } from 'react-router-dom'
import { Layers } from 'lucide-react'
import { formatToman } from '../../utils/format'
import { BASE_URL } from '../../api/axios'

export default function ProductCard({ product }) {
  const imageUrl = product.thumbnail
    ? (product.thumbnail.startsWith('http') ? product.thumbnail : `${BASE_URL}${product.thumbnail}`)
    : null

  return (
    <Link
      to={`/shop/${product.slug}`}
      className="ticket-card group shadow-card hover:shadow-card-hover transition-shadow duration-300 flex flex-col"
    >
      <div className="relative aspect-[4/3] bg-ink-50 overflow-hidden">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-ink-200">
            <Layers size={48} strokeWidth={1.2} />
          </div>
        )}
        {product.is_featured && (
          <span className="absolute top-3 right-3 bg-gold text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-sm">
            پیشنهاد ویژه
          </span>
        )}
      </div>

      <div className="p-4 flex flex-col gap-1">
        <span className="text-[11px] font-semibold text-ink-400 tracking-wide">{product.category_name}</span>
        <h3 className="font-bold text-ink-800 leading-snug line-clamp-1">{product.name}</h3>
        <p className="text-xs text-ink-400 line-clamp-2 min-h-[2rem]">{product.short_description}</p>
      </div>

      <div className="ticket-perforation mx-4" />

      <div className="p-4 pt-3 flex items-center justify-end">
        <span className="font-ticket font-semibold text-ink-800">{formatToman(product.min_price ?? product.base_price)}</span>
      </div>
    </Link>
  )
}
