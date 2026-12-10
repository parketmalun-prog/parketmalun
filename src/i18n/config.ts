/**
 * Language + routing configuration for the trilingual site.
 *
 * Icelandic (is) is the default/primary language and lives at the root with no
 * URL prefix. English (en) and Polish (pl) live under /en and /pl and use their
 * own translated slugs so each language has its own indexable URLs (good SEO).
 *
 *   is  →  /            /thjonusta        /parket
 *   en  →  /en          /en/services      /en/flooring
 *   pl  →  /pl          /pl/uslugi        /pl/parkiety
 */

export const LANGS = ['is', 'en', 'pl'] as const
export type Lang = (typeof LANGS)[number]

/** The primary language, served at the root without a URL prefix. */
export const DEFAULT_LANG: Lang = 'is'

/** Short code shown in the language switcher. */
export const LANG_LABEL: Record<Lang, string> = { is: 'IS', en: 'EN', pl: 'PL' }
/** Native language name shown in the switcher menu. */
export const LANG_NAME: Record<Lang, string> = { is: 'Íslenska', en: 'English', pl: 'Polski' }
/** Value for the <html lang> attribute. */
export const HTML_LANG: Record<Lang, string> = { is: 'is', en: 'en', pl: 'pl' }
/** Open Graph locale code. */
export const OG_LOCALE: Record<Lang, string> = { is: 'is_IS', en: 'en_US', pl: 'pl_PL' }

/** Stable page identifiers, decoupled from the (per-language) URL slug. */
export type RouteKey =
  | 'home'
  | 'services'
  | 'installation'
  | 'sanding'
  | 'painting'
  | 'stairs'
  | 'portfolio'
  | 'catalog'
  | 'blog'
  | 'about'
  | 'contact'
  | 'privacy'
  | 'terms'
  | 'cookies'
  | 'withdrawal'
export const ROUTE_KEYS: RouteKey[] = [
  'home',
  'services',
  'installation',
  'sanding',
  'painting',
  'stairs',
  'portfolio',
  'catalog',
  'blog',
  'about',
  'contact',
  'privacy',
  'terms',
  'cookies',
  'withdrawal',
]

/** Pages shown in the main navigation (the legal pages live only in the footer). */
export const NAV_KEYS = ['home', 'services', 'portfolio', 'catalog', 'blog', 'about', 'contact'] as const
export type NavKey = (typeof NAV_KEYS)[number]

/** The URL slug for each page in each language. Home is the empty slug (index). */
export const SLUGS: Record<RouteKey, Record<Lang, string>> = {
  home: { is: '', en: '', pl: '' },
  services: { is: 'thjonusta', en: 'services', pl: 'uslugi' },
  installation: { is: 'parketlogn', en: 'parquet-installation', pl: 'ukladanie-parkietu' },
  sanding: { is: 'parketslipun', en: 'floor-sanding', pl: 'cyklinowanie' },
  painting: { is: 'malun', en: 'interior-painting', pl: 'malowanie-wnetrz' },
  // Icelandic only, see ICELANDIC_ONLY below.
  stairs: { is: 'parket-a-stiga', en: '', pl: '' },
  portfolio: { is: 'verkefni', en: 'projects', pl: 'realizacje' },
  catalog: { is: 'parket', en: 'flooring', pl: 'parkiety' },
  blog: { is: 'frettir', en: 'blog', pl: 'blog' },
  about: { is: 'um-okkur', en: 'about', pl: 'o-nas' },
  contact: { is: 'hafdu-samband', en: 'contact', pl: 'kontakt' },
  privacy: { is: 'personuvernd', en: 'privacy', pl: 'polityka-prywatnosci' },
  terms: { is: 'skilmalar', en: 'terms', pl: 'regulamin' },
  cookies: { is: 'vefkokur', en: 'cookies', pl: 'pliki-cookie' },
  withdrawal: { is: 'rettur-til-ad-falla-fra-samningi', en: 'right-of-withdrawal', pl: 'prawo-odstapienia' },
}

/**
 * Pages that exist in Icelandic alone (client, 10 Dec 2026: new pages are not
 * translated). In English and Polish a link to one lands on the services page.
 */
const ICELANDIC_ONLY: ReadonlySet<RouteKey> = new Set<RouteKey>(['stairs'])

/** Whether a page exists in a language. */
export function hasPage(key: RouteKey, lang: Lang): boolean {
  return lang === DEFAULT_LANG || !ICELANDIC_ONLY.has(key)
}

/** Path of a single article: the blog slug for the language plus the post slug. */
export function blogPostPath(lang: Lang, slug: string): string {
  return `${pathFor('blog', lang)}/${slug}`
}

/**
 * Canonical production origin, no trailing slash. Everything absolute derives
 * from it: canonical links, hreflang, the sitemap, robots.txt, the share card
 * and the structured data.
 *
 * Settled on 5 Sep 2026. The company domain is expertparket.is, registered at
 * ISNIC on 10 May 2026. Its DNS zone lives in ISNIC's own hosting and now
 * carries an A record for the apex plus a CNAME for www, both pointing at
 * Vercel; the Outlook MX and SPF records on the zone belong to the company
 * mailboxes and must be left alone. www redirects to the apex with a 308.
 *
 * Nothing else in the codebase holds the origin: prerender.mjs imports it,
 * and robots.txt is generated from it.
 */
export const SITE_URL = 'https://expertparket.is'

/** URL prefix for a language: '' for the default (is), otherwise '/en', '/pl'. */
export function langPrefix(lang: Lang): string {
  return lang === DEFAULT_LANG ? '' : `/${lang}`
}

/** Build an in-app path for a route key in a given language, with an optional hash. */
export function pathFor(key: RouteKey, lang: Lang, hash?: string): string {
  const prefix = langPrefix(lang)
  const slug = SLUGS[hasPage(key, lang) ? key : 'services'][lang]
  const base = slug ? `${prefix}/${slug}` : prefix || '/'
  return hash ? `${base}#${hash}` : base
}

/**
 * Parse a pathname into its language + page. Unknown slugs resolve to `home`
 * (the caller's route table handles genuine 404s); this is used by the language
 * switcher and SEO to find the equivalent page across languages.
 */
export function parsePath(pathname: string): { lang: Lang; key: RouteKey } {
  const parts = pathname.replace(/^\/+|\/+$/g, '').split('/').filter(Boolean)
  let lang: Lang = DEFAULT_LANG
  let rest = parts
  if (parts[0] === 'en' || parts[0] === 'pl') {
    lang = parts[0] as Lang
    rest = parts.slice(1)
  }
  const slug = rest[0] ?? ''
  const key = ROUTE_KEYS.find((k) => SLUGS[k][lang] === slug) ?? 'home'
  return { lang, key }
}
