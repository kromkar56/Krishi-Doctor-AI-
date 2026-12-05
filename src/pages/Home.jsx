import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  FileText,
  Leaf,
  MapPin,
  PlayCircle,
  ScanSearch,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Stethoscope,
  TriangleAlert,
  Wallet,
  X,
} from 'lucide-react'
import Container from '../components/ui/Container'
import SectionHeading from '../components/ui/SectionHeading'
import { ButtonLink } from '../components/ui/Button'
import CropCard from '../components/CropCard'
import FaqAccordion from '../components/FaqAccordion'
import Disclaimer from '../components/Disclaimer'
import { crops } from '../data/crops'
import { faqs } from '../data/faqs'
import { detectionSteps } from '../data/steps'
import { SITE } from '../lib/site'
import { usePageMeta } from '../lib/seo'
import { useI18n } from '../i18n'

const problems = [
  {
    title: 'Disease names are confusing',
    text: 'A farmer may see yellow leaves but cannot tell rust from a nutrient problem — and the wrong guess can be expensive.',
  },
  {
    title: 'Expert help is far away',
    text: 'Block officers and Krishi Vigyan Kendras serve many villages. A clear photo and a first assessment help you ask better questions.',
  },
  {
    title: 'Symptoms are noticed late',
    text: 'By the time damage is obvious across the field, part of the yield is already lost.',
  },
  {
    title: 'Wrong sprays cost money',
    text: 'Treating the wrong problem wastes cash, can harm helpful insects, and may leave the real cause untreated.',
  },
]

const solutions = [
  {
    title: 'Start with one clear photo',
    text: 'No form-filling marathon. Upload a leaf photo from your gallery or camera and choose your crop.',
  },
  {
    title: 'Simple language, not jargon',
    text: 'Every result explains the problem in plain words, with common Hindi disease names alongside English.',
  },
  {
    title: 'Prevention before cure',
    text: 'Practical, low-cost habits around spacing, watering, nutrition and field hygiene that protect the next crop too.',
  },
  {
    title: 'A record to show an expert',
    text: 'Save or print the report and take it to your agriculture officer instead of relying on memory.',
  },
]

const features = [
  {
    icon: ScanSearch,
    title: 'Guided disease screening',
    text: 'A photo-led workflow compares your leaf against a crop-specific library of common Bihar crop problems.',
  },
  {
    icon: Sparkles,
    title: 'Plain-language explanations',
    text: 'Understand what the spots mean, why they appear, and what to look for next — without technical jargon.',
  },
  {
    icon: ShieldCheck,
    title: 'Preventive recommendations',
    text: 'Practical steps on spacing, watering, nutrition and field hygiene, written for smallholder farms.',
  },
  {
    icon: Smartphone,
    title: 'Farmer-friendly interface',
    text: 'Large buttons, short forms, clear error messages, and no sign-up or app download.',
  },
  {
    icon: FileText,
    title: 'Diagnosis history',
    text: 'Save reports on your phone, reopen them later, and share a printed copy with an expert.',
  },
  {
    icon: Leaf,
    title: 'Made for five key crops',
    text: 'Rice, wheat, maize, tomato and potato — the crops that matter most across the Bihar plains.',
  },
]

const reasons = [
  {
    icon: MapPin,
    title: 'Built for Bihar',
    text: 'Crop notes, season guidance and local disease names follow the rice–wheat–maize calendar of the Gangetic plains.',
  },
  {
    icon: ShieldCheck,
    title: 'Privacy by design',
    text: 'Your photo is processed in your browser and never uploaded. Saved reports stay on your own device.',
  },
  {
    icon: Clock,
    title: 'Useful in under a minute',
    text: 'Three simple choices and one photo. No long forms, no waiting for a callback.',
  },
  {
    icon: Stethoscope,
    title: 'Honest about limits',
    text: 'We never pretend a demo result is a confirmed diagnosis, and every report points you to expert help.',
  },
]

export default function Home() {
  const { t } = useI18n()

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((item) => ({
        '@type': 'Question',
        name: t(item.question),
        acceptedAnswer: { '@type': 'Answer', text: t(item.answer) },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: SITE.name,
      url: SITE.url,
      applicationCategory: 'WebApplication',
      operatingSystem: 'Any modern browser',
      description: t(SITE.description),
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    },
  ]

  usePageMeta({
    title: t('AI Crop Disease Detection for Farmers in Bihar'),
    description: t(
      'Upload a leaf photo and get a possible crop disease assessment with simple symptoms, severity, next steps and prevention tips. Built for rice, wheat, maize, tomato and potato farmers in Bihar.',
    ),
    path: '/',
    keywords:
      'crop disease detection, AI crop disease identification, plant disease detection, crop health monitoring, agriculture technology India, AI agriculture Bihar',
    structuredData,
  })

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-mint-soft via-cream to-cream">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-24 top-10 h-64 w-64 rounded-full bg-mint/70 blur-3xl" />
          <div className="absolute -right-16 top-40 h-72 w-72 rounded-full bg-[#eaf5d9] blur-3xl" />
        </div>
        <Container className="relative py-10 sm:py-14 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-[1.04fr_0.96fr] lg:gap-14">
            <div>
              <h1 className="text-[2.1rem] font-extrabold leading-[1.06] text-forest sm:text-5xl lg:text-[3.4rem]">
                {t('Healthy Crops Start With')}{' '}
                <span className="relative inline-block text-leaf">
                  {t('Early Detection.')}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 240 12"
                    preserveAspectRatio="none"
                    className="absolute -bottom-1 left-0 h-2.5 w-full text-harvest/70"
                  >
                    <path d="M2 8c60-6 130-6 236-2" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
                  </svg>
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
                {t(
                  'Identify possible crop diseases, understand plant health, and discover practical farming guidance with KrishiDoctor AI.',
                )}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <ButtonLink to="/detect-disease" size="lg" className="w-full sm:w-auto">
                  <ScanSearch className="h-5 w-5" aria-hidden="true" />
                  {t('Detect Crop Disease')}
                </ButtonLink>
                <ButtonLink to="/how-it-works" size="lg" variant="outline" className="w-full sm:w-auto">
                  <PlayCircle className="h-5 w-5" aria-hidden="true" />
                  {t('Explore How It Works')}
                </ButtonLink>
              </div>
              <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2.5 text-sm text-ink-soft">
                {['No login needed', 'Works on any smartphone', 'Your photo stays on your device'].map((item) => (
                  <li key={item} className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-leaf" aria-hidden="true" />
                    {t(item)}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative mx-auto w-full max-w-xl">
              <div className="overflow-hidden rounded-[2rem] border-4 border-white bg-mint shadow-lift">
                <img
                  src="/images/hero-farmer.jpg"
                  alt={t(
                    'Indian farmer in a green paddy field photographing a rice leaf with his smartphone',
                  )}
                  width="1184"
                  height="880"
                  fetchpriority="high"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Trust strip */}
      <section aria-label={t('Platform at a glance')} className="border-y border-line bg-white">
        <Container>
          <dl className="grid grid-cols-2 divide-line sm:grid-cols-4 sm:divide-x">
            {[
              { icon: Leaf, value: '5 crops', label: 'Rice, wheat, maize, tomato, potato' },
              { icon: Clock, value: 'Under a minute', label: 'From photo to first guidance' },
              { icon: Wallet, value: 'No cost', label: 'No sign-up, no app download' },
              { icon: ShieldCheck, value: 'On-device', label: 'Photos never leave your phone' },
            ].map((item) => (
              <div key={item.value} className="flex flex-col gap-1 px-2 py-5 sm:px-5">
                <dt className="flex items-center gap-2 text-sm font-bold text-forest">
                  <item.icon className="h-4 w-4 text-leaf" aria-hidden="true" />
                  {t(item.value)}
                </dt>
                <dd className="text-xs leading-relaxed text-ink-soft sm:text-[0.8rem]">{t(item.label)}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Problem and solution */}
      <section className="py-16 sm:py-20 lg:py-24" id="problem-and-solution">
        <Container>
          <SectionHeading
            eyebrow={t('The real problem')}
            title={t('A spot on a leaf is easy to see. Knowing what it means is hard.')}
            description={t(
              'Crop disease losses rarely come from a lack of effort. They come from uncertainty — not knowing which problem is in the field, or what to do first.',
            )}
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            <div className="rounded-3xl border border-line bg-white p-6 shadow-card sm:p-7">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#fdf3e2] text-[#a4690a]">
                  <TriangleAlert className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="text-lg font-bold text-forest sm:text-xl">{t('What farmers face')}</h3>
              </div>
              <ul className="mt-5 space-y-4">
                {problems.map((item) => (
                  <li key={item.title} className="flex gap-3">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#fdf3e2] text-[#a4690a]">
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-ink">{t(item.title)}</p>
                      <p className="mt-1 text-sm leading-relaxed text-ink-soft">{t(item.text)}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative overflow-hidden rounded-3xl bg-forest p-6 text-white shadow-lift sm:p-7">
              <div aria-hidden="true" className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/5" />
              <div className="relative flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/10 text-mint">
                  <Leaf className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="text-lg font-bold sm:text-xl">{t('How KrishiDoctor AI helps')}</h3>
              </div>
              <ul className="relative mt-5 space-y-4">
                {solutions.map((item) => (
                  <li key={item.title} className="flex gap-3">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-leaf/20 text-mint">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white">{t(item.title)}</p>
                      <p className="mt-1 text-sm leading-relaxed text-mint/80">{t(item.text)}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <figure className="mt-6 grid overflow-hidden rounded-3xl border border-line bg-white shadow-card lg:grid-cols-[1fr_1.1fr]">
            <img
              src="/images/farmers-group.jpg"
              alt={t(
                'Two Indian farmers and an agronomist examining crop guidance on a smartphone in a wheat field',
              )}
              loading="lazy"
              decoding="async"
              width="1184"
              height="880"
              className="h-56 w-full object-cover sm:h-72 lg:h-full"
            />
            <figcaption className="flex flex-col justify-center gap-3 p-6 sm:p-8">
              <h3 className="text-xl font-bold text-forest">
                {t('A second opinion that starts in the field, not at the office.')}
              </h3>
              <p className="text-sm leading-relaxed text-ink-soft sm:text-base">
                {t(
                  'KrishiDoctor AI is designed as a first step, not a final answer. It helps a farmer notice a possible problem while walking the field, prepare clear photos, and ask an expert a sharper question. Read more about',
                )}{' '}
                <Link to="/about" className="link-inline">
                  {t('why we built it')}
                </Link>{' '}
                {t('and')}{' '}
                <Link to="/how-it-works" className="link-inline">
                  {t('how the process works')}
                </Link>
                .
              </p>
            </figcaption>
          </figure>
        </Container>
      </section>

      {/* How it works */}
      <section className="border-y border-line bg-white py-16 sm:py-20 lg:py-24" id="how-it-works">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow={t('How it works')}
              title={t('Four simple steps, no technical knowledge needed.')}
              description={t(
                'The whole flow is designed so a farmer can finish it while standing in the field.',
              )}
            />
            <Link
              to="/how-it-works"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-forest hover:underline"
            >
              {t('See the full process')}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {detectionSteps.map((step, index) => (
              <li
                key={step.id}
                className="group relative flex flex-col rounded-3xl border border-line bg-cream/60 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-mint hover:bg-white hover:shadow-card sm:p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-mint text-forest transition-colors group-hover:bg-forest group-hover:text-mint">
                    <step.icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="font-display text-3xl font-extrabold text-forest/10">0{index + 1}</span>
                </div>
                <h3 className="mt-4 text-base font-bold text-forest">{t(step.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{t(step.description)}</p>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex justify-center">
            <ButtonLink to="/detect-disease" size="lg">
              <ScanSearch className="h-5 w-5" aria-hidden="true" />
              {t('Try a demo detection')}
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* Supported crops */}
      <section className="py-16 sm:py-20 lg:py-24" id="supported-crops">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow={t('Supported Crops')}
              title={t('Crops we cover today')}
              description={t(
                'Five crops that shape the Bihar cropping calendar. Each one has its own library of common leaf problems and prevention notes.',
              )}
            />
            <Link
              to="/supported-crops"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-forest hover:underline"
            >
              {t('Explore all crops')}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {crops.map((crop) => (
              <CropCard key={crop.id} crop={crop} />
            ))}
            <div className="flex flex-col justify-center gap-4 rounded-3xl border border-dashed border-[#c8d8bb] bg-mint-soft p-6">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-forest shadow-sm">
                <Leaf className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="text-lg font-bold text-forest">{t('Another crop in your field?')}</h3>
              <p className="text-sm leading-relaxed text-ink-soft">
                {t(
                  'This demonstration supports five crops. If your crop is not listed, the safest step is still a clear photo and a conversation with your local agriculture officer.',
                )}
              </p>
              <Link
                to="/supported-crops"
                className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:underline"
              >
                {t('See what is covered')}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Features */}
      <section className="border-y border-line bg-white py-16 sm:py-20 lg:py-24" id="features">
        <Container>
          <SectionHeading
            align="center"
            eyebrow={t('Features')}
            title={t('Everything a farmer needs, nothing they do not.')}
            description={t(
              'Built around one job: help you understand what is happening on a leaf and what to do next.',
            )}
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <article
                key={feature.title}
                className="rounded-3xl border border-line bg-cream/60 p-6 transition-all duration-300 hover:border-mint hover:bg-white hover:shadow-card"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-mint text-forest">
                  <feature.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-base font-bold text-forest">{t(feature.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{t(feature.text)}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Why choose */}
      <section className="bg-cream py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="overflow-hidden rounded-[2rem] bg-forest shadow-lift">
            <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:p-12">
              <div>
                <SectionHeading
                  tone="dark"
                  eyebrow={t('Why choose us')}
                  title={t('Why farmers and field workers choose KrishiDoctor AI')}
                  description={t(
                    'A practical tool for the realities of smallholder farming: shared phones, patchy networks, and very little time to spare.',
                  )}
                />
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <ButtonLink to="/detect-disease" variant="light" size="md">
                    <ScanSearch className="h-4 w-4" aria-hidden="true" />
                    {t('Check a leaf now')}
                  </ButtonLink>
                  <Link
                    to="/about"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/25 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                  >
                    {t('Our approach')}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {reasons.map((reason) => (
                  <div key={reason.title} className="rounded-2xl border border-white/10 bg-white/[0.06] p-5">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-mint">
                      <reason.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-3 text-sm font-bold text-white">{t(reason.title)}</h3>
                    <p className="mt-1.5 text-[0.82rem] leading-relaxed text-mint/75">{t(reason.text)}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-20 lg:py-24" id="frequently-asked-questions">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
            <div>
              <SectionHeading
                eyebrow={t('FAQ')}
                title={t('Questions farmers ask before trying it')}
                description={t('Straight answers about accuracy, privacy and what to do with a result.')}
              />
              <div className="mt-6 rounded-2xl border border-line bg-white p-5">
                <p className="text-sm font-semibold text-forest">{t('Still unsure about a crop problem?')}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                  {t(
                    'Contact your block agriculture office or the nearest Krishi Vigyan Kendra. A clear photo and a saved report will make that conversation much faster.',
                  )}
                </p>
                <Link
                  to="/about#contact"
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:underline"
                >
                  {t('See contact details')}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <FaqAccordion items={faqs} />
          </div>
          <div className="mt-10">
            <Disclaimer />
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="pb-16 sm:pb-20 lg:pb-24">
        <Container>
          <div className="relative overflow-hidden rounded-[2rem] border border-line bg-mint-soft px-6 py-10 text-center shadow-card sm:px-10 sm:py-14">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-mint/80 blur-2xl" />
              <div className="absolute -bottom-16 -right-10 h-52 w-52 rounded-full bg-[#eaf5d9] blur-2xl" />
            </div>
            <div className="relative mx-auto max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-forest shadow-sm">
                <Leaf className="h-3.5 w-3.5 text-leaf" aria-hidden="true" />
                {t('Start today')}
              </span>
              <h2 className="mt-4 text-3xl font-extrabold leading-tight text-forest sm:text-4xl">
                {t('One clear photo can start a better conversation about your crop.')}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:text-base">
                {t(
                  'Try the demonstration workflow with a leaf from your field. No account, no cost, and nothing uploaded.',
                )}
              </p>
              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                <ButtonLink to="/detect-disease" size="lg">
                  <ScanSearch className="h-5 w-5" aria-hidden="true" />
                  {t('Detect Crop Disease')}
                </ButtonLink>
                <ButtonLink to="/supported-crops" size="lg" variant="outline">
                  {t('View supported crops')}
                </ButtonLink>
              </div>
              <p className="mt-5 text-xs text-ink-soft">
                {t('Demonstration only. Results are simulated examples, not real AI analysis.')}
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
