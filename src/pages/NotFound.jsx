import { Link } from 'react-router-dom'
import { ArrowLeft, Home, Leaf, ScanSearch } from 'lucide-react'
import Container from '../components/ui/Container'
import { ButtonLink, buttonClass } from '../components/ui/Button'
import { usePageMeta } from '../lib/seo'
import { useI18n } from '../i18n'

export default function NotFound() {
  const { t } = useI18n()

  usePageMeta({
    title: t('Page Not Found'),
    description: t(
      'This page could not be found. Return to KrishiDoctor AI to detect a crop disease or read the farming guidance.',
    ),
    path: '/404',
    robots: 'noindex, nofollow',
  })

  return (
    <section className="bg-gradient-to-b from-mint-soft to-cream">
      <Container className="flex min-h-[70vh] flex-col items-center justify-center py-16 text-center">
        <span className="grid h-20 w-20 place-items-center rounded-3xl bg-white text-forest shadow-card">
          <Leaf className="h-10 w-10" aria-hidden="true" />
        </span>
        <p className="mt-6 font-display text-6xl font-extrabold leading-none text-forest sm:text-7xl">404</p>
        <h1 className="mt-3 text-2xl font-extrabold text-forest sm:text-3xl">{t('This field has no crop here')}</h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-soft sm:text-base">
          {t(
            'The page you were looking for may have moved or the link may be incorrect. Head back to the home page, or start a crop disease check straight away.',
          )}
        </p>
        <div className="mt-7 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <ButtonLink to="/detect-disease" size="lg" className="w-full sm:w-auto">
            <ScanSearch className="h-5 w-5" aria-hidden="true" />
            {t('Detect Crop Disease')}
          </ButtonLink>
          <Link to="/" className={buttonClass('outline', 'lg', 'w-full sm:w-auto')}>
            <Home className="h-5 w-5" aria-hidden="true" />
            {t('Back to home')}
          </Link>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
          <Link to="/how-it-works" className="inline-flex items-center gap-1.5 text-ink-soft hover:text-forest hover:underline">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            {t('How it works')}
          </Link>
          <Link to="/supported-crops" className="text-ink-soft hover:text-forest hover:underline">
            {t('Supported crops')}
          </Link>
          <Link to="/history" className="text-ink-soft hover:text-forest hover:underline">
            {t('Diagnosis history')}
          </Link>
        </div>
      </Container>
    </section>
  )
}
