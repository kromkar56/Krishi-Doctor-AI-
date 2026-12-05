export const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/jpg']
export const MAX_FILE_BYTES = 8 * 1024 * 1024

export const ACCEPT_HINT = 'JPG, JPEG or PNG · up to 8 MB'

/** Returns a friendly error message, or null when the file is acceptable. */
export function validateImageFile(file) {
  if (!file) return 'Please choose a photo of your crop leaf.'
  const name = (file.name || '').toLowerCase()
  const hasValidExtension = ['.jpg', '.jpeg', '.png'].some((ext) => name.endsWith(ext))
  const hasValidType = ACCEPTED_TYPES.includes(file.type)

  if (!hasValidType && !hasValidExtension) {
    return 'That file type is not supported. Please upload a JPG, JPEG or PNG photo.'
  }
  if (file.size === 0) {
    return 'This file appears to be empty. Please choose another photo.'
  }
  if (file.size > MAX_FILE_BYTES) {
    return 'That photo is larger than 8 MB. Please choose a smaller photo or take a new one.'
  }
  return null
}

function readAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(new Error('read-error'))
    reader.readAsDataURL(file)
  })
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error('decode-error'))
    img.src = src
  })
}

/**
 * Downscales and compresses the photo in the browser so previews stay fast
 * and saved reports fit inside the localStorage budget.
 */
export async function compressImage(file, { maxSize = 960, quality = 0.75 } = {}) {
  const dataUrl = await readAsDataUrl(file)
  try {
    const img = await loadImage(dataUrl)
    const scale = Math.min(1, maxSize / Math.max(img.width, img.height))
    const width = Math.round(img.width * scale)
    const height = Math.round(img.height * scale)
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext('2d')
    if (!ctx) return { dataUrl, width: img.width, height: img.height }
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, width, height)
    ctx.drawImage(img, 0, 0, width, height)
    return { dataUrl: canvas.toDataURL('image/jpeg', quality), width, height }
  } catch {
    return { dataUrl, width: 0, height: 0 }
  }
}
