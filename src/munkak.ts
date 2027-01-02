// Referenciák betöltése. Új munka = új .md fájl a src/munkak mappában.
import type { MarkdownInstance } from 'astro';

export interface MunkaAdat {
  cim: string;
  iparag: string;
  varos?: string;
  allapot: 'elo' | 'elott' | 'fejlesztes' | 'demo';
  link?: string; // nyilvános élő vagy tesztoldal: link a munkánál, és erről készül a friss képernyőkép
  elokep?: 'nem'; // ha 'nem', a képet nem frissítjük automatikusan az élő oldalról
  technika: string[];
  rovid: string;
  sorrend: number;
  kep?: string;
  kepMobil?: string;
  // Részletképek. oldal / hely / kovet: honnan készül a friss kép (scripts/elo-kepek.mjs).
  kepek?: { src: string; felirat: string; oldal?: string; hely?: string; kovet?: string }[];
  forras?: string; // a weboldal GitHub-repója (statikus HTML): innen fotózunk, ha nincs vagy nem érhető el a link
  tipus: string; // a src/tipusok.ts slugja
}

export type Munka = MarkdownInstance<MunkaAdat> & { slug: string };

const fajlok = import.meta.glob<MarkdownInstance<MunkaAdat>>('./munkak/*.md', { eager: true });

export const munkak: Munka[] = Object.entries(fajlok)
  .map(([utvonal, m]) => ({ ...m, slug: utvonal.split('/').pop()!.replace(/\.md$/, '') }))
  .sort((a, b) => a.frontmatter.sorrend - b.frontmatter.sorrend);

// A link felirata: élő oldalnál élő oldal, bevezetés előttinél tesztoldal.
export const elonezetSzoveg = (allapot: MunkaAdat['allapot']) =>
  allapot === 'elo' ? 'Megnézem élőben' : allapot === 'demo' ? 'Kipróbálom' : 'Megnézem a tesztoldalon';

export const allapotSzoveg = { elo: 'Élő', elott: 'Bevezetés előtt', fejlesztes: 'Fejlesztés alatt', demo: 'Bemutató oldal' } as const;

export const munkakTipus = (tipus: string) => munkak.filter((m) => m.frontmatter.tipus === tipus);
