// Egy helyen minden személyes adat. Ha valami változik, csak itt kell átírni.
export const adatok = {
  nev: 'Annus László',
  marka: 'annuslaszlo-web',
  // KITÖLTENDŐ: Nethelyen létrehozott postafiók
  email: 'hello@annuslaszlo-web.hu',
  // Telefonszám, ahogy az oldalon olvasható (magyar 06-os alak). Üresen nem jelenik meg.
  telefon: '06 70 949 1206',
  // Ugyanez nemzetközi alakban: a kattintható tel: linkhez és a Google-nek (schema).
  telefonNemzetkozi: '+36 70 949 1206',
  varos: 'Szolnok',
  // KITÖLTENDŐ: laza profilfotó, pl. '/foto.webp' (a public mappába). Üresen a monogram látszik.
  foto: '',
  valaszido: '1 munkanapon belül',
  ev: new Date().getFullYear(),
};

// A tel: link célja szóközök nélkül, pl. 'tel:+36709491206'.
export const telefonLink = () => `tel:${adatok.telefonNemzetkozi.replace(/\s/g, '')}`;

// Ügyfélvélemények. Amíg üres, a szekció nem jelenik meg az oldalon.
// Minta: { szoveg: '1–2 mondat az ügyféltől.', nev: 'Kovács Anna', ceg: 'Példa Kft.' },
export const velemenyek: { szoveg: string; nev: string; ceg?: string }[] = [];
