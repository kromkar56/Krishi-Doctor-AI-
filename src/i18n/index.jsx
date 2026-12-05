import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import hi from './hi'

const STORAGE_KEY = 'krishidoctor.lang.v1'
const LanguageContext = createContext(null)

function detectLanguage() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === 'en' || stored === 'hi') return stored
  } catch {
    // Private mode or blocked storage: fall through to the browser language.
  }
  const browserLanguage = typeof navigator === 'undefined' ? '' : navigator.language || ''
  return browserLanguage.toLowerCase().startsWith('hi') ? 'hi' : 'en'
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(detectLanguage)

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dataset.lang = lang
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // Remembering the choice is a convenience, not a requirement.
    }
  }, [lang])

  /**
   * t('English source text', { name: 'value' })
   * Returns the Hindi translation when the site is in Hindi and a
   * translation exists, otherwise the English source text itself.
   */
  const t = useCallback(
    (text, vars) => {
      if (!text) return ''
      if (typeof text !== 'string') return ''
      const value = lang === 'hi' ? hi[text] || text : text
      if (!vars) return value
      return value.replace(/\{(\w+)\}/g, (match, key) =>
        Object.prototype.hasOwnProperty.call(vars, key) ? String(vars[key]) : match,
      )
    },
    [lang],
  )

  const value = useMemo(
    () => ({
      lang,
      isHindi: lang === 'hi',
      setLang: (next) => setLang(next === 'hi' ? 'hi' : 'en'),
      toggleLang: () => setLang((current) => (current === 'hi' ? 'en' : 'hi')),
      t,
    }),
    [lang, t],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useI18n() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useI18n must be used inside a LanguageProvider')
  }
  return context
}
