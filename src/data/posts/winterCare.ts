import type { Post, PostTranslation } from '@/lib/db/types'

/** Published in Icelandic only; an empty translation gets no URL and no listing. */
const untranslated: PostTranslation = { title: '', slug: '', excerpt: '', body: '', seoTitle: '', seoDescription: '' }

export const winterCarePost: Post = {
  id: 'umhirda-parkets-vetur-2026',
  status: 'published',
  sourceLang: 'is',
  cover: '/photos/blog-umhirda-vetur.jpg',
  tags: ['Parketslípun'],
  createdAt: Date.UTC(2026, 11, 10, 20),
  updatedAt: Date.UTC(2026, 11, 10, 20),
  publishedAt: Date.UTC(2026, 11, 10, 20),
  translations: {
    is: {
      title: 'Umhirða parkets á veturna: þrif, raki og rispur',
      slug: 'umhirda-parkets-a-veturna',
      excerpt: 'Salt, sandur og þurrt loft reyna á parketið á veturna. Sjáðu hvernig best er að þrífa parket, hvaða rakastig hentar og hvað á að gera við kertavax og vatn undir jólatrénu.',
      seoTitle: 'Að þrífa parket: umhirða á veturna | Expert Parket',
      seoDescription: 'Hvernig á að þrífa parket? Ráð um salt og sand, þurrt loft, kertavax, jólatré og rispur í parketi. Frí skoðun og tilboð hjá Expert Parket, sími 785 7079.',
      coverAlt: 'Stofa á jólum með arni, jólatré og ljósu parketi í síldarbeinamynstri.',
      coverCaption: 'Hugmyndamynd; hún sýnir ekki tiltekið verk fyrirtækisins.',
      body: `## Hvernig á að þrífa parket?

**Ryksugaðu fyrst og strjúktu svo yfir gólfið með vel undinni moppu. Notaðu sápu sem er ætluð parketi og eins lítið vatn og þú kemst af með.**

Gólfið á að þorna fljótt. Framleiðandinn [Tarkett](https://media.tarkett-image.com/docs/Maintenance-Guide-WE-Lacquer-Professional-INT.pdf) miðar við eina til tvær mínútur á lökkuðu viðargólfi. Ef gólfið er lengur blautt er of mikið vatn í moppunni.

Lakkað gólf og olíuborið gólf þurfa ekki sömu efnin. Fylgdu leiðbeiningunum sem fylgdu gólfinu og prófaðu nýtt efni fyrst á litlum bletti úti í horni.

## Salt, sandur og bleyta við útidyrnar

Á veturna berst meira inn á gólfið. Sandkorn undir skósóla rispa lakkið eins og sandpappír og bleyta sem liggur lengi getur látið viðinn bólgna.

- **Motta beggja vegna við dyrnar.** Gróf motta úti tekur sandinn. Mjúk motta inni tekur bleytuna.
- **Skórnir á bakka.** Blautir skór og stígvél eiga ekki að standa á viðnum.
- **Þurrkaðu strax.** Snjór sem bráðnar á gólfinu skilur oft eftir hvíta saltrönd. Strjúktu hana af með rökum klút og þurrkaðu á eftir.
- **Filt undir stóla og borð.** Sandur festist í filtinu, svo skiptu um það þegar það er orðið slitið.

## Af hverju koma rifur í parketið á veturna?

**Loftið inni þornar þegar kalt er úti og þá dregst viðurinn saman.** Litlar rifur milli borða eru því eðlilegar á veturna. Þær minnka yfirleitt aftur þegar loftið verður rakara.

Veðurstofan nefnir [dæmi um þurrt vetrarloft](https://www.vedur.is/vedur/frodleikur/greinar/nr/968): rakamettað loft úr 5 stiga frosti er aðeins með um 16% raka þegar það er komið inn og hefur hitnað í 21 gráðu. Tarkett mælir með 30 til 60% raka fyrir viðargólf og [leiðbeiningar Umhverfisstofnunar](https://hsl.is/wp-content/uploads/2021/03/Inniloft-raki-og-mygla-i-hibylum.pdf) með 30 til 50% á heimilum.

Þetta hjálpar:

1. **Fáðu þér rakamæli.** Þá sérðu hvort loftið er í raun of þurrt.
2. **Lækkaðu hitann aðeins.** Rakastigið hækkar þegar inniloftið kólnar.
3. **Haltu gólfhitanum jöfnum.** Yfirborðið á ekki að fara yfir 27 gráður, ekki heldur undir mottum.
4. **Notaðu rakatæki með gát.** Það getur hjálpað ef rakinn er lengi undir 30%, en of mikill raki ýtir undir myglu.

## Jólatré, kertavax og rauðvín

- **Jólatréð.** Settu vatnsheldan bakka undir fótinn. Vatn sem lekur undir mottu eða dúk sést oft ekki fyrr en bletturinn er kominn í viðinn.
- **Kertavax.** Láttu vaxið harðna, til dæmis með klaka í poka. Losaðu það svo varlega með plastsköfu. Hnífur rispar gólfið.
- **Rauðvín, kaffi og jólaöl.** Þurrkaðu strax upp og strjúktu yfir með rökum klút.
- **Húsgögnin.** Lyftu borðinu þegar þú færir það fyrir jólaboðið. Ekki draga það.

## Rispur í parketi: hvað er hægt að gera?

- **Grunn rispa í lakki.** Vax eða viðgerðarpenni í réttum lit getur falið hana.
- **Rispa á olíubornu gólfi.** Oft má pússa blettinn létt og bera olíu á hann aftur. Lestu um [muninn á olíu og lakki](/frettir/oliubera-eda-lakka-parket).
- **Djúpar rispur eða slitinn flötur.** Þá er [parketslípun](/parketslipun) yfirleitt besta lausnin.

Til er einfalt próf. Settu nokkra vatnsdropa á gólfið þar sem mest er gengið og bíddu í nokkrar mínútur. Ef viðurinn dökknar er vörnin farin og gólfið þarf meðhöndlun. Þurrkaðu dropana svo upp. Sjáðu líka [hvenær borgar sig að slípa og hvenær að skipta](/frettir/slipa-eda-skipta-um-parket).

### Má nota gufumoppu á parket?

Yfirleitt ekki. Hiti og gufa komast ofan í samskeytin og viðurinn getur bólgnað. Fylgdu leiðbeiningum framleiðandans.

### Má þrífa parket með ediki?

Við mælum ekki með því. Edik er súrt og getur mattað yfirborðið með tímanum. Notaðu frekar parketsápu.

### Er eðlilegt að það braki í parketi á veturna?

Já, svolítið brak er algengt þegar viðurinn þornar. Ef gólfið gefur eftir undan fæti getur ástæðan verið undir parketinu. Lestu um [undirlag fyrir parket](/frettir/undirlag-fyrir-parket).

## Fáðu gólfið skoðað frítt

Er parketið orðið matt, rispað eða blettótt? Við skoðum gólfið og segjum þér hvort nóg er að þrífa það og olíubera eða hvort þarf að slípa. Við vinnum í Reykjavík, Kópavogi, Hafnarfirði, Garðabæ, Mosfellsbæ og víðar eftir samkomulagi.

[Hafðu samband og fáðu frítt tilboð](/hafdu-samband) eða hringdu í 785 7079. Skoðun kostar ekkert og skuldbindur þig ekki.`,
    },
    en: untranslated,
    pl: untranslated,
  },
}
