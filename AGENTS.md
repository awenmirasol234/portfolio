# AGENTS.md — AI Coding Agent Instructions & Architecture Guide

Welcome to the **Al Duane Mirasol Portfolio** codebase. This file serves as the definitive operational manual, architectural blueprint, and command reference for any AI agent or automated workflow operating in this repository.

---

## 1. Quick-Start & Command Reference

Always use these exact scripts defined in [`package.json`](file:///c:/Users/awen/Projects/portfolio/package.json):

```bash
# Start local development server with Vite HMR (http://localhost:5173)
npm run dev

# Run production build (compiles into dist/)
npm run build

# Preview production build locally with edge cache headers (http://localhost:4173)
npm run preview

# Automatically sync 0.5x WebP thumbnail previews for new or updated certificates
# (Runs headless Chrome/Edge CDP canvas downscaling script in scripts/sync-cert-previews.js)
npm run certs:sync

# Run the node test for certificate preview rules
npm test
```

### Git Commit Convention
Follow standard Conventional Commits with clear imperative summary:
```text
feat(projects): add StockWise case study and modal metrics
fix(nav): correct active section anchor offset on mobile viewports
perf(images): add service worker cache-first strategy for certificates
docs: update AGENTS.md instructions for certificate sync
refactor(ui): extract reusable modal portal container
```

---

## 2. Repository Architecture & Layout

The codebase strictly follows a **modular single-root React 19 architecture** with total content-code separation.

```text
portfolio/
├── AGENTS.md                   # This instructions file
├── vercel.json                 # Vercel Edge caching rules (stale-while-revalidate for assets)
├── vite.config.js              # Vite 6 config, PHT deployment timestamp, chunk splitting
├── public/                     # Static assets served from root URL (/)
│   ├── _headers                # Static hosting headers (Cloudflare Pages / Netlify)
│   ├── sw.js                   # Service Worker for image & asset cache storage
│   ├── favicon.svg             # Site favicon
│   ├── resume.pdf              # Curriculum vitae download
│   ├── icons/                  # 48 technology SVG badges
│   ├── logos/                  # Institutional logos (ctu-logo.svg)
│   └── images/
│       ├── avatar/             # Profile avatar (avatar.webp)
│       ├── engagements/        # Client meeting photos (*.webp)
│       ├── projects/           # Showcase project thumbnails (*.webp)
│       └── certificates/       # High-res certificate images (*.webp)
│           └── previews/       # Auto-generated 0.5x downscaled thumbnails (*.webp)
├── src/
│   ├── main.jsx                # Single React root, ThemeProvider, Service Worker registration
│   ├── App.jsx                 # Top-level page layout, section hierarchy, and splash curtain
│   ├── context/
│   │   └── ThemeContext.jsx    # Reactive theme context ('dark' | 'light') with storage fallback
│   ├── data/                   # PURE ES MODULES — Single source of truth for all content
│   │   ├── bio.js              # Profile, hero copy, socials, resume URL, meeting photos
│   │   ├── projects.js         # Showcase project items, slugs, tags, highlights, metrics
│   │   ├── certifications.js   # Credentials, preview paths, fullImage paths, issuer data
│   │   ├── experience.js       # Chronological career timeline and responsibilities
│   │   ├── skills.js           # 48 categorized technologies across 6 categories
│   │   ├── education.js        # Degrees, institutions, dates, logos
│   │   ├── faqs.js             # Free Systems Session and consulting FAQs
│   │   └── navigation.js       # Pill header anchor links and section IDs
│   ├── hooks/
│   │   ├── useActiveSection.js # ScrollSpy tracking active section based on reading offset
│   │   └── useScrollLock.js    # Reference-counted body scroll lock for overlays/modals
│   ├── lib/
│   │   ├── imageCache.js       # In-memory and browser cache warming helper (preloadImage)
│   │   └── utils.js            # Zero-dependency class combiner (cn)
│   ├── components/
│   │   ├── layout/             # Shell components (Navbar, Footer, SplashScreen, BackgroundGradientASCII)
│   │   ├── sections/           # Semantic page flow content sections (1:1 with navigation anchors)
│   │   │   ├── HeroSection.jsx
│   │   │   ├── ProjectsSection.jsx
│   │   │   ├── AboutSection.jsx
│   │   │   ├── ExperienceSection.jsx
│   │   │   ├── SkillsSection.jsx
│   │   │   ├── CertificationsSection.jsx
│   │   │   └── EducationFaqSection.jsx
│   │   ├── modals/             # Portal-based dialog overlays
│   │   │   ├── ProjectModal.jsx # Modal dialog for project deep dives
│   │   │   └── CertModal.jsx    # Lightbox modal for high-res certificates
│   │   └── ui/                 # Reusable UI primitives
│   │       ├── AnimatedContent.jsx  # GSAP scroll/mount stagger wrapper
│   │       ├── Icons.jsx            # Monochromatic SVG utility icons
│   │       ├── ImageCarousel.jsx    # Accessible touch & keyboard image carousel
│   │       ├── Modal.jsx            # Portal-based dialog container
│   │       ├── SectionHeader.jsx    # Editorial eyebrow + serif heading component
│   │       ├── Timeline.jsx         # Vertical career milestone timeline
│   │       ├── BorderGlow/          # Cursor-reactive proximity rim lighting
│   │       ├── CardSwap/            # Physics-based 3D card deck
│   │       ├── GradientASCII/       # WebGL simplex gradient ASCII canvas
│   │       ├── Marquee/             # Infinite hardware-accelerated logo marquee
│   │       ├── ProfileCard/         # Holographic 3D tilt card
│   │       └── ScrollStack/         # Sticky stacked project cards
│   └── styles/
│       └── main.css            # Tailwind directives, theme resets, scrollbar styling
└── scripts/
    ├── cert-preview-policy.js       # Preview freshness and orphan cleanup rules
    ├── cert-preview-policy.test.js  # Node test for the preview rules
    └── sync-cert-previews.js        # Headless Chrome/Edge CDP canvas downscaling script
```

---

## 3. Strict Operating Invariants (Rules & Guidelines)

When editing or extending code in this repository, **strictly adhere to these principles**:

### Rule 1: Content Separation Protocol
- **DO NOT** hardcode portfolio data (projects, skills, job history, names, social URLs) inside JSX components.
- **DO** place and edit all data inside [`src/data/`](file:///c:/Users/awen/Projects/portfolio/src/data/). UI components must read data via ES module imports.
- Detailed field schemas for every content type are documented in [`docs/ADDING_DATA.md`](file:///c:/Users/awen/Projects/portfolio/docs/ADDING_DATA.md).

### Rule 2: Static Asset Path Convention
- All assets in [`public/`](file:///c:/Users/awen/Projects/portfolio/public/) are served from the web root (`/`).
- **ALWAYS** reference assets using root-relative paths:
  - Correct: `'/images/projects/stockwise-thumbnail.webp'`
  - Correct: `'/icons/typescript.svg'`
  - **INCORRECT**: `'public/images/...'` or `'./public/images/...'`

### Rule 3: Image Performance & Caching Standards
- **Format**: All photos and UI mocks must be **WebP** (`.webp`). All technology badges and logos must be **SVG** (`.svg`).
- **Attributes**:
  - **ALWAYS** specify `decoding="async"` on `<img>` tags to keep raster decompression off the main thread.
  - **DO NOT** use `loading="lazy"` on display images (project thumbnails, certificate previews, avatars, modal previews, logos/badges). Keep them `loading="eager"` so they render instantly with zero scroll/modal pop-in.
- **Service Worker**: Static assets (`/images/`, `/icons/`, `/logos/`, `favicon.svg`) are intercepted by [`public/sw.js`](file:///c:/Users/awen/Projects/portfolio/public/sw.js) using a Stale-While-Revalidate strategy cached under `portfolio-images-v3`.
- **Preloading**: When introducing modals with high-res media (e.g. `CertModal`), call `preloadImage(cert.fullImage)` on card hover/focus via [`src/lib/imageCache.js`](file:///c:/Users/awen/Projects/portfolio/src/lib/imageCache.js) to guarantee 0ms pop-in.

### Rule 4: Monochromatic Editorial Design System
- The UI follows a **Modern Editorial Monochromatic (Paper & Carbon)** design aesthetic:
  - **Paper (Light)**: Canvas `#F8F8F7`, Card `#FFFFFF`, Subtle `#F0F0EE`, Border `#E6E6E4`.
  - **Carbon (Dark)**: Canvas `#0C0C0D`, Card `#141416`, Subtle `#1A1A1D`, Border `#232326`.
- **Dark Mode is Default**: Configured via class `dark` on `<html>`. The theme is reactively managed by [`useTheme()`](file:///c:/Users/awen/Projects/portfolio/src/context/ThemeContext.jsx).
- **DO NOT** introduce saturated rainbow accents, neon gradients, or generic templated UI styles.
- **Typography hierarchy**:
  - Serif headings: `font-serif` (Fraunces)
  - Monospace tags, labels, metrics: `font-mono` (JetBrains Mono)
  - Sans-serif body text: `font-sans` (Instrument Sans)

### Rule 5: Motion & Animation Performance
- Animate **composite-only properties** (`transform`, `opacity`).
- **DO NOT** use `transition-all` on interactive cards or cards undergoing GSAP scroll transforms.
- **DO NOT** attach unthrottled `scroll` or `resize` event listeners. Use discrete `matchMedia` queries or GSAP `ScrollTrigger`.
- Always respect `prefers-reduced-motion` in animations and canvas shaders.

### Rule 6: Code Commenting Standards
- Prefer explaining **why** rather than what the code does. Self-explanatory JSX and hooks do not need comments.
- **DO NOT** pollute source code with external guideline tags (e.g. `(bundle-preload)`, `(server-hoist-static-io)`).
- Use concise JSDoc comments on non-trivial mathematical formulas, physics integration loops, or WebGL pipeline components.

### Rule 7: UI Primitive & Component Conventions
- **Single-File Primitives**: Zero-dependency UI primitives (such as `AnimatedContent.jsx`, `Modal.jsx`, `Icons.jsx`) live as flat files directly under `src/components/ui/`.
- **Multi-File Interactive Widgets**: Interactive components requiring companion CSS stylesheets (e.g. `BorderGlow`, `CardSwap`, `GradientASCII`, `ProfileCard`, `ScrollStack`) reside in a dedicated folder containing `[Component].jsx`, `[Component].css`, and an `index.js` barrel export.
- **Icon Unification**: All utility and domain UI icons are centralized in `src/components/ui/Icons.jsx` as monochromatic inline SVGs matching the Paper & Carbon aesthetic. Static technology badges live in `public/icons/`. Do not introduce external icon package dependencies.

---

## 4. Step-by-Step Task Recipes

### Recipe A: Adding a New Project
1. Convert project screenshot/mock to `.webp` format (recommended: `1200×675` or `800×450`, ~50–120 KB).
2. Save to `public/images/projects/<slug>-thumbnail.webp`.
3. Open [`src/data/projects.js`](file:///c:/Users/awen/Projects/portfolio/src/data/projects.js) and prepend or append the project object:
   ```javascript
   {
     id: 7, // Increment numeric ID
     slug: 'my-new-app',
     status: 'completed', // 'completed' | 'in-development' | 'archived'
     featured: true, // true = prominent card in ScrollStack; false = secondary
     title: 'My New App',
     description: '1-2 concise sentences on problem solved and core capabilities.',
     highlights: [
       'Key technical impact or offline capability',
       'Measurable result, user metric, or delivery milestone'
     ],
     role: 'Full-Stack Developer',
     type: 'mobile', // 'mobile' | 'web' | 'iot' | 'ml' | 'devops'
     technologies: ['Flutter', 'Dart', 'Firebase', 'SQLite'],
     thumbnail: '/images/projects/my-new-app-thumbnail.webp',
     links: {
       github: 'https://github.com/awenmirasol234/my-new-app',
       demo: 'https://my-new-app.vercel.app'
     },
     year: 2026
   }
   ```
4. Verify by running `npm run build`.

---

### Recipe B: Adding a New Certificate & Generating Previews
1. Save the high-resolution certificate image to `public/images/certificates/<slug>.webp` (or `.png` / `.jpg`).
2. Run the automated preview downscaler:
   ```bash
   npm run certs:sync
   ```
   *This automatically generates a 0.5x preview in `public/images/certificates/previews/<slug>.webp` using headless Chrome/Edge CDP.*
3. Open [`src/data/certifications.js`](file:///c:/Users/awen/Projects/portfolio/src/data/certifications.js) and append the credential:
   ```javascript
   {
     id: 8,
     title: 'Certificate Name',
     issuer: 'Issuer Organization',
     issuedYear: 2026,
     thumbnail: '/images/certificates/previews/<slug>.webp',
     fullImage: '/images/certificates/<slug>.webp',
   }
   ```
4. Verify by running `npm run build`.

---

### Recipe C: Adding a New Skill
1. Place the technology SVG icon in `public/icons/<tech-name>.svg`.
2. Open [`src/data/skills.js`](file:///c:/Users/awen/Projects/portfolio/src/data/skills.js) and add the item under the appropriate category (`Languages`, `Frameworks`, `Data & APIs`, `DevOps`, or `Tools`):
   ```javascript
   { name: 'GraphQL', icon: '/icons/graphql.svg' }
   ```
3. Run `npm run build`.

---

## 5. Agent Pre-Flight Verification Checklist

Before finishing any task, completing a prompt, or creating a git commit, execute this verification sequence:

- [ ] **Run Build**: Execute `npm run build` to confirm zero compilation, packaging, or syntax errors.
- [ ] **Verify Asset Paths**: Confirm all static asset paths start with `/images/`, `/icons/`, or `/logos/` (never `public/`).
- [ ] **Image Tags Check**: Ensure every new `<img>` has `decoding="async"`, descriptive `alt`, and `loading="eager"` on display images (never `loading="lazy"`).
- [ ] **Content Separation Check**: Ensure no hardcoded strings or data structures are embedded directly inside JSX.
- [ ] **Code Cleanliness Check**: Ensure no leftover `console.log` statements, temporary debug code, or redundant comments were added.
- [ ] **Conventional Commit**: Format commit messages cleanly following Section 1 conventions.
