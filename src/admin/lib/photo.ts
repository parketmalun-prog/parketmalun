import { db } from '@/lib/db'
import { newId } from '@/lib/ids'
import { PHOTO_SMALL, photoName, scaledHeight } from '@/lib/img'

/** Widest copy kept. The article column never shows a photo larger than this. */
const LARGE = 1600
const QUALITY = 0.82

function toJpeg(source: ImageBitmap, w: number, h: number): Promise<Blob> {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('canvas')
  // A transparent PNG would otherwise turn black.
  ctx.fillStyle = '#fff'
  ctx.fillRect(0, 0, w, h)
  ctx.imageSmoothingQuality = 'high'
  ctx.drawImage(source, 0, 0, w, h)
  return new Promise((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('encode'))), 'image/jpeg', QUALITY),
  )
}

/**
 * Takes a photograph straight off a phone or a camera, makes the two sizes the
 * site needs and uploads them. Redrawing it also drops everything the camera
 * wrote into the file, the place it was taken included.
 */
export async function uploadPhoto(file: File): Promise<string> {
  const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' })
  const w = Math.min(LARGE, bitmap.width)
  const h = scaledHeight(bitmap.width, bitmap.height, w)
  const stem = newId()

  if (w > PHOTO_SMALL) {
    const smallH = scaledHeight(w, h, PHOTO_SMALL)
    await db.uploadPhoto(await toJpeg(bitmap, PHOTO_SMALL, smallH), photoName(stem, PHOTO_SMALL, smallH))
  }
  return db.uploadPhoto(await toJpeg(bitmap, w, h), photoName(stem, w, h))
}
