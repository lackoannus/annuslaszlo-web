// Friss képernyőkép MINDEN referenciaképről, a build előtt.
//
// Minden munkánál (src/munkak/*.md) újrafotózza:
//   - a fő képet asztali (`kep`) és mobil (`kepMobil`) nézetben,
//   - és a részletképeket (`kepek` lista), ha van megadva, honnan készüljön:
//       oldal:  az oldal címe (teljes cím, vagy a `link`-hez / a forráshoz képest, pl. /arlista.html)
//       hely:   CSS-választó; az oldal ide görget, ez kerül a kép tetejére (a fejléc alá)
//       kovet:  CSS-választó; előbb az első ilyen linkre lép (pl. az első autó adatlapja)
//
// Honnan fotóz:
//   - `link`: a nyilvános élő vagy tesztoldal;
//   - `forras`: a weboldal GitHub-repója (statikus HTML), a portfólió mappája mellé
//     klónozva (../<forras>). Akkor használjuk, ha nincs `link`, vagy a link nem érhető el.
//     A GitHub Actions a build előtt leklónozza ezeket (pages.yml, feltoltes.yml).
//
// Ha egy kép nem készül el, a régi marad, és a build megy tovább.
// `elokep: nem` esetén a munka képeihez nem nyúlunk.
//
// Futtatás: npm run kepek
import { readFile, readdir, writeFile, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import path from 'node:path';
import { chromium } from 'playwright';
import sharp from 'sharp';

const MUNKAK = 'src/munkak';
const PUBLIC = 'public';

// Az .md fájl fejléce: egyszerű „kulcs: érték” sorok és a `kepek` lista.
function fejlec(szoveg) {
  const resz = szoveg.match(/^---\n([\s\S]*?)\n---/);
  const adat = { kepek: [] };
  if (!resz) return adat;
  const tisztit = (s) => s.trim().replace(/^['"]|['"]$/g, '');
  let listaban = false;
  for (const sor of resz[1].split('\n')) {
    const fo = sor.match(/^([A-Za-z]+):\s*(.*)$/);
    if (fo) {
      listaban = fo[1] === 'kepek';
      if (!listaban && fo[2]) adat[fo[1]] = tisztit(fo[2]);
      continue;
    }
    if (!listaban) continue;
    const elem = sor.match(/^\s*-\s+([A-Za-z]+):\s*(.+)$/);
    const tag = sor.match(/^\s+([A-Za-z]+):\s*(.+)$/);
    if (elem) adat.kepek.push({ [elem[1]]: tisztit(elem[2]) });
    else if (tag && adat.kepek.length) adat.kepek.at(-1)[tag[1]] = tisztit(tag[2]);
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
  s.textContent = '.cmplz-cookiebanner,#cmplz-cookiebanner-container,.cmplz-soft-cookiewall,#CybotCookiebotDialog,.cky-consent-container,#suti-sav,.cookie-banner,.ring-suti-sav{display:none!important}';
  document.head.appendChild(s);
`;

// Kis helyi webszerver a ../<forras> mappához (statikus HTML oldalak).
const TIPUS = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.avif': 'image/avif', '.woff2': 'font/woff2', '.woff': 'font/woff', '.json': 'application/json', '.ico': 'image/x-icon' };
async function helyiSzerver(mappa) {
  const szerver = createServer(async (kerdes, valasz) => {
    try {
      let ut = decodeURIComponent(new URL(kerdes.url, 'http://x').pathname);
      if (ut.endsWith('/')) ut += 'index.html';
      const fajl = path.join(mappa, path.normalize(ut).replace(/^(\.\.[/\\])+/, ''));
      if (!fajl.startsWith(mappa)) throw new Error('tiltott');
      const tartalom = await readFile(fajl);
      valasz.writeHead(200, { 'content-type': TIPUS[path.extname(fajl).toLowerCase()] || 'application/octet-stream' });
      valasz.end(tartalom);
    } catch {
      valasz.writeHead(404);
      valasz.end();
    }
  });
  await new Promise((ok) => szerver.listen(0, '127.0.0.1', ok));
  return { cim: `http://127.0.0.1:${szerver.address().port}/`, szerver };
}

async function fotoz(bongeszo, url, nezet, cel, { hely, kovet } = {}) {
  const oldal = await bongeszo.newPage(nezet);
  try {
    let valasz = await oldal.goto(url, { waitUntil: 'networkidle', timeout: 45000 });
    if (!valasz || valasz.status() >= 400) throw new Error(`HTTP ${valasz?.status()}`);
    if (kovet) {
      const cel2 = await oldal.$eval(kovet, (a) => a.href).catch(() => null);
      if (!cel2) throw new Error(`nincs ilyen link: ${kovet}`);
      valasz = await oldal.goto(cel2, { waitUntil: 'networkidle', timeout: 45000 });
      if (!valasz || valasz.status() >= 400) throw new Error(`HTTP ${valasz?.status()}`);
    }
    await oldal.waitForTimeout(1500); // animációk, betűtípusok
    await oldal.evaluate(RENDRAKAS);
    if (hely) {
      const van = await oldal.evaluate((v) => {
        const el = document.querySelector(v);
        if (!el) return false;
        // Lusta képek és beúszó elemek betöltése: végiggörgetünk az elemig.
        window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 110); // 110 px hely a ragadó fejlécnek
        return true;
      }, hely);
      if (!van) throw new Error(`nincs ilyen elem: ${hely}`);
      await oldal.waitForTimeout(1200);
    }
    await oldal.waitForTimeout(300);
    const png = await oldal.screenshot({ type: 'png' });
    const webp = await sharp(png).resize(nezet.viewport.width, nezet.viewport.height, { fit: 'cover', position: 'top' }).webp({ quality: 82 }).toBuffer();
    if (webp.length < 8000) throw new Error('gyanúsan üres kép');
    await writeFile(path.join(PUBLIC, cel), webp);
  } finally {
    await oldal.close();
  }
}

const ASZTALI = { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1, locale: 'hu-HU' };
const MOBIL = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, locale: 'hu-HU' };

// Feladatok: minden munka minden képe.
const fajlok = (await readdir(MUNKAK)).filter((f) => f.endsWith('.md'));
const munkak = [];
for (const f of fajlok) {
  const a = fejlec(await readFile(path.join(MUNKAK, f), 'utf8'));
  if (a.elokep === 'nem') continue;
  const kepek = [];
  if (a.kep) kepek.push({ cel: a.kep, nezet: ASZTALI, cimke: 'asztali' });
  if (a.kepMobil) kepek.push({ cel: a.kepMobil, nezet: MOBIL, cimke: 'mobil' });
  for (const k of a.kepek) {
    if (k.oldal || k.hely || k.kovet) kepek.push({ cel: k.src, nezet: ASZTALI, cimke: path.basename(k.src), oldal: k.oldal, hely: k.hely, kovet: k.kovet });
    else kepek.push({ cel: k.src, kihagy: 'nincs megadva, honnan készüljön (oldal / hely)' });
  }
  munkak.push({ nev: a.cim || f, link: a.link, forras: a.forras, kepek });
}

// Honnan fotózunk: előbb a link, ha nem megy, a helyi forrás.
const szerverek = [];
async function forrasCim(forras) {
  if (!forras) return null;
  const mappa = path.resolve('..', forras);
  try {
    if (!(await stat(path.join(mappa, 'index.html'))).isFile()) return null;
  } catch {
    return null;
  }
  const sz = await helyiSzerver(mappa);
  szerverek.push(sz.szerver);
  return sz.cim;
}
const teljes = (alap, oldal) => (oldal ? new URL(oldal.replace(/^\//, ''), alap.endsWith('/') ? alap : alap + '/').href : alap);

const bongeszo = await chromium.launch();
let hiba = 0;
let kesz = 0;
for (const m of munkak) {
  const helyi = await forrasCim(m.forras);
  const alapok = [m.link, helyi].filter(Boolean);
  if (alapok.length === 0) {
    console.warn(`! ${m.nev}: nincs link és nincs helyi forrás (../${m.forras || '?'}), a régi képek maradnak.`);
    hiba += m.kepek.length;
    continue;
  }
  for (const k of m.kepek) {
    if (k.kihagy) {
      hiba++;
      console.warn(`! ${m.nev} (${path.basename(k.cel)}): ${k.kihagy}, a régi kép marad.`);
      continue;
    }
    let sikerult = false;
    let uzenet = '';
    for (const alap of alapok) {
      try {
        await fotoz(bongeszo, teljes(alap, k.oldal), k.nezet, k.cel, k);
        sikerult = true;
        console.log(`✓ ${m.nev} (${k.cimke})${alap === helyi ? ' – helyi forrásból' : ''}`);
        break;
      } catch (e) {
        uzenet = e.message;
      }
    }
    if (sikerult) kesz++;
    else {
      hiba++;
      console.warn(`! ${m.nev} (${k.cimke}): nem sikerült (${uzenet}), a régi kép marad.`);
    }
  }
}
await bongeszo.close();
for (const sz of szerverek) sz.close();
console.log(hiba ? `Kész: ${kesz} kép friss, ${hiba} maradt a régi.` : `Kész, mind a ${kesz} kép friss.`);
