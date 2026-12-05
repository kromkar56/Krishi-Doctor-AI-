import { Link } from 'react-router-dom'
import { buttonClass } from './Button'

export default function EmptyState({ icon: Icon, title, description, actionLabel, actionTo, secondary }) {
  return (
    <div className="card-surface flex flex-col items-center px-6 py-12 text-center sm:px-10 sm:py-16">
      <div className="relative">
        <span className="absolute inset-0 -z-10 scale-125 rounded-full bg-mint/60 blur-xl" aria-hidden="true" />
        <span className="grid h-20 w-20 place-items-center rounded-3xl bg-mint text-forest">
          <Icon className="h-9 w-9" aria-hidden="true" />
        </span>
      </div>
      <h2 className="mt-6 text-xl font-bold text-forest sm:text-2xl">{title}</h2>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-soft sm:text-base">{description}</p>
      {actionLabel && actionTo ? (
        <Link to={actionTo} className={buttonClass('primary', 'md', 'mt-6')}>
          {actionLabel}
        </Link>
      ) : null}
      {secondary ? <div className="mt-3 text-sm text-ink-soft">{secondary}</div> : null}
    </div>
  )
}
