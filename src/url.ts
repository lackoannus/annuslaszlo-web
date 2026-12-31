// Belső link a base útvonallal (GitHub Pages alatt /annuslaszlo-web, saját domainen /).
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
// Az oldalak címe perjellel végződik: enélkül a szerver egy titkosítatlan (http) kerülővel irányítana át.
export const u = (utvonal: string) => {
  const [, ut, vege] = utvonal.match(/^([^?#]*)(.*)$/)!;
  const fajl = /\.[a-z0-9]+$/i.test(ut);
  return base + (fajl || ut.endsWith('/') ? ut : ut + '/') + vege;
};
// GitHub Pages-en nincs PHP, ott az űrlap helyett email jelenik meg.
export const pagesElonezet = import.meta.env.BASE_URL !== '/';
