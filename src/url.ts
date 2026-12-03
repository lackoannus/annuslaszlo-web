// Belső link a base útvonallal (GitHub Pages alatt /annuslaszlo-web, saját domainen /).
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const u = (utvonal: string) => base + utvonal;
// GitHub Pages-en nincs PHP, ott az űrlap helyett email jelenik meg.
export const pagesElonezet = import.meta.env.BASE_URL !== '/';
