import seoExport from "./seo-export.json";
import { clanekSkloHtml } from "./clanok-sklo";
import { clanekVyuzitiHtml } from "./clanok-vyuziti";
import { clanekRealizaceHtml } from "./clanok-realizace";
import { clanekMaterialHtml } from "./clanok-material";
import { clanekStineniHtml } from "./clanok-stineni";
import { clanekVizualizaceHtml } from "./clanok-vizualizace";
import { clanekCenaHtml } from "./clanok-cena";
import { clanekPristresekHtml } from "./clanok-pristresek";
import { clanekPodzimHtml } from "./clanok-podzim";
import { clanekPovoleniHtml } from "./clanok-povoleni";
import { clanekZakladyHtml } from "./clanok-zaklady";
import { clanekSnihHtml } from "./clanok-snih";
import { clanekOdvodneniHtml } from "./clanok-odvodneni";
import { clanekVytapeniHtml } from "./clanok-vytapeni";
import { clanekVetraniHtml } from "./clanok-vetrani";
import { clanekElektrikaHtml } from "./clanok-elektrika";
import { clanekLamelyHtml } from "./clanok-lamely";
import { clanekPodlahaHtml } from "./clanok-podlaha";
import { clanekPosuvyHtml } from "./clanok-posuvy";
import { clanekSeverHtml } from "./clanok-sever";
import { clanekSiteHtml } from "./clanok-site";
import { clanekZimniMontazHtml } from "./clanok-zimni-montaz";
import { clanekZarukaHtml } from "./clanok-zaruka";
import { clanekRozmerHtml } from "./clanok-rozmer";
import { clanekBalkonHtml } from "./clanok-balkon";
import { clanekCisteniHtml } from "./clanok-cisteni";
import { clanekNabidkaHtml } from "./clanok-nabidka";

/** Autoři článků — jméno, role a oříznutá kulatá fotka. */
export const autori = {
  "denis-nemec":     { jmeno: "Denis Nemec",     role: "Zakladatel",                   foto: "/images/autor-denis-nemec.jpg" },
  "peter-kurilla":   { jmeno: "Peter Kurilla",   role: "Ředitel obchodního oddělení",  foto: "/images/autor-peter-kurilla.jpg" },
  "branislav-kmec":  { jmeno: "Branislav Kmec",  role: "Zakladatel",                   foto: "/images/autor-branislav-kmec.jpg" },
  "viktor-farda":    { jmeno: "Viktor Farda",    role: "Senior obchodní manažer",      foto: "/images/autor-viktor-farda.jpg" },
} as const;

export type AutorId = keyof typeof autori;

export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  image: string;
  excerpt: string;
  /** Zhrnutie do rámčeka nad článkom. Keď chýba, použije sa `excerpt`. */
  summary?: string;
  /** Kto článok napísal. Keď chýba, uvedie sa Denis Nemec. */
  author?: AutorId;
  category: "Pergoly" | "Zimní zahrady" | "Zasklení" | "Obecné";
  contentHtml?: string;
  contentLength?: number;
};

const PLACEHOLDER_IMG =
  "/images/zimna-zahrada-rovinka.jpeg";

type SeoEntry = {
  path: string;
  content_html?: string;
  content_text_length?: number;
};
const seoMap = new Map<string, SeoEntry>(
  (seoExport as SeoEntry[]).map((e) => [e.path.replace(/^\//, "").replace(/\/$/, ""), e])
);

function enrich(post: Omit<BlogPost, "contentLength"> & { contentLength?: number }): BlogPost {
  const entry = seoMap.get(post.slug);
  return {
    ...post,
    // Vlastné HTML má prednosť — články písané tu nie sú v seo-exporte.
    contentHtml: post.contentHtml ?? entry?.content_html,
    contentLength: post.contentLength ?? entry?.content_text_length,
  };
}

export const blogPosts: BlogPost[] = [
  enrich({
    slug: "jak-cist-cenovou-nabidku",
    title: "Jak číst cenovou nabídku: položka po položce",
    date: "2026-12-10",
    image: "/images/co-ovplyvnuje-cenu.jpg",
    author: "peter-kurilla",
    excerpt:
      "Dvě nabídky na to stejné se liší o třetinu. Rozdíl je téměř vždy ve třech položkách — a ty bývá v nabídce nejtěžší najít.",
    summary:
      "Dobrá nabídka není nejnižší, ale ta, ve které víte, co dostanete. V nabídce mají být konkrétní rozměry, rozpon mezi sloupy, sněhová oblast, typ zasklení, systém profilů, odvodnění, kotvení a základy, doprava i montáž. Rozdíl mezi dvěma nabídkami hledejte ve třech položkách: dimenzování na sníh, typ skla a kotvení se základy. Nejčastěji chybí základy, elektrický přívod, napojení odvodnění, demontáž staré konstrukce a doplňky, které jste považovali za samozřejmost.",
    category: "Obecné",
    contentHtml: clanekNabidkaHtml,
  }),
  enrich({
    slug: "cisteni-a-udrzba-zaskleni",
    title: "Čištění a údržba zasklení: hodina práce dvakrát do roka",
    date: "2026-12-09",
    image: "/images/zasklenie-ramovy-system.jpg",
    author: "branislav-kmec",
    excerpt:
      "Hliník a sklo jsou bezúdržbové. Vodicí lišty ne — a právě ty rozhodují o tom, jestli se posuvné křídlo po pěti letech otevře jednou rukou.",
    summary:
      "Celá údržba zasklené terasy a zimní zahrady má tři části: sklo, vodicí lišty a odvodnění. Sklo stačí umýt dvakrát do roka vlažnou vodou se saponátem, bez abraziv a kyselin. Spodní lištu vysávejte při každém umývání a raz do roka naneste na pojezdy silikonové mazivo — nikdy ne tuk. Žlaby a vtoky propláchněte po padání listí. Před zimou vytáhněte rolety a sítě nahoru a zkontrolujte, jestli v lištách nestojí voda.",
    category: "Zasklení",
    contentHtml: clanekCisteniHtml,
  }),
  enrich({
    slug: "pergola-a-zaskleni-na-terase-bytu",
    title: "Pergola a zasklení na terase bytu a v řadové zástavbě",
    date: "2026-12-08",
    image: "/images/zasklenie-bezramove-hnede.jpg",
    author: "viktor-farda",
    excerpt:
      "Na terase bytu se nedá betonovat patka a v řadové zástavbě je soused tři metry daleko. Většinou se to i tak dá — jen je třeba vyřešit kotvení a souhlasy.",
    summary:
      "U bytu a střešní terasy jsou kromě konstrukce navíc dvě věci: souhlas společenství vlastníků a kotvení bez poškození hydroizolace. Na schůzi vlastníků se chodí s vizualizací, ne s popisem. Ve vyšších podlažích je kritičtější vítr než sníh. V řadové zástavbě rozhoduje vzdálenost od hranice pozemku, odtok vody mimo sousedův pozemek a bočné stínění pro soukromí. Bezrámové zasklení balkonu prodlouží sezónu, ale nenahradí vytápěnou místnost.",
    category: "Obecné",
    contentHtml: clanekBalkonHtml,
  }),
  enrich({
    slug: "jak-velka-ma-byt-pergola",
    title: "Jak velká má být pergola? Měřte nábytek, ne terasu",
    date: "2026-12-07",
    image: "/images/hlinikova-pergola-svetla.jpeg",
    author: "denis-nemec",
    excerpt:
      "Nejčastější věc, kterou by zákazníci po realizaci změnili, není barva ani střecha. Je to rozměr — a vždy v jednom směru.",
    summary:
      "Pergola se nenavrhuje na plochu existující terasy, ale na nábytek plus průchod okolo něj. Stůl pro šest lidí potřebuje hloubku alespoň 3,5 m, pohodlně 4 m; sezení s pohovkou přibližně 3 × 3 m; kombinace stolu a sezení šířku alespoň 6 m. Na kuchyňskou část připočítejte metr hloubky a gril nechte mimo podstřeší. Při větší hloubce je třeba i větší výška, jinak prostor působí jako tunel — a výšku limituje fasáda, proto se řeší jako první.",
    category: "Pergoly",
    contentHtml: clanekRozmerHtml,
  }),
  enrich({
    slug: "zaruka-servis-a-nahradni-dily",
    title: "Záruka, servis a náhradní díly: co si ověřit před podpisem",
    date: "2026-12-06",
    image: "/images/realizace-montaz.jpg",
    author: "peter-kurilla",
    excerpt:
      "Konstrukce má na domě zůstat dvacet let. Otázka, kdo ji opraví za sedm, je stejně důležitá jako cena — a řeší se téměř nikdy.",
    summary:
      "Záruka není jedno číslo: jinak dlouhá je na konstrukci, na povrchovou úpravu a na pohyblivé a elektrické části, kde se reálně něco pokazí. Stejně důležitá je dostupnost náhradních dílů, tedy z jakého systému je konstrukce, a to, jestli montuje vlastní tým nebo subdodavatel. Záruka nikdy nekryje sníh ponechaný nad limit, rolety nechané venku v mrazu, zanesené žlaby, mechanické poškození ani zásah třetí strany. Před podpisem se vyplatí poslat pět konkrétních otázek písemně.",
    category: "Obecné",
    contentHtml: clanekZarukaHtml,
  }),
  enrich({
    slug: "montaz-pergoly-v-zime",
    title: "Dá se pergola stavět v zimě? Ano, a má to výhody",
    date: "2026-12-05",
    image: "/images/zimni-zahrada-podzim-vecer.jpg",
    author: "branislav-kmec",
    excerpt:
      "Od listopadu do února dostáváme stejnou otázku: nemá smysl čekat do jara? Ne — jen je třeba vědět, co se v mrazu dělat dá a co ne.",
    summary:
      "Hliníková konstrukce se montuje mechanicky, bez mokrých procesů, takže mráz montáži ani zasklení nebrání. Omezuje jen betonování patek, zemní práce a lepené podlahy — ty se řeší zimní směsí, přípravou dřív nebo odkladem na jaro. Zimní termín má tři výhody: kratší čekání, hotovo před sezónou a více času na rozhodování. Montáž se přerušuje jen při silném větru, sněžení nebo ledu na pracovišti. Kdo chce mít hotovo v dubnu, má volat v prosinci nebo lednu.",
    category: "Obecné",
    contentHtml: clanekZimniMontazHtml,
  }),
  enrich({
    slug: "site-proti-hmyzu-a-screen-rolety",
    title: "Sítě proti hmyzu a screen rolety: nejčastěji doplňovaná věc",
    date: "2026-12-04",
    image: "/images/hlinikova-pergola-senec.jpeg",
    author: "viktor-farda",
    excerpt:
      "V červnu si to nikdo nepředstaví. Potom přijde první červencový večer se světlem pod střechou a je jasné, proč se to mělo řešit při návrhu.",
    summary:
      "Sítě a screen rolety potřebují vodicí lišty, box a u motoru i přívod elektriky — všechno se dá skrýt do profilů, ale jen při výrobě. Dodatečné doplnění znamená lišty na povrchu a vyšší cenu, než stojí samotná roleta. Sítě jsou rolovací, plisované nebo pevné rámové; screen roleta navíc stíní zvenčí, zastaví vítr a dává soukromí. Při motorickém ovládání se vyplatí vetrové čidlo a na zimu se rolety vytahují nahoru, aby nenamrzly do lišt.",
    category: "Pergoly",
    contentHtml: clanekSiteHtml,
  }),
  enrich({
    slug: "zimni-zahrada-na-severni-strane",
    title: "Zimní zahrada na severní straně: má to smysl?",
    date: "2026-12-03",
    image: "/images/zimna-zahrada-kittse.jpeg",
    author: "denis-nemec",
    excerpt:
      "„Máme terasu na sever, tak to asi nemá smysl.“ Tuto větu slýcháme pravidelně a téměř vždy je to nedorozumění.",
    summary:
      "Severní zimní zahrada není kompromis, ale jiný typ prostoru: rozptýlené světlo bez odlesků, stabilní teplota a nulové přehřívání. Hodí se na práci, čtení, jídelnu a rostliny, které nesnášejí přímé slunce, a zůstává příjemná i po horkém dni. Navíc je třeba vyřešit tepelné ztráty — izolační dvojsklo nebo trojsklo, profily s přerušeným tepelným mostem, zdroj tepla pod zasklením a větší podíl pevných polí. U severní pergoly se řeší déšť a vítr, ne stínění.",
    category: "Zimní zahrady",
    contentHtml: clanekSeverHtml,
  }),
  enrich({
    slug: "posuvne-dvere-harmonika-nebo-pevne-zaskleni",
    title: "Posuv, harmonika nebo pevné zasklení? Jak se rozhodnout",
    date: "2026-12-02",
    image: "/images/zasklenie-bezramovy-system.jpg",
    author: "peter-kurilla",
    excerpt:
      "Zasklení se nevybírá podle skla, ale podle toho, jak se otvírá. Právě to rozhoduje, jestli budete prostor používat jako terasu nebo jako místnost.",
    summary:
      "Posuvná křídla jsou nejlepší poměr komfortu, těsnosti a ceny, ale celou šířku neotevřou. Bezrámové posuvné zasklení otevře téměř všechno a dá výhled bez rámů, zato má jednosklo a nižší izolaci. Harmonika otevře většinu šířky, potřebuje však místo na složená křídla a dražší kování. Pevné zasklení těsní a izoluje nejlépe a je nejlevnější na metr čtvereční, ale nevětrá. Nejčastější a nejlepší kombinace je velké pevné pole na výhled plus jeden posuv na vstup a větrání.",
    category: "Zasklení",
    contentHtml: clanekPosuvyHtml,
  }),
  enrich({
    slug: "podlaha-do-zimni-zahrady-a-na-terasu",
    title: "Podlaha do zimní zahrady a na terasu pod pergolou",
    date: "2026-12-01",
    image: "/images/zimna-zahrada-dunajska-luzna.jpeg",
    author: "branislav-kmec",
    excerpt:
      "Konstrukce vydrží desítky let. Podlaha pod ní bývá první věc, kterou zákazníci po pár letech řeší znovu.",
    summary:
      "První otázka je, jestli bude prostor vytápěný: v nevytápěné zimní zahradě musí být podlaha mrazuvzdorná jako na venkovní terase, ve vytápěné může být stejná jako v domě. Nejčastěji se používá mrazuvzdorná keramická dlažba, velkoformátová dlažba na terčích, dřevo nebo kompozit a lité povrchy. Důležitější než materiál jsou detaily: výška hotové podlahy známá před výrobou, spád, řešení prahu posuvných dveří, rovina s interiérem a pružná spára po obvodu.",
    category: "Zimní zahrady",
    contentHtml: clanekPodlahaHtml,
  }),
  enrich({
    slug: "lamelova-strecha-nebo-pevna-strecha-pergoly",
    title: "Lamely, pevná střecha nebo sklo? Rozhodnutí, které se neodkládá",
    date: "2026-11-30",
    image: "/images/hlinikova-pergola2.jpg",
    author: "viktor-farda",
    excerpt:
      "Při výběru pergoly se většina rozhodnutí dá odložit. Jedno odložit nejde: jaká bude střecha. Od toho se odvíjí cena i to, jak prostor budete používat.",
    summary:
      "Pevná střecha chrání před deštěm nejlépe, nemá motory ani elektroniku a je nejlevnější — stín v ní však je stále a může ubrat světlo v místnostech za terasou. Bioklimatické lamely jsou jediná střecha, kterou přizpůsobíte ročnímu období: regulují slunce i větrání, zato potřebují motor a přívod a v zimě mají zůstat zavřené. Zasklená střecha dá maximum světla, ale vyžaduje stínění. Rozhoduje orientace terasy, to co je za ní a jestli plánujete později zasklít boky.",
    category: "Pergoly",
    contentHtml: clanekLamelyHtml,
  }),
  enrich({
    slug: "osvetleni-a-elektrika-v-pergole",
    title: "Osvětlení a elektrika v pergole: co připravit předem",
    date: "2026-11-29",
    image: "/images/ako-vyuzit-pergolu-v2.jpg",
    author: "denis-nemec",
    excerpt:
      "Nejčastěji doplňovaná věc po realizaci není vytápění ani světla. Je to vedení k nim — a to se potom už nedá přidat rozumně.",
    summary:
      "Proud v pergole potřebuje víc věcí, než se plánuje: osvětlení v profilech, motor lamel, screen rolety, infrazářiče, zásuvka u sezení, čidla větru a dešťe. Kabely jdou vnitřkem hliníkových profilů, takže vývody musí být na správném místě už při výrobě. Přívod od domu se vede v chráničce pod dlažbou, zapojení dělá elektrikář s revizí. Osvětlení navrhujte do více okruhů s teplou barvou kolem 2700 K — a připravte o jednu chráničku víc, než si myslíte, že potřebujete.",
    category: "Pergoly",
    contentHtml: clanekElektrikaHtml,
  }),
  enrich({
    slug: "vetrani-zimni-zahrady-a-kondenzace-na-skle",
    title: "Větrání zimní zahrady a zarosená skla",
    date: "2026-11-28",
    image: "/images/zimna-zahrada-hamuliakovo.jpeg",
    author: "branislav-kmec",
    excerpt:
      "Když někdo píše, že má v zimní zahradě zarosená skla, téměř nikdy to není chyba skla. Je to chyba větrání.",
    summary:
      "Vlhkost se sráží tam, kde je sklo nejchladnější — proto se jednosklo rosí mnohem víc než izolační dvojsklo. Kondenzace je informace, ne porucha. Řeší se křížovým větráním, střešní klapkou, pootevřenými lamelami nebo mikroventilací posuvů. Pomáhá větrat krátce a dokořán, nezakrývat sklo závěsy, umístit zdroj tepla pod zasklení a nemít v malém prostoru deset rostlin. Rosení z venkovní strany skla není závada, ale důkaz funkční izolace.",
    category: "Zimní zahrady",
    contentHtml: clanekVetraniHtml,
  }),
  enrich({
    slug: "vytapeni-zimni-zahrady",
    title: "Vytápění zimní zahrady: co se reálně používá",
    date: "2026-11-27",
    image: "/images/zimna-zahrada-moderna.jpeg",
    author: "peter-kurilla",
    excerpt:
      "Ne každá zimní zahrada potřebuje radiátor. Zato to, co si většina lidí kupuje jako řešení na zimu, bývá nejdražší provoz, jaký si umí vybrat.",
    summary:
      "Rozhoduje jedna otázka: chcete v zimní zahradě bydlet, nebo si do ní občas sednout. Při občasném použití vyhrávají infrazářiče, které hřejí lidi a ne vzduch. Při celoročním bydlení potřebujete izolační zasklení, těsné posuvy a stálý zdroj tepla — podlahové vytápění, tepelné čerpadlo nebo radiátor napojený na dům, umístěný pod zasklením. Výkon zdroje tepla je přitom druhořadý: o spotřebě rozhoduje sklo a těsnost. Přípravu vedení se vyplatí udělat i tehdy, když vytápění zatím nechcete.",
    category: "Zimní zahrady",
    contentHtml: clanekVytapeniHtml,
  }),
  enrich({
    slug: "odvodneni-pergoly-a-zimni-zahrady",
    title: "Odvodnění pergoly a zimní zahrady: kam jde všechna ta voda",
    date: "2026-11-26",
    image: "/images/hlinikova-pergola4.jpg",
    author: "viktor-farda",
    excerpt:
      "Pergola zvětší plochu, ze které vám do zahrady stéká voda. Při běžné přeháňce jde o stovky litrů v průběhu pár minut.",
    summary:
      "Dobře navržená hliníková konstrukce má odvodnění integrované: voda jde skrytými žlaby v rámu a svodem vnitřkem sloupu. Odtud se napojuje do dešťové kanalizace, vsaku nebo nádrže na dešťovou vodu — výpust nad terénem tvoří v mrazu plochu ledu. Nejčastější problémy jsou spád terasy k domu, zapomenutý svod, zanesený vtok, zamrzlá voda ve spodní části svodu a neřešené napojení na střechu domu. U zimní zahrady je součástí odvodnění i prah posuvných dveří.",
    category: "Pergoly",
    contentHtml: clanekOdvodneniHtml,
  }),
  enrich({
    slug: "snehove-zatizeni-pergoly",
    title: "Sníh na střeše pergoly: číslo, které rozhoduje o ceně",
    date: "2026-11-25",
    image: "/images/hlinikova-pergola-trencin.jpeg",
    author: "branislav-kmec",
    excerpt:
      "Když je jedna nabídka o třetinu nižší, rozdíl je téměř vždy v jedné ze tří věcí. Jednou z nich je dimenzování na sníh.",
    summary:
      "Škody nedělá čerstvý sníh, ale mokrý zledovatělý, který na střeše leží týden. Snehové zatížení určuje tloušťku profilů, rozpon mezi sloupy a nakonec i cenu — rozpon je nejdražší část každé pergoly. Dimenzování závisí na sněhové oblasti, nadmořské výšce, typu střechy a tom, jestli na pergolu padá sníh ze střechy domu. Lamely mají v zimě zůstat zavřené, aby zatížení neslo celý rám. Poddimenzovanou nabídku poznáte ze čtyř otázek, ne z fotky.",
    category: "Pergoly",
    contentHtml: clanekSnihHtml,
  }),
  enrich({
    slug: "zaklady-a-patky-pod-pergolu",
    title: "Základy a patky: to, co nikdo nevidí a co rozhoduje o všem",
    date: "2026-11-24",
    image: "/images/zaklady-konstrukcie.jpg",
    author: "denis-nemec",
    excerpt:
      "Většina problémů, které jsme u pergol viděli opravovat, neměla příčinu v konstrukci. Měla ji v podkladu.",
    summary:
      "Základ nedrží hmotnost konstrukce, ale sníh, vítr míříci nahoru a mrazové nadzvednutí — proto se patky dělají do nezámrzné hloubky. U existující terasy rozhoduje, co je pod dlažbou: nosná betonová deska unese kotvení, dlažba v pískovém loži ne. U nové terasy se patky a chráničky připraví před betonáží, což je nejlevnější fáze celého projektu. Nejčastěji se zapomíná na spád a odtok vody, zámrznou hloubku v dané lokalitě, kotvení do nosné stěny místo zateplení a čas na vytvrdnutí betonu.",
    category: "Pergoly",
    contentHtml: clanekZakladyHtml,
  }),
  enrich({
    slug: "zimni-zahrada-a-stavebni-povoleni",
    title: "Zimní zahrada a stavební povolení: co je opravdu třeba vyřešit",
    date: "2026-11-23",
    image: "/images/zimna-zahrada-horne-janiky.jpeg",
    author: "peter-kurilla",
    excerpt:
      "U většiny pergol se stavební úřad řešit nemusí. U zimní zahrady téměř vždy musí — a rozhoduje úřad ve vaší obci, ne dodavatel.",
    summary:
      "Rozdíl není v ceně ani ve vzhledu, ale v tom, jestli vznikne nový uzavřený prostor: pergola obvykle nezvětšuje zastavěnou plochu, zimní zahrada se posuzuje jako přístavba. Otevřená pergola na vlastním pozemku v běžných rozměrech většinou nic nevyžaduje. Situaci komplikuje vzdálenost od hranice pozemku, památková zóna, bytový dům, změna vzhledu fasády a zásah do střechy. Nejrychlejší postup: nejdřív hotový návrh s rozměry, potom telefonát na stavební úřad, a se sousedem mluvit dřív, než se začne.",
    category: "Obecné",
    contentHtml: clanekPovoleniHtml,
  }),
  enrich({
    slug: "pristresek-na-auto-nebo-garaz",
    title: "Přístřešek na auto, nebo garáž? Co z toho se vám vyplatí",
    date: "2026-11-22",
    image: "/images/pristresok-na-auto-hero.jpg",
    author: "viktor-farda",
    excerpt:
      "Garáž řeší zabezpečení a skladování, přístřešek řeší počasí. Co přístřešek skutečně vyřeší, co ne, jak velký ho navrhnout a na co se při návrhu nejčastěji zapomíná.",
    summary:
      "Pokud auto nepotřebujete zabezpečit ani v garáži nic skladovat, dělá přístřešek většinu užitku za zlomek nákladů. Spolehlivě vyřeší sníh, námrazu ve mrazivých nocích, UV záření na laku a horko v interiéru; nevyřeší krádež, skladování ani déšť vháněný bokem. Rozměr navrhujte na používání auta, ne na jeho délku — s rezervou na otevřené dveře a nosič kol, a s výškou vyřešenou předem. Nejčastěji se zapomíná na odtok vody, nosný podklad pro patky, dimenzování na sněhovou oblast a přípravu vedení pro osvětlení či nabíjení elektromobilu.",
    category: "Pergoly",
    contentHtml: clanekPristresekHtml,
  }),
  enrich({
    slug: "co-ovlivnuje-cenu-pergoly-a-zimni-zahrady",
    title: "Co opravdu ovlivňuje cenu pergoly a zimní zahrady",
    date: "2026-11-21",
    image: "/images/co-ovplyvnuje-cenu.jpg",
    author: "peter-kurilla",
    excerpt:
      "Dvě pergoly o stejné ploše se můžou v ceně lišit dvojnásobně. Rozdíl nedělá marže, ale rozhodnutí o rozponu, střeše a zasklení. Kde se dá ušetřit rozumně — a kde se to nevyplácí.",
    summary:
      "Cenu konstrukce netvoří metr čtvereční, ale rozhodnutí při návrhu. Nejvíc s ní hýbe zasklení, pak rozpon (sloup navíc je mnohem levnější než silnější nosník), typ střechy a složitost kotvení a základů — položka, kterou nabídky nejčastěji tají. Materiál a barva rozhodují méně, než se čeká. Rozumně se šetří sloupem místo delšího rozponu, pevnou střechou a odložením doplňků s připraveným vedením; nešetří se na dimenzování na sníh, na vrstveném skle ve střeše, na kování posuvů a na kotvení. Proto cenu posíláme až po zaměření — do 24 hodin.",
    category: "Obecné",
    contentHtml: clanekCenaHtml,
  }),
  enrich({
    slug: "jak-si-predstavit-pergolu-u-sveho-domu",
    title: "Jak si pergolu nebo zimní zahradu představit u svého domu",
    date: "2026-11-20",
    image: "/images/ukazka-po.jpg",
    author: "denis-nemec",
    excerpt:
      "Pergolu nelze vrátit do obchodu — stojí u domu dvacet let. Tři způsoby, jak si výsledek představit ještě před stavbou, a jedna věc, kterou žádný z nich nenahradí.",
    summary:
      "Představu o budoucí konstrukci si lze udělat třemi způsoby: z fotek dokončených realizací (hned, ale bez vašeho domu), vizualizací do fotky vašeho domu (do minuty, zdarma, umožní porovnat barvy vedle sebe) nebo projektem od architekta (týdny a tisíce korun, smysl u novostaveb a atypických zadání). Všechny tři řeší jen vzhled. Jestli konstrukce na vašem domě vůbec jde, jaké rozměry se vejdou a kolik to bude stát, určí až zaměření technikem — to není alternativa k vizualizaci, ale další fáze. Pořadí je logické: nejdřív představa, potom technik.",
    category: "Obecné",
    contentHtml: clanekVizualizaceHtml,
  }),
  enrich({
    slug: "stineni-a-prehrivani-prosklenych-prostor",
    title: "Proč se prosklený prostor přehřívá — a co s tím opravdu funguje",
    date: "2026-11-19",
    image: "/images/stineni-prehrivani.jpg",
    author: "viktor-farda",
    excerpt:
      "Lidé se ptají, jestli nebude v zimní zahradě v zimě zima. Ve skutečnosti pak řeší červenec. Proč venkovní stínění funguje a vnitřní žaluzie ne — a co se musí naplánovat předem.",
    summary:
      "Prosklený prostor se přehřívá kvůli skleníkovému efektu: záření projde sklem dovnitř, ale teplo už ven neodejde. Z toho plyne základní pravidlo — slunce je potřeba zastavit ještě před sklem. Nejúčinnější jsou venkovní screenové rolety, u pergol lamelová střecha; vnitřní žaluzie odstraní oslnění, ale ne horko. Reflexní sklo funguje trvale a bez obsluhy, hodí se ale spíš jako doplněk. Polovinu úspěchu dělá příčné větrání, které se musí naplánovat při návrhu. Nejnáročnější je západní orientace — nízké odpolední slunce zastaví jedině svislé screeny.",
    category: "Obecné",
    contentHtml: clanekStineniHtml,
  }),
  enrich({
    slug: "hlinik-nebo-drevo-material-konstrukce",
    title: "Hliník, nebo dřevo? Jak vybrat materiál konstrukce",
    date: "2026-11-18",
    image: "/images/hlinik-nebo-drevo.jpg",
    author: "branislav-kmec",
    excerpt:
      "Hliník se nekroutí a nepotřebuje péči, dřevo má teplotu a k některým domům prostě sedí líp. Čím se oba materiály liší v praxi — a proč u dřeva nikdy nepoužíváme masivní hranoly.",
    summary:
      "Hliník je tvarově stálý, barevně stálý a zvládne větší rozpon na tenčím profilu — proto se hodí k novostavbám a všude, kde se počítá s prosklením a posuvy. Dřevo má teplotu a strukturu a ke starším či venkovským domům sedí líp, ale vyžaduje obnovu lazury po pár letech. U dřeva používáme výhradně lepené dřevo, ne masivní hranoly: masiv pracuje, kroutí se a praská. Oba materiály se dají kombinovat — nejčastěji dřevěná nosná konstrukce s hliníkovým zasklením.",
    category: "Obecné",
    contentHtml: clanekMaterialHtml,
  }),
  enrich({
    slug: "jak-probiha-realizace-krok-za-krokem",
    title: "Jak probíhá realizace krok za krokem: od prvního telefonátu po předání",
    date: "2026-11-17",
    image: "/images/realizace-montaz.jpg",
    author: "peter-kurilla",
    excerpt:
      "Nejčastější otázka po cenové nabídce není o ceně, ale o tom, jak to celé probíhá. Sedm kroků od prvního kontaktu po předání, jak dlouho trvají a co se nejčastěji protáhne.",
    summary:
      "Realizace má sedm kroků: první kontakt, bezplatné zaměření u vás doma, cenová nabídka do 24 hodin, smlouva se zálohou, výroba na míru, montáž a předání se zárukou. Zaměření je klíčové — technik posuzuje stav fasády, spád terasy, odtok vody i sněhovou oblast a teprve pak vzniká konkrétní řešení. Montáž trvá u pergoly obvykle den, u zimní zahrady dva až tři. Nejdelší a nejhůř odhadnutelná část bývá rozmýšlení nad nabídkou, proto s ní počítejte, pokud máte pevný termín.",
    category: "Obecné",
    contentHtml: clanekRealizaceHtml,
  }),
  enrich({
    slug: "zimni-zahrada-ktera-se-opravdu-pouziva",
    title: "Zimní zahrada, do které si denně sednete",
    date: "2026-11-16",
    image: "/images/zimni-zahrada-rano.jpg",
    excerpt:
      "Ranní káva, jídelní stůl, pracovna nebo místo pro rostliny — zimní zahrady se nakonec využívají jinak, než si majitelé plánovali. A tři věci rozhodují o tom, jestli do ní budete chodit denně.",
    summary:
      "Zákazníci si zimní zahradu pořizují kvůli jedné představě a nakonec ji používají úplně jinak — a víc. Nejčastější odpovědí je ranní káva, protože za sklem si sednete i v lednu. Hodně lidí si tam přesune jídelní stůl a do původní jídelny pak skoro nechodí. Dál se objevuje pracovna, přezimování rostlin, místo pro děti za deště a cvičení. Zimní zahrady, které se opravdu používají, mají tři věci společné: jeden jasný účel, pohodlné sezení a vyřešené stínění a světlo.",
    category: "Zimní zahrady",
    contentHtml: clanekVyuzitiHtml,
  }),
  enrich({
    slug: "jake-sklo-do-zimni-zahrady",
    title: "Jaké sklo do zimní zahrady: dvojsklo, trojsklo a bezpečnostní sklo v praxi",
    date: "2026-11-16",
    image: "/images/sklo-zimni-zahrada.jpg",
    excerpt:
      "Sklo tvoří většinu plochy i většiny ceny zimní zahrady a nejde ho později vyměnit. Jak se rozhodnout mezi jednosklem, dvojsklem a trojsklem, proč do střechy patří vrstvené sklo a kolik sněhu musí konstrukce unést.",
    summary:
      "Zasklení je u zimní zahrady nejdůležitější a prakticky nevratné rozhodnutí. Jednosklo zastaví déšť a vítr, izolační dvojsklo (Ug kolem 1,1) je rozumný standard pro užívání od jara do podzimu i s přitápěním, trojsklo (Ug kolem 0,6) dává smysl jen při napojení na vytápění domu — je těžší a konstrukce na něj musí být dimenzovaná od začátku. Do střechy patří vrstvené bezpečnostní sklo, protože při rozbití zůstanou střepy na fólii. Proti letnímu přehřívání pomáhá reflexní sklo v kombinaci s venkovním stíněním. A tloušťku skla i profilů určuje sněhová oblast.",
    category: "Zimní zahrady",
    contentHtml: clanekSkloHtml,
  }),
  enrich({
    slug: "terasa-a-zimni-zahrada-na-podzim-a-v-zime",
    title: "Terasa, kterou používáte i v listopadu",
    date: "2026-11-15",
    image: "/images/zimni-zahrada-podzim.jpg",
    author: "branislav-kmec",
    excerpt:
      "V červenci se dá sedět venku i bez konstrukce. V listopadu je rozdíl největší — pokud máte vyřešený vítr, teplo a světlo. Co se musí naplánovat předem a co se dá doplnit.",
    summary:
      "Zastřešenou terasu dělá použitelnou v chladné polovině roka pět věcí: zastřešení s dostatečným přesahem, boční ochrana proti větru (screen nebo zasklení), infrazářič, který ohřívá lidi a ne vzduch, teplé stmívatelné osvětlení a funkční odvod vody. Zastřešení a odtok se dodatečně nedělají, topení a světlo se doplnit dají — pokud se na ně při návrhu připraví vedení. Na podzim stojí hodinu práce vyčistit žlaby, vyzkoušet odtok hadicí, vytáhnout screeny nahoru a umýt sklo. A pokud chcete sedět pod novou konstrukcí v květnu, poptávka patří do listopadu, ne do dubna.",
    category: "Obecné",
    contentHtml: clanekPodzimHtml,
  }),
  enrich({
    slug: "ako-spravne-kotvit-pergolu-do-fasady-domu",
    title: "Jak správně kotvit pergolu do fasády domu",
    date: "2026-03-03",
    image: "/images/ako-spravne-kotvit-pergolu.jpg",
    excerpt: "Připojení pergoly ke stěně domu se zdá být jednoduché — ale provedený detail rozhoduje o desetiletích bezproblémového provozu. Jaké jsou nejčastější chyby a jak se jim vyhnout.",
    category: "Pergoly",
  }),
  enrich({
    slug: "home-office-pod-pergolou-praca-na-cerstvom-vzduchu-bez-kompromisov",
    title: "Home office pod pergolou: práce na čerstvém vzduchu bez kompromisů",
    date: "2026-03-03",
    image: "/images/home-office-pod-pergolou.jpg",
    excerpt: "Stabilní wi-fi, stín, ochrana před sluncem i deštěm — pergola je dnes plnohodnotný outdoor pracovní prostor. Podívejme se na praktické tipy.",
    category: "Pergoly",
  }),
  enrich({
    slug: "ako-vyuzit-pergolu-naplno-pocas-celeho-roka",
    title: "Jak využít pergolu naplno během celého roku",
    date: "2026-03-03",
    image: "/images/ako-vyuzit-pergolu-v2.jpg",
    excerpt: "Boční screenové rolety, infrazářiče, LED osvětlení a textilie — několik doplňků promění pergolu z letního doplňku na celoroční oblíbenou zónu.",
    category: "Pergoly",
  }),
  enrich({
    slug: "ako-zladit-pergolu-alebo-zimnu-zahradu",
    title: "Jak sladit pergolu nebo zimní zahradu s vaším domem",
    date: "2025-11-06",
    image: "/images/ako-zladit-zimnu-zahradu.jpg",
    excerpt: "Materiál, barva, profilace — výběr detailů rozhoduje o tom, jestli konstrukce vypadá jako přirozené pokračování domu, nebo jako přilepený doplněk.",
    category: "Obecné",
  }),
  enrich({
    slug: "ako-vyuzit-zimnu-zahradu",
    title: "Jak využít zimní zahradu naplno",
    date: "2025-11-06",
    image: "/images/vyuzitie-zimnej-zahrady-v2.jpg",
    excerpt: "Obývací pokoj, jídelna, zimní herbář nebo úplně nový obytný prostor — možnosti využití zimní zahrady jsou širší, než se zdá.",
    category: "Zimní zahrady",
  }),
  enrich({
    slug: "udrzba-hlinikovej-pergoly",
    title: "Údržba hliníkové pergoly",
    date: "2025-11-06",
    image: "/images/udrzba-hlinikovej-pergoly.jpg",
    excerpt: "Hliník je bezúdržbový — ale několik jednoduchých kroků ročně prodlouží životnost a estetiku vaší pergoly o desetiletí.",
    category: "Pergoly",
  }),
  enrich({
    slug: "zimna-zahrada-alebo-pergola-co-je-vhodnejsie",
    title: "Zimní zahrada nebo pergola — co je vhodnější?",
    date: "2025-09-28",
    image: "/images/zimna-zahrada-pergola-v2.jpg",
    excerpt: "Investice do outdoor prostoru — srovnání dvou nejoblíbenějších řešení podle rozpočtu, lokality, stylu domu i plánovaného využití.",
    category: "Obecné",
  }),
  enrich({
    slug: "premena-terasy-na-zimnu-zahradu",
    title: "Proměna terasy na zimní zahradu",
    date: "2025-06-07",
    image: "/images/premena-terasy-v2.jpg",
    excerpt: "Jaké možnosti máte při proměně stávající terasy na plně uzavíratelnou zimní zahradu — od jednoduchého zasklení po kompletní konstrukci.",
    category: "Zimní zahrady",
  }),
  enrich({
    slug: "zimna-zahrada-ako-investicia",
    title: "Zimní zahrada jako investice",
    date: "2025-06-07",
    image: "/images/zimna-zahrada-investicia.jpg",
    excerpt: "Jak se zvýší hodnota nemovitosti s přidanou zimní zahradou? Pohled na návratnost investice z více úhlů.",
    category: "Zimní zahrady",
  }),
  enrich({
    slug: "zasklenie-terasy-a-jej-vyhody",
    title: "Zasklení terasy a jeho výhody",
    date: "2025-04-14",
    image: "/images/zasklenie-terasy-blog.jpg",
    excerpt: "Posuvné systémy umožňují mít otevřenou terasu v létě a uzavřený prostor v zimě. Jaké systémy existují a který si vybrat.",
    category: "Zasklení",
  }),
  enrich({
    slug: "poistenie-zimnej-zahrady",
    title: "Pojištění zimní zahrady — na co si dát pozor",
    date: "2025-01-21",
    image: "/images/poistenie.jpg",
    excerpt: "Krupobití, vichřice, vandalismus — jaká rizika pokrývá standardní pojištění nemovitosti a kdy je potřeba připojištění.",
    category: "Zimní zahrady",
  }),
  enrich({
    slug: "ako-si-vybrat-zimnu-zahradu",
    title: "Jak si vybrat zimní zahradu?",
    date: "2024-11-29",
    image: "/images/zimna-zahrada-blog.jpg",
    excerpt: "Hliník vs. dřevo, celoroční vs. sezónní, na míru vs. typová — průvodce rozhodováním podle vašich potřeb a rozpočtu.",
    category: "Zimní zahrady",
  }),
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function formatDate(iso: string): string {
  const date = new Date(iso);
  return date.toLocaleDateString("cs-CZ", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/**
 * Odhad času čtení v minutách.
 *
 * `contentLength` nesou starší články ze seo-exportu; novější si nesou rovnou
 * HTML, takže z něj délku dopočítáme. 200 slov za minutu je běžný průměr.
 */
export function readingMinutes(post: BlogPost): number {
  const znaky =
    post.contentLength ??
    (post.contentHtml ? post.contentHtml.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").length : 0);
  if (!znaky) return 3;
  return Math.max(2, Math.round(znaky / 6 / 200));
}

/** Kategorie, které se reálně vyskytují — v pořadí podle počtu článků. */
export function blogKategorie(): { nazev: string; pocet: number }[] {
  const mapa = new Map<string, number>();
  for (const p of blogPosts) mapa.set(p.category, (mapa.get(p.category) ?? 0) + 1);
  return [...mapa.entries()]
    .map(([nazev, pocet]) => ({ nazev, pocet }))
    .sort((a, b) => b.pocet - a.pocet);
}

/** Autor článku — s rozumným výchozím stavem pro starší články bez údaje. */
export function autorClanku(post: BlogPost) {
  return autori[post.author ?? "denis-nemec"];
}
