import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CalendarDays, ClipboardCheck, History, Lock, ScanSearch, Trash2 } from 'lucide-react'
import Container from '../components/ui/Container'
import PageHeader from '../components/ui/PageHeader'
import Badge from '../components/ui/Badge'
import EmptyState from '../components/ui/EmptyState'
import { Button, ButtonLink } from '../components/ui/Button'
import { SeverityBadge } from '../components/ui/DiagnosisMeter'
import { useToast } from '../components/Toast'
import { deleteReport, loadHistory, MAX_REPORTS } from '../lib/storage'
import { formatShortDate } from '../lib/diagnosis'
import { usePageMeta } from '../lib/seo'
import { useI18n } from '../i18n'

export default function HistoryPage() {
  const [reports, setReports] = useState(() => loadHistory())
  const [confirmId, setConfirmId] = useState(null)
  const toast = useToast()
  const { t, isHindi } = useI18n()
  const dateLocale = isHindi ? 'hi-IN' : 'en-IN'

  usePageMeta({
    title: t('My Diagnosis History'),
    description: t(
      'Review the demonstration crop diagnosis reports you saved on this device, open any report again, or delete reports you no longer need.',
    ),
    path: '/history',
    robots: 'noindex, nofollow',
  })

  const handleDelete = (id) => {
    const response = deleteReport(id)
    if (response.ok) {
      setReports(response.list)
      setConfirmId(null)
      toast.success(t('Report deleted from this device.'))
    } else {
      toast.error(t(response.error || 'The report could not be deleted.'))
    }
  }

  return (
    <>
      <PageHeader
        eyebrow={t('Saved reports')}
        title={t('My diagnosis history')}
        description={t(
          'Every demonstration report you save is kept in this browser only. Print a copy if you need it for an expert visit.',
        )}
        breadcrumbs={[{ label: t('Home'), to: '/' }, { label: t('Diagnosis history') }]}
      >
        <ButtonLink to="/detect-disease" size="md">
          <ScanSearch className="h-4 w-4" aria-hidden="true" />
          {t('New detection')}
        </ButtonLink>
        {reports.length > 0 ? <Badge tone="outline">{t('{count} saved', { count: reports.length })}</Badge> : null}
      </PageHeader>

      <section className="py-8 sm:py-10 lg:py-12">
        <Container>
          <div className="mb-6 flex items-start gap-2.5 rounded-2xl border border-line bg-white p-4 text-sm text-ink-soft">
            <Lock className="mt-0.5 h-4 w-4 shrink-0 text-leaf" aria-hidden="true" />
            <p>
              {t(
                'Reports are stored with your browser’s local storage on this device. Clearing your browser data or using a different phone will not show them. This demonstration keeps the latest {count} reports.',
                { count: MAX_REPORTS },
              )}
            </p>
          </div>

          {reports.length === 0 ? (
            <EmptyState
              icon={History}
              title={t('No saved reports yet')}
              description={t(
                'When you analyse a leaf photo, tap “Save Report” on the result page. It will appear here so you can compare changes or show it to an agriculture officer.',
              )}
              actionLabel={t('Detect crop disease')}
              actionTo="/detect-disease"
              secondary={
                <Link to="/how-it-works" className="link-inline">
                  {t('See how detection works')}
                </Link>
              }
            />
          ) : (
            <ul className="space-y-4">
              {reports.map((report) => {
                const cropLabel = isHindi ? report.cropHindi : report.cropName
                const diseaseLabel = isHindi ? report.result.localName : report.result.name
                return (
                  <li key={report.id}>
                    <article className="overflow-hidden rounded-3xl border border-line bg-white shadow-card transition-shadow hover:shadow-lift">
                      <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:p-5">
                        <div className="flex min-w-0 flex-1 items-center gap-4">
                          <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-mint-soft sm:h-24 sm:w-24">
                            <img
                              src={report.image || report.cropImage}
                              alt={t('{crop} leaf photo from this saved report', { crop: cropLabel })}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <h2 className="text-base font-bold text-forest sm:text-lg">{diseaseLabel}</h2>
                              {report.uncertain ? <Badge tone="warning">{t('Unclear photo')}</Badge> : null}
                            </div>
                            <p className="mt-0.5 text-sm text-ink-soft">
                              {cropLabel}
                              {isHindi ? null : <span lang="hi"> · {report.cropHindi}</span>}
                            </p>
                            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-ink-soft">
                              <span className="flex items-center gap-1">
                                <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                                {formatShortDate(report.createdAt, dateLocale)}
                              </span>
                              <SeverityBadge severity={report.result.severity} />
                            </div>
                            {report.location ? (
                              <p className="mt-1.5 truncate text-xs text-ink-soft">{report.location}</p>
                            ) : null}
                          </div>
                        </div>

                        <div className="flex shrink-0 flex-wrap items-center gap-2 sm:flex-col sm:items-stretch">
                          <ButtonLink
                            to={`/diagnosis/${report.id}`}
                            size="sm"
                            variant="outline"
                            aria-label={t('View report for {crop}: {disease}', {
                              crop: cropLabel,
                              disease: diseaseLabel,
                            })}
                          >
                            <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
                            {t('View Report')}
                          </ButtonLink>
                          {confirmId === report.id ? (
                            <div className="flex items-center gap-1.5">
                              <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                className="text-red-600 hover:bg-red-50"
                                onClick={() => handleDelete(report.id)}
                              >
                                {t('Confirm')}
                              </Button>
                              <Button type="button" size="sm" variant="ghost" onClick={() => setConfirmId(null)}>
                                {t('Cancel')}
                              </Button>
                            </div>
                          ) : (
                            <Button
                              type="button"
                              size="sm"
                              variant="ghost"
                              className="text-ink-soft hover:bg-red-50 hover:text-red-700"
                              onClick={() => setConfirmId(report.id)}
                              aria-label={t('Delete report for {crop}', { crop: cropLabel })}
                            >
                              <Trash2 className="h-4 w-4" aria-hidden="true" />
                              {t('Delete')}
                            </Button>
                          )}
                        </div>
                      </div>
                    </article>
                  </li>
                )
              })}
            </ul>
          )}
        </Container>
      </section>
    </>
  )
}
