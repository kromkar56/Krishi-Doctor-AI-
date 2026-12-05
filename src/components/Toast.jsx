import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react'
import { useI18n } from '../i18n'

const ToastContext = createContext(null)

const TOAST_STYLES = {
  success: {
    icon: CheckCircle2,
    iconClass: 'text-leaf-strong',
    ring: 'border-line',
    accent: 'bg-leaf',
    role: 'status',
  },
  error: {
    icon: AlertCircle,
    iconClass: 'text-red-600',
    ring: 'border-red-200',
    accent: 'bg-red-500',
    role: 'alert',
  },
  info: {
    icon: Info,
    iconClass: 'text-forest',
    ring: 'border-line',
    accent: 'bg-harvest',
    role: 'status',
  },
}

let toastCounter = 0

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const timers = useRef(new Map())
  const { t } = useI18n()

  const dismiss = useCallback((id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id))
    const timer = timers.current.get(id)
    if (timer) {
      clearTimeout(timer)
      timers.current.delete(id)
    }
  }, [])

  const push = useCallback(
    (message, type = 'success') => {
      const id = ++toastCounter
      setToasts((current) => [...current.slice(-2), { id, message, type }])
      const timer = setTimeout(() => dismiss(id), 5000)
      timers.current.set(id, timer)
    },
    [dismiss],
  )

  useEffect(() => {
    const activeTimers = timers.current
    return () => {
      activeTimers.forEach((timer) => clearTimeout(timer))
      activeTimers.clear()
    }
  }, [])

  const api = useMemo(
    () => ({
      push,
      success: (message) => push(message, 'success'),
      error: (message) => push(message, 'error'),
      info: (message) => push(message, 'info'),
    }),
    [push],
  )

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div
        className="pointer-events-none fixed inset-x-4 bottom-4 z-[70] flex flex-col gap-2 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[22rem]"
        aria-live="polite"
        aria-atomic="false"
      >
        {toasts.map((toast) => {
          const style = TOAST_STYLES[toast.type] || TOAST_STYLES.success
          const Icon = style.icon
          return (
            <div
              key={toast.id}
              role={style.role}
              className={`animate-toast pointer-events-auto overflow-hidden rounded-2xl border ${style.ring} bg-white shadow-lift`}
            >
              <div className="flex items-start gap-3 p-4">
                <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${style.iconClass}`} aria-hidden="true" />
                <p className="flex-1 text-sm font-medium leading-snug text-ink">{toast.message}</p>
                <button
                  type="button"
                  onClick={() => dismiss(toast.id)}
                  className="grid h-7 w-7 cursor-pointer place-items-center rounded-full text-ink-soft transition-colors hover:bg-cream hover:text-ink"
                  aria-label={t('Dismiss notification')}
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <div className={`h-1 w-full ${style.accent} opacity-70`} aria-hidden="true" />
            </div>
          )
        })}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast must be used inside a ToastProvider')
  }
  return context
}
