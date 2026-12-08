// Friss képernyőkép az élő oldalakról, a build előtt.
//
// Minden munkánál (src/munkak/*.md), ahol van `link`, lefotózza az élő oldalt
// asztali és mobil nézetben, és felülírja a `kep` és `kepMobil` képet.
// Ha egy oldal nem érhető el vagy hibát ad, a régi kép marad, és a build megy tovább.
//
// Futtatás: npm run kepek
import { readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';
import sharp from 'sharp';

const MUNKAK = 'src/munkak';
const PUBLIC = 'public';

// Az .md fájl fejlécéből csak az egyszerű „kulcs: érték” sorokat olvassuk ki.
function fejlec(szoveg) {
  const resz = szoveg.match(/^---\n([\s\S]*?)\n---/);
  const adat = {};
  if (!resz) return adat;
  for (const sor of resz[1].split('\n')) {
    const m = sor.match(/^([A-Za-z]+):\s*(.+)$/);
    if (m) adat[m[1]] = m[2].trim().replace(/^['"]|['"]$/g, '');
  }
  return adat;
}

// Süti sávok és felugró ablakok elrejtése, hogy a kép az oldalt mutassa.
const RENDRAKAS = `
  for (const el of document.querySelectorAll('body *')) {
    const st = getComputedStyle(el);
    if ((st.position === 'fixed' || st.position === 'sticky') && /süti|sütik|cookie|adatvédelm/i.test(el.textContent || '')) {
      el.style.setProperty('display', 'none', 'important');
    }
  }
  const s = document.createElement('style');
  s.textContent = '.cmplz-cookiebanner,#cmplz-cookiebanner-container,.cmplz-soft-cookiewall,#CybotCookiebotDialog,.cky-consent-container{display:none!important}';
  document.head.appendChild(s);
`;

async function fotoz(bongeszo, url, nezet, cel) {
  const oldal = await bongeszo.newPage(nezet);
  try {
    const valasz = await oldal.goto(url, { waitUntil: 'networkidle', timeout: 45000 });
    if (!valasz || valasz.status() >= 400) throw new Error(`HTTP ${valasz?.status()}`);
    await oldal.waitForTimeout(1500); // animációk, betűtípusok
    await oldal.evaluate(RENDRAKAS);
    await oldal.waitForTimeout(300);
    const png = await oldal.screenshot({ type: 'png' });
    const webp = await sharp(png).resize(nezet.viewport.width, nezet.viewport.height, { fit: 'cover', position: 'top' }).webp({ quality: 82 }).toBuffer();
    if (webp.length < 8000) throw new Error('gyanúsan üres kép');
    await writeFile(path.join(PUBLIC, cel), webp);
    return true;
  } finally {
    await oldal.close();
  }
}

const ASZTALI = { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1, locale: 'hu-HU' };
const MOBIL = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, locale: 'hu-HU' };

const fajlok = (await readdir(MUNKAK)).filter((f) => f.endsWith('.md'));
const munkak = [];
for (const f of fajlok) {
  const a = fejlec(await readFile(path.join(MUNKAK, f), 'utf8'));
  if (a.link && a.elokep !== 'nem') munkak.push({ nev: a.cim || f, url: a.link, kep: a.kep, kepMobil: a.kepMobil });
}

if (munkak.length === 0) {
  console.log('Nincs élő oldal, nincs mit fotózni.');
  process.exit(0);
}

const bongeszo = await chromium.launch();
let hiba = 0;
for (const m of munkak) {
  for (const [nezet, cel, cimke] of [[ASZTALI, m.kep, 'asztali'], [MOBIL, m.kepMobil, 'mobil']]) {
    if (!cel) continue;
    try {
      await fotoz(bongeszo, m.url, nezet, cel);
      console.log(`✓ ${m.nev} (${cimke})`);
    } catch (e) {
      hiba++;
      console.warn(`! ${m.nev} (${cimke}): nem sikerült (${e.message}), a régi kép marad.`);
    }
  }
}
await bongeszo.close();
console.log(hiba ? `Kész, ${hiba} kép maradt a régi.` : 'Kész, minden kép friss.');
