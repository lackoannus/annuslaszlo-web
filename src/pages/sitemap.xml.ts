import { munkak } from '../munkak';
import { tipusok } from '../tipusok';

export function GET() {
  const base = new URL(import.meta.env.BASE_URL.replace(/\/?$/, '/'), import.meta.env.SITE).href;
  const utak = ['', 'weboldalak/', 'munkaim/', 'rolam/', 'kapcsolat/', 'ajanlatkeres/', 'karbantartas/', ...tipusok.map((t) => `weboldalak/${t.slug}/`), ...munkak.map((m) => `munkak/${m.slug}/`), 'adatkezeles/', 'impresszum/'];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${utak.map((u) => `  <url><loc>${base}${u}</loc></url>`).join('\n')}
</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
