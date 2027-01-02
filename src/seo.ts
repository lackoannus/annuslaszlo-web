// Strukturált adat (schema.org) a Google-nek. Csak valós, igazolható adat kerülhet ide.
import { adatok } from './adatok';

const site = () => new URL(import.meta.env.BASE_URL.replace(/\/?$/, '/'), import.meta.env.SITE).href;

export const alapSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': site() + '#vallalkozas',
  name: `${adatok.nev} – weboldalkészítés`,
  url: site(),
  logo: site() + 'apple-touch-icon.png',
  email: adatok.email,
  ...(adatok.telefon ? { telephone: adatok.telefonLink } : {}),
  address: { '@type': 'PostalAddress', addressLocality: adatok.varos, addressCountry: 'HU' },
  founder: { '@type': 'Person', name: adatok.nev },
  areaServed: [{ '@type': 'City', name: adatok.varos }, { '@type': 'AdministrativeArea', name: 'Jász-Nagykun-Szolnok vármegye' }, { '@type': 'Country', name: 'Magyarország' }],
  knowsLanguage: 'hu',
  serviceType: ['Weboldalkészítés', 'Webshop készítés', 'Katalógus oldal készítés', 'Időpontfoglaló oldal készítés'],
});

export const gyikSchema = (lista: { k: string; v: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: lista.map((g) => ({ '@type': 'Question', name: g.k, acceptedAnswer: { '@type': 'Answer', text: g.v } })),
});

export const morzsaSchema = (elemek: { nev: string; url: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: elemek.map((e, i) => ({ '@type': 'ListItem', position: i + 1, name: e.nev, item: new URL(e.url, site()).href })),
});

export const szolgaltatasSchema = (nev: string, leiras: string, ar: string) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: nev,
  description: leiras,
  provider: { '@id': site() + '#vallalkozas' },
  areaServed: { '@type': 'Country', name: 'Magyarország' },
  offers: { '@type': 'Offer', priceCurrency: 'HUF', price: ar.replace(/\D/g, ''), description: ar },
});
