import { ArrowRight, Heart, Leaf, Mail, MapPin, Phone, ScanSearch, ShieldCheck, Smartphone, Users } from 'lucide-react'
import Container from '../components/ui/Container'
import PageHeader from '../components/ui/PageHeader'
import SectionHeading from '../components/ui/SectionHeading'
import Badge from '../components/ui/Badge'
import Disclaimer from '../components/Disclaimer'
import { ButtonLink, buttonClass } from '../components/ui/Button'
import { Link } from 'react-router-dom'
import { usePageMeta, breadcrumbSchema } from '../lib/seo'
import { SITE } from '../lib/site'
import { useI18n } from '../i18n'

const benefits = [
  {
    icon: Leaf,
    title: 'A first check close to home',
    text: 'Many farmers travel far for advice about a leaf. A photo-led first check helps them decide whether a trip is needed at all.',
  },
  {
    icon: Smartphone,
    title: 'Built for the phones farmers use',
    text: 'Shared devices, small screens and slow connections shaped the interface: fewer screens, bigger buttons, no sign-up.',
  },
  {
    icon: Users,
    title: 'Useful for field workers too',
    text: 'Krishi Sakhi, Krishi Mitra and extension workers can capture a photo and a report while visiting several farms in a day.',
  },
  {
    icon: ShieldCheck,
    title: 'No data leaving the village',
    text: 'Photos are processed locally on the device. Nothing is uploaded, stored remotely, or shared with anyone.',
  },
]

export default function About() {
  const { t, isHindi } = useI18n()

  const structuredData = [
    breadcrumbSchema([
      { name: t('Home'), path: '/' },
      { name: t('About'), path: '/about' },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: t('About KrishiDoctor AI'),
      description: t(
        'KrishiDoctor AI is an AgriTech Bihar project helping farmers understand possible crop diseases from leaf photos, with simple guidance and honest limits.',
      ),
      inLanguage: isHindi ? 'hi-IN' : 'en-IN',
    },
  ]

  usePageMeta({
    title: t('About Our Agricultural Technology Project'),
    description: t(
      'KrishiDoctor AI is an AgriTech Bihar project helping farmers understand possible crop diseases from leaf photos, with simple guidance and honest limits.',
    ),
    path: '/about',
    keywords:
      'AgriTech Bihar, agriculture technology India, crop health monitoring, AI agriculture Bihar, farmer technology project',
    structuredData,
  })

  return (
    <>
      <PageHeader
        eyebrow={t('About us')}
        title={t('Technology that respects the farmer in the field')}
        description={t(
          'KrishiDoctor AI began with a simple observation: farmers usually notice a problem before anyone else — but the language used to explain that problem is written for laboratories.',
        )}
        breadcrumbs={[{ label: t('Home'), to: '/' }, { label: t('About us') }]}
      >
        <Badge tone="outline" icon={MapPin}>
          {t('AgriTech Bihar')}
        </Badge>
        <Badge tone="success" icon={Heart}>
          {t('Built with farmers, not just for them')}
        </Badge>
      </PageHeader>

      <section className="py-14 sm:py-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <SectionHeading
                eyebrow={t('The problem')}
                title={t('A leaf can tell you a lot. Reading it takes experience.')}
                description={t(
                  'Bihar’s farms are small, diverse and spread across very different conditions, from the flood-prone plains of the north to the drier districts of the south.',
                )}
              />
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-ink-soft sm:text-base">
                <p>
                  {t(
                    'A rice farmer in Rohtas, a tomato grower near Patna and a potato farmer in Nalanda all face the same first question when something looks wrong:',
                  )}{' '}
                  <em>{t('what is this?')}</em>{' '}
                  {t(
                    'A yellow patch may be a nutrient deficiency, a fungal disease, a bacterial infection, or simply age. The right response differs completely in each case.',
                  )}
                </p>
                <p>
                  {t(
                    'Extension services are stretched thin, and a single officer may cover dozens of villages. By the time advice arrives, the field may already have changed. Meanwhile, guesswork is expensive: wrong sprays cost money, and the real cause keeps spreading.',
                  )}
                </p>
                <p>
                  {t(
                    'KrishiDoctor AI does not claim to replace that expertise. It tries to shorten the distance between noticing a problem and asking the right question about it.',
                  )}
                </p>
              </div>
            </div>
            <figure className="overflow-hidden rounded-3xl border border-line bg-white shadow-card">
              <img
                src="/images/farmers-group.jpg"
                alt={t(
                  'Farmers standing in a wheat field reviewing crop information together on a smartphone',
                )}
                loading="lazy"
                decoding="async"
                width="1184"
                height="880"
                className="aspect-[4/3] w-full object-cover"
              />
              <figcaption className="p-5 text-sm leading-relaxed text-ink-soft">
                {t(
                  'A shared phone is often the whole village’s connection to the internet. The interface is designed for that reality: one clear task per screen.',
                )}
              </figcaption>
            </figure>
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-white py-14 sm:py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-3xl bg-forest p-6 text-white sm:p-8">
              <h2 className="text-2xl font-bold">{t('Our purpose')}</h2>
              <p className="mt-3 text-sm leading-relaxed text-mint/85">
                {t(
                  'To help farmers in Bihar identify possible crop diseases early, understand plant health in plain language, and take sensible, low-risk steps — while always pointing them toward expert help when it matters.',
                )}
              </p>
              <ul className="mt-5 space-y-3 text-sm text-mint/85">
                {[
                  'Detect earlier, with a photo instead of a guess.',
                  'Understand the problem, not just its name.',
                  'Protect the crop, the soil and the farmer’s money.',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Leaf className="mt-0.5 h-4 w-4 shrink-0 text-mint" aria-hidden="true" />
                    {t(item)}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-line bg-cream/70 p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-forest">{t('How technology can help')}</h2>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-ink-soft">
                <p>
                  {t(
                    'Computer vision has made remarkable progress on plant disease images in research settings. But a farmer cannot use a research benchmark. What they can use is a clear workflow: a good photo, a possible explanation, a short list of next steps, and a printed record to carry to an expert.',
                  )}
                </p>
                <p>
                  {t(
                    'This project focuses on that workflow first. The interface, the reading level, the language of the symptoms and the offline-friendly storage are the product — a future trained model would simply plug into the middle.',
                  )}
                </p>
                <p>
                  {t(
                    'Being honest about limits is part of the technology. Every report says it is a demonstration, and every result ends with a warning to consult an agricultural expert.',
                  )}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-16">
        <Container>
          <SectionHeading
            eyebrow={t('For Bihar')}
            title={t('What KrishiDoctor AI offers farmers here')}
            description={t('Designed around the crops, devices and constraints of the Bihar plains.')}
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {benefits.map((benefit) => (
              <article key={benefit.title} className="rounded-3xl border border-line bg-white p-6 shadow-card">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-mint text-forest">
                  <benefit.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-base font-bold text-forest">{t(benefit.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{t(benefit.text)}</p>
              </article>
            ))}
          </div>

          <div className="mt-8 rounded-3xl border border-line bg-white p-6 sm:p-8">
            <h2 className="text-xl font-bold text-forest">{t('This build is a demonstration')}</h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-soft sm:text-base">
              {t(
                'KrishiDoctor AI is currently a frontend showcase. The diagnosis results are realistic sample data drawn from a small disease library, not the output of a trained model. There is no backend, no account system and no data collection. See the',
              )}{' '}
              <Link to="/how-it-works" className="link-inline">
                {t('workflow explanation')}
              </Link>{' '}
              {t('for exactly what happens at each step.')}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <ButtonLink to="/detect-disease" size="md">
                <ScanSearch className="h-4 w-4" aria-hidden="true" />
                {t('Try the demo')}
              </ButtonLink>
              <Link to="/supported-crops" className={buttonClass('outline', 'md')}>
                {t('Supported crops')}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-8">
            <Disclaimer />
          </div>
        </Container>
      </section>

      <section id="contact" className="border-t border-line bg-white py-14 sm:py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <SectionHeading
              eyebrow={t('Contact')}
              title={t('Get in touch about the project')}
              description={t(
                'These are placeholder contact details for this demonstration build. For real crop advice, please contact your block agriculture office or the nearest Krishi Vigyan Kendra.',
              )}
            />
            <div className="rounded-3xl border border-line bg-cream/60 p-6">
              <dl className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-mint text-forest">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="font-semibold text-forest">{t('Email')}</dt>
                    <dd className="text-ink-soft">
                      {SITE.email} ({t('placeholder')})
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-mint text-forest">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="font-semibold text-forest">{t('Phone')}</dt>
                    <dd className="text-ink-soft">
                      {SITE.phone} ({t('placeholder')})
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-mint text-forest">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="font-semibold text-forest">{t('Project base')}</dt>
                    <dd className="text-ink-soft">{SITE.address}</dd>
                  </div>
                </div>
              </dl>
              <p className="mt-5 rounded-xl bg-harvest-soft/70 px-3 py-2.5 text-xs leading-relaxed text-[#5c4500]">
                {t(
                  'No contact form is included in this frontend-only build. Replace these placeholders with real details before publishing.',
                )}
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
