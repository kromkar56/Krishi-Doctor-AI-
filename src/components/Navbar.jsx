import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { History, Menu, Sprout, X } from 'lucide-react'
import { NAV_LINKS } from '../lib/site'
import { ButtonLink } from './ui/Button'
import LanguageSwitcher from './LanguageSwitcher'
import { useI18n } from '../i18n'

function Logo() {
  const { t } = useI18n()
  return (
    <Link
      to="/"
              className="group flex min-w-0 items-center gap-2 rounded-2xl focus-visible:outline-none sm:gap-2.5"
      aria-label={t('KrishiDoctor AI home')}
    >
      <span className="grid h-10 w-10 place-items-center rounded-[0.9rem] bg-forest text-mint shadow-[0_8px_18px_-10px_rgba(20,83,45,0.9)] transition-transform duration-300 group-hover:-rotate-3 sm:h-11 sm:w-11">
        <Sprout className="h-5 w-5" aria-hidden="true" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-[0.98rem] font-extrabold tracking-tight text-forest sm:text-[1.15rem]">
          KrishiDoctor <span className="text-leaf">AI</span>
        </span>
        <span className="mt-1 hidden text-[0.68rem] font-medium uppercase tracking-[0.16em] text-ink-soft/80 sm:block">
          {t('Crop health, made simple')}
        </span>
      </span>
    </Link>
  )
}

const linkBase =
  'rounded-full px-3 py-2 text-[0.9rem] font-medium transition-colors duration-200 hover:bg-mint hover:text-forest'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const { t } = useI18n()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (!open) return undefined
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <header className="site-header no-print sticky top-0 z-50 border-b border-line/80 bg-cream/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between gap-2 px-4 sm:h-20 sm:gap-4 sm:px-6 lg:px-8">
        <Logo />

        <nav aria-label={t('Main navigation')} className="hidden items-center gap-0.5 lg:flex">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `${linkBase} ${isActive ? 'bg-mint font-semibold text-forest' : 'text-ink-soft'}`
              }
            >
              {t(link.label)}
            </NavLink>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <LanguageSwitcher />
          <NavLink
            to="/history"
            className={({ isActive }) =>
              `hidden items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium transition-colors xl:inline-flex ${
                isActive ? 'bg-mint text-forest' : 'text-ink-soft hover:bg-mint hover:text-forest'
              }`
            }
          >
            <History className="h-4 w-4" aria-hidden="true" />
            {t('My Reports')}
          </NavLink>
          <ButtonLink to="/detect-disease" size="sm" className="hidden sm:inline-flex">
            {t('Get Started')}
          </ButtonLink>
          <button
            type="button"
            className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-line bg-white text-forest transition-colors hover:bg-mint lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t('Close menu') : t('Open menu')}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`lg:hidden ${open ? 'block border-t border-line bg-cream' : 'hidden'}`}
      >
        <nav aria-label={t('Mobile navigation')} className="mx-auto flex w-full max-w-[1200px] flex-col gap-1 px-4 py-4 sm:px-6">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `flex min-h-12 items-center rounded-xl px-4 text-base font-medium transition-colors ${
                  isActive ? 'bg-mint text-forest' : 'text-ink-soft hover:bg-white hover:text-forest'
                }`
              }
            >
              {t(link.label)}
            </NavLink>
          ))}
          <NavLink
            to="/history"
            className={({ isActive }) =>
              `flex min-h-12 items-center gap-2 rounded-xl px-4 text-base font-medium transition-colors ${
                isActive ? 'bg-mint text-forest' : 'text-ink-soft hover:bg-white hover:text-forest'
              }`
            }
          >
            <History className="h-4 w-4" aria-hidden="true" />
            {t('My Reports')}
          </NavLink>
          <ButtonLink to="/detect-disease" size="md" className="mt-2 w-full">
            {t('Get Started')}
          </ButtonLink>
        </nav>
      </div>
    </header>
  )
}
