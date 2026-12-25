import type { APIRoute } from 'astro';
import { abs } from '../seo';
export const GET: APIRoute = () => new Response(`User-agent: *\nAllow: /\n\nSitemap: ${abs('sitemap.xml')}\n`);
