const HISTORY_KEY = 'krishidoctor.history.v1'
const DRAFT_KEY = 'krishidoctor.draft.v1'

export const MAX_REPORTS = 8

function read(key, storage) {
  try {
    const raw = storage.getItem(key)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed.filter((item) => item && item.id) : []
  } catch {
    return []
  }
}

function write(list) {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(list))
    return { ok: true, list }
  } catch {
    // Photos can fill the localStorage quota. Drop older reports, then
    // drop the largest images, instead of losing the newest diagnosis.
    let fallback = list.slice(0, Math.max(1, list.length - 1))
    while (fallback.length > 0) {
      try {
        localStorage.setItem(HISTORY_KEY, JSON.stringify(fallback))
        return { ok: true, list: fallback, trimmed: true }
      } catch {
        const candidate = fallback.map((item) => ({ ...item, image: null }))
        try {
          localStorage.setItem(HISTORY_KEY, JSON.stringify(candidate))
          return { ok: true, list: candidate, trimmed: true }
        } catch {
          fallback = fallback.slice(0, fallback.length - 1)
        }
      }
    }
    return { ok: false, list: [], error: 'Storage is full. Delete an older report and try again.' }
  }
}

export function loadHistory() {
  return read(HISTORY_KEY, localStorage).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  )
}

export function saveReport(report) {
  if (!report || !report.id) return { ok: false, error: 'Report could not be saved.' }
  const existing = loadHistory().filter((item) => item.id !== report.id)
  const next = [report, ...existing].slice(0, MAX_REPORTS)
  return write(next)
}

export function deleteReport(id) {
  const next = loadHistory().filter((item) => item.id !== id)
  return write(next)
}

export function findReport(id) {
  return loadHistory().find((item) => item.id === id) || null
}

export function isReportSaved(id) {
  return Boolean(findReport(id))
}

export function saveDraft(report) {
  try {
    sessionStorage.setItem(DRAFT_KEY, JSON.stringify(report))
  } catch {
    // Drafts only keep the Results page alive after a refresh; ignore failures.
  }
}

export function loadDraft(id) {
  try {
    const raw = sessionStorage.getItem(DRAFT_KEY)
    if (!raw) return null
    const draft = JSON.parse(raw)
    return draft && draft.id === id ? draft : null
  } catch {
    return null
  }
}
