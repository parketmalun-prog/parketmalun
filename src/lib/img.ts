import { photoManifest } from '@/data/photoManifest'

export type ImgSources = {
  /** What to put in `src`: the widest WebP, or the original when unknown. */
  src: string
  /** WebP candidates for `srcSet`, empty when the photo is unknown. */
  srcSet: string
  /** Intrinsic pixel size, for width/height so the box never shifts. */
  width?: number
  height?: number
}

/* ------------------------------ uploaded photos --------------------------- */

/** Supabase storage bucket the admin panel uploads article photographs to. */
export const PHOTO_BUCKET = 'blog'

/** Width of the small copy stored next to every upload, for cards and phones. */
export const PHOTO_SMALL = 640

/** The size travels in the file name, so a page can reserve the space before the photo loads. */
export const photoName = (stem: string, w: number, h: number) => `${stem}-${w}x${h}.jpg`

/** Height of a photo scaled to another width. One place, so the two copies' names always match. */
export const scaledHeight = (w: number, h: number, to: number) => Math.max(1, Math.round((h * to) / w))

const UPLOADED = new RegExp(`/storage/v1/object/public/${PHOTO_BUCKET}/[^?#]*-(\\d+)x(\\d+)\\.jpg$`)

/** Pixel size of a photo uploaded from the panel, undefined for anything else. */
export function uploadedPhotoSize(src: string): { w: number; h: number } | undefined {
  const m = UPLOADED.exec(src)
  return m ? { w: Number(m[1]), h: Number(m[2]) } : undefined
}

/**
 * Resolve a photograph to its responsive WebP set.
 *
 * Every slot used to hand a phone the same full-size JPEG, which on the
 * catalog strip meant 487 kB to fill a 112px sliver. The derivatives come
 * from scripts/optimize-photos.py and are described in photoManifest, so
 * this is a lookup rather than a guess; an unknown path degrades to the
 * plain original rather than a broken image.
 *
 * WebP is served DIRECTLY rather than through <picture> with a JPEG
 * fallback. That is deliberate: React's hydration re-runs source selection
 * on a <picture>, and the browser fetches the <img src> fallback as well as
 * the chosen <source>, so every photograph was downloaded twice. Measured
 * on the prerendered page with scripts stripped, the markup alone fetches
 * only the WebP; the duplicate appears the moment React takes over. Serving
 * WebP directly removes the second request, and WebP has been supported by
 * every browser this site can run in since 2020.
 */
export function imgSources(src?: string): ImgSources {
  if (!src) return { src: '', srcSet: '' }
  const meta = photoManifest[src]
  if (!meta) {
    const size = uploadedPhotoSize(src)
    if (!size) return { src, srcSet: '' }
    const stem = src.slice(0, src.lastIndexOf(`-${size.w}x${size.h}.jpg`))
    const small = photoName(stem, PHOTO_SMALL, scaledHeight(size.w, size.h, PHOTO_SMALL))
    return {
      src,
      srcSet: size.w > PHOTO_SMALL ? `${small} ${PHOTO_SMALL}w, ${src} ${size.w}w` : '',
      width: size.w,
      height: size.h,
    }
  }

  const stem = src.replace(/\.jpe?g$/i, '')
  const widest = meta.widths[meta.widths.length - 1]
  return {
    src: `${stem}-${widest}.webp`,
    srcSet: meta.widths.map((w) => `${stem}-${w}.webp ${w}w`).join(', '),
    width: meta.w,
    height: meta.h,
  }
}
