import { link } from './links';
const site = import.meta.env.SITE;
export const abs = (path = '') => new URL(path.startsWith('/') ? path : link(path), site).href;
export const NAME = 'AURORA';
const org = { '@id': `${abs()}#studio` };

/** Who publishes the site. Address and phone stay out until they are real. */
export const studio = {
  '@type': 'Organization', ...org, name: NAME, alternateName: 'AURORA photography studio', url: abs(), logo: abs('icon-512.png'),
  description: 'Photography studio for landscape, wildlife, architectural, travel and portrait photography.',
  knowsAbout: ['Landscape photography', 'Wildlife photography', 'Architectural photography', 'Travel photography', 'Portrait photography'],
};
export const website = { '@type': 'WebSite', '@id': `${abs()}#website`, name: NAME, url: abs(), inLanguage: 'en', publisher: org };

export const breadcrumbs = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: 'Home', path: '' }, ...items].map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.path) })),
});
export const service = (name: string, description: string, path: string) => ({ '@type': 'Service', name, serviceType: name, description, url: abs(path), provider: org });
export const faqPage = (list: { q: string; a: string }[]) => ({ '@type': 'FAQPage', mainEntity: list.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });
export const itemList = (items: { name: string; path: string }[]) => ({ '@type': 'ItemList', itemListElement: items.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, url: abs(c.path) })) });
