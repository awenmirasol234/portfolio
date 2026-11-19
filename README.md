# Al Duane Mirasol — Developer Portfolio

> **Full-Stack Developer building software that delivers.**  
> *“The goal isn't to work harder. The goal is to build systems that work for you.”*

A modern, high-performance developer portfolio built with **React 19**, **Vite 6**, **Tailwind CSS**, **GSAP**, and **React Bits**. Designed around a **Modern Editorial Monochromatic (Paper & Carbon)** aesthetic, complete content-code separation via pure ES modules in `src/data/`, and interactive 3D and canvas effects.

---

## Key Highlights

- **Single-Root React 19 Architecture**: Modular component hierarchy with zero micro-island overhead and unified state orchestration.
- **Paper & Carbon Editorial Theme**: Monochromatic light (`Paper: #F8F8F7 / #FFFFFF`) and dark (`Carbon: #0C0C0D / #141416`) theme modes managed via reactive `useTheme()` hook with local storage persistence and dark mode as default.
- **Interactive Skills Marquee**: 6 domain categories (Languages, Frameworks, Data & APIs, DevOps, AI & Models, Tools) featuring 48 technologies across 3 hardware-accelerated infinite marquee tracks with category filter pills.
- **Outcome-Focused Inquiries**: Free Systems Session contact flow designed to turn client bottlenecks into automated software systems (*Less Busywork. Fewer Errors. Real Results.*).
- **Interactive Visual Primitives**:
  - `ScrollStack`: Layered sticky project cards with deep-dive technical modals.
  - `ProfileCard`: Holographic 3D tilt card with ambient glare and reactive coordinates.
  - `CardSwap`: Physics-based 3D certificate deck with full-resolution lightbox viewer.
  - `AnimatedContent`: GSAP-powered scroll triggers and entrance staggering.
  - `BackgroundGradientASCII`: Monochromatic WebGL ASCII shader background.
- **React Bits MCP Registry**: Connected via `components.json` with `@` path aliasing for seamless component installation straight from prompt workflows.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework & Runtime** | React 19.3, React DOM 19.3 |
| **Build & Tooling** | Vite 6.0, PostCSS 8.4, Autoprefixer |
| **Styling & System** | Tailwind CSS 3.4 (Custom Paper & Carbon design tokens) |
| **Motion & Animation** | GSAP 3.15 (ScrollTrigger), React Bits |
| **Typography** | Fraunces (Serif), Instrument Sans (Sans-serif), JetBrains Mono (Monospace) |
| **Icons** | Monochromatic SVGs (`src/components/ui/Icons.jsx`) & static tech badges (`public/icons/`) |
| **Component Registry** | `@react-bits` via `components.json` and shadcn MCP server |

---

## Project Layout

```text
portfolio/
├── .agents/                    # Optional project development tooling
│   ├── mcp_config.json         # shadcn / React Bits MCP server setup
│   └── skills/                 # Project-local design and discovery skills
├── public/                     # Static assets referenced from root (/icons/..., /images/...)
│   ├── icons/                  # 48 high-resolution technology SVGs
│   ├── images/                 # Optimized WebP assets (avatar, project mocks, engagements)
│   ├── logos/                  # Institutional logos (ctu-logo.svg)
│   ├── resume.pdf              # Curriculum vitae
│   ├── sw.js                   # Service Worker for image & asset caching
│   └── _headers                # Static hosting cache headers
├── docs/                       # Developer & maintenance documentation
│   └── ADDING_DATA.md          # Guide for adding portfolio data
├── scripts/                    # Certificate preview sync & policy tests
├── src/
│   ├── main.jsx                # Single React root entry point with ThemeProvider
│   ├── App.jsx                 # Top-level orchestrator & section spacing
│   ├── context/
│   │   └── ThemeContext.jsx    # Unified reactive theme context & useTheme hook
│   ├── data/                   # Content definitions as pure ES modules
│   │   ├── bio.js              # Personal profile, hero copy, social links, meeting photos
│   │   ├── certifications.js   # Credentials, issuers, and preview assets
│   │   ├── education.js        # Degree, institution, and background
│   │   ├── experience.js       # Career chronology and impact milestones
│   │   ├── faqs.js             # Free Systems Session and consulting FAQs
│   │   ├── navigation.js       # Synced sectionIds, nav items, anchor links
│   │   ├── projects.js         # Showcase project cards, tags, and metrics
│   │   └── skills.js           # 48 categorized technologies across 6 categories
│   ├── hooks/
│   │   ├── useActiveSection.js # ScrollSpy active section detection
│   │   └── useScrollLock.js    # Body scroll lock hook for modal dialogs
│   ├── lib/
│   │   ├── imageCache.js       # Preloads high-res images for modals
│   │   └── utils.js            # Minimal zero-dependency cn() class joiner
│   ├── components/
│   │   ├── layout/             # Application shell & ambient layers
│   │   │   ├── BackgroundGradientASCII.jsx # Ambient WebGL ASCII canvas background
│   │   │   ├── Footer.jsx
│   │   │   ├── Navbar.jsx      # Floating pill header dock
│   │   │   └── SplashScreen.jsx # Editorial terminal boot & curtain reveal
│   │   ├── sections/           # Semantic page flow content sections (1:1 with nav)
│   │   │   ├── AboutSection.jsx
│   │   │   ├── CertificationsSection.jsx
│   │   │   ├── EducationFaqSection.jsx
│   │   │   ├── ExperienceSection.jsx
│   │   │   ├── HeroSection.jsx
│   │   │   ├── ProjectsSection.jsx
│   │   │   └── SkillsSection.jsx
│   │   ├── modals/             # Portal-based dialog overlays
│   │   │   ├── CertModal.jsx   # Domain certificate lightbox modal
│   │   │   └── ProjectModal.jsx # Domain technical project modal
│   │   └── ui/                 # Reusable UI primitives (aligned with components.json)
│   │       ├── AnimatedContent.jsx
│   │       ├── Icons.jsx       # Monochromatic SVG icons
│   │       ├── ImageCarousel.jsx # Accessible touch & keyboard image carousel
│   │       ├── Modal.jsx       # Accessible dialog shell with portal mounting
│   │       ├── SectionHeader.jsx # Editorial eyebrow + serif heading component
│   │       ├── Timeline.jsx    # Vertical career milestone timeline
│   │       ├── BorderGlow/
│   │       ├── CardSwap/
│   │       ├── GradientASCII/
│   │       ├── Marquee/
│   │       ├── ProfileCard/
│   │       └── ScrollStack/
│   └── styles/
│       └── main.css            # Tailwind directives and utility classes
├── components.json             # React Bits registry configuration
├── tailwind.config.js          # Design tokens (Paper & Carbon palettes, fonts)
└── vite.config.js              # Vite build setup & @ path alias
```

---

## Getting Started

### Prerequisites
- Node.js 22.4+ installed
- npm, pnpm, or yarn

### Installation
```bash
# Clone the repository
git clone https://github.com/awenmirasol234/portfolio.git
cd portfolio

# Install dependencies
npm install

# Start local development server
npm run dev
```

### Production Build
```bash
# Build optimized production bundle to dist/
npm run build

# Preview production build locally
npm run preview
```

---

## Customizing Content

All portfolio content is decoupled from layout components and lives in `src/data/`:

| File | What to Customize |
| :--- | :--- |
| `src/data/bio.js` | Name, headline, mission, location, email, CTA copy, and social links |
| `src/data/projects.js` | Project titles, tags, descriptions, live demo links, and GitHub URLs |
| `src/data/experience.js` | Job history, company names, periods, and key achievements |
| `src/data/skills.js` | Technologies, tools, and icon paths |
| `src/data/certifications.js` | Certificate titles, issuers, dates, and preview WebP images |
| `src/data/education.js` | University, degree, dates, and summary |
| `src/data/faqs.js` | Free Systems Session questions and workflow answers |
| `src/data/navigation.js` | Navigation links, labels, and anchor targets |

> **Asset Convention**: All image and icon paths in `data/` are root-absolute (`/icons/flutter.svg`, `/images/avatar/avatar.webp`) and correspond directly to files inside `public/`.

---

## Design Tokens

The site uses a disciplined monochrome palette configured in `tailwind.config.js`:

```javascript
// Paper (Light Theme)
paper: {
  light:  '#F8F8F7', // Main page background
  card:   '#FFFFFF', // Card surface
  border: '#E6E6E4', // Structural rules
  subtle: '#F0F0EE', // Badge & pill fills
}

// Carbon (Dark Theme)
carbon: {
  dark:   '#0C0C0D', // Main page background
  card:   '#141416', // Card surface
  border: '#232326', // Structural rules
  subtle: '#1A1A1D', // Badge & pill fills
}
```

---

## License

MIT © [Al Duane Mirasol](https://github.com/awenmirasol234)
