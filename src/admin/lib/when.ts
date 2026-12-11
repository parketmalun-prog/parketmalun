import type { AdminLang } from '../copy'

/**
 * Dates for the scheduling card, written out by hand in all three panel
 * languages: not every browser ships Icelandic locale data (see lib/format.ts).
 * Everything is in the clock of whoever is looking at the screen.
 */

type Names = { months: string[]; days: string[]; short: string[] }

/** Weeks start on Monday; `days` and `short` follow that order. */
export const NAMES: Record<AdminLang, Names> = {
  is: {
    months: ['janúar', 'febrúar', 'mars', 'apríl', 'maí', 'júní', 'júlí', 'ágúst', 'september', 'október', 'nóvember', 'desember'],
    days: ['mánudaginn', 'þriðjudaginn', 'miðvikudaginn', 'fimmtudaginn', 'föstudaginn', 'laugardaginn', 'sunnudaginn'],
    short: ['M', 'Þ', 'M', 'F', 'F', 'L', 'S'],
  },
  en: {
    months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    short: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
  },
  ro: {
    months: ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'],
    days: ['luni', 'marți', 'miercuri', 'joi', 'vineri', 'sâmbătă', 'duminică'],
    short: ['L', 'M', 'M', 'J', 'V', 'S', 'D'],
  },
}

/** Monday is 0, the way the calendar is drawn. */
export const weekday = (d: Date) => (d.getDay() + 6) % 7

const pad = (n: number) => String(n).padStart(2, '0')

export const clock = (ts: number) => {
  const d = new Date(ts)
  return `${pad(d.getHours())}:${pad(d.getMinutes())}`
}

/** Same calendar day, in this browser's time. */
export const dayKey = (d: Date) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`

/** "joi, 17 decembrie" */
export function longDay(ts: number, lang: AdminLang): string {
  const d = new Date(ts)
  const { months, days } = NAMES[lang]
  const day = days[weekday(d)]
  const month = months[d.getMonth()]
  if (lang === 'is') return `${day} ${d.getDate()}. ${month}`
  if (lang === 'en') return `${day} ${d.getDate()} ${month}`
  return `${day}, ${d.getDate()} ${month}`
}

/** "joi, 17 decembrie, la 15:00" */
export function longWhen(ts: number, lang: AdminLang): string {
  const day = longDay(ts, lang)
  if (lang === 'is') return `${day} kl. ${clock(ts)}`
  if (lang === 'en') return `${day} at ${clock(ts)}`
  return `${day}, la ${clock(ts)}`
}

/**
 * The hour in Iceland, which keeps UTC all year, or null when this browser is
 * already on Icelandic time. Carries the weekday when midnight falls between.
 */
export function icelandTime(ts: number, lang: AdminLang): string | null {
  const d = new Date(ts)
  if (d.getTimezoneOffset() === 0) return null
  const time = `${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}`
  if (d.getUTCDate() === d.getDate()) return time
  return `${NAMES[lang].days[(d.getUTCDay() + 6) % 7]} ${time}`
}

/** Tomorrow at three in the afternoon: a sensible first suggestion. */
export function suggestedSlot(): number {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  d.setHours(15, 0, 0, 0)
  return d.getTime()
}
