# Al Duane Mirasol — Developer Portfolio

> **Full-Stack Developer building software that delivers.**

A React 19 and Vite portfolio with a monochromatic Paper and Carbon design. It is a frontend-only static application. Portfolio content is kept in `src/data/`; static files are served from `public/`.

## Commands

```bash
npm install
npm run dev
npm test
npm run build
npm run certs:sync
```

## Architecture

```text
portfolio/
├── public/                  # Static images, icons, resume, service worker
├── scripts/                 # Certificate sync and focused Node tests
├── src/
│   ├── main.jsx             # React entry point and ThemeProvider
│   ├── App.jsx              # Page composition and section order
│   ├── context/             # Theme state
│   ├── data/                # Portfolio content and navigation
│   ├── hooks/               # Scroll and viewport behavior
│   ├── lib/                 # Small shared utilities
│   ├── components/
│   │   ├── layout/           # Navbar and footer
│   │   ├── sections/         # Page sections and section-local components
│   │   ├── modals/           # Project and certificate dialogs
│   │   └── ui/               # Shared primitives and interactive widgets
│   └── styles/               # Tailwind entry and global styles
├── docs/                    # Maintenance guides
├── components.json          # Optional component-registry configuration
├── tailwind.config.js       # Design tokens and content paths
└── vite.config.js           # Vite and @ alias configuration
```

There is no backend, API client, router, or server-side application in this repository. Backend technologies mentioned in project case studies describe those projects, not this portfolio.

## Content and Assets

Edit portfolio content in `src/data/`. Use root-relative public asset paths such as `/images/projects/example.webp` and `/icons/react.svg`. See [`docs/ADDING_DATA.md`](docs/ADDING_DATA.md) for the supported data shapes.

Reusable UI belongs in `src/components/ui/`. Widgets with their own CSS stay together in a component folder; simple primitives remain flat files. This keeps the tree shallow without adding feature layers that this static page does not need.

## License

MIT © [Al Duane Mirasol](https://github.com/awenmirasol234)
