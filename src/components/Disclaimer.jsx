import { ShieldAlert } from 'lucide-react'
import { useI18n } from '../i18n'

const DISCLAIMER_TEXT =
  'AI-generated assessments are preliminary and may not always be accurate. Consult an agricultural expert before taking treatment decisions.'

export default function Disclaimer({ className = '', compact = false }) {
  const { t } = useI18n()

  return (
    <aside
      className={`rounded-2xl border border-[#f2de86] bg-harvest-soft/80 ${compact ? 'p-4' : 'p-5'} ${className}`}
      aria-label={t('Important disclaimer')}
    >
      <div className="flex items-start gap-3">
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#a47a00]" aria-hidden="true" />
        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.1em] text-[#6b4e00]">{t('Important disclaimer')}</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[#5c4500]">{t(DISCLAIMER_TEXT)}</p>
        </div>
      </div>
    </aside>
  )
}

export { DISCLAIMER_TEXT }
