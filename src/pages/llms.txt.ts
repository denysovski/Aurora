import type { APIRoute } from 'astro';
import { categories, projects, services, catName } from '../data';
import { abs, studio } from '../seo';
export const GET: APIRoute = () => new Response(`# AURORA

> ${studio.description}

## Services
${categories.map((c) => `- [${c.service}](${abs(`services/${c.id}/`)}): ${services[c.id].lead}`).join('\n')}

## Projects
${projects.map((p) => `- [${p.title}](${abs(`projects/${p.slug}/`)}): ${catName(p.cat)}, ${p.place}`).join('\n')}

## Company
- [About](${abs('about/')})
- [Questions about remote living](${abs('faq/')})
- [Contact](${abs('contact/')})
- [Terms](${abs('terms/')})
`);
