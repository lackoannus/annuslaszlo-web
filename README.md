# annuslaszlo-web

Annus László portfólió weboldala. Astro, statikus oldal, Nethely tárhelyen.

## Gyors parancsok

| Parancs | Mit csinál |
|---|---|
| `npm install` | Első alkalommal: csomagok telepítése |
| `npm run dev` | Helyi előnézet: http://localhost:4321 |
| `npm run build` | Kész oldal a `dist/` mappába |

## Hol mit írok át?

| Mit | Hol |
|---|---|
| Email, telefon, válaszidő | `src/adatok.ts` |
| Weboldal típusok, árak, kiegészítők | `src/tipusok.ts` (új típus = új elem, az aloldal magától elkészül) |
| SEO (strukturált adat, oldaltérkép) | `src/seo.ts`, `src/pages/sitemap.xml.ts` |
| Ügyfélvélemények | `src/adatok.ts` → `velemenyek` (amíg üres, nem látszik) |
| Főoldal szövegei | `src/pages/index.astro` |
| Új referencia | új `.md` fájl a `src/munkak/` mappába (minta: `byd-szolnok.md`); a `tipus:` sor dönti el, melyik típusoldalon jelenik meg |
| Képernyőkép | kép a `public/munkak/` mappába, és `kep: /munkak/nev.webp` a referencia fájlba |
| Színek, betűk | `src/styles/global.css` |
| Űrlap címzettje | `public/kapcsolat.php` |

`KITÖLTENDŐ` és `ELLENŐRIZENDŐ` megjegyzés jelzi, ahol még adat kell.

## Feltöltés

**Most:** main ágra kerül valami → GitHub Pages előnézet: https://lackoannus.github.io/annuslaszlo-web/ (noindex, az űrlap helyett email látszik, mert ott nincs PHP).

**Később (Nethely):**

- Actions → Feltöltés → Run workflow → `teszt`: felteszi a **teszt** aldomainre. A teszt oldal `noindex`, a Google nem indexeli.
- **Élesítés:** Actions → Feltöltés → Run workflow → `eles`. Csak Lacko jóváhagyásával.

Kell hozzá GitHubon (Settings → Secrets and variables → Actions):
`FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`, `TESZT_MAPPA` (pl. `/teszt.annuslaszlo-web.hu/`), `ELES_MAPPA`.

## Munkák képei az élő oldalakról

- Ahol egy munkánál van `link` (src/munkak/*.md), ott a `kep` és `kepMobil` kép az élő oldalról készül.
- Kézzel: `npm run kepek`. A GitHub Pages build ezt minden feltöltés előtt és hetente (hétfő reggel) magától lefuttatja.
- Ha egy oldal nem érhető el, a régi kép marad. A „Részletek az oldalról” képek (`kepek`) kézzel frissülnek.
- Ha egy munkánál nem kell automatikus kép: `elokep: nem`.
