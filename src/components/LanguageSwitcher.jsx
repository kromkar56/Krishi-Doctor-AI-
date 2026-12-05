import { Globe } from 'lucide-react'
import { useI18n } from '../i18n'

const OPTIONS = [
  { id: 'en', label: 'EN', aria: 'Read this page in English' },
  { id: 'hi', label: 'हिंदी', aria: 'इस पृष्ठ को हिंदी में पढ़ें' },
]

export default function LanguageSwitcher({ className = '' }) {
  const { lang, setLang, toggleLang, t } = useI18n()

  return (
    <>
      {/* Phones: one compact toggle keeps the header inside 320px. */}
      <button
        type="button"
        onClick={toggleLang}
        aria-label={t('Site language')}
        title={`${t('Language')}: ${lang === 'en' ? t('English') : t('Hindi')}`}
        className={`inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-1 rounded-full border border-line bg-white px-2 text-xs font-semibold text-forest transition-colors hover:bg-mint sm:hidden ${className}`}
      >
        <Globe className="h-4 w-4 text-ink-soft" aria-hidden="true" />
        {lang === 'en' ? 'EN' : 'हिं'}
      </button>

      <div
        role="group"
        aria-label={t('Language')}
        className={`hidden items-center gap-0.5 rounded-full border border-line bg-white p-0.5 sm:inline-flex ${className}`}
      >
        <Globe className="ml-1.5 mr-0.5 h-3.5 w-3.5 text-ink-soft" aria-hidden="true" />
        {OPTIONS.map((option) => {
          const active = lang === option.id
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => setLang(option.id)}
              aria-pressed={active}
              aria-label={t(option.aria)}
              title={t(option.aria)}
              className={`min-h-8 cursor-pointer rounded-full px-2.5 text-xs font-semibold transition-colors ${
                active ? 'bg-forest text-white' : 'text-ink-soft hover:bg-mint hover:text-forest'
              }`}
            >
              {option.label}
            </button>
          )
        })}
      </div>
    </>
  )
}
