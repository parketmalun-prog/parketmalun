# Image credits and provenance

Every image the site ships, where it came from, and on what basis it is
published. Kept so the claim on the privacy page ("every photograph is of
our own work") can be checked file by file. Update it whenever a file in
`public/photos` changes.

Last audit: 8 September 2026. Revised 9 September 2026, when the client
asked for the stock photography back on the home page and the catalogue.
Revised 16 September 2026 with generated illustrations for the sanding guide.
Revised 30 September 2026 with a generated article cover and contact background.
Revised 13 October 2026: all published blog articles use company photographs.
Revised 25 November 2026: three company photographs added for the herringbone and chevron article.
Revised 10 December 2026: seven company photographs added for the oil or lacquer article and the subfloor article.

## Photographs in `public/photos` (shipped)

The site uses company photographs, licensed stock and clearly identified
editorial illustrations.

### The company's own work (most `real-*.jpg` files)

Expert Parket og Mál ehf.'s own photographs of its own jobs, received from
the client as WhatsApp batches on 22 August 2026. EXIF and GPS were stripped
and the files re-encoded by `scripts/optimize-photos.py`. Rights: the
company's own. `real-home-break.jpg` and `real-contact.jpg` retain their
existing URLs for compatibility but now contain generated editorial images;
they are listed separately below.

| file | what it shows | used on |
|---|---|---|
| real-hero.jpg, real-hero-wide.jpg | laid oak floor | portfolio |
| real-pano-1 to real-pano-5.jpg | five finished floors | portfolio |
| real-before.jpg, real-after.jpg | the same floor before and after sanding | portfolio |
| real-service-parket / slipun / malun.jpg | the craftsman at work, one per trade | services, portfolio |
| real-pf-1.jpg, real-pf-break.jpg | finished floor, primer at the window | portfolio |
| real-work-malun-2.jpg, real-work-malun-3.jpg | painting jobs | portfolio |
| real-about-owner.jpg, real-about-work.jpg | the owner, the owner at work | about |

Further real photographs that no page uses sit in `photos-library/`, same
origin and rights.

### Blog photography, 13 October 2026

The client requested natural, real photography for the blog. Every published
article now uses existing company job photographs from the collection above,
with translated descriptive alt text and provenance captions. No photograph
was generated or altered for this update.

| file | used on |
|---|---|
| real-pano-2.jpg | parquet installation cost guide cover |
| real-after.jpg | sanding or replacement guide cover, sanding guide body |
| real-service-slipun.jpg | sanding cost guide cover and body |
| real-blog-sildarbein.jpg, real-blog-chevron.jpg, real-blog-sildarbein-lakk.jpg | herringbone and chevron article, cover and body |
| real-blog-olia.jpg, real-blog-olia-prufa.jpg, real-blog-golfolia.jpg, real-blog-lakk.jpg | oil or lacquer article, cover and body |
| real-stairs-hero.jpg, real-stairs-parket.jpg, real-stairs-tre.jpg, real-stairs-golf.jpg, real-stairs-brun.jpg, stairs-process.mp4 | staircase page, company photographs and footage |
| real-blog-flotun.jpg, real-blog-undirlag-lim.jpg, real-blog-undirlag-sildarbein.jpg | subfloor article, cover and body |
| real-work-malun-2.jpg | painting cost guide cover |

The generated blog illustrations listed below remain archived in the
repository but are no longer referenced by any published article. The shared
contact background remains as documented below.

### AI-generated editorial illustrations, 16 September 2026

At the client's request, the floor-sanding guide now uses three original
AI-generated illustrations instead of its initial company photographs:

| file | what it shows | used on |
|---|---|---|
| blog-parketslipun-editorial-cover.jpg | Nordic oak interior with a graphic material panel | article cover, archive card, social sharing |
| blog-parketslipun-material-study.jpg | oak samples, brush and abrasives | article, all three languages |
| blog-parketslipun-room-planning.jpg | architectural room model and floor plan | article, all three languages |

Generated with the built-in image generation tool. No client project or
third-party photograph was supplied as an input. Captions describe the
illustrations, and every article translation explicitly discloses that they
are AI-generated and do not show completed company projects. Responsive
WebP variants at 320, 640, 960 and 1440 px accompany the JPEGs. Original PNG
masters are preserved outside the deployment; full prompts and paths are
recorded in `docs/BLOG-IMAGE-PROMPTS-2026-09-16.md`.

The previous `real-after.jpg`, `real-service-slipun.jpg` and
`real-about-work.jpg` remain available for the site’s other pages.

### AI-generated editorial images, 30 September 2026

At the client's request, two photographs that looked unsuitable for the
article and the shared contact section were replaced with generated images.
The URLs are unchanged so existing article records continue to resolve.

| file | what it shows | used on |
|---|---|---|
| real-home-break.jpg | urban apartment with an oak herringbone floor and neighboring houses | parquet-choice article cover |
| real-contact.jpg | urban apartment with oak plank flooring and neighboring houses | shared contact section background |

These are illustrative images, not photographs of the company's work. The
article cover has a visible caption in all three site languages. Original PNG
masters and the prompts are kept in `photos-library/generated-2026-09-30/`
and `docs/IMAGE-PROMPTS-2026-09-30.md` respectively. Responsive WebP variants
accompany the JPEG fallbacks.

### Stock, restored 9 September 2026

The home page and the catalogue run on stock again. They had been swapped to
the client's own photographs during the legal pass of 8 September; the client
judged the result wrong for the page and asked for the stock set back
(9 September 2026). What went back is the pictures, not the claims: the
projects strip is captioned by what the frame shows (wood and pattern) and no
longer by a neighbourhood and a year, so no stock room is presented as a job
this company did.

| file | used on | licence |
|---|---|---|
| hero-herringbone-sun.jpg, hero-herringbone-wide.jpg | home hero | not established, see below |
| pano-1-gardabaer-eik.jpg | home projects strip | Unsplash 1581858726788-75bc0f6a952d |
| pano-2-vesturbaer-sildarbein.jpg | home projects strip | not established |
| pano-3-karsnes-askur.jpg | home projects strip | Unsplash 1631679706909-1844bbd07221 |
| pano-4-mosfellsbaer-eik.jpg | home projects strip | Unsplash 1618221195710-dd6b41faaea6 |
| pano-5-grafarvogur-hnota.jpg | home projects strip | Unsplash 1600494603989-9650cf6ddd3d |
| before-floor.jpg, after-floor.jpg | home slider | not established |
| break-room-wide.jpg | home break band | not established |
| service-parket / slipun / malun.jpg | home cards | not established |
| service-slipun-fg.webp, service-malun-fg.webp | home cards, subject cutouts | derived from the above |
| grain-eik / askur / fura / hnota.jpg | catalogue material bench | not established |
| nine parket-*.jpg | catalogue cards | Real Dutch Floor, permission pending |

The file names still carry Icelandic place names from the captions they used
to have. They are file names only; nothing on the page repeats them.

### Open licence questions

These are unresolved and worth resolving before the site is advertised
widely. They are the reason the 8 September pass removed these files.

Four of the seventeen stock files could be traced. The July 2026 backup still
hotlinked twelve Unsplash photo ids; downloading those and comparing them to
the local files by perceptual hash matched:

| removed file | Unsplash id |
|---|---|
| pano-1-gardabaer-eik.jpg | 1581858726788-75bc0f6a952d |
| pano-3-karsnes-askur.jpg | 1631679706909-1844bbd07221 |
| pano-4-mosfellsbaer-eik.jpg | 1618221195710-dd6b41faaea6 |
| pano-5-grafarvogur-hnota.jpg | 1600494603989-9650cf6ddd3d |

Those four are fine to use: Unsplash Licence, commercial use permitted, no
attribution required.

The other thirteen (hero-herringbone-sun, hero-herringbone-wide,
before-floor, after-floor, break-room-wide, pano-2-vesturbaer-sildarbein,
service-parket, service-slipun, service-malun, grain-eik, grain-askur,
grain-fura, grain-hnota) matched none of the twelve ids, carry no metadata,
and appear in no backup or commit message. No licence has been established
for them. The likeliest source is the same Unsplash search the four traced
files came from, but likely is not a receipt. Two ways to close it: find the
original download, or re-shoot the slots with an Unsplash or Pexels file
whose id is recorded here on the day it is downloaded.

The nine `parket-*.jpg` catalogue swatches are composed by
`scripts/build-parquet-swatches.py` from Real Dutch Floor board photographs
fetched from realdutchfloor.com; the sources sit in
`photos-library/parket-source/`. These are the manufacturer's own boards,
shown to sell that manufacturer's product through the importer the client
buys from, which is the ordinary reason a fitter shows them. Written
confirmation from Planki Parket ehf. or Real Dutch Floor has still not been
asked for and answered. `src/components/ParquetSwatch.tsx` stays in the
repository as the drawn fallback if it is ever refused.

## Guide photographs, December 2026

Downloaded from Envato on 11 December 2026 for the guide on vinyl and wooden
floors: blog-vinyl-eda-parket (0a50ae73), blog-vinyl-lagt (01b597a9),
blog-forstofa-skor (69cedac6), blog-stofa-vidargolf (03a3adfb).

## Other assets

`public/logo.webp`, `public/logo-320.webp`, `public/favicon.svg` and
`public/og-card.jpg` are the company's own mark, supplied by the client.
Fonts are self-hosted subsets of Fraunces and Space Grotesk (SIL Open Font
Licence).
