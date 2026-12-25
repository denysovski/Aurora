import type { APIRoute } from 'astro';
import { link } from '../links';
export const GET: APIRoute = () => new Response(JSON.stringify({
  name: 'AURORA photography studio', short_name: 'AURORA', start_url: link(), scope: link(), display: 'browser', background_color: '#1b1a1f', theme_color: '#1b1a1f',
  icons: [{ src: link('icon-512.png'), sizes: '512x512', type: 'image/png' }, { src: link('icon-180.png'), sizes: '180x180', type: 'image/png' }],
}));
