import { useRef, useState } from 'react'
import { AlertCircle, ImagePlus, RefreshCw, Trash2, Upload, Leaf } from 'lucide-react'
import { ACCEPT_HINT, validateImageFile } from '../lib/image'
import { Button } from './ui/Button'
import { useI18n } from '../i18n'

export default function ImageUploader({ preview, fileName, onFile, onRemove, error, onInvalid, disabled }) {
  const inputRef = useRef(null)
  const dragDepth = useRef(0)
  const [dragging, setDragging] = useState(false)
  const [localError, setLocalError] = useState(null)
  const { t } = useI18n()

  const message = localError || error
  const openPicker = () => {
    if (disabled) return
    inputRef.current?.click()
  }

  const acceptFile = (file) => {
    const validationError = validateImageFile(file)
    if (validationError) {
      setLocalError(t(validationError))
      onInvalid?.(t(validationError))
      return
    }
    setLocalError(null)
    onFile(file)
  }

  const onDrop = (event) => {
    event.preventDefault()
    dragDepth.current = 0
    setDragging(false)
    if (disabled) return
    const file = event.dataTransfer?.files?.[0]
    if (file) acceptFile(file)
  }

  return (
    <div>
      <div
        onDragEnter={(event) => {
          event.preventDefault()
          dragDepth.current += 1
          if (!disabled) setDragging(true)
        }}
        onDragOver={(event) => event.preventDefault()}
        onDragLeave={(event) => {
          event.preventDefault()
          dragDepth.current -= 1
          if (dragDepth.current <= 0) setDragging(false)
        }}
        onDrop={onDrop}
        className={`rounded-3xl border-2 border-dashed p-3 transition-colors duration-200 sm:p-4 ${
          dragging
            ? 'border-leaf bg-mint-soft'
            : message
              ? 'border-red-300 bg-red-50/40'
              : 'border-[#cfdcc4] bg-cream/70'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".jpg,.jpeg,.png,image/jpeg,image/png"
          className="sr-only"
          onChange={(event) => {
            const file = event.target.files?.[0]
            if (file) acceptFile(file)
            event.target.value = ''
          }}
          aria-label={t('Upload a crop leaf photo')}
          disabled={disabled}
        />

        {preview ? (
          <div>
            <div className="relative overflow-hidden rounded-2xl bg-white ring-1 ring-line">
              <img
                src={preview}
                alt={t('Uploaded crop leaf photo: {file}', { file: fileName || t('Your photo') })}
                className="mx-auto max-h-[360px] w-full object-contain"
              />
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <p className="flex min-w-0 items-center gap-1.5 text-xs text-ink-soft">
                <Leaf className="h-3.5 w-3.5 shrink-0 text-leaf" aria-hidden="true" />
                <span className="truncate">{fileName || t('Your photo')}</span>
              </p>
              <div className="flex gap-2">
                <Button type="button" variant="outline" size="sm" onClick={openPicker} disabled={disabled}>
                  <RefreshCw className="h-4 w-4" aria-hidden="true" />
                  {t('Replace')}
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setLocalError(null)
                    onRemove()
                  }}
                  disabled={disabled}
                  className="text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                  {t('Remove')}
                </Button>
              </div>
            </div>
            {dragging ? (
              <p className="mt-2 text-center text-sm font-medium text-leaf-strong">
                {t('Drop the new photo to replace')}
              </p>
            ) : null}
          </div>
        ) : (
          <button
            type="button"
            onClick={openPicker}
            disabled={disabled}
            className="flex w-full cursor-pointer flex-col items-center gap-3 rounded-2xl px-3 py-8 text-center transition-colors hover:bg-white/70 disabled:cursor-not-allowed sm:py-10"
          >
            <span className="grid h-16 w-16 place-items-center rounded-2xl bg-mint text-forest">
              <ImagePlus className="h-7 w-7" aria-hidden="true" />
            </span>
            <span className="text-lg font-semibold text-forest">{t('Drag and drop your leaf photo here')}</span>
            <span className="text-sm text-ink-soft">{t('or')}</span>
            <span className="inline-flex min-h-11 items-center gap-2 rounded-full bg-forest px-5 text-sm font-semibold text-white">
              <Upload className="h-4 w-4" aria-hidden="true" />
              {t('Browse image')}
            </span>
            <span className="text-xs text-ink-soft">{t(ACCEPT_HINT)}</span>
          </button>
        )}
      </div>

      {message ? (
        <p
          role="alert"
          className="mt-3 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{message}</span>
        </p>
      ) : null}
    </div>
  )
}
