import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Info, Leaf, MapPin, ScanSearch, ShieldQuestion } from 'lucide-react'
import Container from '../components/ui/Container'
import PageHeader from '../components/ui/PageHeader'
import SectionHeading from '../components/ui/SectionHeading'
import Badge from '../components/ui/Badge'
import CropCard from '../components/CropCard'
import { ButtonLink, buttonClass } from '../components/ui/Button'
import { crops } from '../data/crops'
import { getDiseasesForCrop } from '../data/diseases'
import { usePageMeta, breadcrumbSchema } from '../lib/seo'
import { useI18n } from '../i18n'

export default function SupportedCrops() {
  const { t, isHindi } = useI18n()

  usePageMeta({
    title: t('Supported Crops: Rice, Wheat, Maize, Tomato, Potato'),
    description: t(
      'See the five crops covered by KrishiDoctor AI, the common leaf diseases included in the demonstration library, and what to look for in the field this season.',
    ),
    path: '/supported-crops',
    keywords:
      'rice disease detection, wheat yellow rust, maize fall armyworm, tomato early blight, potato late blight, Bihar crops',
    structuredData: [
      breadcrumbSchema([
        { name: t('Home'), path: '/' },
        { name: t('Supported crops'), path: '/supported-crops' },
      ]),
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: t('Supported crops and diseases'),
        itemListElement: crops.map((crop, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: isHindi ? crop.hindi : crop.name,
          url: `https://krishidoctor.ai/detect-disease?crop=${crop.id}`,
        })),
      },
    ],
  })

  return (
    <>
      <PageHeader
        eyebrow={t('Crop library')}
        title={t('Supported crops and diseases')}
        description={t(
          'KrishiDoctor AI currently covers five crops that shape the Bihar cropping calendar. Each includes a short demonstration library of common leaf diseases and pest damage.',
        )}
        breadcrumbs={[{ label: t('Home'), to: '/' }, { label: t('Supported crops') }]}
      >
        <ButtonLink to="/detect-disease" size="md">
          <ScanSearch className="h-4 w-4" aria-hidden="true" />
          {t('Check a leaf')}
        </ButtonLink>
        <Badge tone="outline" icon={MapPin}>
          {t('Tuned for Bihar conditions')}
        </Badge>
      </PageHeader>

      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {crops.map((crop) => (
              <CropCard key={crop.id} crop={crop} />
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-white py-14 sm:py-16">
        <Container>
          <SectionHeading
            eyebrow={t('Disease library')}
            title={t('What the demonstration can recognise')}
            description={t(
              'These are the sample conditions used to illustrate the workflow. They are general observations, not a validated diagnostic model.',
            )}
          />
          <div className="mt-8 space-y-5">
            {crops.map((crop) => {
              const cropDiseases = getDiseasesForCrop(crop.id)
              return (
                <div
                  key={crop.id}
                  className="grid gap-4 rounded-3xl border border-line bg-cream/60 p-5 sm:grid-cols-[0.55fr_1.45fr] sm:p-6"
                >
                  <div>
                    <h3 className="flex items-baseline gap-2 text-lg font-bold text-forest">
                      {isHindi ? crop.hindi : crop.name}
                      {isHindi ? null : (
                        <span lang="hi" className="text-sm font-normal text-ink-soft">
                          {crop.hindi}
                        </span>
                      )}
                    </h3>
                    <p className="mt-1 text-xs font-medium uppercase tracking-[0.1em] text-ink-soft">
                      {t(crop.season)}
                    </p>
                  </div>
                  <div>
                    <ul className="flex flex-wrap gap-2">
                      {cropDiseases.map((disease) => (
                        <li
                          key={disease.id}
                          className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-xs font-medium text-forest"
                        >
                          <Leaf className="h-3.5 w-3.5 text-leaf" aria-hidden="true" />
                          {isHindi ? disease.localName : disease.name}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-ink-soft">
                      <Info className="mt-0.5 h-4 w-4 shrink-0 text-leaf" aria-hidden="true" />
                      {t(crop.watchFor)}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-16">
        <Container>
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="rounded-3xl border border-mint bg-mint-soft p-6 sm:p-7">
              <h2 className="flex items-center gap-2 text-xl font-bold text-forest">
                <CheckCircle2 className="h-5 w-5 text-leaf" aria-hidden="true" />
                {t('What this demo does well')}
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-forest/85">
                <li>• {t('Explains the workflow from photo to practical guidance.')}</li>
                <li>• {t('Uses crop-specific symptom notes and Hindi disease names.')}</li>
                <li>• {t('Keeps photos and reports on the farmer’s own device.')}</li>
                <li>• {t('Gives prevention advice that is safe and low-cost.')}</li>
              </ul>
            </div>
            <div className="rounded-3xl border border-line bg-white p-6 sm:p-7">
              <h2 className="flex items-center gap-2 text-xl font-bold text-forest">
                <ShieldQuestion className="h-5 w-5 text-[#a4690a]" aria-hidden="true" />
                {t('What it does not do')}
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink-soft">
                <li>• {t('It does not run a trained machine-learning model.')}</li>
                <li>• {t('It does not confirm a disease or recommend pesticide doses.')}</li>
                <li>• {t('It does not store anything on a server or share data with anyone.')}</li>
                <li>• {t('It does not replace an agriculture officer or Krishi Vigyan Kendra visit.')}</li>
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-3xl bg-forest p-6 text-center sm:flex-row sm:p-8 sm:text-left">
            <div>
              <h2 className="text-xl font-bold text-white">{t('Have a leaf from one of these crops?')}</h2>
              <p className="mt-1 text-sm text-mint/80">
                {t('Start the demonstration and see the complete farmer workflow.')}
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <ButtonLink to="/detect-disease" variant="light" size="md">
                <ScanSearch className="h-4 w-4" aria-hidden="true" />
                {t('Detect Crop Disease')}
              </ButtonLink>
              <Link to="/how-it-works" className={buttonClass('ghost', 'md', 'text-mint hover:bg-white/10')}>
                {t('How it works')}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
