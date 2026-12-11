import cabinetRows from 'virtual:cabinet-posts'
import { publishedPosts } from '@/data/publishedPosts'
import { db, isLive } from '@/lib/db'
import { toPost } from '@/lib/db/supabaseBackend'
import type { Post } from '@/lib/db/types'

/**
 * Articles live in two places: some ship with the code, the rest are written
 * in the admin panel. When the same article exists in both, the one edited
 * last is the one shown, so a guide that shipped with the code can be
 * corrected from the panel and a later revision in the code still wins.
 */
export function mergePosts(shipped: Post[], stored: Post[]): Post[] {
  const byId = new Map(shipped.map((post) => [post.id, post]))
  for (const post of stored) {
    const existing = byId.get(post.id)
    if (!existing || post.updatedAt > existing.updatedAt) byId.set(post.id, post)
  }
  return [...byId.values()]
}

const shippedIds = new Set(publishedPosts.map((post) => post.id))

/** True for an article that ships with the code: the panel can edit it, not take it down. */
export function isShipped(id: string): boolean {
  return shippedIds.has(id)
}

/** What the build prerenders: the code's articles plus the panel's, as they stood at build time. */
export const publicPostSeed = mergePosts(publishedPosts, cabinetRows.map(toPost))

export async function listPublicPosts(): Promise<Post[]> {
  // Without shared storage, keep the hydrated page identical to its
  // prerendered HTML instead of exposing browser-specific starter posts.
  if (db.kind === 'local') return publicPostSeed

  try {
    // A visitor is never sent a scheduled article, but someone signed in to the
    // panel reads every row, and the public pages must not show it early.
    return mergePosts(publishedPosts, (await db.listPosts()).filter((post) => isLive(post)))
  } catch {
    return publicPostSeed
  }
}

/** Every article the panel can show, wherever it lives. */
export async function listAllPosts(): Promise<Post[]> {
  return mergePosts(publishedPosts, await db.listPosts())
}
