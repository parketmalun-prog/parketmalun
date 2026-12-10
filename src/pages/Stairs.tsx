import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useLang, useUi } from '@/i18n/context'
import { blogPostPath, SITE_URL } from '@/i18n/config'
import { site } from '@/data/site'
import { stairs } from '@/data/stairs'
import { subfloorPost } from '@/data/posts/subfloor'
import { oilOrLacquerPost } from '@/data/posts/oilOrLacquer'
import { imgSources } from '@/lib/img'
import { Seo } from '@/components/Seo'
import { PhotoSlot } from '@/components/PhotoSlot'
import { Button } from '@/components/Button'
import { TextLink } from '@/components/TextLink'
import { FaqAccordion } from '@/components/FaqAccordion'
import { Closer } from '@/components/Closer'
import { reducedMotion } from '@/components/motionPrimitives'

/**
 * The four stages drawn as a flight of stairs: each block starts higher and
 * is a shade darker than the one before it. Literal class names, because
 * Tailwind only ships the ones it can read in the source.
 */
const STEP_CLASS = [
  'bg-sand-light text-espresso lg:min-h-[212px]',
  'ml-[6%] bg-sand text-espresso lg:ml-0 lg:min-h-[284px]',
  'ml-[12%] bg-walnut text-cream lg:ml-0 lg:min-h-[356px]',
  'ml-[18%] bg-espresso text-cream lg:ml-0 lg:min-h-[428px]',
] as const

/** Muted loop from a real job. Plays only while it is on screen. */
function ProcessVideo() {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video || reducedMotion() || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(
      ([entry]) => {
        // A refused autoplay leaves the poster on screen, which is fine.
        if (entry.isIntersecting) void video.play().catch(() => undefined)
        else video.pause()
      },
      { threshold: 0.25 },
    )
    io.observe(video)
    return () => io.disconnect()
  }, [])

  return (
    <video
      ref={ref}
      src={stairs.edge.video}
      poster={stairs.edge.poster}
      aria-label={stairs.edge.videoLabel}
      muted
      loop
      playsInline
      preload="none"
      width={720}
      height={1280}
      className="mx-auto aspect-[9/16] w-full max-w-[380px] rounded-lg object-cover"
    />
  )
}

export default function Stairs() {
  const { path } = useLang()
  const t = useUi()
  const url = SITE_URL + path('stairs')
  const hero = imgSources(stairs.hero.src)

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service', '@id': `${url}#service`, url,
        name: stairs.heading, description: stairs.seo.description, serviceType: stairs.name,
        image: SITE_URL + stairs.hero.src,
        areaServed: { '@type': 'Country', name: 'Iceland' },
        provider: {
          '@type': 'HomeAndConstructionBusiness', '@id': `${SITE_URL}/#business`,
          name: site.legalName, url: SITE_URL, telephone: site.phoneRaw,
          image: `${SITE_URL}/og-card.jpg`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: t.nav.home, item: SITE_URL + path('home') },
          { '@type': 'ListItem', position: 2, name: t.nav.services, item: SITE_URL + path('services') },
          { '@type': 'ListItem', position: 3, name: stairs.name, item: url },
        ],
      },
      {
        '@type': 'FAQPage', '@id': `${url}#faq`,
        mainEntity: stairs.faq.items.map((item) => ({
          '@type': 'Question', name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      },
    ],
  }

  return (
    <>
      <Seo title={stairs.seo.title} description={stairs.seo.description} image={stairs.hero.src} imageAlt={stairs.hero.alt} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />

      {/* Opener: the words on the cream, the staircase bleeding off the right edge. */}
      <section className="relative lg:flex lg:min-h-[min(calc(100svh-72px),820px)] lg:items-center">
        <div className="container-x py-10 md:py-16">
          <div className="lg:w-[46%] lg:pr-10">
            <nav aria-label="Staðsetning á vef" className="mb-8 flex flex-wrap gap-2 text-sm text-walnut lg:mb-10">
              <Link to={path('home')} className="underline underline-offset-4">{t.nav.home}</Link>
              <span aria-hidden>/</span>
              <Link to={path('services')} className="underline underline-offset-4">{t.nav.services}</Link>
              <span aria-hidden>/</span><span aria-current="page">{stairs.name}</span>
            </nav>
            <h1 className="font-display text-[clamp(3rem,6.4vw,5.75rem)] font-bold leading-[0.98] tracking-[-0.02em] text-espresso">{stairs.heading}</h1>
            <p className="mt-6 max-w-[42ch] text-lg leading-relaxed text-ink/80">{stairs.lead}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button to={path('contact')}>{stairs.cta}</Button>
              <Button href={`tel:${site.phoneRaw}`} variant="outline">{site.phone}</Button>
            </div>
          </div>
        </div>
        <img
          src={hero.src}
          srcSet={hero.srcSet || undefined}
          sizes="(min-width: 1024px) 52vw, 100vw"
          width={hero.width}
          height={hero.height}
          alt={stairs.hero.alt}
          fetchpriority="high"
          decoding="async"
          className="aspect-square w-full object-cover lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:h-full lg:w-1/2"
        />
      </section>

      <section className="container-x py-16 md:py-24 lg:py-28" aria-labelledby="stairs-ways">
        <h2 id="stairs-ways" className="font-display text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[1.02] tracking-[-0.015em] text-espresso">{stairs.ways.title}</h2>
        <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-x-8">
          {stairs.ways.items.map((item) => (
            <div key={item.title}>
              <PhotoSlot src={item.src} alt={item.alt} aspect="3/4" sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw" />
              <h3 className="mt-6 font-display text-2xl font-semibold text-espresso">{item.title}</h3>
              <p className="mt-3 max-w-[40ch] leading-relaxed text-ink/80">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-espresso text-cream" aria-labelledby="stairs-edge">
        <div className="container-x grid items-center gap-10 py-16 md:grid-cols-2 md:gap-14 md:py-24 lg:gap-20">
          <ProcessVideo />
          <div>
            <h2 id="stairs-edge" className="font-display text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[1.02] tracking-[-0.015em] text-cream">{stairs.edge.title}</h2>
            {stairs.edge.body.map((p) => (
              <p key={p} className="mt-6 max-w-[48ch] text-lg leading-relaxed text-cream/85">{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-16 md:py-24 lg:py-28" aria-labelledby="stairs-steps">
        <h2 id="stairs-steps" className="font-display text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[1.02] tracking-[-0.015em] text-espresso">{stairs.steps.title}</h2>
        <ol className="mt-10 grid list-none p-0 lg:mt-6 lg:grid-cols-4 lg:items-end">
          {stairs.steps.items.map((step, i) => (
            <li key={step.title} className={`p-7 lg:p-8 ${STEP_CLASS[i]}`}>
              <h3 className="font-display text-2xl font-semibold text-inherit">{step.title}</h3>
              <p className="mt-3 max-w-[40ch] leading-relaxed opacity-85">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="container-x grid gap-12 pb-16 md:grid-cols-2 md:gap-16 md:pb-24">
        {stairs.guide.map((item) => (
          <div key={item.title}>
            <h2 className="font-display text-2xl font-semibold text-espresso md:text-3xl">{item.title}</h2>
            <p className="mt-4 max-w-[58ch] leading-relaxed text-ink/80">{item.body}</p>
          </div>
        ))}
      </section>

      <section className="bg-sand-light py-16 md:py-24" aria-labelledby="stairs-faq">
        <div className="container-x">
          <h2 id="stairs-faq" className="mb-10 text-center font-display text-3xl font-semibold text-espresso md:text-4xl">{stairs.faq.title}</h2>
          <FaqAccordion items={stairs.faq.items} />
          <nav aria-label={stairs.related} className="mt-14">
            <h2 className="text-center font-display text-2xl font-semibold text-espresso">{stairs.related}</h2>
            <div className="mt-6 flex flex-wrap justify-center gap-x-8 gap-y-5">
              <TextLink to={path('installation')}>{t.serviceFull.parket}</TextLink>
              <TextLink to={path('sanding')}>{t.serviceFull.slipun}</TextLink>
              <TextLink to={path('catalog')}>{t.footer.linkCatalog}</TextLink>
              <TextLink to={blogPostPath('is', oilOrLacquerPost.translations.is.slug)}>{oilOrLacquerPost.translations.is.title}</TextLink>
              <TextLink to={blogPostPath('is', subfloorPost.translations.is.slug)}>{subfloorPost.translations.is.title}</TextLink>
            </div>
          </nav>
        </div>
      </section>

      <Closer />
    </>
  )
}
