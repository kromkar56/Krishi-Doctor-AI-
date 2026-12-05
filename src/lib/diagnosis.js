import { crops } from '../data/crops'
import { diseases, uncertainAssessment } from '../data/diseases'

export const CONFIDENCE_LEVELS = {
  high: { label: 'High confidence', short: 'High', detail: 'The visible pattern strongly matches one entry in the demo library.', bars: 3 },
  medium: { label: 'Medium confidence', short: 'Medium', detail: 'The pattern is a fair match, but similar diseases look alike.', bars: 2 },
  low: { label: 'Low confidence', short: 'Low', detail: 'The photo could not be matched clearly. Retake it or ask an expert.', bars: 1 },
}

export const SEVERITY_LEVELS = {
  high: { label: 'High severity', short: 'High', tone: 'danger', detail: 'Act quickly and seek expert confirmation.' },
  moderate: { label: 'Moderate severity', short: 'Moderate', tone: 'warning', detail: 'Monitor closely over the next few days.' },
  low: { label: 'Low severity', short: 'Low', tone: 'success', detail: 'Early stage. Watch and follow prevention steps.' },
  unknown: { label: 'Severity unclear', short: 'Unclear', tone: 'neutral', detail: 'A clearer photo or expert view is needed.' },
}

/** FNV-1a style hash so the same photo always produces the same demo result. */
export function simpleHash(value) {
  let hash = 2166136261
  const text = String(value)
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  return Math.abs(hash)
}

export function formatDate(value, locale = 'en-IN') {
  try {
    return new Intl.DateTimeFormat(locale, {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    }).format(new Date(value))
  } catch {
    return ''
  }
}

export function formatShortDate(value, locale = 'en-IN') {
  try {
    return new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', year: 'numeric' }).format(
      new Date(value),
    )
  } catch {
    return ''
  }
}

export function reportId() {
  const random = Math.random().toString(36).slice(2, 7)
  return `kd_${Date.now().toString(36)}_${random}`
}

/**
 * Builds a simulated diagnosis. The result is deterministic for the same
 * crop + file so the demo behaves consistently, and an "unclear photo" state
 * can be requested explicitly from the demo controls.
 */
export function createDiagnosis({
  cropId,
  fileName = '',
  fileSize = 0,
  location = '',
  unclear = false,
  image = null,
}) {
  const crop = crops.find((item) => item.id === cropId)
  if (!crop) return null

  const cropDiseases = diseases.filter((disease) => disease.cropId === crop.id)
  const seed = simpleHash(`${crop.id}:${fileName}:${fileSize}:${location}`)
  const assessment = unclear ? uncertainAssessment : cropDiseases[seed % cropDiseases.length]

  return {
    id: reportId(),
    createdAt: new Date().toISOString(),
    cropId: crop.id,
    cropName: crop.name,
    cropHindi: crop.hindi,
    cropImage: crop.image,
    location: location.trim(),
    image,
    fileName,
    uncertain: assessment.id === 'uncertain',
    result: {
      id: assessment.id,
      name: assessment.name,
      localName: assessment.localName,
      confidence: assessment.confidence,
      severity: assessment.severity,
      symptoms: assessment.symptoms,
      explanation: assessment.explanation,
      nextSteps: assessment.nextSteps,
      prevention: assessment.prevention,
      expertNote: assessment.expertNote,
    },
  }
}
