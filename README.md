# Nawapat Tech

Personal website and knowledge network of **Dr. Nawapat Thamchob** (ดร. นวภัทร์ ธรรมชอบ), Enterprise Architect and AI Strategist. Live at [nawapat.tech](https://nawapat.tech).

The site presents a point of view ("stop building rigid tracks, start building living ecosystems") and a connected set of articles across four areas:

| Section | Path | Articles |
|---|---|---|
| Enterprise Architecture | `/enterprise-architecture/<slug>` | 6 |
| AI | `/ai/<slug>` | 8 |
| Digital Transformation | `/digital-transformation/<slug>` | 8 |
| Frameworks | `/frameworks/<slug>` | 5 |

Articles link to each other in a reading order (previous / next) and to related articles, which the home page shows as an interactive knowledge network.

## Languages

Every page exists in English and Thai, each at its own URL so search engines index both:

- English: `/`, `/architect`, `/ai/agentic-ai`
- Thai: `/th`, `/th/architect`, `/th/ai/agentic-ai`

Each page sets its own title, description, canonical URL, `hreflang` alternates and Open Graph locale (`lib/seo.ts`). The TH / EN switch in the navbar moves to the same page in the other language.

## Stack

- [Next.js 15](https://nextjs.org) App Router, exported as a static site (`output: 'export'`)
- React 19, TypeScript
- Tailwind CSS 4
- [Motion](https://motion.dev) for animation, [Lucide](https://lucide.dev) for icons

## Getting started

Requires Node.js 20 or later.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/ and a copy in dist/
```

`npm run build` runs `next build`, then `scripts/postbuild.mjs`, which sets `<html lang="th">` on the Thai pages, then copies `out/` to `dist/`.

## Project structure

```
app/
  layout.tsx                      Root layout: navbar, footer, language provider
  page.tsx, architect/            English pages
  th/                             Thai pages (same components, Thai metadata)
  <category>/[slug]/page.tsx      Article pages, one route per category
  sitemap.ts                      sitemap.xml with both languages
components/
  HomePage.tsx, ArchitectPage.tsx Page bodies shared by both languages
  ArticleView.tsx                 Article layout, prev / next, related articles
  KnowledgeExplorer.tsx           Interactive article network on the home page
i18n/
  dictionaries.ts                 UI strings in English and Thai
  locale.ts                       URL helpers: language from path, /th prefixing
  LanguageContext.tsx             Current language and the language switch
lib/
  articles.ts                     All article content (EN + TH) and JSON-LD schema
  seo.ts                          Page metadata for both languages
public/
  Em11.jpg                        Portrait used on the home and architect pages
  robots.txt
scripts/
  postbuild.mjs                   Post-build fix for Thai html lang
```

## Adding an article

Add an entry to `articles` in `lib/articles.ts` with `slug`, `category`, both titles, excerpts and sections (`sectionsEn`, `sectionsTh`), and the previous / next / related slugs. The page, its Thai version and its sitemap entries are generated from that entry.
