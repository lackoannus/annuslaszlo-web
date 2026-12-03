// Egy helyen minden személyes adat. Ha valami változik, csak itt kell átírni.
export const adatok = {
  nev: 'Annus László',
  marka: 'annuslaszlo-web',
  // KITÖLTENDŐ: Nethelyen létrehozott postafiók
  email: 'hello@annuslaszlo-web.hu',
  // KITÖLTENDŐ: telefonszám, pl. '+36 30 123 4567'. Üresen nem jelenik meg.
  telefon: '',
  varos: 'Szolnok',
  valaszido: '1 munkanapon belül',
  ev: new Date().getFullYear(),
};

export const csomagok = [
  { nev: 'Start', leiras: 'Egyoldalas bemutatkozó oldal', ar: '129 000 Ft-tól' },
  { nev: 'Céges', leiras: 'Legfeljebb 5 aloldal', ar: '229 000 Ft-tól', kiemelt: true },
  { nev: 'Bővített', leiras: 'Legfeljebb 12 aloldal, egyedi funkciók', ar: '349 000 Ft-tól' },
  { nev: 'Webshop', leiras: 'WooCommerce, magyar fizetés és szállítás', ar: '449 000 Ft-tól' },
];

// Ügyfélvélemények. Amíg üres, a szekció nem jelenik meg az oldalon.
// Minta: { szoveg: '1–2 mondat az ügyféltől.', nev: 'Kovács Anna', ceg: 'Példa Kft.' },
export const velemenyek: { szoveg: string; nev: string; ceg?: string }[] = [];
