import { Link } from 'react-router-dom'
import { ArrowUpRight, Leaf } from 'lucide-react'
import { useI18n } from '../i18n'

export default function CropCard({ crop, compact = false }) {
  const { t, isHindi } = useI18n()

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="relative aspect-[4/3] overflow-hidden bg-mint-soft">
        <img
          src={crop.image}
          alt={t(crop.imageAlt)}
          loading="lazy"
          decoding="async"
          width="600"
          height="450"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[0.7rem] font-semibold text-forest shadow-sm">
          {t(crop.season)}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-baseline gap-2">
          <h3 className="text-lg font-bold text-forest">{isHindi ? crop.hindi : crop.name}</h3>
          {isHindi ? null : (
            <span lang="hi" className="text-sm text-ink-soft">
              {crop.hindi}
            </span>
          )}
        </div>
        {!compact ? (
          <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{t(crop.summary)}</p>
        ) : null}
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {crop.concerns.slice(0, 3).map((concern) => (
            <li
              key={concern}
              className="inline-flex items-center gap-1 rounded-full bg-mint-soft px-2.5 py-1 text-[0.72rem] font-medium text-forest"
            >
              <Leaf className="h-3 w-3 text-leaf" aria-hidden="true" />
              {t(concern)}
            </li>
          ))}
        </ul>
        <Link
          to={`/detect-disease?crop=${crop.id}`}
          className="mt-5 inline-flex min-h-11 items-center justify-between gap-2 rounded-xl border border-line px-4 text-sm font-semibold text-forest transition-colors hover:border-leaf hover:bg-mint-soft"
          aria-label={`${t('Check this crop')}: ${isHindi ? crop.hindi : crop.name}`}
        >
          {t('Check this crop')}
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}
