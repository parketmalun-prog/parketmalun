import type { Post, PostTranslation } from '@/lib/db/types'

/** Published in Icelandic only; an empty translation gets no URL and no listing. */
const untranslated: PostTranslation = { title: '', slug: '', excerpt: '', body: '', seoTitle: '', seoDescription: '' }

export const oilOrLacquerPost: Post = {
  id: 'oliubera-eda-lakka-parket-2026',
  status: 'published',
  sourceLang: 'is',
  cover: '/photos/real-blog-olia.jpg',
  tags: ['Parketslípun'],
  createdAt: Date.UTC(2026, 11, 10, 9),
  updatedAt: Date.UTC(2026, 11, 10, 9),
  publishedAt: Date.UTC(2026, 11, 10, 9),
  translations: {
    is: {
      title: 'Olíubera eða lakka parket? Svona velur þú rétt',
      slug: 'oliubera-eda-lakka-parket',
      excerpt: 'Olía gefur náttúrulega viðaráferð og auðveldar blettaviðgerðir. Lakk er jafnara og þarf sjaldnar viðhald. Sjáðu hvor leiðin hentar þínu gólfi.',
      seoTitle: 'Olíubera parket eða lakka gólf? Samanburður | Expert Parket',
      seoDescription: 'Á að olíubera eða lakka parketið? Berðu saman útlit, viðhald og viðgerðir, sjáðu hvernig verkið er unnið og fáðu frítt tilboð hjá Expert Parket.',
      coverAlt: 'Eikarparket í miðjum olíuburði: dekkri hlutinn er olíuborinn en ljósari hlutinn bíður.',
      coverCaption: 'Ljósmynd úr verkefnasafni Expert Parket og Mál.',
      body: `## Hvort er betra, olía eða lakk?

**Olía hentar vel ef þú vilt náttúrulega viðaráferð og ert til í reglulegt viðhald. Lakk hentar vel ef þú vilt jafnt yfirborð sem þarf sjaldnar að meðhöndla.** Hvorug leiðin er alltaf betri. Álagið á gólfinu, útlitið og viðhaldið ráða valinu.

Munurinn liggur í því hvert efnið fer. Olían smýgur inn í viðinn en lakkið myndar þunna filmu ofan á honum. Þess vegna eldast gólfin á ólíkan hátt og viðgerðirnar eru líka ólíkar.

## Olía og lakk hlið við hlið

- **Útlit.** Olía dregur fram hlýrri lit og æðarnar í viðnum. Lakk heldur jafnara útliti, líka þar sem mest er gengið.
- **Dagleg þrif.** Þau eru svipuð: ryksuga, moppa og sem minnst vatn.
- **Viðhald.** Olíuborið gólf þarf að meðhöndla oftar en lakkað gólf undir sama álagi. Hver umferð er þó fljótlegri og einfaldari.
- **Viðgerðir.** Á olíubornu gólfi má laga slitinn blett án þess að taka allt gólfið. Á lökkuðu gólfi sést blettaviðgerð betur og oft þarf að lakka allan flötinn aftur.
- **Að skipta síðar.** Til að fara úr lakki yfir í olíu þarf að slípa niður í beran við. Í hina áttina fer það eftir efninu sem er á gólfinu.

Samanburðurinn byggir meðal annars á leiðbeiningum frá [parketframleiðandanum Junckers](https://www.junckers.com/about/blogposts/technical-bulletins/choosing-between-lacquer-and-an-oil-finished-floors) og [dönsku gólfsamtökunum Gulvbranchen](https://www.danskindustri.dk/medlemsforeninger/gulvbranchen/gulvfakta/gulvbelagninger/tragulve/overfladebehandling/). Fylgdu alltaf leiðbeiningum með því efni sem fer á þitt gólf.

## Hvenær á að olíubera parket?

- Þú vilt matta og náttúrulega áferð þar sem viðurinn fær að njóta sín.
- Gólfið er burstað eða gróft og þú vilt halda þeirri áferð.
- Þú vilt geta lagað slit á litlu svæði, til dæmis við útidyr eða í eldhúsi.
- Þú vilt breyta litnum með litaðri olíu.

![Tvær prufur af litaðri olíu á eikarparketi, úr verkefnasafni Expert Parket og Mál.](/photos/real-blog-olia-prufa.jpg)

Litaprufan skiptir miklu máli. Sami litur kemur ólíkt út á ljósri eik, dökkri eik og furu. Við berum prufu á gólfið sjálft svo þú sjáir útkomuna í dagsbirtu áður en ákvörðun er tekin.

## Hvenær á að lakka gólf?

- Þú vilt jafnt yfirborð á öllu gólfinu, líka þar sem mest er gengið.
- Þú vilt að lengri tími líði á milli umferða.
- Viðnámið undir fæti þarf að vera stöðugt, til dæmis í æfinga- eða danssal.
- Þú vilt velja gljástigið, til dæmis matt eða silkimatt.

![Lakkað eikarparket lagt í síldarbein með spegilmynd af glugga, úr verkefnasafni Expert Parket og Mál.](/photos/real-blog-lakk.jpg)

## Að bera olíu á parket, skref fyrir skref

1. **Gólfið er metið.** Slitlagið þarf að þola slípun. Sjáðu [hvenær borgar sig að slípa og hvenær að skipta](/frettir/slipa-eda-skipta-um-parket).
2. **Slípað niður í beran við.** Gamalt lakk, vax og óhreinindi fara af svo olían komist inn í viðinn.
3. **Ryksugað vandlega.** Ryk sem verður eftir festist í olíunni.
4. **Litaprufa.** Liturinn er ákveðinn á gólfinu sjálfu.
5. **Olían borin á.** Hún fer á í þunnu og jöfnu lagi í lengdarstefnu viðarins og umframolía er þurrkuð af.
6. **Þurrktími.** Hann fer eftir efninu, hitanum og rakanum. Ekki draga til húsgögn eða leggja mottur fyrr en framleiðandinn leyfir.

![Litaðar gólfolíur á nýslípuðu eikarparketi, úr verkefnasafni Expert Parket og Mál.](/photos/real-blog-golfolia.jpg)

## Hvað kostar að olíubera eða lakka parket?

Verðið fer eftir fermetrum, ástandi gólfsins, efninu og fjölda umferða. Slípunin er yfirleitt stór hluti af verkinu hvor leiðin sem er valin. Berðu því saman heildartilboð en ekki aðeins verðið á olíunni eða lakkinu. Lestu nánar um [hvað ræður verði á parketslípun](/frettir/parketslipun-verd-timi-undirbuningur).

### Er hægt að lakka olíuborið parket?

Stundum. Það fer eftir olíunni og lakkinu, og framleiðandinn þarf að leyfa að efnin séu notuð saman. Ef vafi leikur á er öruggast að slípa niður í beran við og byrja upp á nýtt.

### Er hægt að olíubera lakkað parket?

Ekki ofan á lakkið. Fyrst þarf að slípa það alveg af svo olían komist inn í viðinn.

### Hversu oft þarf að olíubera parket?

Það fer eftir álaginu og efninu. Þegar gólfið verður þurrt og líflaust þar sem mest er gengið er kominn tími til að skoða það. Fylgdu viðhaldsleiðbeiningum framleiðandans. Sjáðu líka [hvernig á að þrífa parket og hugsa um það á veturna](/frettir/umhirda-parkets-a-veturna).

### Get ég olíuborið gólfið án fagmanns?

Viðhaldsolía á heilu gólfi er verk sem margir ráða við. Slípun niður í beran við er erfiðari, því ójöfnur eftir vélina sjást best þegar olían er komin á. Farðu varlega með olíublautar tuskur: það getur kviknað í þeim af sjálfu sér. Leggðu þær í vatn eða geymdu þær í lokuðu málmíláti.

## Fáðu ráðgjöf og frítt tilboð

Við slípum, olíuberum og lökkum parket í Reykjavík, Kópavogi, Hafnarfirði, Garðabæ, Mosfellsbæ og víðar eftir samkomulagi. Skoðaðu [parketslípun hjá Expert Parket](/parketslipun) eða sendu okkur myndir af gólfinu, áætlaða fermetra og ósk um áferð.

[Hafðu samband og fáðu frítt tilboð](/hafdu-samband) eða hringdu í 785 7079. Skoðun kostar ekkert og skuldbindur þig ekki.`,
    },
    en: untranslated,
    pl: untranslated,
  },
}
