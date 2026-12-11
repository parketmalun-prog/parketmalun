import { lazy, Suspense, useEffect, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { lockedFor, useAuth } from './auth'
import { AdminProvider, useAdmin } from './context'
import { LogoMark } from '@/components/Logo'
import { AdminShell } from './components/AdminShell'
import { Button, Card, Field, Input } from './components/kit'

/** When the panel last reloaded itself, so a page that is truly gone cannot loop. */
const RELOADED = 'ep-admin-reloaded'

/**
 * A panel left open across a deploy still asks for the old page files, which no
 * longer exist, and the screen stays empty. Reloading once picks up the new
 * version at the address the user was already going to.
 */
function page<T extends React.ComponentType>(load: () => Promise<{ default: T }>) {
  return lazy(() =>
    load().catch((error: unknown) => {
      const last = Number(sessionStorage.getItem(RELOADED) ?? 0)
      if (Date.now() - last < 60_000) throw error
      sessionStorage.setItem(RELOADED, String(Date.now()))
      window.location.reload()
      return new Promise<{ default: T }>(() => undefined)
    }),
  )
}

const Dashboard = page(() => import('./pages/Dashboard'))
const Enquiries = page(() => import('./pages/Enquiries'))
const Links = page(() => import('./pages/Links'))
const Posts = page(() => import('./pages/Posts'))
const PostEditor = page(() => import('./pages/PostEditor'))
const Settings = page(() => import('./pages/Settings'))

/** Keeps the panel out of search results whatever the host is configured to do. */
function useNoIndex() {
  useEffect(() => {
    document.title = 'Expert Parket · Stjórnborð'
    let meta = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.setAttribute('name', 'robots')
      document.head.appendChild(meta)
    }
    meta.setAttribute('content', 'noindex, nofollow')
  }, [])
}

function Login({
  onSubmit,
}: {
  onSubmit: (email: string, password: string) => Promise<boolean>
}) {
  const { t } = useAdmin()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(false)
  const [busy, setBusy] = useState(false)
  const [wait, setWait] = useState(0)

  // Counts the back-off down so the visitor sees when they may try again
  // rather than a button that silently does nothing.
  useEffect(() => {
    if (wait <= 0) return
    const id = window.setInterval(() => setWait(Math.ceil(lockedFor() / 1000)), 1000)
    return () => window.clearInterval(id)
  }, [wait])

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    setBusy(true)
    const ok = await onSubmit(email, password)
    setBusy(false)
    if (!ok) {
      setError(true)
      setPassword('')
      setWait(Math.ceil(lockedFor() / 1000))
    }
  }

  return (
    <div className="flex min-h-dvh items-center justify-center bg-cream px-5 py-12">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center pb-8 text-center">
          <LogoMark className="h-16" sizes="111px" priority />
          <p className="cap-label pt-5">{t.login.title}</p>
        </div>

        <Card>
          <form onSubmit={submit} className="space-y-5">
            <p className="text-[15px] leading-relaxed text-taupe">{t.login.lead}</p>
            <Field label={t.login.email} htmlFor="admin-email">
              <Input
                id="admin-email"
                type="email"
                autoFocus
                autoComplete="username"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  setError(false)
                }}
              />
            </Field>
            <Field
              label={t.login.password}
              htmlFor="admin-password"
              error={
                wait > 0
                  ? t.login.locked.replace('{n}', String(wait))
                  : error
                    ? t.login.error
                    : undefined
              }
            >
              <Input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  setError(false)
                }}
              />
            </Field>
            <Button
              type="submit"
              variant="primary"
              className="w-full"
              disabled={busy || !email || !password || wait > 0}
            >
              {t.login.submit}
            </Button>
          </form>
        </Card>

        <p className="pt-4 text-[13px] leading-relaxed text-taupe">{t.login.hint}</p>
      </div>
    </div>
  )
}

function AdminRoutes() {
  const { t } = useAdmin()
  const { ready, signedIn, signIn, signOut } = useAuth()

  if (!ready) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-cream">
        <span className="cap-label animate-pulse">···</span>
      </div>
    )
  }

  if (!signedIn) return <Login onSubmit={signIn} />

  return (
    <AdminShell onSignOut={signOut}>
      <Suspense fallback={<p className="cap-label animate-pulse">{t.common.loading}</p>}>
        <Routes>
          <Route index element={<Dashboard />} />
          <Route path="enquiries" element={<Enquiries />} />
          <Route path="links" element={<Links />} />
          <Route path="posts" element={<Posts />} />
          <Route path="posts/:id" element={<PostEditor />} />
          <Route path="settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Routes>
      </Suspense>
    </AdminShell>
  )
}

export default function Admin() {
  useNoIndex()
  return (
    <AdminProvider>
      <AdminRoutes />
    </AdminProvider>
  )
}
