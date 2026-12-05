import { Link } from 'react-router-dom'

export default function PageHeader({ eyebrow, title, description, children, breadcrumbs }) {
  return (
    <header className="border-b border-line bg-gradient-to-b from-mint-soft to-cream">
      <div className="mx-auto w-full max-w-[1200px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        {breadcrumbs ? (
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-ink-soft">
              {breadcrumbs.map((crumb, index) => (
                <li key={crumb.label} className="flex items-center gap-1.5">
                  {crumb.to ? (
                    <Link to={crumb.to} className="hover:text-forest hover:underline">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="font-medium text-forest">
                      {crumb.label}
                    </span>
                  )}
                  {index < breadcrumbs.length - 1 ? (
                    <span aria-hidden="true" className="text-ink-soft/50">
                      /
                    </span>
                  ) : null}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}
        <div className="max-w-3xl">
          {eyebrow ? (
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-forest shadow-sm ring-1 ring-line">
              <span className="h-1.5 w-1.5 rounded-full bg-leaf" aria-hidden="true" />
              {eyebrow}
            </span>
          ) : null}
          <h1 className="mt-4 text-3xl font-extrabold leading-[1.1] text-forest sm:text-4xl lg:text-[2.85rem]">
            {title}
          </h1>
          {description ? (
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">{description}</p>
          ) : null}
          {children ? <div className="mt-7 flex flex-wrap gap-3">{children}</div> : null}
        </div>
      </div>
    </header>
  )
}

