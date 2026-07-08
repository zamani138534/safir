export default function Loader({ label = 'در حال بارگذاری...' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-ink-500">
      <div className="w-10 h-10 rounded-full border-4 border-ink-100 border-t-gold animate-spin" />
      <span className="text-sm">{label}</span>
    </div>
  )
}
