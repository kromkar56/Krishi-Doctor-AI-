import { Link } from 'react-router-dom'
import { ArrowRight, Camera, CheckCircle2, ClipboardList, Info, Leaf, ListChecks, ScanSearch, Sprout, X } from 'lucide-react'
import Container from '../components/ui/Container'
import PageHeader from '../components/ui/PageHeader'
import SectionHeading from '../components/ui/SectionHeading'
import Badge from '../components/ui/Badge'
import Disclaimer from '../components/Disclaimer'
import { ButtonLink } from '../components/ui/Button'
import { confidenceGuide, detectionSteps, photoTips, severityGuide } from '../data/steps'
import { usePageMeta, breadcrumbSchema } from '../lib/seo'
import { useI18n } from '../i18n'

const reportTips = [
  { icon: ClipboardList, text: 'Save or print the report so you do not rely on memory.' },
  { icon: Sprout, text: 'Compare the same plants after a few days with a new photo.' },
  { icon: ListChecks, text: 'Start with the prevention steps that cost nothing.' },
  { icon: Camera, text: 'Show the photo and report to your agriculture officer or KVK.' },
]

export default function HowItWorks() {
  const { t, isHindi } = useI18n()

  const structuredData = [
    breadcrumbSchema([
      { name: t('Home'), path: '/' },
      { name: t('How it works'), path: '/how-it-works' },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: t('From a leaf photo to a plan you can act on'),
      description: t(
        'Four steps, one photo and a few seconds. Here is exactly what happens at each stage — and where the demonstration stops.',
      ),
      totalTime: 'PT1M',
      inLanguage: isHindi ? 'hi-IN' : 'en-IN',
      step: detectionSteps.map((step, index) => ({
        '@type': 'HowToStep',
        position: index + 1,
        name: t(step.title),
        text: t(step.description),
        url: `https://krishidoctor.ai/how-it-works#${step.id}`,
      })),
    },
  ]

  usePageMeta({
    title: t('How Crop Disease Detection Works'),
    description: t(
      'See the four steps of KrishiDoctor AI: photograph a leaf, select the crop, run the demonstration screening, and read a simple assessment with prevention guidance.',
    ),
    path: '/how-it-works',
    keywords:
      'how crop disease detection works, leaf photo disease screening, crop health monitoring, plant disease detection steps',
    structuredData,
  })

  return (
    <>
      <PageHeader
        eyebrow={t('How it works')}
        title={t('From a leaf photo to a plan you can act on')}
        description={t(
          'Four steps, one photo and a few seconds. Here is exactly what happens at each stage — and where the demonstration stops.',
        )}
        breadcrumbs={[{ label: t('Home'), to: '/' }, { label: t('How it works') }]}
      >
        <ButtonLink to="/detect-disease" size="md">
          <ScanSearch className="h-4 w-4" aria-hidden="true" />
          {t('Try the workflow')}
        </ButtonLink>
        <Badge tone="warning" icon={Info}>
          {t('Demo results are simulated')}
        </Badge>
      </PageHeader>

      <section className="py-12 sm:py-16">
        <Container>
          <ol className="space-y-5">
            {detectionSteps.map((step, index) => (
              <li
                key={step.id}
                id={step.id}
                className="grid gap-5 rounded-3xl border border-line bg-white p-5 shadow-card sm:grid-cols-[auto_1fr] sm:gap-6 sm:p-7"
              >
                <div className="flex items-center gap-4 sm:flex-col sm:items-start">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-forest text-mint">
                    <step.icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="font-display text-sm font-bold uppercase tracking-[0.14em] text-ink-soft">
                    {t('Step {number}', { number: index + 1 })}
                  </span>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-forest sm:text-2xl">{t(step.title)}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft sm:text-base">{t(step.description)}</p>
                  <p className="mt-3 rounded-2xl bg-cream px-4 py-3 text-sm leading-relaxed text-forest/85">
                    {t(step.detail)}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-6 flex flex-col items-center gap-3 rounded-3xl border border-line bg-cream/70 p-6 text-center sm:flex-row sm:justify-between sm:text-left">
            <p className="text-sm text-ink-soft">
              {t('Step 3 is a simulation in this build. No image is uploaded and no trained model runs.')}
            </p>
            <Link to="/supported-crops" className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:underline">
              {t('See which crops and diseases are covered')}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-white py-14 sm:py-16">
        <Container>
          <SectionHeading
            eyebrow={t('Photo quality')}
            title={t('A better photo gives a more useful starting point')}
            description={t(
              'The demonstration can only work with what is visible. These habits make leaf photos easier to read.',
            )}
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {photoTips.map((tip) => (
              <article
                key={tip.title}
                className={`rounded-3xl border p-5 ${tip.do ? 'border-mint bg-mint-soft' : 'border-line bg-cream/70'}`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`grid h-10 w-10 place-items-center rounded-xl ${
                      tip.do ? 'bg-white text-forest' : 'bg-white text-[#a4690a]'
                    }`}
                  >
                    <tip.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  {tip.do ? (
                    <CheckCircle2 className="h-4 w-4 text-leaf" aria-label={t('Recommended')} />
                  ) : (
                    <X className="h-4 w-4 text-[#a4690a]" aria-label={t('Avoid')} />
                  )}
                </div>
                <h3 className="mt-3 text-sm font-bold text-forest">{t(tip.title)}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{t(tip.text)}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <SectionHeading
                eyebrow={t('Reading the result')}
                title={t('What confidence and severity mean')}
                description={t(
                  'Two short indicators help you decide how quickly to act — and how much to rely on the result.',
                )}
              />
              <div className="mt-6 space-y-3">
                {confidenceGuide.map((item) => (
                  <div key={item.level} className="rounded-2xl border border-line bg-white p-4">
                    <div className="flex items-center gap-2">
                      <Leaf className="h-4 w-4 text-leaf" aria-hidden="true" />
                      <h3 className="text-sm font-bold text-forest">
                        {t('{level} confidence', { level: t(item.level) })}
                      </h3>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{t(item.text)}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-forest p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-white">{t('What to do with the report')}</h2>
              <p className="mt-2 text-sm leading-relaxed text-mint/80">
                {t('The report is a conversation starter, not a prescription.')}
              </p>
              <ul className="mt-5 space-y-3.5">
                {reportTips.map((item) => (
                  <li key={item.text} className="flex items-start gap-3 text-sm leading-relaxed text-mint/85">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-white/10 text-mint">
                      <item.icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    {t(item.text)}
                  </li>
                ))}
              </ul>
              <div className="mt-6 rounded-2xl bg-white/[0.07] p-4">
                <h3 className="text-sm font-bold text-white">{t('Severity at a glance')}</h3>
                <dl className="mt-2 space-y-2">
                  {severityGuide.map((item) => (
                    <div key={item.level} className="flex gap-2 text-xs leading-relaxed text-mint/80">
                      <dt className="w-20 shrink-0 font-semibold text-white">{t(item.level)}</dt>
                      <dd>{t(item.text)}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <Disclaimer />
          </div>

          <div className="mt-8 flex flex-col items-center gap-4 rounded-3xl border border-line bg-mint-soft p-6 text-center sm:flex-row sm:justify-between sm:p-8 sm:text-left">
            <div>
              <h2 className="text-xl font-bold text-forest">{t('Ready to walk through it once?')}</h2>
              <p className="mt-1 text-sm text-ink-soft">
                {t('Use your own leaf photo, or any image from your gallery.')}
              </p>
            </div>
            <ButtonLink to="/detect-disease" size="lg">
              <ScanSearch className="h-5 w-5" aria-hidden="true" />
              {t('Detect Crop Disease')}
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  )
}
