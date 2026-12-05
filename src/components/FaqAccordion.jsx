import { ChevronDown } from 'lucide-react'
import { useI18n } from '../i18n'

export default function FaqAccordion({ items, idPrefix = 'faq' }) {
  const { t } = useI18n()

  return (
    <div className="divide-y divide-line overflow-hidden rounded-3xl border border-line bg-white shadow-card">
      {items.map((item, index) => (
        <details key={item.question} className="group" name={idPrefix} id={`${idPrefix}-${index + 1}`}>
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-mint-soft/70 sm:px-6 [&::-webkit-details-marker]:hidden">
            <span className="text-[0.975rem] font-semibold leading-snug text-forest sm:text-base">
              {t(item.question)}
            </span>
            <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-mint text-forest transition-transform duration-300 group-open:rotate-180">
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </span>
          </summary>
          <div className="px-5 pb-5 pr-12 text-[0.95rem] leading-relaxed text-ink-soft sm:px-6 sm:pb-6">
            {t(item.answer)}
          </div>
        </details>
      ))}
    </div>
  )
}
