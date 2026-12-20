# SEO

Production domain: `https://alduanemirasol.vercel.app` (canonical, Open Graph, and structured data use this origin).

## Current state

- `index.html` holds the title, meta description, canonical, Open Graph/Twitter tags, and `Person` + `WebSite` + `ProfilePage` JSON-LD.
- `public/robots.txt` allows all crawlers. No sitemap is generated.
- The `<noscript>` fallback in `index.html` gives crawlers that do not run JavaScript a name, section links, project links, and contact details. React replaces it on mount.
- Project pages at `/projects/<slug>/` are client-rendered by `src/App.jsx` from `src/data/projects.js`. `vercel.json` rewrites those paths to `index.html`.
- `public/google65706aba7392d520.html` is the Google Search Console verification file.

## Not present

- No per-project static HTML.
- No `sitemap.xml`.
- No build-time SEO generation. `npm run build` is plain `vite build`.

Project pages therefore depend on JavaScript. Crawlers that do not render JavaScript only see the homepage fallback.

### Adding a project

1. Add the project object (with a unique `slug` and image files under `public/images/projects/`) to `src/data/projects.js`.
2. Run `npm run build`.

Nothing is prerendered. Keep the object data complete, since the client renders the page from it.

## Manual Google Search Console steps

1. Go to [Google Search Console](https://search.google.com/search-console) and add the URL-prefix property `https://alduanemirasol.vercel.app`.
2. Verify ownership with the existing HTML-file token (`public/google65706aba7392d520.html`). Do not replace it unless Search Console issues a different token.
3. URL Inspection: inspect `https://alduanemirasol.vercel.app/` and one project URL (e.g. `/projects/empower/`). Confirm the canonical matches the page, then request indexing.
4. Run the [Rich Results Test](https://search.google.com/test/rich-results) on the homepage to check the `Person`/`WebSite`/`ProfilePage` data.
5. Run [PageSpeed Insights](https://pagespeed.web.dev/) on the homepage.
6. Monitor weekly in Search Console: Pages, then Performance for "Al Duane Mirasol" and Cebu/Philippines developer terms.

## Known limits

- The homepage HTML is client-rendered (`<div id="app">`); the `<noscript>` fallback mitigates non-rendering crawlers. Full SSR/prerendering is not implemented.
- Without a sitemap or static project pages, discovery of individual project URLs is slower.
