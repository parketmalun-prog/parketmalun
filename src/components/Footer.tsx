import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { site } from '@/data/site'
import { stairs } from '@/data/stairs'
import { useLang, useUi } from '@/i18n/context'
import { reducedMotion } from './motionPrimitives'
import { subscribeScroll } from '@/lib/smoothScroll'
import { LogoMark } from './Logo'

/**
 * Footer, the beige plate (client's sketch, 2026-08-29): sand ground after
 * the dark Closer, the mark on the left, ONE vertical hairline, and the link
 * columns beside it. No horizontal rules anywhere; the page ends in the
 * signage line.
 *
 * Re-cut on 2026-08-31 to the client's second sketch. The mark sits top left
 * with one line of copy BESIDE it, and the columns below run two by two on a
 * phone. There are FOUR of them now, not three: the opening hours and the
 * Facebook/email pair used to share one box, which left three columns in a
 * two-column grid and a hole the width of a column under the last one.
 * Splitting them fills the grid exactly and gives the contact details the
 * heading they never had.
 */
export function Footer() {
  const year = new Date().getFullYear()
  const { lang, path } = useLang()
  const t = useUi()

  const serviceLinks = [
    { to: path('installation'), label: t.serviceFull.parket },
    { to: path('sanding'), label: t.serviceFull.slipun },
    ...(lang === 'is' ? [{ to: path('stairs'), label: stairs.name }] : []),
    { to: path('painting'), label: t.serviceFull.malun },
    { to: path('catalog'), label: t.footer.linkCatalog },
  ]

  const companyLinks = [
    { to: path('about'), label: t.nav.about },
    { to: path('portfolio'), label: t.nav.portfolio },
    { to: path('blog'), label: t.nav.blog },
    { to: path('contact'), label: t.nav.contact },
  ]

  const legalLinks = [
    { to: path('privacy'), label: t.footer.privacyLabel },
    { to: path('terms'), label: t.footer.termsLabel },
    { to: path('cookies'), label: t.footer.cookiesLabel },
    { to: path('withdrawal'), label: t.footer.withdrawalLabel },
  ]

  return (
    <footer className="overflow-hidden bg-sand text-espresso">
      <div className="container-x">
        <div className="grid grid-cols-12 gap-x-6 gap-y-10 py-14">
          {/* the artwork straight on the sand, no plaque (client, 2026-08-29),
              with the one line of copy beside it and under it from lg */}
          <div className="col-span-12 flex items-center gap-5 lg:col-span-3 lg:flex-col lg:items-start lg:gap-6">
            <LogoMark className="h-16 shrink-0 sm:h-20 lg:h-24" sizes="(min-width: 1024px) 167px, (min-width: 640px) 139px, 111px" />
            <p className="max-w-[34ch] text-[13px] leading-relaxed text-espresso/75 sm:text-sm">{t.footer.blurb}</p>
          </div>

          {/* the one beautiful line: vertical, running the height of the row */}
          <div className="col-span-12 lg:col-span-9 lg:border-l lg:border-espresso/20 lg:pl-12">
            <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
              <div>
                <h3 className="cap-label">{t.footer.hoursTitle}</h3>
                <ul className="tnum mt-4 space-y-2 text-sm text-espresso/75">
                  <li>{t.footer.hoursWeek}</li>
                  <li>{t.footer.hoursWeekend}</li>
                </ul>
              </div>

              <div>
                <h3 className="cap-label">{t.footer.colContact}</h3>
                <ul className="mt-4 space-y-2">
                  <li>
                    <a
                      href={`tel:${site.phoneRaw}`}
                      className="tnum text-sm text-espresso/75 transition-colors hover:text-gold-deep"
                    >
                      {site.phone}
                    </a>
                  </li>
                  <li>
                    <a
                      href={site.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-espresso/75 transition-colors hover:text-gold-deep"
                    >
                      Facebook
                    </a>
                  </li>
                  <li>
                    <a
                      href={`mailto:${site.email}`}
                      className="block break-all text-[13px] text-espresso/75 transition-colors hover:text-gold-deep"
                    >
                      {site.email}
                    </a>
                  </li>
                </ul>
              </div>

              <FooterCol title={t.nav.services} links={serviceLinks} />
              <FooterCol title={t.footer.colCompany} links={companyLinks} />
            </div>
          </div>
        </div>

        {/* Identification line. Lög um rafræn viðskipti nr. 30/2002, 6. gr.,
            requires name, address, kennitala and VSK number to be easy to find
            on every page, and this is the one place every page shares. */}
        <p className="tnum pb-3 text-xs leading-relaxed text-espresso/60">
          {site.legalName} · {t.footer.kennitala} {site.kennitala} · {t.footer.vsk} {site.vsk} · {site.street},{' '}
          {site.postal}
        </p>

        {/* legal row, no rule above it */}
        <div className="flex flex-col items-start justify-between gap-3 pb-6 text-xs text-espresso/60 sm:flex-row sm:items-center">
          <p className="tnum">
            © {year} {site.legalName} · {t.footer.rights}
          </p>
          <ul className="flex flex-wrap gap-x-4 gap-y-1">
            {legalLinks.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="underline decoration-espresso/30 underline-offset-4 transition-colors hover:text-gold-deep"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <GiantWordmark />
    </footer>
  )
}

function FooterCol({ title, links }: { title: string; links: Array<{ to: string; label: string }> }) {
  return (
    <div>
      <h3 className="cap-label">{title}</h3>
      <ul className="mt-4 space-y-2">
        {links.map((l) => (
          <li key={l.to}>
            <Link to={l.to} className="text-sm text-espresso/75 transition-colors hover:text-gold-deep">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

/**
 * The signage line: EXPERT PARKET at full viewport width, shown WHOLE (the
 * baseline crop read as a bug). On the sand plate it prints espresso with
 * the second word in deep gold. When it scrolls into view the letters rise
 * one after another, left to right, and they do it EVERY time (client,
 * 2026-08-30): the Footer lives in the persistent Layout, so a play-once
 * flag would fire on one page and never again. The letters re-arm whenever
 * the line drops fully below the viewport (scrolling back up, or the jump
 * to the top on a route change), where the reset is invisible. Trigger is
 * the shared scroll source, not IntersectionObserver, same as the
 * Panorama. Reduced motion renders it settled.
 */
function GiantWordmark() {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (reducedMotion()) {
      setInView(true)
      return
    }
    const check = () => {
      const top = el.getBoundingClientRect().top
      if (top < window.innerHeight * 0.95) setInView(true)
      else if (top >= window.innerHeight) setInView(false)
    }
    check()
    return subscribeScroll(check)
  }, [])

  let letterIndex = 0
  return (
    <div ref={ref} className="relative select-none overflow-hidden" aria-hidden>
      <p className="flex justify-center whitespace-nowrap pb-[2.5vw] pt-[1vw] font-display text-[10.5vw] font-semibold uppercase leading-[0.9] tracking-[0.01em]">
        {(['EXPERT', 'PARKET'] as const).map((word, w) => (
          <span key={word} className={w === 0 ? 'text-espresso' : 'ml-[0.28em] text-gold-deep'}>
            {[...word].map((c, k) => {
              // The stagger is spent on the way IN only. Letting the exit
              // animate too, delays and all, was the bug behind "EXPERT rises
              // again but PARKET stays put" (client, 2026-09-01): scrolling
              // back up and straight down again re-armed the line while the
              // late letters were still sitting out their exit delay, so
              // their transform never left 0 and there was nothing to rise.
              // Dropping them back instantly costs nothing, the line is fully
              // below the fold when it re-arms.
              const delay = letterIndex++ * 55
              return (
                <span key={k} className="inline-block overflow-hidden align-bottom">
                  <span
                    className="block will-change-transform"
                    style={{
                      transform: inView ? 'translate3d(0, 0, 0)' : 'translate3d(0, 105%, 0)',
                      transition: inView ? 'transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)' : 'none',
                      transitionDelay: inView ? `${delay}ms` : '0ms',
                    }}
                  >
                    {c}
                  </span>
                </span>
              )
            })}
          </span>
        ))}
      </p>
    </div>
  )
}
