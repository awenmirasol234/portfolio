# SEO Implementation

Production domain: `https://alduanemirasol.vercel.app` (canonical, Open Graph, and structured data all use this origin).

## What was already in place

- Title, meta description, canonical, Open Graph/Twitter basics, and `Person` + `WebSite` JSON-LD in `index.html`
- `public/robots.txt` allows all crawlers and references the sitemap
- Google verification file `public/google65706aba7392d520.html`
- Semantic one-`h1` hierarchy, WebP images, lazy loading, `prefers-reduced-motion` support

## Problems fixed

1. **No project URLs.** Projects existed only as homepage modal buttons, so project content was not crawlable or indexable per project.
2. **JavaScript-only homepage.** The served HTML contained an empty root div. Added a `<noscript>` fallback with name, sections, project links, and contact details. React replaces it on mount.
3. **Weak targeting.** Title/description now target "Software Developer in Cebu, Philippines" and mention web/mobile apps, Linux server setups, and database-backed tools — all already evidenced in the experience/skills/projects data.
4. **Thin structured data.** Homepage JSON-LD now includes `ProfilePage` (`mainEntity` → `Person`), enriched `Person` (`email`, `knowsAbout`), plus generated `FAQPage` and project `ItemList`. Each project page gets only its own `WebPage` + `CreativeWork` + `BreadcrumbList` (homepage-only JSON-LD is not copied).
5. **Small metadata/link gaps.** Added `og:locale`, OG image type/width/height (avatar is 720×669), `twitter:site`, `theme-color`, descriptive project image alt text, real `/projects/<slug>/` links on project cards (modal behavior unchanged), a visually-hidden name/role inside the hero `h1`, and fixed the footer back-to-top link (`href="#"` → `href="#top"`).
6. **Font loading.** Fonts moved from `src/assets/fonts/` to `public/fonts/` so the two critical faces (Fraunces, Instrument Sans) can be preloaded from `index.html`. All `@font-face` URLs updated; the old directory was removed.
7. **Sitemap.** Previously homepage-only with no `lastmod`. Now generated at build time: homepage + 6 project URLs, absolute HTTPS, no `lastmod` (avoids false "changed today" signals on every deploy). Written only to `dist/sitemap.xml` so builds do not modify tracked files.

## How project pages work

- `npm run build` runs `vite build && node scripts/generate-project-pages.js`.
- The script reads the built `dist/index.html`, then writes one `dist/projects/<slug>/index.html` per project in `src/data/projects.js` with per-project title, description, canonical, OG/Twitter tags, JSON-LD, and static fallback content inside `#app` (React replaces it on mount; `src/components/sections/ProjectPage.jsx` renders the same content from the same data).
- It injects homepage `FAQPage`/`ItemList` JSON-LD into the homepage copy only, regenerates the `<noscript>` project list from `src/data/projects.js`, and writes `dist/sitemap.xml`.
- The script fails the build if any project image path in the data does not exist under `public/`.
- `src/App.jsx` shows `ProjectPage` when the path matches `/projects/<slug>/`. Unknown slugs show a "not found" view with project links. Note: local `vite preview` answers unknown paths with the SPA fallback (HTTP 200 + `index.html`); known project slugs are served as real static files by the generated `dist/projects/<slug>/index.html`. No linked or sitemap-listed URL depends on the fallback.
- Navbar section links and the logo navigate back to `/#<section>` when already on a project page.

### Adding a project

1. Add the project object (with a unique `slug` and image files under `public/images/projects/`) to `src/data/projects.js`.
2. Run `npm run build`. The project page, its sitemap entry, the homepage project `ItemList`, and the `<noscript>` project list are generated automatically. No manual edits needed.

## Validation performed

- `npm test` — existing cert-preview and scroll-stack tests pass.
- `npm run build` — succeeds; generation script writes 6 project pages.
- Generated-output checks: every JSON-LD block parses; each project page has matching title/canonical/OG URL and only its own `WebPage` + `CreativeWork` + `BreadcrumbList` (no homepage `FAQPage`); meta descriptions ≤ 160 chars; sitemap has 7 HTTPS URLs; `public/` is not modified by the build; all internal `/projects/<slug>/` links resolve to generated files.
- Local preview (`npm run preview`, port 4174): `/`, all spot-checked project pages, `/robots.txt`, `/sitemap.xml`, both preloaded fonts, `/resume.pdf`, and the avatar image return 200; the served project HTML contains the per-project `<title>` and static `<h1>` without JavaScript execution. Unknown slug returns the SPA fallback (200) under `vite preview`, as noted above.

Not verified here: browser rendering, mobile layout, and Core Web Vitals lab/field data. No indexing or ranking outcome is claimed.

## Manual Google Search Console steps

1. Go to [Google Search Console](https://search.google.com/search-console) → Add property → URL prefix → `https://alduanemirasol.vercel.app`.
2. Verify ownership. The existing HTML-file token (`public/google65706aba7392d520.html`) is already deployed, so choose the HTML file method and confirm the file content matches what Search Console gives you. Do not add a meta-token tag or replace the file unless Search Console issues a different token. (A Domain property instead requires a DNS TXT record at the registrar.)
3. In Search Console left menu: Sitemaps → enter `sitemap.xml` → Submit. Expect 7 discovered URLs.
4. URL Inspection: inspect `https://alduanemirasol.vercel.app/` and one project URL (e.g. `/projects/empower/`). Confirm "Page is indexable", canonical matches the page itself, then click **Request indexing** for the homepage and the featured projects.
5. Run the [Rich Results Test](https://search.google.com/test/rich-results) on the homepage and one project page to confirm FAQ/creative-work detection.
6. Run [PageSpeed Insights](https://pagespeed.web.dev/) on the homepage and one project page; watch LCP and CLS after the font preload change.
7. Monitor weekly in Search Console: Pages → Indexed / Not indexed reasons, Performance → queries for "Al Duane Mirasol" and Cebu/Philippines developer terms.

## Known remaining items

- Homepage HTML is still client-rendered (`<div id="app">`); the `<noscript>` fallback mitigates non-rendering crawlers but full SSR/prerendering was intentionally not introduced.
- `/images/*` is served with `no-cache, must-revalidate` (existing policy in both `vercel.json` and `public/_headers`); this favors fresh assets over repeat-visit caching.
- `public/_headers` duplicates `vercel.json` headers and is ignored on Vercel; safe cleanup candidate.
- Plerdy tracking script in `index.html` now loads only on the production host (`alduanemirasol.vercel.app`); no consent gate is implemented yet.
