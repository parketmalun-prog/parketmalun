import type { Lang } from '@/i18n/config'
import type { ServiceKey } from './site'
import { stairs } from './stairs'

/**
 * Services page content, PLANKI edition. Concrete craftsman voice, no dashes,
 * no formula copy. Icelandic first; en/pl translate faithfully.
 */

export type Service = {
  /** 'stigar' has a page of its own, in Icelandic only. */
  key: ServiceKey | 'stigar'
  title: string
  /** One concrete positioning line under the title. */
  intro: string
  paragraphs: [string, string]
  includes: string[]
  /** Label for the per-service quote link. */
  cta: string
  /** Caption for the sticky photo slot while this service is active. */
}

type Intro = {
  title: string
  /** Small-caps label for the SectionIndex opening the service ledger. */
  label: string
  lead: string
}
type SeoText = { title: string; description: string }

export const servicesIntro: Record<Lang, Intro> = {
  is: {
    title: 'Þjónusta',
    label: 'Sérgreinar',
    lead: 'Fjórar sérgreinar undir sama þaki: parketlögn, parketslípun, stigar og málun. Sama teymið sér verkið frá skoðun að verklokum.',
  },
  en: {
    title: 'Services',
    label: 'Trades',
    lead: 'Three trades under one roof: parquet laying, floor sanding and painting. The same team follows the job from the first visit to handover.',
  },
  pl: {
    title: 'Usługi',
    label: 'Specjalności',
    lead: 'Trzy specjalności pod jednym dachem: układanie parkietu, cyklinowanie i malowanie. Ten sam zespół prowadzi pracę od oględzin do odbioru.',
  },
}

export const servicesSeo: Record<Lang, SeoText> = {
  is: {
    title: 'Parketlögn, parketslípun og málun | Expert Parket',
    description:
      'Parketlögn, parketslípun og málun innanhúss í Reykjavík og um allt Ísland. Skoðaðu þjónustuna og sendu myndir og staðsetningu til að fá tilboð.',
  },
  en: {
    title: 'Services | Parquet laying, floor sanding and painting | Expert Parket og Mál',
    description:
      'Parquet installation, floor sanding and interior painting across Iceland. Explore each service and send your location, photographs and job details for a quote.',
  },
  pl: {
    title: 'Usługi | Układanie parkietu, cyklinowanie i malowanie | Expert Parket og Mál',
    description:
      'Układanie parkietu, cyklinowanie i malowanie wnętrz w całej Islandii. Poznaj usługi i prześlij lokalizację, zdjęcia oraz opis prac do wyceny.',
  },
}

export const services: Record<Lang, Service[]> = {
  is: [
    {
      key: 'parket',
      title: 'Parketlögn',
      intro: 'Gólf sem liggur slétt af því að undirlagið var rétt frá byrjun.',
      paragraphs: [
        'Við byrjum undir gólfinu: mælum rakastig, flotum þar sem þarf og jöfnum undirlagið áður en fyrsta borðið fer niður. Síðan er lagt með réttri þenslurauf við veggi svo viðurinn geti hreyft sig eftir árstíðum án þess að lyfta sér eða gapa.',
        'Við leggjum gegnheilt parket, spónlagt og harðparket, sem planka, síldarbein eða stafamynstur. Við segjum þér hreint út hvað hentar rýminu, umferðinni og gólfhitanum, líka þegar ódýrari kosturinn er sá rétti.',
      ],
      includes: [
        'Rakamæling og mat á undirlagi',
        'Flotun og jöfnun þar sem þarf',
        'Lögn: plankar, síldarbein, stafaparket',
        'Þenslurauf og frágangur við veggi',
        'Gólflistar og þröskuldar settir upp',
      ],
      cta: 'Fáðu tilboð í parketlögn',
    },
    {
      key: 'slipun',
      title: 'Parketslípun',
      intro: 'Slitið gólf verður aftur að viðargólfi, án þess að rífa neitt upp.',
      paragraphs: [
        'Við slípum í þremur til fjórum umferðum, frá 40 korna pappír upp í 120, með vélum með beinu ryksogi. Kantvél nær alveg upp að veggjum og inn í horn. Rispur, blettir og gamalt lakk fara af og hreinn viðurinn kemur fram.',
        'Svo velur þú áferðina: sterkt lakk fyrir mikla umferð, náttúruleg olía fyrir hlýrri viðarblæ, eða hvíttun fyrir ljósari tón. Flest gólf eru slípuð, meðhöndluð og tilbúin á 2 til 3 dögum.',
      ],
      includes: [
        'Slípun í 3 til 4 umferðum, 40 til 120 korn',
        'Slípivélar með beinu ryksogi',
        'Kantslípun að veggjum og hornum',
        'Viðgerðir á rispum og minni skemmdum',
        'Lakk, olía eða hvíttun, matt eða silkimatt',
      ],
      cta: 'Fáðu tilboð í slípun',
    },
    { key: 'stigar', title: stairs.name, cta: stairs.cta, ...stairs.service },
    {
      key: 'malun',
      title: 'Málun',
      intro: 'Loft, veggir og listar kláraðir í sömu verkferð og gólfið.',
      paragraphs: [
        'Yfirleitt er best að mála loft og veggi áður en gólfið er slípað og laga svo það sem þarf í lokin. Þá lenda engar slettur á nýju yfirborði og heimilið raskast bara einu sinni. Við spörtlum, grunnum og málum loft, veggi og gólflista með hreinni línu.',
        'Við notum vandaða innimálningu sem þolir þrif og segjum þér nákvæmlega hvaða litakerfi og gljástig hentar hverju rými. Verkinu er skilað með hreinum köntum og engum slettum.',
      ],
      includes: [
        'Spörtlun og grunnvinna',
        'Loft, veggir og gólflistar',
        'Hrein lína við kanta og samskeyti',
        'Vönduð innimálning sem þolir þrif',
        'Þrif og frágangur eftir verkið',
      ],
      cta: 'Fáðu tilboð í málun',
    },
  ],
  en: [
    {
      key: 'parket',
      title: 'Parquet laying',
      intro: 'A floor that lies flat because the subfloor was right from the start.',
      paragraphs: [
        'We start under the floor: we measure moisture, level with compound where needed and prepare the subfloor before the first board goes down. Then we lay with a proper expansion gap at the walls so the wood can move with the seasons without lifting or gapping.',
        'We lay solid parquet, engineered boards and laminate, as planks, herringbone or mosaic patterns. We tell you straight what suits the room, the traffic and your underfloor heating, including when the cheaper option is the right one.',
      ],
      includes: [
        'Moisture measurement and subfloor assessment',
        'Levelling compound where needed',
        'Laying: planks, herringbone, mosaic parquet',
        'Expansion gaps and wall detailing',
        'Skirting boards and thresholds fitted',
      ],
      cta: 'Get a quote for parquet laying',
    },
    {
      key: 'slipun',
      title: 'Floor sanding',
      intro: 'A worn floor becomes a wood floor again, without tearing anything out.',
      paragraphs: [
        'We sand in three to four passes, from 40 grit up to 120, with machines running direct dust extraction. An edge sander reaches right up to walls and into corners. Scratches, stains and old lacquer come off and clean wood comes through.',
        'Then you choose the finish: hard lacquer for heavy traffic, natural oil for a warmer tone, or whitening for a lighter look. Most floors are sanded, finished and ready within 2 to 3 days.',
      ],
      includes: [
        'Sanding in 3 to 4 passes, 40 to 120 grit',
        'Sanding machines with direct dust extraction',
        'Edge sanding to walls and corners',
        'Repairs of scratches and minor damage',
        'Lacquer, oil or whitening, matt or silk',
      ],
      cta: 'Get a quote for sanding',
    },
    {
      key: 'malun',
      title: 'Painting',
      intro: 'Ceilings, walls and trim finished in the same visit as the floor.',
      paragraphs: [
        'It is usually best to paint ceilings and walls before the floor is sanded and touch up at the end: no splatter on the new finish and your home is disrupted only once. We fill, prime and paint ceilings, walls and skirting with clean lines.',
        'We use quality interior paint that stands up to cleaning and tell you exactly which colour system and sheen suits each room. The job is handed over with clean edges and no spatter.',
      ],
      includes: [
        'Filling and priming',
        'Ceilings, walls and skirting boards',
        'Clean lines at edges and joints',
        'Quality washable interior paint',
        'Cleanup and finish after the job',
      ],
      cta: 'Get a quote for painting',
    },
  ],
  pl: [
    {
      key: 'parket',
      title: 'Układanie parkietu',
      intro: 'Podłoga leży równo, bo podłoże było dobre od początku.',
      paragraphs: [
        'Zaczynamy pod podłogą: mierzymy wilgotność, wylewamy masę samopoziomującą tam, gdzie trzeba, i przygotowujemy podłoże, zanim położymy pierwszą deskę. Układamy z właściwą szczeliną dylatacyjną przy ścianach, żeby drewno mogło pracować z porami roku bez unoszenia się i szczelin.',
        'Układamy parkiet lity, deski warstwowe i panele, jako deski, jodełkę lub wzór mozaikowy. Mówimy wprost, co pasuje do pomieszczenia, ruchu i ogrzewania podłogowego, także wtedy, gdy tańsza opcja jest tą właściwą.',
      ],
      includes: [
        'Pomiar wilgotności i ocena podłoża',
        'Wylewka samopoziomująca w razie potrzeby',
        'Układanie: deski, jodełka, mozaika',
        'Dylatacje i wykończenie przy ścianach',
        'Montaż listew i progów',
      ],
      cta: 'Wycena układania parkietu',
    },
    {
      key: 'slipun',
      title: 'Cyklinowanie',
      intro: 'Zużyta podłoga znów staje się drewnianą podłogą, bez zrywania czegokolwiek.',
      paragraphs: [
        'Szlifujemy w trzech do czterech przejściach, od ziarna 40 do 120, maszynami z bezpośrednim odsysaniem pyłu. Szlifierka krawędziowa dochodzi do samych ścian i narożników. Rysy, plamy i stary lakier schodzą, a czyste drewno wychodzi na wierzch.',
        'Potem wybierasz wykończenie: twardy lakier do dużego ruchu, naturalny olej dla cieplejszego tonu albo bielenie dla jaśniejszego wyglądu. Większość podłóg jest wycyklinowana, wykończona i gotowa w 2 do 3 dni.',
      ],
      includes: [
        'Szlifowanie w 3 do 4 przejściach, ziarno 40 do 120',
        'Maszyny z bezpośrednim odsysaniem pyłu',
        'Szlifowanie krawędzi przy ścianach i w rogach',
        'Naprawy rys i drobnych uszkodzeń',
        'Lakier, olej lub bielenie, mat lub półmat',
      ],
      cta: 'Wycena cyklinowania',
    },
    {
      key: 'malun',
      title: 'Malowanie',
      intro: 'Sufity, ściany i listwy wykończone podczas tych samych prac co podłoga.',
      paragraphs: [
        'Zwykle najlepiej pomalować sufity i ściany przed cyklinowaniem, a na koniec zrobić drobne poprawki: bez plam na nowym wykończeniu, a dom przechodzi remont tylko raz. Szpachlujemy, gruntujemy i malujemy sufity, ściany i listwy z czystą linią.',
        'Używamy dobrej farby wewnętrznej, która wytrzymuje mycie, i mówimy dokładnie, jaki system kolorów i stopień połysku pasuje do każdego pomieszczenia. Pracę oddajemy z czystymi krawędziami i bez plam.',
      ],
      includes: [
        'Szpachlowanie i gruntowanie',
        'Sufity, ściany i listwy przypodłogowe',
        'Czysta linia przy krawędziach i łączeniach',
        'Dobra zmywalna farba wewnętrzna',
        'Sprzątanie i wykończenie po pracy',
      ],
      cta: 'Wycena malowania',
    },
  ],
}
