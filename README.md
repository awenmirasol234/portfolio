# Portfolio

A modern, data-driven developer portfolio built with React 19, Vite, and Tailwind CSS. Content lives cleanly in ES modules under `data/`, while static assets are served from `public/`.

## Tech Stack

- **Framework**: React 19
- **Bundler & Dev Server**: Vite 6
- **Styling**: Tailwind CSS 3 (with custom Paper/Carbon editorial themes)
- **Icons**: `@hugeicons/react` + custom SVG icons
- **Visual Effects**: 3D Card Swap, Scroll Stack, Border Glow, Interactive Profile Card, and WebGL ASCII background

## Project Layout

```
data/                       # Content definitions as pure ES modules
public/                     # Static assets referenced from root (/icons/..., /images/...)
src/
├── main.jsx                # Single React root entry point
├── App.jsx                 # Top-level application orchestrator & layout
├── hooks/
│   └── useTheme.js         # Reactive light/dark theme hook
├── components/
│   ├── common/             # Reusable UI chrome (Modals, Toast, Icons)
│   ├── layout/             # Application shell (Navbar, Footer)
│   ├── sections/           # Modular content sections (Hero, Projects, About, etc.)
│   └── ui/                 # Interactive 3D and canvas effect primitives
└── styles/
    └── main.css            # Tailwind directives and utility classes
```

## Getting Started

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

## Editing Content

Update the data files in `data/`:

| File | Content |
|---|---|
| `bio.js` | Name, role, contact, bio, and social links |
| `projects.js` | Project cards, highlights, tags, and thumbnails |
| `experience.js` | Career chronology, roles, and responsibilities |
| `skills.js` | Categorized technical capabilities and icons |
| `certifications.js` | Credentials, issuers, years, and preview images |
| `education.js` | Degree, institution, and background |
| `faqs.js` | FAQ questions and answers |
| `navigation.js` | Main navbar links and anchor IDs |

Asset paths are root-absolute: `/icons/python.svg`, `/images/avatar/avatar.webp`. Every path in `data/` corresponds to a file under `public/`.

## Conventions

- **Content separation**: All personal content lives in `data/`, not hardcoded into components.
- **Component modularity**: Sections live in `src/components/sections/`; reusable primitives live in `src/components/ui/`.
- **Assets**: Images are `.webp`; tech and brand icons are `.svg`.
- **Naming**: Keep file names lowercase and hyphenated for assets; PascalCase for React components.
