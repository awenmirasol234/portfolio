# AGENTS.md — Portfolio Repository Guide

This file describes the current Al Duane Mirasol portfolio repository. Keep it aligned with the implementation.

## Commands

Use the scripts in `package.json`:

```bash
npm run dev        # Vite development server at http://localhost:5173
npm run build      # Production build in dist/
npm run preview    # Preview the production build at http://localhost:4173
npm test           # Node tests
npm run certs:sync # Generate certificate previews
```

`npm test` runs:

- `scripts/cert-preview-policy.test.js`
- `scripts/scroll-stack-math.test.js`

The certificate sync script uses an installed Chrome or Edge browser through CDP. It uses Node built-ins and local modules rather than an image-processing npm package.

## Current Architecture

This is a single-page React 19 application built with Vite 6 and Tailwind CSS. It is a static frontend with no backend, API client, router, or server-side application.

```text
portfolio/
├── AGENTS.md
├── README.md
├── docs/
│   └── ADDING_DATA.md
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
├── vercel.json
├── vite.config.js
├── public/
│   ├── _headers
│   ├── favicon.svg
│   ├── resume.pdf
│   ├── sw.js
│   ├── icons/
│   ├── logos/
│   └── images/
│       ├── avatar/
│       ├── engagements/
│       ├── projects/
│       └── certificates/
│           └── previews/
├── scripts/
│   ├── cert-preview-policy.js
│   ├── cert-preview-policy.test.js
│   ├── scroll-stack-math.test.js
│   └── sync-cert-previews.js
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── context/
    ├── data/
    ├── hooks/
    ├── lib/
    ├── components/
    │   ├── layout/
    │   ├── modals/
    │   ├── sections/
    │   └── ui/
    └── styles/
```

`src/App.jsx` renders the sections in this order:

1. Hero
2. Projects
3. About
4. Experience
5. Skills
6. Business benefits
7. Certifications
8. Education and FAQs
9. Footer contact area

`src/main.jsx` mounts the React root, applies `ThemeProvider`, enables `StrictMode`, and registers `/sw.js` in production.

## Dependencies

Runtime dependencies:

- `react`
- `react-dom`

Build dependencies:

- `vite`
- `@vitejs/plugin-react`
- `tailwindcss`
- `autoprefixer`

The application does not use a third-party animation, carousel, icon, router, HTTP, or state-management package. UI icons are inline SVG components in `src/components/ui/Icons.jsx`. Motion and interaction code uses React, browser APIs, and CSS.

## Content Rules

Portfolio content belongs in `src/data/`:

- `bio.js`
- `businessBenefits.js`
- `certifications.js`
- `education.js`
- `experience.js`
- `faqs.js`
- `navigation.js`
- `projects.js`
- `skills.js`

Do not hardcode portfolio content in JSX. See [`docs/ADDING_DATA.md`](docs/ADDING_DATA.md) for current schemas and workflows.

## Asset Rules

Files in `public/` are served from the site root. Use root-relative URLs:

```text
/images/projects/example.webp
/images/certificates/previews/example.webp
/icons/typescript.svg
/logos/institution.svg
/resume.pdf
```

Never use `public/...` in a browser URL.

Use WebP for photos, project images, and certificate images where possible. Use SVG for technology icons and logos. New image elements should include:

- descriptive `alt` text, or an empty `alt` for decorative images;
- `decoding="async"`;
- loading behavior chosen for the image's actual role.

The current code uses eager loading for important display images and lazy loading in some below-the-fold collections. Match the surrounding component rather than changing loading behavior incidentally.

The production service worker in `public/sw.js` uses cache-first handling for same-origin `/images/`, `/icons/`, `/logos/`, and `favicon.svg` requests. Its current cache name is `portfolio-images-v3`.

When adding a modal with a high-resolution image, use `preloadImage()` from `src/lib/imageCache.js` on the existing hover or focus path when appropriate.

## Design and Motion Rules

The visual system is Paper and Carbon:

- Light canvas: `#F8F8F7`
- Light card: `#FFFFFF`
- Light subtle surface: `#F0F0EE`
- Light border: `#E6E6E4`
- Dark canvas: `#0C0C0D`
- Dark card: `#141416`
- Dark subtle surface: `#1A1A1D`
- Dark border: `#232326`

Typography uses the bundled Fraunces, Instrument Sans, and JetBrains Mono fonts through Tailwind font families.

Prefer:

- `transform` and `opacity` for animated properties;
- CSS transitions and keyframes for simple motion;
- existing observers and animation utilities;
- passive or RAF-coalesced event handling for scroll and pointer work;
- `prefers-reduced-motion` support.

Do not add `transition-all` to scroll-transformed or interactive cards. Do not add unthrottled scroll or resize handlers. Do not add external icon or animation libraries for functionality already covered by the existing components.

## Component Conventions

Simple UI primitives are flat files in `src/components/ui/`, including:

- `AnimatedContent.jsx`
- `Icons.jsx`
- `ImageCarousel.jsx`
- `Modal.jsx`
- `SectionHeader.jsx`

Interactive widgets with companion styles are folders containing the component, CSS, and barrel export:

- `BorderGlow/`
- `CardSwap/`
- `Marquee/`
- `ProfileCard/`
- `ScrollStack/`

Use existing `Modal`, `Icons`, `AnimatedContent`, `useScrollLock`, and image-cache utilities before creating replacements.

## Adding Data

Follow [`docs/ADDING_DATA.md`](docs/ADDING_DATA.md) for project, experience, certification, skill, education, FAQ, benefit, bio, and navigation updates.

For certificates:

1. Add the full image to `public/images/certificates/`.
2. Run `npm run certs:sync`.
3. Add the generated preview and full-image paths to `src/data/certifications.js`.

For a new page section:

1. Add its ID and nav item in `src/data/navigation.js`.
2. Create the component in `src/components/sections/`.
3. Mount it in `src/App.jsx`.
4. Match the existing section scroll-offset classes.

## External Runtime Script

`index.html` loads the Plerdy click-tracking script after page load and browser idle time. Treat changes to it as a privacy, CSP, and performance decision. It is not an npm dependency.

## Verification

Before finishing a change:

- [ ] Run `npm test`.
- [ ] Run `npm run build`.
- [ ] Check asset paths are root-relative.
- [ ] Check new image attributes and loading behavior.
- [ ] Keep portfolio content in `src/data/`.
- [ ] Check for accidental debug output.
- [ ] Review `git diff --check`.

Use focused Conventional Commit messages when committing, for example:

```text
docs: align repository guide with current structure
feat(projects): add project data
fix(nav): correct mobile section offset
```
