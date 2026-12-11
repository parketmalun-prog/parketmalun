/**
 * Fetches the articles published from the admin panel, so the build can write
 * them to disk like any other page.
 *
 * The panel stores articles in Supabase. A visitor's browser reads them from
 * there, but a crawler does not wait for that: without this step an article
 * written in the panel reached Google as an empty shell and was missing from
 * the sitemap. The result lands in .generated/cabinet-posts.json, which the
 * `virtual:cabinet-posts` module in vite.config.ts hands to the app.
 *
 * Only what an anonymous visitor may read is fetched, so an article scheduled
 * for later cannot leak into a public build: the row level security policy
 * hides it until its time comes.
 *
 * With no Supabase variables set the list is simply empty, which is what a
 * local build wants. With them set, a failure stops the build on purpose: a
 * deploy that went ahead would quietly remove those articles from Google.
 */
import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const target = join(root, '.generated', 'cabinet-posts.json')

const url = process.env.VITE_SUPABASE_URL?.replace(/\/+$/, '')
const key = process.env.VITE_SUPABASE_ANON_KEY

async function fetchRows() {
  const query = 'posts?select=*&status=eq.published&order=published_at.desc'
  const res = await fetch(`${url}/rest/v1/${query}`, {
    headers: { apikey: key, Authorization: `Bearer ${key}` },
    signal: AbortSignal.timeout(15_000),
  })
  if (!res.ok) throw new Error(`Supabase answered ${res.status}`)
  return res.json()
}

async function withRetry(attempts = 4) {
  for (let i = 1; ; i++) {
    try {
      return await fetchRows()
    } catch (error) {
      if (i >= attempts) throw error
      await new Promise((resolve) => setTimeout(resolve, i * 2000))
    }
  }
}

/** Slugs become folder names on disk, so nothing else is allowed through. */
const SAFE_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

/** Keeps the languages that can become a page; drops the article when none can. */
function usable(row) {
  const translations = {}
  let pages = 0
  for (const lang of ['is', 'en', 'pl']) {
    const t = row.translations?.[lang] ?? {}
    const complete = Boolean(t.title?.trim() && t.body?.trim() && SAFE_SLUG.test(t.slug ?? ''))
    if (complete) pages++
    translations[lang] = complete
      ? t
      : { title: '', slug: '', excerpt: '', body: '', seoTitle: '', seoDescription: '' }
  }
  if (pages === 0) {
    console.warn(`pull-posts: skipped ${row.id}, no language is complete`)
    return null
  }
  return { ...row, translations }
}

let rows = []
if (url && key) {
  const now = Date.now()
  rows = (await withRetry())
    // Belt and braces: the database policy already hides these.
    .filter((row) => !row.published_at || Date.parse(row.published_at) <= now)
    .map(usable)
    .filter(Boolean)
  console.log(`pull-posts: ${rows.length} article(s) from the admin panel ✓`)
} else {
  console.log('pull-posts: Supabase is not configured here, building with the articles in the code only')
}

await mkdir(dirname(target), { recursive: true })
await writeFile(target, JSON.stringify(rows), 'utf8')
