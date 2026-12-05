import { SEVERITY_LEVELS } from '../../lib/diagnosis'
import { useI18n } from '../../i18n'

const TONE_CLASS = {
  danger: 'border-red-200 bg-red-50 text-red-700',
  warning: 'border-[#f2de86] bg-harvest-soft text-[#6b4e00]',
  success: 'border-mint bg-mint text-forest',
  neutral: 'border-line bg-cream text-ink-soft',
}

const DOT_CLASS = {
  danger: 'bg-red-500',
  warning: 'bg-harvest',
  success: 'bg-leaf',
  neutral: 'bg-ink-soft',
}

export function SeverityBadge({ severity, className = '' }) {
  const { t } = useI18n()
  const level = SEVERITY_LEVELS[severity] || SEVERITY_LEVELS.unknown
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold ${TONE_CLASS[level.tone]} ${className}`}
    >
      <span className={`h-2 w-2 rounded-full ${DOT_CLASS[level.tone]}`} aria-hidden="true" />
      {t(level.label)}
    </span>
  )
}

const BAR_COLORS = {
  high: 'bg-leaf',
  medium: 'bg-harvest',
  low: 'bg-[#e07a2f]',
}

export function ConfidenceMeter({ level = 'medium', showDetail = true }) {
  const { t } = useI18n()
  const config = {
    high: {
      label: 'High confidence',
      bars: 3,
      detail: 'The visible pattern closely matches one entry in the demo library.',
    },
    medium: {
      label: 'Medium confidence',
      bars: 2,
      detail: 'A reasonable match, but similar diseases can look alike.',
    },
    low: {
      label: 'Low confidence',
      bars: 1,
      detail: 'The photo could not be matched clearly. Retake it or ask an expert.',
    },
  }[level] || { label: 'Low confidence', bars: 1, detail: '' }

  return (
    <div>
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-soft">
          {t('Confidence')}
        </span>
        <span className="text-sm font-semibold text-forest">{t(config.label)}</span>
      </div>
      <div className="mt-2 flex gap-1.5" aria-hidden="true">
        {[0, 1, 2].map((index) => (
          <span
            key={index}
            className={`h-2 flex-1 rounded-full ${index < config.bars ? BAR_COLORS[level] || BAR_COLORS.medium : 'bg-line'}`}
          />
        ))}
      </div>
      {showDetail ? <p className="mt-2 text-xs leading-relaxed text-ink-soft">{t(config.detail)}</p> : null}
      <span className="sr-only">{t('Confidence level: {level}', { level: t(config.label) })}</span>
    </div>
  )
}
