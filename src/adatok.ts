// Egy helyen minden személyes adat. Ha valami változik, csak itt kell átírni.
export const adatok = {
  nev: 'Annus László',
  marka: 'annuslaszlo-web',
  // Nethelyen létrehozott postafiók. Az űrlap címzettje és feladója: public/kapcsolat.php
  email: 'info@annuslaszlo-web.hu',
  // Ahogy az oldalon látszik. Üresen nem jelenik meg.
  telefon: '06 70 949 1206',
  // Ugyanez nemzetközi alakban, szóköz nélkül: a kattintható linkhez és a Google-nek.
  telefonLink: '+36709491206',
  // Csak az impresszumban és az adatkezelési tájékoztatóban jelenik meg.
  cim: '5000 Szolnok, Margaréta utca 1.',
  varos: 'Szolnok',
  // KITÖLTENDŐ: laza profilfotó, pl. '/foto.webp' (a public mappába). Üresen a monogram látszik.
  foto: '',
  valaszido: '1 munkanapon belül',
  ev: new Date().getFullYear(),
};

// Látogatottságmérés. Ezek nem titkok, az oldal forrásában bárki látja őket.
// Üresen nincs mérés és nincs sütisáv sem. Csak az élő oldal (ELES=1) mér, az előnézet nem.
export const meres = {
  ga4: 'G-J966B7LQ0T', // Google Analytics mérési azonosító, pl. 'G-XXXXXXXXXX'
  searchConsole: '', // a Search Console HTML-címkéjéből csak a content="…" értéke
};
export const meresBe = Boolean(meres.ga4) && import.meta.env.ELES === '1';

// Ügyfélvélemények. Amíg üres, a szekció nem jelenik meg az oldalon.
// Minta: { szoveg: '1–2 mondat az ügyféltől.', nev: 'Kovács Anna', ceg: 'Példa Kft.' },
export const velemenyek: { szoveg: string; nev: string; ceg?: string }[] = [];
