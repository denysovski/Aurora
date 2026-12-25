import type { APIRoute } from 'astro';
import { getImage } from 'astro:assets';
import { categories, projects } from '../data';
import { abs } from '../seo';

/** Every page, and for projects also the photograph, so image search can find it. */
export const GET: APIRoute = async () => {
  const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const plain = ['', 'about/', 'services/', ...categories.map((c) => `services/${c.id}/`), 'projects/', 'seasons/', 'contact/', 'faq/', 'terms/', 'privacy/'];
  const rows = plain.map((p) => `<url><loc>${abs(p)}</loc></url>`);
  for (const p of projects) {
    const img = await getImage({ src: p.img, width: 1440, format: 'webp', quality: 74 });
    rows.push(`<url><loc>${abs(`projects/${p.slug}/`)}</loc><image:image><image:loc>${esc(abs(img.src))}</image:loc></image:image></url>`);
  }
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${rows.join('\n')}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml' } });
};
