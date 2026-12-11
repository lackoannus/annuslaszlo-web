// Karbantartási csomagok. Ha egy ár vagy válaszidő változik, csak itt kell átírni:
// a Karbantartás oldal, a Weboldalak oldal és a főoldal is innen olvassa.

export const oradij = '8 000 Ft/óra';

export interface KarbCsomag {
  nev: string;
  ar: string;            // havidíj
  kinek: string;
  frissites: string;
  mentes: string;
  modositas: string;     // havonta benne lévő munkaidő
  valasz: string;        // válaszidő munkanapokon
  leallas: string;       // ha az oldal nem elérhető
  extra?: string;
  kiemelt?: boolean;
}

export const karbCsomagok: KarbCsomag[] = [
  {
    nev: 'Alap',
    ar: '9 900 Ft/hó',
    kinek: 'Kisebb bemutatkozó oldalnak, ahol ritkán változik a tartalom.',
    frissites: 'Havonta',
    mentes: 'Havonta',
    modositas: '30 perc',
    valasz: '2 munkanapon belül',
    leallas: '2 munkanapon belül',
  },
  {
    nev: 'Bővített',
    ar: '19 900 Ft/hó',
    kinek: 'Céges oldalnak, foglalónak vagy katalógusnak, ahol gyakrabban változik valami.',
    frissites: 'Hetente',
    mentes: 'Hetente',
    modositas: '1 óra',
    valasz: '1 munkanapon belül',
    leallas: 'Munkanapon még aznap nekiállok',
    kiemelt: true,
  },
  {
    nev: 'Webshop és előfizetés',
    ar: '29 900 Ft/hó',
    kinek: 'Webshopnak vagy előfizetéses oldalnak, ahol a fizetésnek mindig működnie kell.',
    frissites: 'Hetente',
    mentes: 'Hetente',
    modositas: '2 óra',
    valasz: '1 munkanapon belül',
    leallas: 'Munkanapon még aznap nekiállok',
    extra: 'Havonta végigpróbálom a fizetést: webshopnál egy teljes rendelést, előfizetéses oldalnál a belépést és a levonást is.',
  },
];

export const karbKiinduloAr = karbCsomagok[0].ar.replace('/hó', '/hó-tól');
