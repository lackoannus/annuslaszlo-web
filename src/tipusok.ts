// Weboldal típusok. Az árak Lacko árlistájából (funkcio-arlista-2026.pdf), alanyi adómentesként.
// Új típus = új elem ebben a listában; az aloldal magától elkészül.

export interface Csomag { nev: string; leiras: string; ar: string }

export interface Tipus {
  slug: string;
  cim: string;
  mikor: string;          // egy egyszerű mondat laikusoknak: mikor ez a jó választás
  rovid: string;          // kártyán és a típusoldal tetején
  seoCim: string;         // a böngésző fülén és a Google találatban
  kinek: string[];        // kinek való
  benne: string[];        // mi van benne alapból
  csomagok: Csomag[];     // legalább egy
  bovitesek: string[];    // gyakori kérésre bővíthető (ár nélkül, az ajánlatban kerül be)
  tudnivalo?: string;     // őszinte megjegyzés (plusz díjak, mire figyeljen)
  gyik: { k: string; v: string }[];
}

export const tipusok: Tipus[] = [
  {
    slug: 'bemutatkozo',
    cim: 'Bemutatkozó és céges oldal',
    mikor: 'Ha azt szeretné, hogy megtalálják, megismerjék, és felvegyék Önnel a kapcsolatot.',
    seoCim: 'Bemutatkozó és céges weboldal készítés',
    rovid: 'Egy vagy több oldalas weboldal, ahol bemutatja a cégét és a szolgáltatásait, és az érdeklődő könnyen kapcsolatba lép Önnel.',
    kinek: ['Kisvállalkozás, szolgáltató, kézműves', 'Építőipari, ipari cég', 'Egy konkrét projekt vagy kampány, pl. lakásértékesítés'],
    benne: [
      'Főoldal, Rólunk, Szolgáltatások, Referenciák, Kapcsolat',
      'Kapcsolati űrlap, kattintható telefonszám, térkép',
      'Mobilbarát kialakítás, gyors betöltés',
      'Alap keresőoptimalizálás (címek, leírások, oldaltérkép)',
      'Impresszum, adatkezelési tájékoztató, sütikezelés',
      '1–2 javítási kör és 30 perces betanítás átadáskor',
    ],
    csomagok: [
      { nev: 'Egyoldalas', leiras: 'Egy görgetős oldal, legfeljebb 6 szekcióval', ar: '129 000 Ft-tól' },
      { nev: 'Céges', leiras: 'Legfeljebb 5 aloldal', ar: '229 000 Ft-tól' },
      { nev: 'Bővített', leiras: 'Kb. 12 aloldal, több szolgáltatás külön oldalon', ar: '349 000 Ft-tól' },
    ],
    bovitesek: ['Galéria nagyító nézettel', 'GYIK', 'Árlista', 'Szűrhető referencialista', 'Hírek rovat', 'Letölthető dokumentumok', 'Plusz nyelv'],
    gyik: [
      { k: 'Melyik csomag kell nekem?', v: 'Ha egy szolgáltatást vagy projektet mutat be, általában elég az egyoldalas. Ha több szolgáltatása van, és mindegyikről érdemes külön írni, a céges vagy a bővített a jobb. Az első egyeztetésen közösen eldöntjük.' },
      { k: 'Később bővíthető?', v: 'Igen. Új aloldal vagy funkció bármikor hozzáadható, az árat előre megbeszéljük.' },
    ],
  },
  {
    slug: 'katalogus',
    cim: 'Katalógus oldal',
    mikor: 'Ha sok terméke, autója vagy ingatlana van, és a látogató szűrni szeretne köztük.',
    seoCim: 'Katalógus oldal készítés autókereskedésnek, ingatlanirodának',
    rovid: 'Szűrhető kínálat, ahol a látogató gyorsan megtalálja, amit keres: autó, ingatlan, gép vagy más termék, adatlappal és ajánlatkéréssel.',
    kinek: ['Autókereskedés, márkakereskedés', 'Ingatlaniroda', 'Gép- vagy eszközforgalmazó'],
    benne: [
      'Listaoldal és részletes adatlap minden tételhez (képek, adatok, ár)',
      'Szűrés 4–6 szempont szerint és rendezés',
      'Ajánlatkérő űrlap az adatlapon, a tétel nevével kitöltve',
      'Kezelőfelület, ahol Ön viszi fel az új tételeket',
      'Legfeljebb 100 tétel felvitele vagy importja',
      'Minden, ami a bemutatkozó oldalban benne van',
    ],
    csomagok: [{ nev: 'Katalógus', leiras: 'Legfeljebb 100 tétel, 10+ aloldal', ar: '549 000 Ft-tól' }],
    bovitesek: ['Automatikus import külső rendszerből (XML/CSV)', 'Hitel- vagy részletkalkulátor', 'Szöveges kereső', 'Összehasonlítás', 'Akciós ár áthúzott eredeti árral', 'Bontás telephely vagy márka szerint'],
    gyik: [
      { k: 'Mi történik, ha több mint 100 tételem van?', v: 'Ez sem gond, csak a felvitel több munka. Ha a tételek egy másik rendszerben már megvannak, automatikus importtal is megoldható.' },
      { k: 'Én is fel tudok vinni új tételt?', v: 'Igen. Átadáskor megmutatom, és egy új tétel felvitele néhány perc.' },
    ],
  },
  {
    slug: 'webshop',
    cim: 'Webshop',
    mikor: 'Ha online szeretne eladni, bankkártyás fizetéssel és szállítással.',
    seoCim: 'Webshop készítés magyar fizetéssel és szállítással',
    rovid: 'Online bolt magyar fizetéssel, szállítással és számlázással, hogy a termékeit a nap bármely szakában meg lehessen vásárolni.',
    kinek: ['Termékeket árusító kisvállalkozás', 'Kézműves, termelő', 'Bolt, amely online is el akar indulni'],
    benne: [
      'Legfeljebb 30 termék feltöltve, kategóriákkal',
      'Termékoldal galériával, kosár, pénztár',
      'Online bankkártyás fizetés (Barion vagy SimplePay), utánvét vagy átutalás',
      '1–2 szállítási mód',
      'Számlázó bekötése (Számlázz.hu vagy Billingo), rendelési emailek',
      'ÁSZF, elállási és szállítási tájékoztató, adatkezelés',
    ],
    csomagok: [{ nev: 'Webshop', leiras: 'WooCommerce, legfeljebb 30 termék', ar: '449 000 Ft-tól' }],
    bovitesek: ['Csomagpont-választó (Foxpost, GLS, MPL, Packeta)', 'Termékváltozatok külön készlettel (méret, szín)', 'Kuponok, akciók, ingyenes szállítás egy összeg felett', 'Szűrő a termékek között', 'Árukereső / Google Shopping feed', 'Vásárlói fiók'],
    tudnivalo: 'A fizetési szolgáltató és a számlázó saját díjat számol fel, ezt közvetlenül Ön fizeti nekik. Az ajánlatban ezt külön leírom, hogy előre lássa.',
    gyik: [
      { k: 'Én tudom kezelni a rendeléseket?', v: 'Igen. A rendelések egy kezelőfelületen jelennek meg, és emailt is kap róluk. Átadáskor megmutatom a napi teendőket.' },
      { k: 'Mennyi idő alatt készül el?', v: 'Egy webshop több munka, mint egy bemutatkozó oldal. A pontos időt az ajánlatban rögzítjük.' },
    ],
  },
  {
    slug: 'idopontfoglalo',
    cim: 'Időpontfoglaló oldal',
    mikor: 'Ha időpontra dolgozik, és nem szeretne minden foglalást telefonon egyeztetni.',
    seoCim: 'Időpontfoglaló weboldal készítés szalonoknak, szolgáltatóknak',
    rovid: 'Bemutatkozó oldal online időpontfoglalással: az ügyfél csak a szabad időpontokat látja, és azonnal visszaigazolást kap.',
    kinek: ['Kozmetikus, fodrász, masszőr', 'Edző, oktató', 'Orvosi vagy egészségügyi rendelő'],
    benne: [
      'Bemutatkozó oldal, legfeljebb 5 aloldallal',
      'Valós idejű foglalás: csak a szabad időpont választható',
      'Szolgáltatások időtartammal és árral',
      'Automatikus visszaigazoló email',
      'Naptár, ahol Ön látja és kezeli a foglalásokat',
    ],
    csomagok: [{ nev: 'Időpontfoglaló', leiras: 'Bemutatkozó oldal + online foglalás', ar: '279 000 Ft-tól' }],
    bovitesek: ['Több munkatárs saját naptárral', 'SMS- vagy email emlékeztető', 'Google Naptár szinkron', 'Előleg fizetése foglaláskor', 'Bérlet, ajándékutalvány'],
    tudnivalo: 'A foglalórendszernek lehet éves díja. Ezt közvetlenül Ön fizeti a szolgáltatónak, és az ajánlatban előre jelzem.',
    gyik: [
      { k: 'Mi van, ha már használok foglalórendszert?', v: 'Ha bevált, megtartjuk, és beépítem az új oldalba. Nem kell váltania.' },
    ],
  },
];

export const kiegeszitok = [
  { nev: 'Plusz aloldal', ar: '15 000 Ft/db' },
  { nev: 'GYIK lenyíló kérdésekkel', ar: '10 000 Ft' },
  { nev: 'Galéria nagyító nézettel', ar: '10 000 Ft-tól' },
  { nev: 'Árlista táblázat', ar: '10 000 Ft-tól' },
  { nev: 'Hírek / Aktuális rovat', ar: '20 000 Ft-tól' },
  { nev: 'Időpontkérő űrlap (nem valós idejű)', ar: '15 000 Ft-tól' },
  { nev: 'Google Cégprofil beállítása', ar: '15 000 Ft-tól' },
  { nev: 'Hírlevél-feliratkozás', ar: '15 000 Ft-tól' },
  { nev: 'Plusz nyelv', ar: 'az alapár 30–40%-a' },
];

export const tipusBySlug = (slug: string) => tipusok.find((t) => t.slug === slug);

// Minden típusnak saját színe van, hogy a kártyák és rajzok ne legyenek egyszínűek.
const szinek: Record<string, string> = {
  bemutatkozo: '#3ee6b5',
  katalogus: '#60a5fa',
  webshop: '#f5b544',
  idopontfoglalo: '#a78bfa',
};
export const tipusSzin = (slug: string) => szinek[slug] ?? '#3ee6b5';
