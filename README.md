# Al Duane Mirasol — Developer Portfolio

> Full-Stack Developer building software that delivers.

A static React 19 portfolio built with Vite and Tailwind CSS. Portfolio content lives in `src/data/`; public assets are served from `public/`.

## Live Website

[alduanemirasol.vercel.app](https://alduanemirasol.vercel.app/)

## Commands

```bash
npm install
npm run dev        # Vite development server at http://localhost:5173
npm test           # Node tests for certificate previews and ScrollStack math
npm run build      # Production build in dist/
npm run preview    # Preview the production build at http://localhost:4173
npm run certs:sync # Generate certificate preview images
```

The certificate sync script uses an installed Chrome or Edge browser through the DevTools Protocol. It does not require an image-processing npm package.

## Stack

- React and React DOM for the UI.
- Vite for development, JSX transformation, code splitting, and production builds.
- Tailwind CSS with PostCSS and Autoprefixer for styling.
- Native browser APIs and CSS for animation, carousels, viewport detection, caching, and interactions.
- Node's built-in test runner for automated tests.

There is no backend, API client, router, state-management library, or UI/animation library in this repository. The Plerdy click-tracking script in `index.html` is the only external runtime script.

## Page Structure

`src/App.jsx` renders the page in this order:

1. Hero
2. Projects
3. About and collaboration
4. Experience
5. Skills
6. Business benefits
7. Certifications
8. Education and FAQs
9. Contact footer

## Repository Structure

```text
portfolio/
├── public/
│   ├── _headers
│   ├── favicon.svg
│   ├── resume.pdf
│   ├── sw.js                 # Image, icon, logo, and favicon cache
│   ├── icons/                # Technology SVG icons
│   ├── logos/                # Institution and organization logos
│   └── images/
│       ├── avatar/
│       ├── engagements/
│       ├── projects/
│       └── certificates/
│           └── previews/      # Generated certificate thumbnails
├── scripts/
│   ├── cert-preview-policy.js
│   ├── cert-preview-policy.test.js
│   ├── scroll-stack-math.test.js
│   └── sync-cert-previews.js
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── context/
│   ├── data/
│   ├── hooks/
│   ├── lib/
│   ├── components/
│   │   ├── layout/
│   │   ├── modals/
│   │   ├── sections/
│   │   └── ui/
│   └── styles/
├── docs/
│   └── ADDING_DATA.md
├── index.html
├── postcss.config.js
├── tailwind.config.js
├── vercel.json
└── vite.config.js
```

## Content and Assets

Edit portfolio content only in `src/data/`. The current data modules are:

- `bio.js`
- `businessBenefits.js`
- `certifications.js`
- `education.js`
- `experience.js`
- `faqs.js`
- `navigation.js`
- `projects.js`
- `skills.js`

Files in `public/` are served from the site root. Use paths such as `/images/projects/example.webp`, `/icons/typescript.svg`, `/logos/example.svg`, and `/resume.pdf`; never include `public` in an asset URL.

See [`docs/ADDING_DATA.md`](docs/ADDING_DATA.md) for data shapes and maintenance steps.

## Design and Runtime Notes

- The design uses the Paper and Carbon monochromatic theme.
- Dark mode is applied through the `dark` class on `<html>` and persisted in local storage.
- Custom widgets use native observers, pointer events, `requestAnimationFrame`, CSS transitions, and the Web Animations API.
- The production service worker caches same-origin images, icons, logos, and the favicon.
- `prefers-reduced-motion` is supported by the main animated components and global motion rules.

## License

MIT © [Al Duane Mirasol](https://github.com/awenmirasol234)
