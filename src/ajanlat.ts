// Az ajánlatkérő oldal adatai. Az árak és a felárak a src/tipusok.ts-ből jönnek, itt nincs második példányuk.
import { tipusok, kiegeszitok, onalloanKezelheto, type Felar, type Tipus } from './tipusok';

export interface AlapFunkcio { nev: string; mire: string }
export interface Funkcio extends Felar {
  forint: number;        // kiinduló ár számként (százalékosnál 0)
  szazalek: number;      // az alapár hány százaléka (pl. plusz nyelv), egyébként 0
  egyseg: string;        // 'db', 'aloldal', 'futár': ilyenkor darabszám is megadható
  csakEgyoldalas: boolean;
  csomagTag: boolean;    // az Önállóan kezelhető csomag része
}
export interface FunkcioCsoport { cim: string; funkciok: Funkcio[] }

export const forint = (ar: string) => Number((ar.match(/^[\d ]+(?= Ft)/)?.[0] ?? '0').replace(/ /g, ''));

const CSOMAG_NEV = 'Önállóan kezelhető csomag';
const csomagTagok = onalloanKezelheto.slice(0, 3);
export const csomagAr = forint(onalloanKezelheto.find((f) => f.nev === CSOMAG_NEV)!.ar);
export const csomagKedvezmeny = csomagTagok.reduce((ossz, f) => ossz + forint(f.ar), 0) - csomagAr;

const alakit = (f: Felar): Funkcio => ({
  ...f,
  forint: forint(f.ar),
  szazalek: Number(f.ar.match(/alapár (\d+)/)?.[1] ?? 0),
  egyseg: f.ar.match(/\/(\S+)$/)?.[1] ?? '',
  csakEgyoldalas: f.nev.includes('egyoldalas'),
  csomagTag: csomagTagok.some((c) => c.nev === f.nev),
});

// A választható funkciók csoportokban. A csomag nem külön tétel: ha mindhárom része ki van választva, magától olcsóbb.
export function funkcioCsoportok(t: Tipus): FunkcioCsoport[] {
  const sajat = t.felarak.filter((f) => !onalloanKezelheto.includes(f));
  const vanNeki = new Set(t.felarak.map((f) => f.nev));
  const bemutatkozo = tipusok[0];
  const altalanos = t === bemutatkozo ? [] : bemutatkozo.felarak.filter((f) =>
    !vanNeki.has(f.nev)
    && kiegeszitok.some((k) => k.nev.startsWith(f.nev))
    && !(t.slug === 'idopontfoglalo' && f.nev === 'Időpontkérő űrlap'));
  return [
    { cim: 'Kérhető funkciók', funkciok: sajat },
    { cim: 'Amit Ön is egyszerűen kezelhet', funkciok: t.felarak.filter((f) => onalloanKezelheto.includes(f) && f.nev !== CSOMAG_NEV) },
    { cim: 'Bármelyik oldalhoz kérhető', funkciok: altalanos },
  ].filter((cs) => cs.funkciok.length > 0).map((cs) => ({ cim: cs.cim, funkciok: cs.funkciok.map(alakit) }));
}

// Ami minden oldalban benne van (ugyanaz, mint a Weboldalak oldalon).
const mindenben: AlapFunkcio[] = [
  { nev: 'Mobilbarát, gyors oldal', mire: 'Telefonon is jól olvasható és kezelhető, és gyorsan betölt.' },
  { nev: 'Telefonszám és térkép', mire: 'A látogató egy koppintással hívhatja, és látja, hol találja Önt.' },
  { nev: 'Alap keresőoptimalizálás', mire: 'Címek, leírások és oldaltérkép, hogy a Google értse, miről szól az oldal.' },
  { nev: 'Jogi oldalak és sütikezelés', mire: 'Impresszum, adatkezelési tájékoztató és a sütik elfogadása.' },
  { nev: 'Biztonságos kapcsolat, látogatottságmérés', mire: 'Titkosított (https) oldal, és látja, hányan nézik meg.' },
  { nev: 'Javítási kör és betanítás', mire: '1–2 javítási kör, átadáskor pedig 30 percben megmutatom, hogyan kezelje az oldalt.' },
];
const cegprofil: AlapFunkcio = { nev: 'Google Cégprofil beállítása', mire: 'Ettől jelenik meg a cége a Google Térképen.' };
const alapoldalak: AlapFunkcio = { nev: 'Alapoldalak', mire: 'Főoldal, Rólunk, Szolgáltatások, Referenciák, Kapcsolat. Egyoldalas oldalnál ezek szekciók egy oldalon belül.' };
const urlap: AlapFunkcio = { nev: 'Kapcsolati űrlap', mire: 'A látogató az oldalról tud üzenni, az üzenet e-mailben érkezik Önhöz.' };

// Az alapár tartalma típusonként, a src/tipusok.ts `benne` listája alapján. Ha ott változik, itt is át kell írni.
const alapok: Record<string, AlapFunkcio[]> = {
  bemutatkozo: [alapoldalak, urlap, cegprofil],
  katalogus: [
    { nev: 'Lista és adatlapok', mire: 'Minden tételnek saját oldala van képekkel, adatokkal, árral.' },
    { nev: 'Szűrés és rendezés', mire: 'A látogató 4–6 szempont szerint szűkítheti a kínálatot.' },
    { nev: 'Ajánlatkérő űrlap az adatlapon', mire: 'Az érdeklődő üzenetében már benne van, melyik tételről ír.' },
    { nev: 'Kezelőfelület', mire: 'Itt viheti fel Ön az új tételeket.' },
    { nev: 'Legfeljebb 100 tétel felvitele', mire: 'Ennyi terméket, autót vagy ingatlant teszek fel induláskor.' },
    alapoldalak, urlap, cegprofil,
  ],
  webshop: [
    { nev: 'Legfeljebb 30 termék feltöltése', mire: 'Ennyi terméket teszek fel induláskor, kategóriákba rendezve.' },
    { nev: 'Termékoldal, kosár, pénztár', mire: 'A vásárló képeket lát, kosárba tesz és megrendel.' },
    { nev: 'Bankkártyás fizetés', mire: 'Barion vagy SimplePay, mellette utánvét vagy átutalás.' },
    { nev: '1–2 szállítási mód', mire: 'Például házhoz szállítás és személyes átvétel.' },
    { nev: 'Automatikus számla és e-mailek', mire: 'Számlázz.hu vagy Billingo bekötve, a vevő e-mailt kap a rendelésről.' },
    { nev: 'ÁSZF, elállás, szállítási tájékoztató', mire: 'Az online eladáshoz szükséges tájékoztató oldalak.' },
  ],
  idopontfoglalo: [
    { nev: 'Bemutatkozó oldal', mire: 'Legfeljebb 5 aloldal, ahol bemutatja magát és a szolgáltatásait.' },
    { nev: 'Online időpontfoglalás', mire: 'Az ügyfél csak a szabad időpontok közül választhat.' },
    { nev: 'Szolgáltatások árral és időtartammal', mire: 'A foglalás magától tudja, melyik kezelés mennyi időt foglal el.' },
    { nev: 'Visszaigazoló e-mail', mire: 'Az ügyfél foglalás után azonnal visszajelzést kap.' },
    { nev: 'Foglalási naptár', mire: 'Itt látja és kezeli Ön a foglalásokat.' },
    cegprofil,
  ],
  elofizeteses: [
    { nev: 'Bemutatkozó rész', mire: 'Legfeljebb 5 aloldal, amit bárki láthat.' },
    { nev: 'Regisztráció és belépés', mire: 'A tag e-mail címmel lép be a zárt részbe.' },
    { nev: '1–3 előfizetési csomag', mire: 'Havi és éves díjjal is választható.' },
    { nev: 'Automatikus havi fizetés', mire: 'A díjat a rendszer minden hónapban levonja a tag bankkártyájáról.' },
    { nev: 'Automatikus számla és e-mailek', mire: 'Számla minden fizetésről, értesítés sikertelen fizetésnél és lejáratkor.' },
    { nev: 'Legfeljebb 20 védett tartalom', mire: 'Videó, PDF vagy cikk, amit csak az előfizetők érnek el.' },
    { nev: 'Önálló lemondás', mire: 'A tag maga mondhatja le az előfizetését, nem Önnek kell intéznie.' },
    { nev: 'Tagok kezelése', mire: 'Kezelőfelület, ahol Ön látja, kinek él az előfizetése.' },
    { nev: 'ÁSZF az előfizetéshez', mire: 'Leírja a fizetés és a lemondás feltételeit.' },
  ],
};
export const alapFunkciok = (slug: string) => [...(alapok[slug] ?? []), ...mindenben];

// Példa a „Mivel foglalkozik?” mezőben, a választott típushoz.
export const peldaSzoveg: Record<string, string> = {
  bemutatkozo: 'Például: burkoló vagyok Szolnokon, családi házaknál dolgozom. Szeretném, ha a munkáim fotói alapján keresnének meg.',
  katalogus: 'Például: használt gépeket árulunk, kb. 60 darab van egyszerre, hetente változik a kínálat.',
  webshop: 'Például: kézzel készült szappanokat árulok, kb. 25 félét, eddig vásárokon és Facebookon.',
  idopontfoglalo: 'Például: kozmetikus vagyok, egyedül dolgozom, most telefonon foglalnak hozzám.',
  elofizeteses: 'Például: személyi edző vagyok, havi edzésterveket és videókat szeretnék adni az előfizetőimnek.',
  segitseg: 'Például: van egy kis cégem, szeretnék weboldalt, de nem tudom, mire lenne szükségem.',
};

export const hataridok = ['Még csak tájékozódom', 'Nem sürgős', '1–3 hónapon belül', '1 hónapon belül', 'Minél hamarabb, sürgős'];
// Ha ezt bejelöli, szövegdoboz nyílik az elképzelés leírásához.
export const teljesElkepzeles = 'Teljes elképzelés';
export const megvan = ['Logó', 'Szövegek', 'Saját fotók', 'Domain (webcím)', teljesElkepzeles];
