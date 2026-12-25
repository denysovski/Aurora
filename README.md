# AURORA · photography studio

A 1:1 build of the AURORA photography landing page designed in Figma: hero with three stories and a progress
bar, about, expertise (category tabs and a photo slider), portfolio cards that open wide, an interactive awards
list and a contact footer. Responsive from 1920 px down to Galaxy Fold cover screens (280 px).

**Live:** https://denysovski.github.io/Aurora/

## Stack

- [Astro](https://astro.build) 7, static output, zero client framework
- Plain CSS with tokens measured from the design (`src/styles/global.css`)
- TypeScript modules for interaction (`src/scripts/site.ts`) and motion (`src/scripts/motion.ts`)
- GSAP (ScrollTrigger, SplitText) with Lenis smooth scrolling; both off for reduced motion
- Manrope Variable, self-hosted through Fontsource
- Images optimised at build time to responsive AVIF and WebP (`astro:assets`)
- Pages change without a reload (Astro `ClientRouter`); a clicked photo grows into the next page
- Deployed with GitHub Actions to GitHub Pages

## Develop

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

## Structure

| Path | What |
| --- | --- |
| `src/data.ts` | all copy, categories, works and awards |
| `src/components/` | home sections, Header, Menu, Loader, PageHero, ProjectCard, Contact (footer) |
| `src/scripts/site.ts` | hero stories, menu, tabs and slider, cards, awards, own scrollbar, reveals |
| `src/pages/` | home, about, services (5), projects (25), awards, contact, faq, terms, privacy, 404 |

## SEO

Titles, descriptions, canonical and social images per page (`src/layouts`), structured data (`src/seo.ts`), and generated
`sitemap.xml` (with photos), `robots.txt`, `llms.txt` and `site.webmanifest` (`src/pages/*.ts`).

## Photos

The house in the dunes (`src/assets/photos/dune-house-*`, `icelandic-horses-*`) is the owner's own AI-generated series.
The other photographs are illustrative, from [Unsplash](https://unsplash.com) under the Unsplash License.
