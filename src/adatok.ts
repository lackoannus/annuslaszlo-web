// Egy helyen minden személyes adat. Ha valami változik, csak itt kell átírni.
export const adatok = {
  nev: 'Annus László',
  marka: 'annuslaszlo-web',
  // Nethelyen létrehozott postafiók. Az űrlap címzettje és feladója: public/kapcsolat.php
  email: 'info@annuslaszlo-web.hu',
  // KITÖLTENDŐ: telefonszám, pl. '+36 30 123 4567'. Üresen nem jelenik meg.
  telefon: '',
  varos: 'Szolnok',
  // KITÖLTENDŐ: laza profilfotó, pl. '/foto.webp' (a public mappába). Üresen a monogram látszik.
  foto: '',
  valaszido: '1 munkanapon belül',
  ev: new Date().getFullYear(),
};

// Ügyfélvélemények. Amíg üres, a szekció nem jelenik meg az oldalon.
// Minta: { szoveg: '1–2 mondat az ügyféltől.', nev: 'Kovács Anna', ceg: 'Példa Kft.' },
export const velemenyek: { szoveg: string; nev: string; ceg?: string }[] = [];
