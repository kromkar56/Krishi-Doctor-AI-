import { useEffect, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import {
  AlertCircle,
  ArrowRight,
  Camera,
  CheckCircle2,
  ChevronDown,
  Info,
  Lock,
  ScanSearch,
  Sparkles,
} from 'lucide-react'
import Container from '../components/ui/Container'
import PageHeader from '../components/ui/PageHeader'
import Badge from '../components/ui/Badge'
import Disclaimer from '../components/Disclaimer'
import ImageUploader from '../components/ImageUploader'
import AnalysisPanel from '../components/AnalysisPanel'
import { Button, ButtonLink } from '../components/ui/Button'
import { useToast } from '../components/Toast'
import { crops } from '../data/crops'
import { compressImage } from '../lib/image'
import { createDiagnosis } from '../lib/diagnosis'
import { saveDraft } from '../lib/storage'
import { usePageMeta } from '../lib/seo'
import { useI18n } from '../i18n'

const ANALYZE_DELAY = 3600

const TIPS = [
  'Take the photo in daylight, not in shade',
  'Fill most of the frame with one leaf',
  'Photograph 2–3 affected leaves separately',
  'Avoid blur, glare and very wide field shots',
]

export default function Detect() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const toast = useToast()
  const panelRef = useRef(null)
  const { t, isHindi } = useI18n()

  const requestedCrop = searchParams.get('crop') || ''
  const initialCrop = crops.some((crop) => crop.id === requestedCrop) ? requestedCrop : ''

  const [cropId, setCropId] = useState(initialCrop)
  const [location, setLocation] = useState('')
  const [unclearDemo, setUnclearDemo] = useState(false)
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [imageError, setImageError] = useState('')
  const [cropError, setCropError] = useState('')
  const [analyzing, setAnalyzing] = useState(false)
  const [demoOpen, setDemoOpen] = useState(false)

  usePageMeta({
    title: t('Detect Crop Disease from a Leaf Photo'),
    description: t(
      'Upload a JPG or PNG leaf photo, choose your crop and get a demonstration assessment with possible disease, confidence, severity and simple next steps.',
    ),
    path: '/detect-disease',
    keywords:
      'upload crop leaf photo, crop disease detection for farmers, plant disease detection, tomato early blight, rice blast, wheat yellow rust',
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: t('Detect a possible crop disease'),
        description: t(
          'Add a clear photo of the affected leaf, tell us which crop it is, and the demonstration will suggest a possible problem with simple next steps.',
        ),
        inLanguage: isHindi ? 'hi-IN' : 'en-IN',
      },
    ],
  })

  useEffect(() => {
    if (crops.some((crop) => crop.id === requestedCrop)) {
      setCropId(requestedCrop)
    }
  }, [requestedCrop])

  useEffect(() => {
    if (!analyzing) return undefined
    panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    const timer = setTimeout(() => {
      const report = createDiagnosis({
        cropId,
        fileName: file?.name || '',
        fileSize: file?.size || 0,
        location,
        unclear: unclearDemo,
        image: preview,
      })
      if (!report) {
        setAnalyzing(false)
        toast.error(t('Something went wrong while preparing the demonstration result. Please try again.'))
        return
      }
      saveDraft(report)
      navigate(`/diagnosis/${report.id}`, { state: { report } })
    }, ANALYZE_DELAY)
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [analyzing])

  const handleFile = async (selected) => {
    setImageError('')
    try {
      const compressed = await compressImage(selected)
      setFile(selected)
      setPreview(compressed.dataUrl)
    } catch {
      setImageError(t('That photo could not be read. Please try a different JPG or PNG image.'))
      toast.error(t('That photo could not be read. Please try another one.'))
    }
  }

  const handleRemove = () => {
    setFile(null)
    setPreview(null)
    setImageError('')
  }

  const handleAnalyze = () => {
    if (!preview) {
      const message = t('Please add a photo of the affected leaf before analysing.')
      setImageError(message)
      toast.error(message)
      document.getElementById('upload-heading')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    if (!cropId) {
      const message = t('Please select your crop so the demo uses the right disease library.')
      setCropError(message)
      toast.error(message)
      document.getElementById('crop-select')?.focus()
      return
    }
    setImageError('')
    setCropError('')
    setAnalyzing(true)
  }

  const selectedCrop = crops.find((crop) => crop.id === cropId)

  return (
    <>
      <PageHeader
        eyebrow={t('Disease detection')}
        title={t('Detect a possible crop disease')}
        description={t(
          'Add a clear photo of the affected leaf, tell us which crop it is, and the demonstration will suggest a possible problem with simple next steps.',
        )}
        breadcrumbs={[{ label: t('Home'), to: '/' }, { label: t('Detect disease') }]}
      >
        <Badge tone="warning" icon={Info}>
          {t('Demonstration — results are simulated')}
        </Badge>
        <Badge tone="outline" icon={Lock}>
          {t('Photos stay on your device')}
        </Badge>
      </PageHeader>

      <section className="py-8 sm:py-10 lg:py-12">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[1.12fr_0.88fr]">
            <div className="space-y-6">
              {analyzing ? (
                <div ref={panelRef}>
                  <AnalysisPanel cropName={selectedCrop?.name} />
                </div>
              ) : null}

              <div className="card-surface p-5 sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 id="upload-heading" className="flex items-center gap-2 text-lg font-bold text-forest">
                      <span className="grid h-7 w-7 place-items-center rounded-full bg-mint text-xs font-bold text-forest">
                        1
                      </span>
                      {t('Add your crop photo')}
                    </h2>
                    <p className="mt-1.5 text-sm text-ink-soft">
                      {t('A single affected leaf, photographed in daylight, gives the clearest starting point.')}
                    </p>
                  </div>
                  <Camera className="hidden h-5 w-5 text-leaf sm:block" aria-hidden="true" />
                </div>

                <div className="mt-4">
                  <ImageUploader
                    preview={preview}
                    fileName={file?.name}
                    onFile={handleFile}
                    onRemove={handleRemove}
                    onInvalid={(message) => {
                      setImageError(message)
                      toast.error(message)
                    }}
                    error={imageError}
                    disabled={analyzing}
                  />
                </div>
              </div>

              <div className="rounded-3xl border border-line bg-white p-5 sm:p-6">
                <h2 className="flex items-center gap-2 text-base font-bold text-forest">
                  <Sparkles className="h-4 w-4 text-leaf" aria-hidden="true" />
                  {t('Tips for a photo that works')}
                </h2>
                <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {TIPS.map((tip) => (
                    <li key={tip} className="flex items-start gap-2 text-sm leading-relaxed text-ink-soft">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-leaf" aria-hidden="true" />
                      {t(tip)}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="card-surface p-5 sm:p-6" aria-busy={analyzing}>
                <h2 className="flex items-center gap-2 text-lg font-bold text-forest">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-mint text-xs font-bold text-forest">
                    2
                  </span>
                  {t('Tell us about the crop')}
                </h2>

                <div className="mt-5 space-y-5">
                  <div>
                    <label htmlFor="crop-select" className="field-label">
                      {t('Crop')} <span className="text-red-600">*</span>
                    </label>
                    <div className="relative">
                      <select
                        id="crop-select"
                        className="field-input cursor-pointer appearance-none pr-10"
                        value={cropId}
                        onChange={(event) => {
                          setCropId(event.target.value)
                          setCropError('')
                        }}
                        aria-invalid={cropError ? 'true' : 'false'}
                        aria-describedby={cropError ? 'crop-error' : undefined}
                        disabled={analyzing}
                        required
                      >
                        <option value="">{t('Select your crop')}</option>
                        {crops.map((crop) => (
                          <option key={crop.id} value={crop.id}>
                            {isHindi ? crop.hindi : `${crop.name} · ${crop.hindi}`}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft"
                        aria-hidden="true"
                      />
                    </div>
                    {cropError ? (
                      <p id="crop-error" role="alert" className="mt-2 flex items-start gap-1.5 text-sm text-red-700">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                        {cropError}
                      </p>
                    ) : (
                      <p className="mt-2 text-xs text-ink-soft">
                        {t('Choose the plant the leaf came from — it decides which disease library is used.')}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="location-input" className="field-label">
                      {t('Village or district')}{' '}
                      <span className="font-normal text-ink-soft">{t('(optional)')}</span>
                    </label>
                    <input
                      id="location-input"
                      type="text"
                      className="field-input"
                      placeholder={t('For example: Bakhtiyarpur, Patna')}
                      value={location}
                      maxLength={80}
                      onChange={(event) => setLocation(event.target.value)}
                      disabled={analyzing}
                      autoComplete="off"
                      aria-describedby="location-help"
                    />
                    <p id="location-help" className="mt-2 text-xs text-ink-soft">
                      {t('Only added to the report on this device. Nothing is sent anywhere.')}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-line bg-cream/70 p-3">
                    <button
                      type="button"
                      onClick={() => setDemoOpen((value) => !value)}
                      aria-expanded={demoOpen}
                      aria-controls="demo-options"
                      className="flex w-full cursor-pointer items-center justify-between gap-2 text-left text-xs font-semibold uppercase tracking-[0.1em] text-ink-soft"
                    >
                      {t('Demo options')}
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${demoOpen ? 'rotate-180' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                    <div id="demo-options" className={demoOpen ? 'mt-3' : 'hidden'}>
                      <label htmlFor="unclear-toggle" className="flex cursor-pointer items-start gap-2.5 text-sm text-ink-soft">
                        <input
                          id="unclear-toggle"
                          type="checkbox"
                          className="mt-0.5 h-4 w-4 cursor-pointer accent-[#16A34A]"
                          checked={unclearDemo}
                          onChange={(event) => setUnclearDemo(event.target.checked)}
                          disabled={analyzing}
                        />
                        <span>
                          {t('Simulate an unclear photo')}
                          <span className="mt-0.5 block text-xs text-ink-soft/80">
                            {t('Shows the “cannot classify confidently” state for presentations.')}
                          </span>
                        </span>
                      </label>
                    </div>
                  </div>

                  <Button
                    type="button"
                    size="lg"
                    className="w-full"
                    onClick={handleAnalyze}
                    disabled={analyzing}
                  >
                    <ScanSearch className="h-5 w-5" aria-hidden="true" />
                    {analyzing ? t('Analysing…') : t('Analyze Crop')}
                  </Button>

                  <p className="flex items-start gap-2 text-xs leading-relaxed text-ink-soft">
                    <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-leaf" aria-hidden="true" />
                    {t('Your photo is processed in your browser and never uploaded to a server.')}
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-3xl border border-mint bg-mint-soft p-5">
                <h2 className="text-sm font-bold text-forest">{t('What you will receive')}</h2>
                <ul className="mt-2.5 space-y-1.5 text-sm text-ink-soft">
                  <li>• {t('A possible disease name with its common Hindi name')}</li>
                  <li>• {t('Confidence and severity indicators')}</li>
                  <li>• {t('Observed symptoms and a plain-language explanation')}</li>
                  <li>• {t('Recommended next steps and prevention tips')}</li>
                </ul>
                <ButtonLink to="/history" variant="ghost" size="sm" className="mt-3 -ml-2">
                  {t('View saved reports')}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </aside>
          </div>

          <div className="mt-8">
            <Disclaimer />
          </div>
        </Container>
      </section>
    </>
  )
}
