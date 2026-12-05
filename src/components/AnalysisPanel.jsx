import { useEffect, useState } from 'react'
import { Check, Crop, Loader2, ScanLine, ShieldCheck, Sparkles } from 'lucide-react'
import Skeleton from './ui/Skeleton'
import { useI18n } from '../i18n'

const STEPS = [
  { label: 'Checking photo quality', icon: ScanLine },
  { label: 'Reading leaf colour and spot patterns', icon: Sparkles },
  { label: 'Comparing with the crop disease library', icon: Crop },
  { label: 'Preparing simple guidance', icon: ShieldCheck },
]

const STEP_DELAYS = [700, 1600, 2400, 3100]

export default function AnalysisPanel({ cropName }) {
  const [active, setActive] = useState(0)
  const { t, isHindi } = useI18n()

  useEffect(() => {
    const timers = STEP_DELAYS.map((delay, index) => setTimeout(() => setActive(index + 1), delay))
    return () => timers.forEach(clearTimeout)
  }, [])

  return (
    <div
      className="card-surface overflow-hidden p-5 sm:p-7"
      role="status"
      aria-live="polite"
      aria-label={t('Analysing your crop photo')}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <span className="relative grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-forest text-mint">
          <Loader2 className="h-7 w-7 animate-spin" aria-hidden="true" />
        </span>
        <div>
          <h2 className="text-xl font-bold text-forest">{t('Analysing your crop photo…')}</h2>
          <p className="mt-1 text-sm text-ink-soft">
            {t('Checking a {crop} leaf. This demonstration takes a few seconds.', {
              crop: cropName ? t(cropName) : t('crop'),
            })}
          </p>
        </div>
      </div>

      <div className="mt-5 h-2 overflow-hidden rounded-full bg-mint" aria-hidden="true">
        <div
          className="h-full rounded-full bg-leaf transition-[width] duration-700 ease-out"
          style={{ width: `${Math.min(100, 12 + active * 24)}%` }}
        />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <ol className="space-y-3">
          {STEPS.map((step, index) => {
            const done = index < active
            const current = index === active
            const Icon = step.icon
            return (
              <li key={step.label} className="flex items-center gap-3">
                <span
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-colors ${
                    done
                      ? 'border-leaf bg-leaf text-white'
                      : current
                        ? 'border-leaf bg-mint text-forest'
                        : 'border-line bg-white text-ink-soft/60'
                  }`}
                >
                  {done ? (
                    <Check className="h-4 w-4" aria-hidden="true" />
                  ) : current ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  )}
                </span>
                <span
                  className={`text-sm ${done || current ? 'font-medium text-forest' : 'text-ink-soft/70'}`}
                >
                  {t(step.label)}
                </span>
              </li>
            )
          })}
        </ol>

        <div className="rounded-2xl border border-line bg-cream/70 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-soft">
            {t('Preparing report')}
          </p>
          <div className="mt-3 space-y-2.5">
            <Skeleton className="h-4 w-4/5" />
            <Skeleton className="h-4 w-3/5" />
            <Skeleton className="h-16 w-full rounded-lg" />
            <Skeleton className="h-4 w-2/3" />
          </div>
        </div>
      </div>

      <p className="mt-5 rounded-xl bg-mint-soft px-3 py-2 text-center text-xs text-forest">
        {t('Demonstration only — no photo leaves your device.')}
      </p>
      {isHindi ? <span className="sr-only">जाँच जारी है</span> : null}
    </div>
  )
}
