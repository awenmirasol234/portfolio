# Agent Instructions

Use this guide as the tactical source of truth for the portfolio repository.

## Priority 0: Lazy Senior Dev

Be efficient, not careless. The best code is the code never written.

Before writing code:

1. Understand the task and trace the affected flow end to end.
2. Decide whether the feature or change needs to exist at all. Skip it when it is not needed.
3. Reuse an existing helper, utility, component, dependency, or project pattern.
4. Prefer the standard library or a native browser/HTML/CSS feature.
5. Use an already-installed dependency when it is the simplest correct option.
6. Write the smallest clear implementation that works.

Ask: “Would a senior engineer call this overcomplicated?” If yes, simplify it.

Rules:

- Do not add unrequested abstractions, options, scaffolding, or flexibility.
- Do not add avoidable dependencies.
- Prefer deletion over addition.
- Prefer boring, explicit code over clever code.
- Touch the fewest files possible.
- Choose the shortest working diff after understanding the problem.
- When equally simple standard approaches exist, choose the edge-case-correct one.
- For a complex request, ship the smallest useful version and state what was skipped. If the user asks for the full version, implement it.

For bug fixes:

1. Treat the report as a symptom, not the root cause.
2. Before editing a shared function, find every caller.
3. Fix the shared path once when all callers use it.
4. Add one guard at the common boundary instead of repeated caller-specific patches.

Do not use laziness to excuse missing validation, error handling, security, accessibility, data-loss protection, or real edge-case handling. Do not skip understanding the code. Non-trivial logic must leave behind one runnable test or self-check; trivial changes do not need a new test.

## 1. Start Here

Before editing:

1. Read the affected source files, callers, tests, data files, exports, and configuration.
2. Check `git status --short`.
3. Identify the smallest complete change.
4. Preserve unrelated user changes.
5. Ask for clarification when behavior or scope is ambiguous.

Do not modify files outside the requested scope. Do not reset, discard, or overwrite work you did not create.

## 2. Commands

Run the existing scripts from `package.json`:

```bash
npm run dev        # Vite server at http://localhost:5173
npm run build      # Production build in dist/
npm run preview    # Production preview at http://localhost:4173
npm test           # Node tests
npm run certs:sync # Generate certificate previews
```

Run `npm test` for logic changes and `npm run build` for source, styling, asset, or configuration changes.

The test command runs:

- `scripts/cert-preview-policy.test.js`
- `scripts/scroll-stack-math.test.js`

The certificate sync script uses an installed Chrome or Edge browser through CDP. It uses Node built-ins and local modules; do not add an image-processing dependency for it.

## 3. Architecture Boundaries

This is a static, single-page React 19 application built with Vite 6 and Tailwind CSS.

- `src/main.jsx`: React root, `StrictMode`, `ThemeProvider`, and production service-worker registration.
- `src/App.jsx`: page composition and section order.
- `src/data/`: all portfolio content.
- `src/context/`: shared React context.
- `src/hooks/`: reusable presentation hooks.
- `src/lib/`: small shared utilities.
- `src/components/layout/`: navbar and footer.
- `src/components/sections/`: page-flow sections.
- `src/components/modals/`: project and certificate dialogs.
- `src/components/ui/`: reusable primitives and interactive widgets.
- `src/styles/`: global Tailwind and CSS rules.
- `scripts/`: certificate tooling and focused Node tests.
- `public/`: static files served from the site root.

The page currently renders:

1. Hero
2. Projects
3. About
4. Experience
5. Skills
6. Business benefits
7. Certifications
8. Education and FAQs
9. Footer contact area

Keep dependencies directed toward the presentation layer. Do not add backend, router, API, state-management, icon, or animation abstractions for this static page unless the task requires them.

## 4. Content Rules

Put portfolio content in the matching module under `src/data/`:

- `bio.js`
- `businessBenefits.js`
- `certifications.js`
- `education.js`
- `experience.js`
- `faqs.js`
- `navigation.js`
- `projects.js`
- `skills.js`

Do not hardcode project data, personal details, links, skills, history, or FAQ content in JSX.

Use [`docs/ADDING_DATA.md`](docs/ADDING_DATA.md) for current data shapes.

## 5. Asset Rules

`public/` files are served from `/`. Use root-relative URLs:

```text
/images/projects/example.webp
/images/certificates/previews/example.webp
/icons/typescript.svg
/logos/institution.svg
/resume.pdf
```

Never use `public/...` in a browser URL.

Use:

- WebP for photos, project images, and certificate images.
- SVG for technology icons and logos.
- Descriptive `alt` text, or `alt=""` for decorative images.
- `decoding="async"` on every new `<img>`.
- Loading behavior appropriate to the image's role and surrounding component.

Project images use `no-cache, must-revalidate` headers so updated portfolio assets are available without manual cache clearing. Icons and logos retain normal browser caching.

For high-resolution modal images, reuse `preloadImage()` from `src/lib/imageCache.js` on the existing hover or focus path when useful.

## 6. UI and Motion Rules

Reuse existing primitives before creating new ones:

- `AnimatedContent`
- `Icons`
- `ImageCarousel`
- `Modal`
- `SectionHeader`
- `useScrollLock`
- `preloadImage`

Interactive widgets with their own styles live in these folders:

- `BorderGlow/`
- `CardSwap/`
- `Marquee/`
- `ProfileCard/`
- `ScrollStack/`

Keep the Paper and Carbon visual system:

- Light canvas `#F8F8F7`, card `#FFFFFF`, subtle `#F0F0EE`, border `#E6E6E4`.
- Dark canvas `#0C0C0D`, card `#141416`, subtle `#1A1A1D`, border `#232326`.
- Fraunces for serif headings.
- Instrument Sans for body text.
- JetBrains Mono for labels and metrics.

For motion:

- Animate `transform` and `opacity` where possible.
- Use CSS for simple transitions and keyframes.
- Use existing observers and animation utilities.
- Coalesce scroll and pointer work with passive listeners or `requestAnimationFrame`.
- Respect `prefers-reduced-motion`.
- Do not use `transition-all` on interactive or scroll-transformed cards.
- Do not add unthrottled `scroll` or `resize` handlers.
- Do not add an external icon or animation library for existing functionality.

## 7. Data and Page Changes

### Add a project

1. Add a WebP thumbnail to `public/images/projects/`.
2. Add the project object to `src/data/projects.js`.
3. Add optional modal images to the same asset directory.
4. Verify links, IDs, slugs, technologies, and image paths.
5. Run `npm run build`.

### Add a certificate

1. Add the full image to `public/images/certificates/`.
2. Run `npm run certs:sync`.
3. Add the generated preview and full-image paths to `src/data/certifications.js`.
4. Run `npm test` and `npm run build`.

### Add a skill

1. Add the SVG icon to `public/icons/`.
2. Add the item to the correct category in `src/data/skills.js`.
3. Run `npm run build`.

### Add a page section

1. Add its ID and navigation item in `src/data/navigation.js`.
2. Create the component under `src/components/sections/`.
3. Mount it in `src/App.jsx`.
4. Match the existing section ID and scroll-offset classes.
5. Confirm active-section tracking and mobile navigation.

## 8. External Runtime Code

`index.html` loads the Plerdy click-tracking script after page load and browser idle time.

Treat changes to this script as privacy, CSP, security, and performance decisions. It is not an npm dependency.

## 9. Validation

Before finishing:

- [ ] Run the relevant tests.
- [ ] Run `npm run build` for source or build-affecting changes.
- [ ] Run `git diff --check`.
- [ ] Confirm only requested files changed.
- [ ] Check asset paths.
- [ ] Check new image `alt`, `decoding`, and loading behavior.
- [ ] Check content remains in `src/data/`.
- [ ] Remove debug output and temporary code.
- [ ] Update documentation when commands, structure, data shapes, or workflows change.

Report failed or unavailable checks. Do not claim browser, accessibility, or visual validation without running it.

## 10. Commits

Use focused Conventional Commit messages:

```text
docs: update agent instructions
feat(projects): add project data
fix(nav): correct mobile section offset
perf(images): improve certificate loading
```
