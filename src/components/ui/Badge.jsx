const TONES = {
  success: 'bg-mint text-forest border-mint',
  brand: 'bg-forest text-white border-forest',
  warning: 'bg-harvest-soft text-[#715200] border-[#f4e08a]',
  danger: 'bg-red-50 text-red-700 border-red-200',
  neutral: 'bg-cream text-ink-soft border-line',
  outline: 'bg-white text-forest border-line',
}

export default function Badge({ children, tone = 'success', className = '', icon: Icon }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${
        TONES[tone] || TONES.success
      } ${className}`}
    >
      {Icon ? <Icon className="h-3.5 w-3.5" aria-hidden="true" /> : null}
      {children}
    </span>
  )
}
