import type { Post, PostTranslation } from '@/lib/db/types'

/** Published in Icelandic only; an empty translation gets no URL and no listing. */
const untranslated: PostTranslation = { title: '', slug: '', excerpt: '', body: '', seoTitle: '', seoDescription: '' }

export const subfloorPost: Post = {
  id: 'undirlag-fyrir-parket-2026',
  status: 'published',
  sourceLang: 'is',
  cover: '/photos/real-blog-flotun.jpg',
  tags: ['Parketlögn'],
  createdAt: Date.UTC(2026, 11, 10, 10),
  updatedAt: Date.UTC(2026, 11, 10, 10),
  publishedAt: Date.UTC(2026, 11, 10, 10),
  translations: {
    is: {
      title: 'Undirlag fyrir parket: flotun, raki og gólfhiti',
      slug: 'undirlag-fyrir-parket',
      excerpt: 'Gott parketgólf byrjar undir parketinu. Sjáðu hvenær þarf að flota, hvaða undirlag hentar og hvað þarf að skoða ef gólfhiti er í gólfinu.',
      seoTitle: 'Undirlag fyrir parket og flotun gólfs | Expert Parket',
      seoDescription: 'Hvaða undirlag þarf undir parket? Lestu um flotun, rakamælingu, límt og fljótandi parket og gólfhita. Frí skoðun og tilboð hjá Expert Parket.',
      coverAlt: 'Gaddarúlla á nýflotuðu gólfi áður en parket er lagt.',
      coverCaption: 'Nýflotað gólf. Ljósmynd úr verkefnasafni Expert Parket og Mál.',
      body: `## Hvaða undirlag þarf undir parket?

**Undirlagið þarf að vera þurrt, slétt, hreint og fast. Fljótandi parket fer ofan á þunnt undirlagsefni. Límt parket fer beint á slétt gólf.** Hvor leiðin hentar ræðst af parketinu, gólfplötunni og því hvort gólfhiti er til staðar.

Orðið undirlag er notað um tvennt. Annars vegar er það gólfið sem fyrir er, til dæmis steypt plata. Hins vegar er það efnið sem fer á milli gólfsins og parketsins, til dæmis svampur eða korkur. Hvort tveggja þarf að vera í lagi.

## Fjögur atriði sem við skoðum fyrst

1. **Er gólfið slétt?** Framleiðandinn [Junckers](https://www.junckers.com/wood-flooring/guidance/technical-advice/product-data-sheets/c-floor-systems-commercial-residential/glued-hardwood-floors-specifiers-and-installation-instructions-c-1-3) miðar við mest 2 mm frávik undir 1,5 metra langri réttskeið.
2. **Er gólfið þurrt?** Raki í steypu sést ekki alltaf á yfirborðinu og þess vegna er hann mældur. [Leiðbeiningar Pergo](https://www.pergo.is/-/media/imported%20assets/flooring/9/d/1/unsubfloor%20guidanceenpdf293276.ashx?filename=SUBFLOOR+SURVEY+AND+PREPARATION+MATRIX.pdf&rev=79e8035796b74b0fb091f5dd966f4d46&type=original) miða við mest 75% raka í sementsbundnu undirlagi, en 65% ef gólfhiti er í gólfinu.
3. **Er gólfið fast og hreint?** Ryk, laus múr og gamalt lím þurfa að fara svo nýja efnið festist vel.
4. **Hvað er á gólfinu núna?** Gamall dúkur, teppi eða laust parket þarf yfirleitt að fara fyrst.

Farðu varlega ef húsið er gamalt. Eldri gólfdúkur og lím geta innihaldið asbest. Þá á ekki að rífa efnið upp fyrr en búið er að kanna málið.

## Hvenær þarf að flota gólf undir parket?

Flot er þunnfljótandi múrblanda sem jafnar gólfið. Oft þarf að flota þegar:

- gólfið er ójafnt, með dældum eða köntum,
- gamalt gólfefni hefur verið rifið upp,
- líma á parketið niður, til dæmis fiskibein,
- hæðarmunur er á milli herbergja.

Fyrst er gólfið ryksugað og grunnað. Grunnurinn sér til þess að flotið festist við steypuna. Síðan er flotinu hellt á gólfið, því dreift og farið yfir það með gaddarúllu svo loftbólurnar hverfi.

Þykktin fer eftir efninu. [Conplan Eco frá Steypustöðinni](https://steypustodin.is/wp-content/uploads/2021/06/Notkunarsvid-Conplan-Eco-Flot.pdf) má til dæmis leggja í 3 til 25 mm þykkt í einni umferð. Flotið þarf síðan að þorna áður en parketið er lagt.

## Límt eða fljótandi parket?

- **Fljótandi parket** er ekki fest við gólfið. Undir því er þunnt undirlagsefni sem dempar hljóð. Á steypu þarf yfirleitt líka rakavörn.
- **Límt parket** er límt á gólfið. Það hreyfist minna og hentar vel fyrir fiskibein og chevron. Gólfið þarf þá að vera sérlega slétt og þurrt.
- **Límt á hljóðdempandi undirlag.** Þá er undirlagið límt niður fyrst og parketið svo límt ofan á það.

![Lím borið á hljóðdempandi undirlag áður en fiskibeinaparket er lagt, úr verkefnasafni Expert Parket og Mál.](/photos/real-blog-undirlag-lim.jpg)

Í fjölbýlishúsum skiptir hljóðið miklu máli. Spurðu húsfélagið hvort það gerir kröfur um hljóðeinangrun áður en þú velur gólfefni.

Sum gólfefni eru með áföstu undirlagi. Þá á ekki að bæta öðru lagi við nema framleiðandinn leyfi það. Of mjúkt gólf skemmir samskeytin.

## Undirlag fyrir parket á gólfhita

Parket og gólfhiti geta farið vel saman, en velja þarf rétt efni. Undirlagið má ekki einangra of mikið, því þá kemst hitinn ekki upp í herbergið. Límt parket leiðir hitann vel.

[Junckers](https://www.junckers.com/wood-flooring/guidance/technical-advice/product-data-sheets/e-underfloor-heating-sound/underfloor-heating-general-information-e-4-0) miðar við að yfirborð viðargólfs fari ekki yfir 27 °C. Hitakerfið þarf líka að vera prófað og hafa verið í gangi áður en parketið er lagt, svo rakinn fari úr gólfinu. Fylgdu alltaf leiðbeiningum með þínu parketi.

![Fiskibeinaparket lagt á hljóðdempandi undirlag, úr verkefnasafni Expert Parket og Mál.](/photos/real-blog-undirlag-sildarbein.jpg)

## Má leggja parket ofan á gamalt gólfefni?

Stundum. Það getur gengið á flísar sem eru fastar og sléttar. Það gengur ekki á teppi eða laust gólf. Athugaðu líka hvort hurðir og innrétting þola að gólfið hækki.

Ef gamla gólfið er úr viði er stundum betra að slípa það. Lestu [hvenær borgar sig að slípa og hvenær að skipta](/frettir/slipa-eda-skipta-um-parket).

## Hvað kostar undirvinnan?

Verðið fer eftir stærð gólfsins, ástandi þess og þykkt flotsins. Biddu um að afrif, grunnun, flotun og rakamæling komi fram hvert fyrir sig í tilboðinu. Þá sérðu hvað þú ert að borga fyrir. Sjáðu líka [hvað ræður verði á parketi](/frettir/parketlogn-verd-tilbod).

### Er hægt að leggja parket beint á steypu?

Límt parket, já, ef steypan er slétt og þurr og límið er ætlað fyrir hana. Fljótandi parket þarf undirlagsefni og yfirleitt rakavörn á milli.

### Hvað þarf flot að þorna lengi?

Það fer eftir efninu, þykktinni og hitanum. Ekki telja bara dagana. Rakamæling sýnir hvenær óhætt er að leggja parketið.

### Get ég flotað gólfið án fagmanns?

Lítið herbergi getur gengið. Í stærri rýmum þarf að vinna hratt, því flotið byrjar fljótt að stífna. Ef grunnunin misheppnast getur flotið losnað og parketið með.

## Fáðu gólfið skoðað frítt

Við skoðum undirlagið, mælum raka, flotum og leggjum parket í Reykjavík, Kópavogi, Hafnarfirði, Garðabæ, Mosfellsbæ og víðar eftir samkomulagi. Skoðaðu [parketlögn hjá Expert Parket](/parketlogn) eða sendu okkur myndir af gólfinu og áætlaða fermetra.

[Hafðu samband og fáðu frítt tilboð](/hafdu-samband) eða hringdu í 785 7079. Skoðun kostar ekkert og skuldbindur þig ekki.`,
    },
    en: untranslated,
    pl: untranslated,
  },
}
