const STATUS_STYLES = {
  pending: 'bg-amber-50 text-amber-700 ring-amber-200',
  confirmed: 'bg-sky-50 text-sky-700 ring-sky-200',
  design_review: 'bg-purple-50 text-purple-700 ring-purple-200',
  printing: 'bg-ink-50 text-ink-700 ring-ink-200',
  shipped: 'bg-indigo-50 text-indigo-700 ring-indigo-200',
  delivered: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  cancelled: 'bg-rose-50 text-rose-700 ring-rose-200',
}

export default function StatusBadge({ status, label }) {
  const cls = STATUS_STYLES[status] || 'bg-gray-100 text-gray-700 ring-gray-200'
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ring-1 ${cls}`}>
      {label}
    </span>
  )
}
