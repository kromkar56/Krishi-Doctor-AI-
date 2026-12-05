import { useMemo, useState } from 'react'
import { useLocation, useParams } from 'react-router-dom'
import {
  AlertCircle,
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  Eye,
  HelpCircle,
  Leaf,
  MapPin,
  Printer,
  ScanSearch,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react'
import Container from '../components/ui/Container'
import PageHeader from '../components/ui/PageHeader'
import Badge from '../components/ui/Badge'
import Disclaimer from '../components/Disclaimer'
import EmptyState from '../components/ui/EmptyState'
import { Button, ButtonLink } from '../components/ui/Button'
import { ConfidenceMeter, SeverityBadge } from '../components/ui/DiagnosisMeter'
import { useToast } from '../components/Toast'
import { formatDate, SEVERITY_LEVELS } from '../lib/diagnosis'
import { findReport, isReportSaved, loadDraft, saveReport } from '../lib/storage'
import { usePageMeta } from '../lib/seo'
import { SITE } from '../lib/site'
import { useI18n } from '../i18n'

export default function Results() {
  const { reportId } = useParams()
  const location = useLocation()
  const toast = useToast()
  const { t, isHindi } = useI18n()
  const dateLocale = isHindi ? 'hi-IN' : 'en-IN'

  const report = useMemo(
    () => location.state?.report || loadDraft(reportId) || findReport(reportId),
    [location.state, reportId],
  )
  const [saved, setSaved] = useState(() => isReportSaved(reportId))

  const diseaseName = report ? (isHindi ? report.result.localName : report.result.name) : ''
  const cropLabel = report ? (isHindi ? report.cropHindi : report.cropName) : ''

  usePageMeta({
    title: report
      ? t('Possible {disease} on {crop}', { disease: diseaseName, crop: cropLabel })
      : t('Diagnosis report'),
    description: report
      ? t(
          'Demonstration crop diagnosis for {crop}: possible {disease}, {confidence} confidence and {severity} severity, with next steps and prevention tips.',
          {
            crop: cropLabel,
            disease: diseaseName,
            confidence: t(report.result.confidence === 'high' ? 'High confidence' : report.result.confidence === 'medium' ? 'Medium confidence' : 'Low confidence'),
            severity: t(SEVERITY_LEVELS[report.result.severity]?.label || 'Severity unclear'),
          },
        )
      : t('View a saved KrishiDoctor AI demonstration crop diagnosis report.'),
    path: `/diagnosis/${reportId}`,
    robots: 'noindex, nofollow',
  })

  if (!report) {
    return (
      <Container className="py-16 sm:py-20">
        <EmptyState
          icon={ClipboardCheck}
          title={t('That report is not available')}
          description={t(
            'The link may be old, or the report was deleted from this browser. Reports are stored only on the device where they were saved.',
          )}
          actionLabel={t('Start a new detection')}
          actionTo="/detect-disease"
          secondary={
            <ButtonLink to="/history" variant="ghost" size="sm">
              {t('View saved reports')}
            </ButtonLink>
          }
        />
      </Container>
    )
  }

  const { result, uncertain } = report
  const severity = SEVERITY_LEVELS[result.severity] || SEVERITY_LEVELS.unknown

  const handleSave = () => {
    const response = saveReport(report)
    if (response.ok) {
      setSaved(true)
      toast.success(
        t(
          response.trimmed
            ? 'Report saved. Older reports were removed to make space on this device.'
            : 'Report saved to your diagnosis history.',
        ),
      )
    } else {
      toast.error(t(response.error || 'The report could not be saved on this device.'))
    }
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <>
      <PageHeader
        eyebrow={t('Demonstration report')}
        title={uncertain ? t('Your crop photo needs a clearer look') : t('Your crop diagnosis result')}
        description={
          uncertain
            ? t(
                'This photo could not be matched confidently against the demonstration library. That is useful information — here is what to do next.',
              )
            : t(
                'A simulation of the assessment a farmer would receive, including symptoms, severity and practical next steps.',
              )
        }
        breadcrumbs={[
          { label: t('Home'), to: '/' },
          { label: t('Detect disease'), to: '/detect-disease' },
          { label: t('Diagnosis result') },
        ]}
      >
        <Badge tone="warning" icon={AlertCircle}>
          {t('Simulated demonstration result')}
        </Badge>
        {saved ? (
          <Badge tone="success" icon={CheckCircle2}>
            {t('Saved on this device')}
          </Badge>
        ) : (
          <Badge tone="neutral">{t('Not saved yet')}</Badge>
        )}
      </PageHeader>

      <section className="py-8 sm:py-10 lg:py-12">
        <Container>
          <div className="print-only mb-6 border-b border-line pb-4">
            <p className="text-lg font-bold text-forest">
              {t('{brand} — Crop diagnosis report', { brand: SITE.name })}
            </p>
            <p className="text-xs text-ink-soft">
              {t('{date} · Demonstration result · Report ID {id}', {
                date: formatDate(report.createdAt, dateLocale),
                id: report.id,
              })}
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-[0.82fr_1.18fr]">
            {/* Photo and meta */}
            <div className="space-y-4">
              <figure className="print-area overflow-hidden rounded-3xl border border-line bg-white shadow-card">
                <div className="bg-cream">
                  {report.image ? (
                    <img
                      src={report.image}
                      alt={t('Crop leaf photo submitted for this {crop} report', { crop: cropLabel })}
                      className="max-h-[420px] w-full object-contain"
                    />
                  ) : (
                    <img
                      src={report.cropImage}
                      alt={t('Representative photo of {crop} plants', { crop: cropLabel })}
                      className="max-h-[420px] w-full object-cover"
                    />
                  )}
                </div>
                <figcaption className="flex items-center gap-2 px-4 py-3 text-xs text-ink-soft">
                  <Eye className="h-4 w-4 shrink-0 text-leaf" aria-hidden="true" />
                  {report.image
                    ? t('The photo used for this demonstration assessment.')
                    : t('The original photo was removed to save space on this device.')}
                </figcaption>
              </figure>

              <div className="print-area rounded-3xl border border-line bg-white p-5 shadow-card">
                <h2 className="text-sm font-bold uppercase tracking-[0.12em] text-ink-soft">
                  {t('Report details')}
                </h2>
                <dl className="mt-3 space-y-3 text-sm">
                  <div className="flex items-start justify-between gap-3">
                    <dt className="flex items-center gap-2 text-ink-soft">
                      <Leaf className="h-4 w-4 text-leaf" aria-hidden="true" />
                      {t('Crop')}
                    </dt>
                    <dd className="text-right font-semibold text-forest">
                      {cropLabel}{' '}
                      {isHindi ? null : (
                        <span lang="hi" className="font-normal text-ink-soft">
                          {report.cropHindi}
                        </span>
                      )}
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-3">
                    <dt className="flex items-center gap-2 text-ink-soft">
                      <CalendarDays className="h-4 w-4 text-leaf" aria-hidden="true" />
                      {t('Generated')}
                    </dt>
                    <dd className="text-right font-medium text-ink">
                      {formatDate(report.createdAt, dateLocale)}
                    </dd>
                  </div>
                  {report.location ? (
                    <div className="flex items-start justify-between gap-3">
                      <dt className="flex items-center gap-2 text-ink-soft">
                        <MapPin className="h-4 w-4 text-leaf" aria-hidden="true" />
                        {t('Location')}
                      </dt>
                      <dd className="text-right font-medium text-ink">{report.location}</dd>
                    </div>
                  ) : null}
                  <div className="flex items-start justify-between gap-3">
                    <dt className="text-ink-soft">{t('Report ID')}</dt>
                    <dd className="text-right font-mono text-xs text-ink-soft">{report.id}</dd>
                  </div>
                </dl>
              </div>

              <div className="no-print">
                <Disclaimer compact />
              </div>
            </div>

            {/* Assessment */}
            <div className="space-y-5">
              <article className="print-area card-surface p-5 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-soft">
                      {uncertain ? t('Assessment') : t('Possible disease')}
                    </p>
                    <h2 className="mt-1.5 flex items-start gap-2 text-2xl font-extrabold leading-tight text-forest sm:text-3xl">
                      {uncertain ? (
                        <HelpCircle className="mt-1 h-6 w-6 shrink-0 text-[#a4690a]" aria-hidden="true" />
                      ) : null}
                      {diseaseName}
                    </h2>
                    <p className="mt-1.5 text-sm text-ink-soft" lang={isHindi ? 'en' : 'hi'}>
                      {isHindi ? result.name : result.localName}
                    </p>
                  </div>
                  <SeverityBadge severity={result.severity} />
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-line bg-cream/70 p-4">
                    <ConfidenceMeter level={result.confidence} />
                  </div>
                  <div className="rounded-2xl border border-line bg-cream/70 p-4">
                    <span className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-soft">
                      {t('Severity')}
                    </span>
                    <p className="mt-1 text-sm font-semibold text-forest">{t(severity.label)}</p>
                    <p className="mt-1 text-xs leading-relaxed text-ink-soft">{t(severity.detail)}</p>
                  </div>
                </div>

                <section className="mt-6">
                  <h3 className="flex items-center gap-2 text-base font-bold text-forest">
                    <Eye className="h-4 w-4 text-leaf" aria-hidden="true" />
                    {uncertain ? t('What could be observed') : t('Observed symptoms')}
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {result.symptoms.map((symptom) => (
                      <li key={symptom} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-soft">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-leaf" aria-hidden="true" />
                        {t(symptom)}
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="mt-6">
                  <h3 className="text-base font-bold text-forest">{t('In simple words')}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft sm:text-[0.95rem]">
                    {t(result.explanation)}
                  </p>
                </section>

                <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#f2de86] bg-harvest-soft/70 p-4">
                  <Stethoscope className="mt-0.5 h-5 w-5 shrink-0 text-[#a4690a]" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-bold text-[#6b4e00]">{t('When to speak to an expert')}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#5c4500]">{t(result.expertNote)}</p>
                  </div>
                </div>
              </article>

              {uncertain ? (
                <div className="no-print rounded-3xl border border-mint bg-mint-soft p-5 sm:p-6">
                  <h3 className="flex items-center gap-2 text-base font-bold text-forest">
                    <HelpCircle className="h-4 w-4 text-leaf" aria-hidden="true" />
                    {t('Retake the photo for a clearer starting point')}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    {t(
                      'Move closer, use daylight and keep the phone steady. If the spots are still unclear, show the plant to your block agriculture officer or Krishi Vigyan Kendra.',
                    )}
                  </p>
                  <ButtonLink to="/detect-disease" size="md" className="mt-4">
                    <ScanSearch className="h-4 w-4" aria-hidden="true" />
                    {t('Try a new photo')}
                  </ButtonLink>
                </div>
              ) : null}

              <div className="grid gap-5 sm:grid-cols-2">
                <section className="print-area rounded-3xl border border-line bg-white p-5 shadow-card">
                  <h3 className="flex items-center gap-2 text-base font-bold text-forest">
                    <ClipboardCheck className="h-4 w-4 text-leaf" aria-hidden="true" />
                    {t('Recommended next steps')}
                  </h3>
                  <ol className="mt-3.5 space-y-3">
                    {result.nextSteps.map((step, index) => (
                      <li key={step} className="flex gap-2.5 text-sm leading-relaxed text-ink-soft">
                        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-mint text-[0.7rem] font-bold text-forest">
                          {index + 1}
                        </span>
                        {t(step)}
                      </li>
                    ))}
                  </ol>
                </section>

                <section className="print-area rounded-3xl border border-mint bg-mint-soft p-5">
                  <h3 className="flex items-center gap-2 text-base font-bold text-forest">
                    <ShieldCheck className="h-4 w-4 text-leaf" aria-hidden="true" />
                    {t('Prevention tips')}
                  </h3>
                  <ul className="mt-3.5 space-y-3">
                    {result.prevention.map((tip) => (
                      <li key={tip} className="flex gap-2.5 text-sm leading-relaxed text-forest/85">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-leaf" aria-hidden="true" />
                        {t(tip)}
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              <div className="print-area">
                <Disclaimer />
              </div>

              <div className="no-print flex flex-col gap-3 rounded-3xl border border-line bg-white p-5 sm:flex-row sm:flex-wrap">
                <ButtonLink to="/detect-disease" size="md" className="w-full sm:w-auto">
                  <ScanSearch className="h-4 w-4" aria-hidden="true" />
                  {t('Analyze Another Image')}
                </ButtonLink>
                <Button
                  type="button"
                  variant={saved ? 'outline' : 'secondary'}
                  size="md"
                  onClick={handleSave}
                  disabled={saved}
                  className="w-full sm:w-auto"
                >
                  {saved ? (
                    <>
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      {t('Saved to history')}
                    </>
                  ) : (
                    <>
                      <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
                      {t('Save Report')}
                    </>
                  )}
                </Button>
                <Button type="button" variant="outline" size="md" onClick={handlePrint} className="w-full sm:w-auto">
                  <Printer className="h-4 w-4" aria-hidden="true" />
                  {t('Print Report')}
                </Button>
                <ButtonLink to="/history" variant="ghost" size="md" className="w-full sm:ml-auto sm:w-auto">
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  {t('All reports')}
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
