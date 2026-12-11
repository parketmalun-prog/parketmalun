import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ExternalLink, Pencil, Plus, Trash2 } from 'lucide-react'
import { LANGS, blogPostPath } from '@/i18n/config'
import { db, emitChange, emptyPost, isLive, isScheduled, isTranslated } from '@/lib/db'
import type { Post } from '@/lib/db'
import { isShipped, listAllPosts } from '@/lib/publicPosts'
import { useAsync } from '@/lib/useAsync'
import { formatShortDate } from '@/lib/format'
import { imgSources } from '@/lib/img'
import { cn } from '@/lib/utils'
import { Badge, Button, Card, ConfirmDialog, EmptyState, Input, PageHeader } from '../components/kit'
import { useAdmin } from '../context'
import { longWhen } from '../lib/when'

export default function Posts() {
  const { t, lang } = useAdmin()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [deleting, setDeleting] = useState<Post | null>(null)

  const { data, loading, error } = useAsync(listAllPosts, [], 'posts')

  // What comes out next leads, soonest first; then what is unfinished; then
  // what is already on the site, newest first.
  const groups = useMemo(() => {
    const needle = query.trim().toLowerCase()
    const posts = (data ?? []).filter(
      (post) =>
        !needle || LANGS.some((l) => post.translations[l]?.title.toLowerCase().includes(needle)),
    )
    const out = (post: Post) => post.publishedAt ?? post.updatedAt
    return [
      { key: 'scheduled', title: t.posts.groupScheduled, posts: posts.filter((p) => isScheduled(p)).sort((a, b) => out(a) - out(b)) },
      { key: 'drafts', title: t.posts.groupDrafts, posts: posts.filter((p) => p.status === 'draft').sort((a, b) => b.updatedAt - a.updatedAt) },
      { key: 'live', title: t.posts.groupLive, posts: posts.filter((p) => isLive(p)).sort((a, b) => out(b) - out(a)) },
    ].filter((group) => group.posts.length > 0)
  }, [data, query, t])

  async function remove(post: Post) {
    await db.deletePost(post.id)
    emitChange('posts')
  }

  function create() {
    const post = emptyPost('is')
    navigate(`/admin/posts/${post.id}`, { state: { post } })
  }

  const row = (post: Post) => {
    const primary = post.translations[post.sourceLang]
    const live = isLive(post)
    const scheduled = isScheduled(post)
    const publicPath = isTranslated(post, post.sourceLang)
      ? blogPostPath(post.sourceLang, primary.slug)
      : null
    const cover = imgSources(post.cover ?? undefined)
    return (
      <Card key={post.id} bodyClassName="p-4 sm:px-5">
        <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-4">
          <div className="flex min-w-0 flex-1 basis-80 gap-4">
            {cover.src ? (
              <img
                src={cover.src}
                srcSet={cover.srcSet || undefined}
                sizes="120px"
                alt=""
                loading="lazy"
                className="hidden h-20 w-[120px] shrink-0 rounded-lg object-cover sm:block"
              />
            ) : null}
            <div className="min-w-0">
              <h3 className="font-display text-lg font-bold leading-tight text-espresso">
                {primary.title || t.posts.create}
              </h3>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2.5">
                {scheduled ? (
                  <Badge tone="warn">{longWhen(post.publishedAt ?? 0, lang)}</Badge>
                ) : live ? (
                  <span className="cap-label tnum">
                    {t.posts.liveSince.replace('{date}', formatShortDate(post.publishedAt ?? post.updatedAt))}
                  </span>
                ) : (
                  <Badge>{t.posts.draft}</Badge>
                )}
                <span className="flex items-center gap-1.5">
                  {LANGS.map((l) => (
                    <span
                      key={l}
                      title={isTranslated(post, l) ? l.toUpperCase() : t.editor.missing}
                      className={cn(
                        'rounded px-1.5 py-0.5 text-[11px] font-semibold uppercase',
                        isTranslated(post, l) ? 'bg-espresso text-cream' : 'bg-sand-light text-taupe/70',
                      )}
                    >
                      {l}
                    </span>
                  ))}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button size="sm" onClick={() => navigate(`/admin/posts/${post.id}`)}>
              <Pencil className="h-3.5 w-3.5" />
              {t.posts.edit}
            </Button>
            {publicPath && live ? (
              <Link
                to={publicPath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-espresso/20 bg-paper px-3 py-2 text-[13px] font-semibold text-espresso transition-colors hover:border-espresso/45 hover:bg-sand-light"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                {t.posts.openPublic}
              </Link>
            ) : null}
            {/* An article that ships with the code comes back with the next deploy, so there is nothing to delete. */}
            {isShipped(post.id) ? null : (
              <Button size="sm" variant="danger" onClick={() => setDeleting(post)}>
                <Trash2 className="h-3.5 w-3.5" />
                {t.common.delete}
              </Button>
            )}
          </div>
        </div>
      </Card>
    )
  }

  return (
    <>
      <PageHeader
        title={t.posts.title}
        lead={t.posts.lead}
        actions={
          <Button variant="primary" onClick={create}>
            <Plus className="h-4 w-4" />
            {t.posts.create}
          </Button>
        }
      />

      <div className="max-w-sm pb-5">
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.posts.searchPlaceholder}
          aria-label={t.common.search}
        />
      </div>

      {loading ? (
        <p className="cap-label animate-pulse">{t.common.loading}</p>
      ) : error ? (
        <p className="text-[15px] text-danger">{t.posts.failed}</p>
      ) : groups.length === 0 ? (
        <EmptyState action={<Button variant="primary" onClick={create}>{t.posts.create}</Button>}>
          {t.posts.empty}
        </EmptyState>
      ) : (
        <div className="space-y-9">
          {groups.map((group) => (
            <section key={group.key} aria-labelledby={`group-${group.key}`}>
              <h2 id={`group-${group.key}`} className="cap-label pb-3 font-sans text-espresso">
                {group.title} <span className="tnum text-taupe">{group.posts.length}</span>
              </h2>
              <div className="space-y-3">{group.posts.map(row)}</div>
            </section>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleting)}
        title={t.common.delete}
        message={t.posts.deleteConfirm}
        confirmLabel={t.common.delete}
        cancelLabel={t.common.cancel}
        onClose={() => setDeleting(null)}
        onConfirm={() => {
          if (deleting) void remove(deleting)
        }}
      />
    </>
  )
}
