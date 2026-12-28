// Weboldal típusok. Az árak Lacko árlistájából (funkcio-arlista-2026.pdf), alanyi adómentesként.
// Új típus = új elem ebben a listában; az aloldal magától elkészül.

export interface Csomag { nev: string; leiras: string; ar: string }
// Felár: amit csak kérésre készítek el. Az ár a funkció-árlistából (a sáv alsó értéke, „-tól”).
export interface Felar { nev: string; mire: string; ar: string }

export interface Tipus {
  slug: string;
  cim: string;
  mikor: string;          // egy egyszerű mondat laikusoknak: mikor ez a jó választás
  rovid: string;          // kártyán és a típusoldal tetején
  seoCim: string;         // a böngésző fülén és a Google találatban
  kinek: string[];        // kinek való
  benne: string[];        // mi van benne alapból
  csomagok: Csomag[];     // legalább egy
  felarak: Felar[];       // kérésre, pontos (kiinduló) árral
  tudnivalo?: string;     // őszinte megjegyzés (plusz díjak, mire figyeljen)
  gyik: { k: string; v: string }[];
}

// Amit az ügyfél maga kezel, fejlesztő nélkül. A bemutatkozó és a katalógus típusnál is kérhető.
export const onalloanKezelheto: Felar[] = [
  { nev: 'Ünnepi nyitvatartás', mire: 'Előre beírja az ünnepnapokat, az értesítő sáv pedig magától megjelenik és eltűnik.', ar: '25 000 Ft-tól' },
  { nev: 'Cserélhető nyitóképek', mire: 'A főoldal nagy képeit Ön cseréli, bővíti és rendezi sorba, például akciókhoz.', ar: '20 000 Ft-tól' },
  { nev: 'Munkatárskártyák', mire: 'Fotó, beosztás, telefonszám. Ha változik a csapat, Ön is át tudja írni.', ar: '20 000 Ft-tól' },
  { nev: 'Önállóan kezelhető csomag', mire: 'Az előző három együtt: ünnepi nyitvatartás, nyitóképek, munkatárskártyák.', ar: '55 000 Ft-tól' },
  { nev: 'Google-értékelések automatikusan', mire: 'Az aktuális Google-pontszáma és az értékelések száma magától frissül az oldalon.', ar: '20 000 Ft-tól' },
  { nev: '„Most nyitva” jelzés', mire: 'A látogató rögtön látja, hogy éppen nyitva van-e.', ar: '10 000 Ft-tól' },
];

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
      'Google Cégprofil beállítása, hogy megjelenjen a Google Térképen',
      '1–2 javítási kör és 30 perces betanítás átadáskor',
    ],
    csomagok: [
      { nev: 'Egyoldalas', leiras: 'Egy görgetős oldal, legfeljebb 6 szekcióval', ar: '129 000 Ft-tól' },
      { nev: 'Céges', leiras: 'Legfeljebb 5 aloldal', ar: '229 000 Ft-tól' },
      { nev: 'Bővített', leiras: 'Kb. 12 aloldal, több szolgáltatás külön oldalon', ar: '349 000 Ft-tól' },
    ],
    felarak: [
      { nev: 'Plusz aloldal', mire: 'Például minden szolgáltatásnak külön oldal, így mindegyik külön is megtalálható a Google-ben.', ar: '15 000 Ft/db' },
      { nev: 'Plusz szekció az egyoldalas oldalon', mire: 'Például csapat, árlista vagy GYIK egy görgetős oldalon belül.', ar: '10 000 Ft-tól/db' },
      { nev: 'Árlista táblázat', mire: 'Az árai áttekinthetően, kategóriákba rendezve.', ar: '10 000 Ft-tól' },
      { nev: 'GYIK lenyíló kérdésekkel', mire: 'A gyakori kérdésekre előre válaszol, kevesebb telefon.', ar: '10 000 Ft' },
      { nev: 'Galéria nagyító nézettel', mire: 'A munkái fotói nagyban is lapozhatók, mobilon is.', ar: '10 000 Ft-tól' },
      { nev: 'Vélemények blokk', mire: 'Elégedett ügyfelei néhány mondata, névvel.', ar: '5 000 Ft-tól' },
      { nev: 'Szűrhető referencialista', mire: 'Sok munkánál: kategória, év vagy település szerint szűrhető.', ar: '40 000 Ft-tól' },
      { nev: 'Hírek / Aktuális rovat', mire: 'Ön tesz közzé híreket, akciókat, eseményeket.', ar: '20 000 Ft-tól' },
      { nev: 'Időpontkérő űrlap', mire: 'Az ügyfél időpontot kér, Ön visszaigazolja (nem valós idejű naptár).', ar: '15 000 Ft-tól' },
      { nev: 'Karrier oldal jelentkezéssel', mire: 'Állásajánlatok és jelentkezés önéletrajz-feltöltéssel.', ar: '20 000 Ft-tól' },
      { nev: 'Letölthető dokumentumok', mire: 'Árlista, tájékoztató vagy pályázati dokumentum PDF-ben.', ar: '5 000 Ft-tól' },
      { nev: 'Hírlevél-feliratkozás', mire: 'Az érdeklődők feliratkoznak, Ön később levelet küldhet nekik.', ar: '15 000 Ft-tól' },
      { nev: 'Hirdetések mérése', mire: 'Ha Facebookon vagy Google-ben hirdet: látja, hány érdeklődőt hozott a hirdetés.', ar: '15 000 Ft-tól' },
      { nev: 'Szövegírás', mire: 'Ha nincs kész szövege, megírom, Ön átnézi és jóváhagyja.', ar: '5 000 Ft-tól/aloldal' },
      { nev: 'Plusz nyelv', mire: 'Például angol változat külföldi ügyfeleknek.', ar: 'az alapár 30–40%-a' },
      ...onalloanKezelheto,
    ],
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
    felarak: [
      { nev: 'Automatikus import', mire: 'A tételek maguktól frissülnek egy külső rendszerből (pl. Használtautó.hu, ingatlan.com).', ar: '80 000 Ft-tól' },
      { nev: 'Plusz 100 tétel felvitele', mire: 'Ha 100-nál több tételt viszek fel kézzel.', ar: '30 000 Ft-tól' },
      { nev: 'Modelloldal', mire: 'Egy modell vagy termék saját oldala hosszabb leírással, galériával, videóval.', ar: '15 000 Ft-tól/db' },
      { nev: 'Akciós ár', mire: 'Áthúzott eredeti ár az akciós mellett.', ar: '10 000 Ft' },
      { nev: 'Tesztvezetés- vagy megtekintéskérő űrlap', mire: 'Az érdeklődő egy kattintással időpontot kér a tételre.', ar: '10 000 Ft-tól' },
      { nev: 'Hitel- vagy részletkalkulátor', mire: 'A látogató kiszámolja a havi részletet.', ar: '30 000 Ft-tól' },
      { nev: 'Szöveges kereső', mire: 'Név vagy típus beírásával keres a tételek között.', ar: '20 000 Ft-tól' },
      { nev: 'Telephely vagy márka szerinti bontás', mire: 'Több telephely vagy márka külön elérhetőséggel.', ar: '30 000 Ft-tól' },
      { nev: 'Összehasonlítás', mire: '2–3 tétel adatai egymás mellett.', ar: '40 000 Ft-tól' },
      { nev: 'Kedvencek', mire: 'A látogató elmenti, ami tetszik neki.', ar: '30 000 Ft-tól' },
      { nev: 'PDF adatlap', mire: 'Minden tételhez letölthető, nyomtatható adatlap.', ar: '30 000 Ft-tól' },
      { nev: 'Google Cégprofil beállítása', mire: 'Ettől jelenik meg a cége a Google Térképen (a katalógus csomagban nincs benne).', ar: '15 000 Ft-tól' },
      ...onalloanKezelheto,
    ],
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
    felarak: [
      { nev: 'Csomagpont-választó', mire: 'Foxpost, GLS, MPL vagy Packeta automata választása térképen.', ar: '20 000 Ft-tól/futár' },
      { nev: 'Termékváltozatok', mire: 'Méret, szín vagy kiszerelés, mindegyik külön készlettel.', ar: '20 000 Ft-tól' },
      { nev: 'Kuponok és akciók', mire: 'Kuponkód, akciós ár, ingyenes szállítás egy összeg felett.', ar: '10 000 Ft-tól' },
      { nev: 'Szűrő a termékek között', mire: 'Ár, méret, kategória szerint szűrhető lista.', ar: '30 000 Ft-tól' },
      { nev: 'Árukereső / Google Shopping', mire: 'A termékei megjelenhetnek az árösszehasonlító oldalakon.', ar: '30 000 Ft-tól' },
      { nev: 'Kosárelhagyó e-mail', mire: 'Emlékeztető annak, aki a kosárban hagyta a terméket.', ar: '20 000 Ft-tól' },
      { nev: 'Vásárlói fiók', mire: 'A vevő belép, és látja a korábbi rendeléseit.', ar: '10 000 Ft-tól' },
      { nev: 'Plusz 30 termék feltöltése', mire: 'Ha 30-nál több terméket töltök fel.', ar: '15 000 Ft-tól' },
      { nev: 'Termékimport Excelből', mire: 'Sok termék feltöltése egy táblázatból, vagy készlet-szinkron.', ar: '50 000 Ft-tól' },
      { nev: 'Nagykereskedelmi (B2B) árak', mire: 'Viszonteladók belépés után más árat látnak.', ar: '60 000 Ft-tól' },
      { nev: 'Google Cégprofil beállítása', mire: 'Ha van üzlete vagy átvételi pontja: így megjelenik a Google Térképen.', ar: '15 000 Ft-tól' },
    ],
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
      'Google Cégprofil beállítása, hogy megjelenjen a Google Térképen',
    ],
    csomagok: [{ nev: 'Időpontfoglaló', leiras: 'Bemutatkozó oldal + online foglalás', ar: '279 000 Ft-tól' }],
    felarak: [
      { nev: 'Több munkatárs', mire: 'Minden munkatársnak saját naptár, az ügyfél választ közülük.', ar: '20 000 Ft-tól' },
      { nev: 'Emlékeztető a foglalás előtt', mire: 'E-mail vagy SMS az időpont előtt, kevesebb elmaradt vendég. Az SMS-nek külön díja van.', ar: '15 000 Ft-tól' },
      { nev: 'Google Naptár szinkron', mire: 'A foglalások a saját telefonos naptárában is megjelennek.', ar: '10 000 Ft-tól' },
      { nev: 'Előleg fizetése foglaláskor', mire: 'Az ügyfél bankkártyával előleget fizet, így ritkábban mondja le.', ar: '40 000 Ft-tól' },
      { nev: 'Bérlet, ajándékutalvány', mire: 'Bérletek és online megvásárolható utalványok.', ar: '30 000 Ft-tól' },
      { nev: 'Plusz aloldal', mire: 'Ha 5-nél több aloldal kell.', ar: '15 000 Ft/db' },
      { nev: 'Galéria nagyító nézettel', mire: 'A munkái fotói nagyban is lapozhatók.', ar: '10 000 Ft-tól' },
      { nev: 'GYIK lenyíló kérdésekkel', mire: 'A gyakori kérdésekre előre válaszol.', ar: '10 000 Ft' },
    ],
    tudnivalo: 'A foglalórendszernek lehet éves díja. Ezt közvetlenül Ön fizeti a szolgáltatónak, és az ajánlatban előre jelzem.',
    gyik: [
      { k: 'Mi van, ha már használok foglalórendszert?', v: 'Ha bevált, megtartjuk, és beépítem az új oldalba. Nem kell váltania.' },
    ],
  },
  {
    slug: 'elofizeteses',
    cim: 'Előfizetéses oldal',
    mikor: 'Ha a tartalmát (edzésterv, videó, tananyag) havi vagy éves díjért szeretné elérhetővé tenni.',
    seoCim: 'Előfizetéses és tagsági weboldal készítés edzőknek, oktatóknak',
    rovid: 'Weboldal zárt, csak előfizetőknek látható résszel. A tag e-mail címmel belép, a díjat havonta vagy évente automatikusan fizeti, és amíg az előfizetése él, eléri a tartalmat.',
    kinek: ['Edző, személyi edző, jógaoktató', 'Oktató, tanácsadó, online tanfolyam tartója', 'Szakmai közösség, egyesület tagdíjjal'],
    benne: [
      'Bemutatkozó rész, legfeljebb 5 aloldallal',
      'Regisztráció és belépés e-mail címmel',
      '1–3 előfizetési csomag, havi és éves díjjal',
      'Bankkártyás fizetés, havonta automatikus levonással',
      'Automatikus számla minden fizetésről',
      'Legfeljebb 20 védett tartalom feltöltve (videó, PDF, cikk)',
      'A tag maga mondhatja le az előfizetését',
      'Automatikus e-mailek: üdvözlés, sikertelen fizetés, lejárat',
      'ÁSZF az előfizetés feltételeivel, adatkezelési tájékoztató',
      'Kezelőfelület, ahol Ön látja és kezeli a tagokat',
    ],
    csomagok: [{ nev: 'Előfizetéses oldal', leiras: 'Bemutatkozó rész + zárt tagi rész ismétlődő fizetéssel', ar: '449 000 Ft-tól' }],
    felarak: [
      { nev: 'Online kurzus', mire: 'Leckékre bontott tananyag, a tag látja, hol tart.', ar: '80 000 Ft-tól' },
      { nev: 'Hetente nyíló tartalom', mire: 'Az új tag nem kap meg mindent egyszerre: például hetente nyílik a következő edzésterv.', ar: '20 000 Ft-tól' },
      { nev: 'Kvíz, teszt', mire: 'A tag ellenőrizheti, mit tanult.', ar: '20 000 Ft-tól' },
      { nev: 'Próbaidőszak és kupon', mire: 'Például az első hét ingyenes, vagy kedvezményes első hónap kuponkóddal.', ar: '10 000 Ft-tól' },
      { nev: 'Zárt közösség vagy fórum', mire: 'A tagok kérdezhetnek és beszélgethetnek egymással.', ar: '40 000 Ft-tól' },
      { nev: 'Plusz 20 tartalom feltöltése', mire: 'Ha 20-nál több videót, PDF-et vagy cikket töltök fel.', ar: '15 000 Ft-tól' },
      { nev: 'Időpontfoglalás tagoknak', mire: 'A tagok online foglalhatnak személyes vagy online alkalmat.', ar: '40 000 Ft-tól' },
    ],
    tudnivalo: 'Ennél a típusnál három külön díj is lehet, ezeket közvetlenül Ön fizeti: a tagsági bővítmény éves díja, a fizetési szolgáltató díja minden fizetés után, és a számlázó havidíja. Az ajánlatban mindegyiket előre leírom. A havi automatikus levonáshoz a fizetési szolgáltató (pl. Barion) előbb ellenőrzi a vállalkozását. Ebben segítek, de néhány lépés az Ön dolga.',
    gyik: [
      { k: 'Mi történik, ha a tag nem fizet?', v: 'Ha a levonás nem sikerül, a rendszer e-mailben szól neki. Ha nem rendezi, az előfizetése lejár, és a zárt részt már nem éri el.' },
      { k: 'Én is fel tudok tölteni új tartalmat?', v: 'Igen. Átadáskor megmutatom, és egy új videó vagy cikk feltöltése néhány perc.' },
      { k: 'Mi a különbség egy webshophoz képest?', v: 'A webshopban egyszer vásárolnak. Itt a tag rendszeresen fizet, és cserébe folyamatosan eléri a tartalmat. Ezért itt a belépésnek és a havi levonásnak minden hónapban megbízhatóan kell működnie.' },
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
  { nev: 'Google Cégprofil beállítása (bemutatkozó és időpontfoglaló oldalnál benne van)', ar: '15 000 Ft-tól' },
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
  elofizeteses: '#f472b6',
};
export const tipusSzin = (slug: string) => szinek[slug] ?? '#3ee6b5';
