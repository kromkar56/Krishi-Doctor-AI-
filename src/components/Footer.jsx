import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone, Sprout } from 'lucide-react'
import { SITE } from '../lib/site'
import { useI18n } from '../i18n'

const columns = [
  {
    title: 'Platform',
    links: [
      { label: 'Home', to: '/' },
      { label: 'Detect crop disease', to: '/detect-disease' },
      { label: 'Supported crops', to: '/supported-crops' },
      { label: 'Diagnosis history', to: '/history' },
    ],
  },
  {
    title: 'Learn',
    links: [
      { label: 'How it works', to: '/how-it-works' },
      { label: 'About KrishiDoctor AI', to: '/about' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Frequently asked questions', to: '/#frequently-asked-questions' },
      { label: 'Contact placeholder', to: '/about#contact' },
      { label: 'Demo disclaimer', to: '/#demo-disclaimer' },
    ],
  },
]

export default function Footer() {
  const { t } = useI18n()

  return (
    <footer className="site-footer no-print border-t border-line bg-white">
      <div className="mx-auto w-full max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-forest text-mint">
                <Sprout className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-lg font-extrabold text-forest">
                KrishiDoctor <span className="text-leaf">AI</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-soft">
              {t(
                '{tagline} A farmer-first crop health screening demo built for the fields of Bihar, with simple language, large touch targets and no sign-up.',
                { tagline: t(SITE.tagline) },
              )}
            </p>
            <ul className="mt-5 space-y-2 text-sm text-ink-soft">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-leaf" aria-hidden="true" />
                <span>{SITE.address}</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-leaf" aria-hidden="true" />
                <span>
                  {SITE.email} ({t('placeholder')})
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-leaf" aria-hidden="true" />
                <span>
                  {SITE.phone} ({t('placeholder')})
                </span>
              </li>
            </ul>
          </div>

          {columns.map((column) => (
            <nav key={column.title} aria-label={t(column.title)}>
              <h2 className="text-sm font-bold uppercase tracking-[0.12em] text-forest">{t(column.title)}</h2>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-ink-soft transition-colors hover:text-forest hover:underline"
                    >
                      {t(link.label)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div id="demo-disclaimer" className="mt-10 rounded-2xl border border-[#f4e08a] bg-harvest-soft/70 p-4 sm:p-5">
          <p className="text-sm leading-relaxed text-[#5c4500]">
            <strong className="font-semibold">{t('Demonstration project.')}</strong>{' '}
            {t(
              'All assessments on this site are simulated sample results created for a frontend demonstration. They are not real AI analysis and must not be used as treatment advice. Always consult an agricultural expert before taking action on your crop.',
            )}
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-line pt-6 text-xs text-ink-soft sm:flex-row sm:items-center sm:justify-between">
          <p>{t('© {year} KrishiDoctor AI. Built for farmers of Bihar, India.', { year: new Date().getFullYear() })}</p>
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>{t('AgriTech Bihar')}</span>
            <span aria-hidden="true">·</span>
            <span>{t('Detect. Understand. Protect.')}</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
