import './styles/main.css'
import {
  bio,
  certifications,
  education,
  experience,
  faqs,
  navItems,
  footerNavItems,
  getSortedProjects,
  skills,
} from '../data/index.js'

// State
let activeProjectFilter = 'all'
let selectedProject = null
let selectedCert = null

// Real-time Manila / Cebu time formatter
function getLocalTime() {
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Manila',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date())
  } catch (e) {
    return 'Cebu, PH'
  }
}

// Icons (inline minimalist monochromatic SVGs for UI chrome)
const Icons = {
  sun: `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>`,
  moon: `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>`,
  arrowUpRight: `<svg class="w-3.5 h-3.5 inline-block ml-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>`,
  arrowDown: `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>`,
  copy: `<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>`,
  check: `<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>`,
  close: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>`,
  menu: `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" /></svg>`,
  github: `<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>`,
  linkedin: `<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.64 1.64 0 1 0 0-3.28 1.64 1.64 0 0 0 0 3.28m1.37 9.74V10.13H5.1v8.37h2.73z"/></svg>`,
  x: `<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
  pulse: `<span class="relative flex h-2 w-2 mr-2"><span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-neutral-400 opacity-75"></span><span class="relative inline-flex rounded-full h-2 w-2 bg-neutral-900 dark:bg-neutral-100"></span></span>`,
}

function renderApp() {
  const app = document.getElementById('app')
  if (!app) return

  const sortedProjects = getSortedProjects()
  const filteredProjects = activeProjectFilter === 'all'
    ? sortedProjects
    : activeProjectFilter === 'featured'
      ? sortedProjects.filter(p => p.featured)
      : sortedProjects.filter(p => p.type === activeProjectFilter)

  app.innerHTML = `
    <!-- Top Editorial Header & Masthead -->
    <header class="sticky top-0 z-40 backdrop-blur-md bg-paper-light/85 dark:bg-carbon-dark/85 border-b border-paper-border dark:border-carbon-border transition-colors">
      <div class="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" class="group flex items-center">
          <span class="font-serif text-lg font-semibold tracking-tight group-hover:opacity-70 transition-opacity">
            ${bio.name}
          </span>
        </a>

        <!-- Navigation Links, Mobile Menu & Theme Toggle -->
        <div class="flex items-center space-x-3 sm:space-x-4">
          <nav class="hidden lg:flex items-center space-x-6 text-xs font-mono uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
            <a href="#about" class="hover:text-neutral-900 dark:hover:text-white transition-colors">About</a>
            <a href="#projects" class="hover:text-neutral-900 dark:hover:text-white transition-colors">Projects</a>
            <a href="#experience" class="hover:text-neutral-900 dark:hover:text-white transition-colors">Experience</a>
            <a href="#skills" class="hover:text-neutral-900 dark:hover:text-white transition-colors">Capabilities</a>
            <a href="#certifications" class="hover:text-neutral-900 dark:hover:text-white transition-colors">Credentials</a>
            <a href="#contact" class="hover:text-neutral-900 dark:hover:text-white transition-colors">Contact</a>
          </nav>

          <button id="theme-toggle" aria-label="Toggle Color Theme" class="p-2 rounded-md border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200/50 dark:hover:bg-neutral-800/50 transition-colors">
            <span class="dark:hidden">${Icons.moon}</span>
            <span class="hidden dark:inline">${Icons.sun}</span>
          </button>

          <!-- Mobile Hamburger Toggle Button -->
          <button id="mobile-menu-btn" aria-label="Toggle Navigation Menu" aria-expanded="false" class="lg:hidden p-2 rounded-md border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200/50 dark:hover:bg-neutral-800/50 transition-colors flex items-center justify-center">
            <span id="mobile-menu-icon">${Icons.menu}</span>
          </button>
        </div>
      </div>

      <!-- Mobile Navigation Drawer -->
      <div id="mobile-menu" class="hidden lg:hidden border-t border-paper-border dark:border-carbon-border bg-paper-light/98 dark:bg-carbon-dark/98 backdrop-blur-md transition-all duration-300 opacity-0 -translate-y-2">
        <nav class="max-w-6xl mx-auto px-6 py-6 flex flex-col space-y-4 text-xs font-mono uppercase tracking-widest text-neutral-700 dark:text-neutral-300">
          <a href="#about" class="mobile-nav-link py-2 flex items-center justify-between hover:text-neutral-950 dark:hover:text-white transition-colors border-b border-neutral-200/50 dark:border-neutral-800/50">
            <span>01. About</span>
            <span class="text-neutral-400">→</span>
          </a>
          <a href="#projects" class="mobile-nav-link py-2 flex items-center justify-between hover:text-neutral-950 dark:hover:text-white transition-colors border-b border-neutral-200/50 dark:border-neutral-800/50">
            <span>02. Projects</span>
            <span class="text-neutral-400">→</span>
          </a>
          <a href="#experience" class="mobile-nav-link py-2 flex items-center justify-between hover:text-neutral-950 dark:hover:text-white transition-colors border-b border-neutral-200/50 dark:border-neutral-800/50">
            <span>03. Experience</span>
            <span class="text-neutral-400">→</span>
          </a>
          <a href="#skills" class="mobile-nav-link py-2 flex items-center justify-between hover:text-neutral-950 dark:hover:text-white transition-colors border-b border-neutral-200/50 dark:border-neutral-800/50">
            <span>04. Capabilities</span>
            <span class="text-neutral-400">→</span>
          </a>
          <a href="#certifications" class="mobile-nav-link py-2 flex items-center justify-between hover:text-neutral-950 dark:hover:text-white transition-colors border-b border-neutral-200/50 dark:border-neutral-800/50">
            <span>05. Credentials</span>
            <span class="text-neutral-400">→</span>
          </a>
          <a href="#contact" class="mobile-nav-link py-2 flex items-center justify-between hover:text-neutral-950 dark:hover:text-white transition-colors">
            <span>06. Contact</span>
            <span class="text-neutral-400">→</span>
          </a>

          <div class="pt-4 border-t border-paper-border dark:border-carbon-border flex flex-col sm:flex-row gap-3">
            <a href="${bio.resumeUrl}" target="_blank" rel="noopener noreferrer" class="px-4 py-2.5 rounded-md border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-200/50 dark:hover:bg-neutral-800/50 text-center text-xs font-mono uppercase tracking-wider transition-colors inline-flex items-center justify-center">
              <span>Resume (PDF)</span>
              ${Icons.arrowUpRight}
            </a>
            <a href="mailto:${bio.email}" class="px-4 py-2.5 rounded-md bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 text-center text-xs font-mono uppercase tracking-wider font-semibold transition-opacity hover:opacity-90">
              Get in Touch
            </a>
          </div>
        </nav>
      </div>
      </div>
    </header>

    <main class="max-w-6xl mx-auto px-6 py-12 md:py-20 space-y-24 md:space-y-32">
      <!-- Hero Section: Pure Typographic Editorial Statement -->
      <section class="space-y-8 pt-4 sm:pt-8">
        <div class="space-y-6 max-w-4xl">
          <div class="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
            <span>${bio.location}</span>
          </div>
          <h1 class="font-serif text-5xl sm:text-7xl lg:text-8xl font-normal leading-[1.04] tracking-tight text-neutral-900 dark:text-neutral-50">
            Software Developer building <span class="italic font-light">scalable</span> & dependable systems.
          </h1>
          <p class="text-lg sm:text-xl text-neutral-600 dark:text-neutral-400 font-normal leading-relaxed max-w-2xl pt-2">
            ${bio.bio}
          </p>
        </div>

        <!-- Quick Action Row -->
        <div class="flex flex-wrap items-center gap-3 pt-4">
          <a href="#projects" class="px-6 py-3 rounded-md bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 text-xs font-mono uppercase tracking-wider font-semibold hover:opacity-90 transition-opacity">
            Explore Work ↓
          </a>
          <a href="#about" class="px-5 py-3 rounded-md border border-paper-border dark:border-carbon-border hover:bg-neutral-200/50 dark:hover:bg-neutral-800/50 text-xs font-mono uppercase tracking-wider transition-colors inline-flex items-center">
            <span>About Profile</span>
          </a>
          <a href="${bio.resumeUrl}" target="_blank" rel="noopener noreferrer" class="px-5 py-3 rounded-md border border-paper-border dark:border-carbon-border hover:bg-neutral-200/50 dark:hover:bg-neutral-800/50 text-xs font-mono uppercase tracking-wider transition-colors inline-flex items-center">
            <span>Resume (PDF)</span>
            ${Icons.arrowUpRight}
          </a>
          <button id="copy-email-btn" data-email="${bio.email}" class="px-5 py-3 rounded-md border border-paper-border dark:border-carbon-border hover:bg-neutral-200/50 dark:hover:bg-neutral-800/50 text-xs font-mono uppercase tracking-wider transition-colors inline-flex items-center space-x-2">
            <span id="copy-icon">${Icons.copy}</span>
            <span id="copy-text">Copy Email</span>
          </button>
        </div>
      </section>

      <!-- Projects Section: Modern Editorial Grid -->
      <section id="projects" class="space-y-8 scroll-mt-24">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-paper-border dark:border-carbon-border">
          <div>
            <span class="text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400">Catalogue / Index</span>
            <h2 class="font-serif text-3xl md:text-4xl font-normal text-neutral-900 dark:text-neutral-50 mt-1">
              Selected Works
            </h2>
          </div>

          <!-- Filter Pill Tabs -->
          <div class="w-full sm:w-auto overflow-x-auto flex items-center space-x-1 p-1 rounded-md bg-neutral-100 dark:bg-neutral-900 border border-paper-border dark:border-carbon-border text-xs font-mono">
            <button class="filter-btn flex-1 sm:flex-initial text-center px-3 py-1.5 rounded whitespace-nowrap transition-colors ${activeProjectFilter === 'all' ? 'bg-white dark:bg-carbon-card shadow-sm text-neutral-900 dark:text-white font-semibold' : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-white'}" data-filter="all">
              All (${sortedProjects.length})
            </button>
            <button class="filter-btn flex-1 sm:flex-initial text-center px-3 py-1.5 rounded whitespace-nowrap transition-colors ${activeProjectFilter === 'featured' ? 'bg-white dark:bg-carbon-card shadow-sm text-neutral-900 dark:text-white font-semibold' : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-white'}" data-filter="featured">
              Featured (${sortedProjects.filter(p => p.featured).length})
            </button>
            <button class="filter-btn flex-1 sm:flex-initial text-center px-3 py-1.5 rounded whitespace-nowrap transition-colors ${activeProjectFilter === 'mobile' ? 'bg-white dark:bg-carbon-card shadow-sm text-neutral-900 dark:text-white font-semibold' : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-white'}" data-filter="mobile">
              Mobile
            </button>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          ${filteredProjects.map((project, idx) => `
            <article class="group project-card cursor-pointer rounded-xl border border-paper-border dark:border-carbon-border bg-paper-card dark:bg-carbon-card hover:border-neutral-400 dark:hover:border-neutral-600 transition-all duration-300 flex flex-col overflow-hidden" data-slug="${project.slug}">
              <div class="relative aspect-[16/10] overflow-hidden bg-neutral-100 dark:bg-neutral-950 border-b border-paper-border dark:border-carbon-border">
                <img src="${project.thumbnail}" alt="${project.title}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" loading="lazy" />
                <div class="absolute top-3 left-3 flex items-center space-x-2">
                  <span class="px-2 py-0.5 text-[10px] font-mono uppercase font-semibold bg-neutral-900/80 text-white dark:bg-white/90 dark:text-neutral-900 backdrop-blur-sm rounded">
                    0${idx + 1}
                  </span>
                  ${project.featured ? `
                    <span class="px-2 py-0.5 text-[10px] font-mono uppercase bg-neutral-100/90 dark:bg-neutral-900/90 text-neutral-800 dark:text-neutral-200 backdrop-blur-sm rounded border border-neutral-300 dark:border-neutral-700">
                      Featured
                    </span>
                  ` : ''}
                </div>
                <div class="absolute top-3 right-3 text-xs font-mono px-2 py-0.5 bg-neutral-900/80 text-white dark:bg-white/90 dark:text-neutral-900 backdrop-blur-sm rounded">
                  ${project.year}
                </div>
              </div>

              <div class="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div class="space-y-2">
                  <div class="flex items-center justify-between">
                    <h3 class="font-serif text-2xl font-normal group-hover:underline underline-offset-4 decoration-1 text-neutral-900 dark:text-neutral-100">
                      ${project.title}
                    </h3>
                    <span class="text-xs font-mono text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-neutral-100 transition-colors">
                      View details →
                    </span>
                  </div>
                  <p class="text-sm text-neutral-600 dark:text-neutral-400 line-clamp-2 leading-relaxed">
                    ${project.description}
                  </p>
                </div>

                <div class="flex flex-wrap gap-1.5 pt-2 border-t border-neutral-100 dark:border-neutral-800/60">
                  ${project.technologies.slice(0, 4).map(tech => `
                    <span class="px-2 py-0.5 text-[11px] font-mono text-neutral-600 dark:text-neutral-400 bg-neutral-100 dark:bg-neutral-900 rounded border border-paper-border dark:border-carbon-border">
                      ${tech}
                    </span>
                  `).join('')}
                  ${project.technologies.length > 4 ? `
                    <span class="px-1.5 py-0.5 text-[11px] font-mono text-neutral-400">
                      +${project.technologies.length - 4}
                    </span>
                  ` : ''}
                </div>
              </div>
            </article>
          `).join('')}
        </div>
      </section>

      <!-- Dedicated About Section: Editorial Portrait & Background -->
      <section id="about" class="space-y-8 scroll-mt-24">
        <div class="pb-4 border-b border-paper-border dark:border-carbon-border">
          <span class="text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400">Profile</span>
          <h2 class="font-serif text-3xl md:text-4xl font-normal text-neutral-900 dark:text-neutral-50 mt-1">
            About the Developer
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 lg:gap-12 items-start">
          <!-- Editorial Portrait Card -->
          <div class="md:col-span-5 lg:col-span-5 space-y-4 max-w-xs sm:max-w-sm md:max-w-none mx-auto md:mx-0 w-full">
            <div class="relative aspect-[4/5] w-full rounded-2xl overflow-hidden border border-paper-border dark:border-carbon-border bg-paper-card dark:bg-carbon-card shadow-lg group">
              <img src="${bio.avatar}" alt="${bio.name}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div class="flex items-center justify-between text-xs font-mono text-neutral-500 dark:text-neutral-400 px-1">
              <span class="font-medium text-neutral-900 dark:text-neutral-200">${bio.name}</span>
              <span>${bio.location}</span>
            </div>
          </div>

          <!-- Editorial Background & Philosophy -->
          <div class="md:col-span-7 lg:col-span-7 space-y-6">
            <div class="space-y-3">
              <span class="text-xs font-mono uppercase tracking-widest text-neutral-400 dark:text-neutral-500">
                Background & Approach
              </span>
              <h3 class="font-serif text-2xl sm:text-3xl font-normal text-neutral-900 dark:text-neutral-100 leading-snug">
                Building reliable software designed for resilience, clarity, and real-world scale.
              </h3>
            </div>

            <p class="text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
              ${bio.bio}
            </p>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-paper-border dark:border-carbon-border text-xs font-mono">
              <div class="p-4 rounded-lg bg-paper-card dark:bg-carbon-card border border-paper-border dark:border-carbon-border space-y-1">
                <span class="text-neutral-400 uppercase">Focus Areas</span>
                <p class="font-medium text-neutral-800 dark:text-neutral-200">Mobile Apps, Full-Stack APIs & DevOps</p>
              </div>
              <div class="p-4 rounded-lg bg-paper-card dark:bg-carbon-card border border-paper-border dark:border-carbon-border space-y-1">
                <span class="text-neutral-400 uppercase">Education</span>
                <p class="font-medium text-neutral-800 dark:text-neutral-200">BS in Information Technology (CTU)</p>
              </div>
            </div>

            <div class="pt-2 flex flex-wrap items-center gap-3">
              <a href="${bio.resumeUrl}" target="_blank" rel="noopener noreferrer" class="px-5 py-2.5 rounded-md bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 text-xs font-mono uppercase tracking-wider font-semibold hover:opacity-90 transition-opacity inline-flex items-center">
                <span>View Full CV</span>
                ${Icons.arrowUpRight}
              </a>
              <a href="mailto:${bio.email}" class="px-5 py-2.5 rounded-md border border-paper-border dark:border-carbon-border hover:bg-neutral-200/50 dark:hover:bg-neutral-800/50 text-xs font-mono uppercase tracking-wider transition-colors">
                Contact Directly
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- Experience Chronology: Minimalist Dual Column -->
      <section id="experience" class="space-y-8 scroll-mt-24">
        <div class="pb-4 border-b border-paper-border dark:border-carbon-border">
          <span class="text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400">Track Record</span>
          <h2 class="font-serif text-3xl md:text-4xl font-normal text-neutral-900 dark:text-neutral-50 mt-1">
            Experience & Engagement
          </h2>
        </div>

        <div class="divide-y divide-paper-border dark:divide-carbon-border">
          ${experience.map(exp => `
            <div class="py-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-baseline">
              <div class="md:col-span-4 space-y-1">
                <span class="text-xs font-mono text-neutral-500 dark:text-neutral-400">
                  ${exp.startDate} — ${exp.current ? 'Present' : exp.endDate}
                </span>
                <h3 class="font-serif text-xl font-normal text-neutral-900 dark:text-neutral-100">
                  ${exp.company}
                </h3>
                <p class="text-xs font-mono text-neutral-500 dark:text-neutral-400">
                  ${exp.location} • <span class="capitalize">${exp.locationType}</span>
                </p>
              </div>

              <div class="md:col-span-8 space-y-4">
                <div class="flex items-center justify-between">
                  <h4 class="text-base font-medium text-neutral-900 dark:text-neutral-100">
                    ${exp.role}
                  </h4>
                  <span class="text-[11px] font-mono uppercase px-2 py-0.5 rounded border border-neutral-300 dark:border-neutral-700 text-neutral-600 dark:text-neutral-400">
                    ${exp.type}
                  </span>
                </div>

                <ul class="space-y-2 text-sm text-neutral-600 dark:text-neutral-400">
                  ${exp.responsibilities.map(resp => `
                    <li class="flex items-start space-x-2">
                      <span class="text-neutral-400 select-none">—</span>
                      <span>${resp}</span>
                    </li>
                  `).join('')}
                </ul>

                <div class="flex flex-wrap gap-1.5 pt-2">
                  ${exp.technologies.map(t => `
                    <span class="px-2 py-0.5 text-xs font-mono rounded bg-neutral-100 dark:bg-neutral-900 border border-paper-border dark:border-carbon-border text-neutral-700 dark:text-neutral-300">
                      ${t}
                    </span>
                  `).join('')}
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </section>

      <!-- Technical Stack Matrix: Categorized with Crisp Monochromatic Badges -->
      <section id="skills" class="space-y-8 scroll-mt-24">
        <div class="pb-4 border-b border-paper-border dark:border-carbon-border">
          <span class="text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400">Capabilities</span>
          <h2 class="font-serif text-3xl md:text-4xl font-normal text-neutral-900 dark:text-neutral-50 mt-1">
            Technical Matrix
          </h2>
        </div>

        <div class="divide-y divide-paper-border dark:divide-carbon-border border-y border-paper-border dark:border-carbon-border">
          ${skills.map((category, idx) => `
            <div class="py-6 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start">
              <div class="lg:col-span-4 space-y-1">
                <span class="text-[11px] font-mono uppercase tracking-widest text-neutral-400 dark:text-neutral-500">
                  0${idx + 1} // DOMAIN
                </span>
                <h3 class="font-serif text-xl sm:text-2xl font-normal text-neutral-900 dark:text-neutral-100">
                  ${category.category}
                </h3>
              </div>

              <div class="lg:col-span-8 flex flex-wrap gap-2 sm:gap-2.5">
                ${category.items.map(item => `
                  <div class="group flex items-center space-x-2.5 px-3.5 py-2 rounded-lg border border-paper-border dark:border-carbon-border bg-paper-card dark:bg-carbon-card hover:border-neutral-400 dark:hover:border-neutral-500 hover:-translate-y-0.5 transition-all shadow-sm">
                    <div class="w-5 h-5 flex items-center justify-center">
                      <img src="${item.icon}" alt="${item.name}" class="w-4 h-4 object-contain" />
                    </div>
                    <span class="text-xs font-mono font-medium text-neutral-800 dark:text-neutral-200">
                      ${item.name}
                    </span>
                  </div>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      </section>

      <!-- Credentials & Certifications -->
      <section id="certifications" class="space-y-8 scroll-mt-24">
        <div class="pb-4 border-b border-paper-border dark:border-carbon-border">
          <span class="text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400">Validation</span>
          <h2 class="font-serif text-3xl md:text-4xl font-normal text-neutral-900 dark:text-neutral-50 mt-1">
            Certifications & Recognition
          </h2>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          ${certifications.map(cert => `
            <div class="cert-card cursor-pointer group rounded-xl border border-paper-border dark:border-carbon-border bg-paper-card dark:bg-carbon-card overflow-hidden hover:border-neutral-400 dark:hover:border-neutral-600 transition-all" data-id="${cert.id}">
              <div class="aspect-[4/3] bg-neutral-100 dark:bg-neutral-950 overflow-hidden border-b border-paper-border dark:border-carbon-border">
                <img src="${cert.thumbnail}" alt="${cert.title}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
              </div>
              <div class="p-5 space-y-2">
                <div class="flex items-center justify-between text-xs font-mono text-neutral-500 dark:text-neutral-400">
                  <span>${cert.issuer}</span>
                  <span>${cert.issuedYear}</span>
                </div>
                <h3 class="font-serif text-base font-normal text-neutral-900 dark:text-neutral-100 group-hover:underline underline-offset-2">
                  ${cert.title}
                </h3>
              </div>
            </div>
          `).join('')}
        </div>
      </section>

      <!-- Education & FAQs -->
      <section class="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-6 border-t border-paper-border dark:border-carbon-border">
        <!-- Education -->
        <div class="lg:col-span-5 space-y-6">
          <div>
            <span class="text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400">Academic</span>
            <h2 class="font-serif text-2xl md:text-3xl font-normal text-neutral-900 dark:text-neutral-50 mt-1">
              Education
            </h2>
          </div>

          ${education.map(edu => `
            <div class="p-6 rounded-xl border border-paper-border dark:border-carbon-border bg-paper-card dark:bg-carbon-card space-y-3">
              <div class="flex items-center space-x-3">
                <img src="${edu.logo}" alt="${edu.institution}" class="w-8 h-8 rounded-full bg-white p-1 border border-neutral-300 dark:border-neutral-700" />
                <div>
                  <h3 class="font-serif text-lg font-normal text-neutral-900 dark:text-neutral-100 leading-snug">
                    ${edu.institution}
                  </h3>
                  <p class="text-xs font-mono text-neutral-500 dark:text-neutral-400">
                    ${edu.location}
                  </p>
                </div>
              </div>
              <div class="pt-2 border-t border-neutral-100 dark:border-neutral-800 text-sm">
                <p class="font-medium text-neutral-800 dark:text-neutral-200">
                  ${edu.degree} in ${edu.field}
                </p>
                <p class="text-xs font-mono text-neutral-500 mt-1">
                  ${edu.startYear} — ${edu.endYear || 'Present'} (${edu.status})
                </p>
                <p class="text-xs text-neutral-600 dark:text-neutral-400 mt-2 leading-relaxed">
                  ${edu.description}
                </p>
              </div>
            </div>
          `).join('')}
        </div>

        <!-- FAQs Accordion -->
        <div class="lg:col-span-7 space-y-6">
          <div>
            <span class="text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400">Queries</span>
            <h2 class="font-serif text-2xl md:text-3xl font-normal text-neutral-900 dark:text-neutral-50 mt-1">
              Frequently Asked Questions
            </h2>
          </div>

          <div class="space-y-3">
            ${faqs.map((faq, i) => `
              <details class="group p-5 rounded-xl border border-paper-border dark:border-carbon-border bg-paper-card dark:bg-carbon-card cursor-pointer transition-colors open:bg-neutral-100/50 dark:open:bg-neutral-900/50">
                <summary class="font-serif text-base font-normal text-neutral-900 dark:text-neutral-100 flex items-center justify-between list-none">
                  <span>${faq.question}</span>
                  <span class="text-xs font-mono text-neutral-400 group-open:rotate-180 transition-transform">
                    ↓
                  </span>
                </summary>
                <p class="mt-4 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-sans border-t border-neutral-200/50 dark:border-neutral-800/50 pt-3">
                  ${faq.answer}
                </p>
              </details>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- Contact / Colophon Footer -->
      <footer id="contact" class="pt-16 pb-12 border-t border-paper-border dark:border-carbon-border space-y-12">
        <div class="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div class="md:col-span-6 space-y-4">
            <span class="text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400">Inquiries</span>
            <h2 class="font-serif text-4xl sm:text-5xl font-normal text-neutral-900 dark:text-neutral-50">
              Let's create together.
            </h2>
            <p class="text-sm text-neutral-600 dark:text-neutral-400 max-w-md leading-relaxed">
              Open for full-stack engineering roles, mobile projects, and technical collaborations. Reach out via email or connect on socials.
            </p>
            <div class="pt-2">
              <a href="mailto:${bio.email}" class="text-lg md:text-xl font-serif underline underline-offset-8 decoration-1 text-neutral-900 dark:text-neutral-100 hover:opacity-75 transition-opacity">
                ${bio.email}
              </a>
            </div>
          </div>

          <div class="md:col-span-6 flex flex-col md:items-end justify-between space-y-8">
            <div class="flex items-center space-x-4">
              <a href="${bio.social.github}" target="_blank" rel="noopener noreferrer" aria-label="GitHub" class="p-2.5 rounded-lg border border-paper-border dark:border-carbon-border hover:bg-neutral-200/50 dark:hover:bg-neutral-800/50 transition-colors">
                ${Icons.github}
              </a>
              <a href="${bio.social.linkedin}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" class="p-2.5 rounded-lg border border-paper-border dark:border-carbon-border hover:bg-neutral-200/50 dark:hover:bg-neutral-800/50 transition-colors">
                ${Icons.linkedin}
              </a>
              <a href="${bio.social.facebook}" target="_blank" rel="noopener noreferrer" aria-label="X / Twitter" class="p-2.5 rounded-lg border border-paper-border dark:border-carbon-border hover:bg-neutral-200/50 dark:hover:bg-neutral-800/50 transition-colors">
                ${Icons.x}
              </a>
            </div>

            <div class="text-xs font-mono text-neutral-500 dark:text-neutral-400 text-left md:text-right space-y-1">
              <p>© ${new Date().getFullYear()} ${bio.name}. All rights reserved.</p>
              <p>Designed with Modern Editorial Monochromatic minimalism.</p>
            </div>
          </div>
        </div>
      </footer>
    </main>

    <!-- Project Deep-Dive Modal Drawer -->
    <div id="project-modal" class="fixed inset-0 z-50 hidden" role="dialog" aria-modal="true">
      <div id="modal-backdrop" class="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 opacity-0"></div>
      <div class="fixed inset-0 z-10 overflow-y-auto flex items-center justify-center p-4 sm:p-6 md:p-10">
        <div id="modal-container" class="relative w-full max-w-3xl rounded-2xl bg-paper-card dark:bg-carbon-card border border-paper-border dark:border-carbon-border shadow-2xl overflow-hidden transition-all duration-300 transform scale-95 opacity-0">
          <div id="modal-content"></div>
        </div>
      </div>
    </div>

    <!-- Certificate Lightbox Modal -->
    <div id="cert-modal" class="fixed inset-0 z-50 hidden" role="dialog" aria-modal="true">
      <div id="cert-backdrop" class="fixed inset-0 bg-black/75 backdrop-blur-md transition-opacity duration-300 opacity-0"></div>
      <div class="fixed inset-0 z-10 flex items-center justify-center p-4">
        <div id="cert-container" class="relative max-w-2xl w-full bg-paper-card dark:bg-carbon-card border border-paper-border dark:border-carbon-border rounded-xl overflow-hidden shadow-2xl transition-all duration-300 transform scale-95 opacity-0">
          <button id="close-cert-btn" class="absolute top-3 right-3 z-20 p-2 rounded-full bg-neutral-900/70 text-white hover:bg-neutral-900 transition-colors">
            ${Icons.close}
          </button>
          <div id="cert-content"></div>
        </div>
      </div>
    </div>

    <!-- Toast Notification -->
    <div id="toast" class="fixed bottom-6 right-6 z-50 transform translate-y-16 opacity-0 transition-all duration-300 px-4 py-2.5 rounded-lg bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 text-xs font-mono flex items-center space-x-2 shadow-lg">
      <span>${Icons.check}</span>
      <span id="toast-message">Email copied to clipboard</span>
    </div>
  `

  setupEvents()
}

function setupEvents() {
  // Theme Toggle
  const themeToggle = document.getElementById('theme-toggle')
  if (themeToggle) {
    themeToggle.onclick = () => {
      const isDark = document.documentElement.classList.toggle('dark')
      localStorage.setItem('theme', isDark ? 'dark' : 'light')
    }
  }

  // Filter Buttons
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.onclick = (e) => {
      activeProjectFilter = e.currentTarget.getAttribute('data-filter')
      renderApp()
    }
  })

  // Copy Email Button
  const copyBtn = document.getElementById('copy-email-btn')
  if (copyBtn) {
    copyBtn.onclick = async () => {
      const email = copyBtn.getAttribute('data-email')
      try {
        await navigator.clipboard.writeText(email)
        showToast('Email copied to clipboard: ' + email)
      } catch (err) {
        showToast('Email: ' + email)
      }
    }
  }

  // Project Cards Click
  document.querySelectorAll('.project-card').forEach(card => {
    card.onclick = () => {
      const slug = card.getAttribute('data-slug')
      const project = getSortedProjects().find(p => p.slug === slug)
      if (project) openProjectModal(project)
    }
  })

  // Cert Cards Click
  document.querySelectorAll('.cert-card').forEach(card => {
    card.onclick = () => {
      const id = parseInt(card.getAttribute('data-id'), 10)
      const cert = certifications.find(c => c.id === id)
      if (cert) openCertModal(cert)
    }
  })

  // Modal Closers
  const modalBackdrop = document.getElementById('modal-backdrop')
  if (modalBackdrop) modalBackdrop.onclick = closeProjectModal

  const certBackdrop = document.getElementById('cert-backdrop')
  if (certBackdrop) certBackdrop.onclick = closeCertModal

  const closeCertBtn = document.getElementById('close-cert-btn')
  if (closeCertBtn) closeCertBtn.onclick = closeCertModal

  // Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn')
  const mobileMenu = document.getElementById('mobile-menu')
  const mobileMenuIcon = document.getElementById('mobile-menu-icon')

  function toggleMobileMenu(forceClose = false) {
    if (!mobileMenu || !mobileMenuBtn) return
    const isCurrentlyOpen = !mobileMenu.classList.contains('hidden')
    if (forceClose || isCurrentlyOpen) {
      mobileMenu.classList.add('opacity-0', '-translate-y-2')
      mobileMenu.classList.remove('opacity-100', 'translate-y-0')
      mobileMenuBtn.setAttribute('aria-expanded', 'false')
      if (mobileMenuIcon) mobileMenuIcon.innerHTML = Icons.menu
      setTimeout(() => {
        mobileMenu.classList.add('hidden')
      }, 200)
    } else {
      mobileMenu.classList.remove('hidden')
      mobileMenuBtn.setAttribute('aria-expanded', 'true')
      if (mobileMenuIcon) mobileMenuIcon.innerHTML = Icons.close
      requestAnimationFrame(() => {
        mobileMenu.classList.remove('opacity-0', '-translate-y-2')
        mobileMenu.classList.add('opacity-100', 'translate-y-0')
      })
    }
  }

  if (mobileMenuBtn) {
    mobileMenuBtn.onclick = () => toggleMobileMenu()
  }

  // Close mobile menu when clicking any mobile nav link
  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.onclick = () => toggleMobileMenu(true)
  })

  // Close on window resize if expanded to desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1024) {
      toggleMobileMenu(true)
    }
  })

  // Escape key listener
  document.onkeydown = (e) => {
    if (e.key === 'Escape') {
      toggleMobileMenu(true)
      closeProjectModal()
      closeCertModal()
    }
  }
}

function openProjectModal(project) {
  const modal = document.getElementById('project-modal')
  const backdrop = document.getElementById('modal-backdrop')
  const container = document.getElementById('modal-container')
  const content = document.getElementById('modal-content')
  if (!modal || !content) return

  content.innerHTML = `
    <div class="relative">
      <div class="aspect-[16/9] w-full bg-neutral-900 border-b border-paper-border dark:border-carbon-border overflow-hidden">
        <img src="${project.thumbnail}" alt="${project.title}" class="w-full h-full object-cover" />
      </div>
      <button id="close-modal-btn" class="absolute top-4 right-4 p-2 rounded-full bg-black/60 hover:bg-black/80 text-white transition-colors" aria-label="Close modal">
        ${Icons.close}
      </button>
    </div>

    <div class="p-6 sm:p-8 space-y-6">
      <div class="space-y-2">
        <div class="flex items-center space-x-2 text-xs font-mono text-neutral-500">
          <span class="uppercase">${project.type}</span>
          <span>•</span>
          <span>${project.year}</span>
          <span>•</span>
          <span class="capitalize">${project.status}</span>
        </div>
        <h2 class="font-serif text-3xl font-normal text-neutral-900 dark:text-neutral-100">
          ${project.title}
        </h2>
        <p class="text-sm font-mono text-neutral-600 dark:text-neutral-400">
          Role: ${project.role}
        </p>
      </div>

      <p class="text-base text-neutral-700 dark:text-neutral-300 leading-relaxed font-normal">
        ${project.description}
      </p>

      ${project.highlights && project.highlights.length ? `
        <div class="space-y-2.5 pt-4 border-t border-paper-border dark:border-carbon-border">
          <h4 class="text-xs font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
            Key Accomplishments & Architecture
          </h4>
          <ul class="space-y-2 text-sm text-neutral-700 dark:text-neutral-300">
            ${project.highlights.map(h => `
              <li class="flex items-start space-x-2">
                <span class="text-neutral-400 select-none">•</span>
                <span>${h}</span>
              </li>
            `).join('')}
          </ul>
        </div>
      ` : ''}

      <div class="space-y-2.5 pt-4 border-t border-paper-border dark:border-carbon-border">
        <h4 class="text-xs font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
          Technologies Used
        </h4>
        <div class="flex flex-wrap gap-2">
          ${project.technologies.map(tech => `
            <span class="px-2.5 py-1 text-xs font-mono rounded bg-neutral-100 dark:bg-neutral-900 border border-paper-border dark:border-carbon-border text-neutral-800 dark:text-neutral-200">
              ${tech}
            </span>
          `).join('')}
        </div>
      </div>

      ${(project.links?.github || project.links?.demo) ? `
        <div class="flex items-center space-x-3 pt-6 border-t border-paper-border dark:border-carbon-border">
          ${project.links.github ? `
            <a href="${project.links.github}" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-md bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 text-xs font-mono uppercase tracking-wider font-semibold inline-flex items-center">
              <span>View Source</span>
              ${Icons.arrowUpRight}
            </a>
          ` : ''}
          ${project.links.demo ? `
            <a href="${project.links.demo}" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-md border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-200/50 dark:hover:bg-neutral-800/50 text-xs font-mono uppercase tracking-wider inline-flex items-center">
              <span>Live Demonstration</span>
              ${Icons.arrowUpRight}
            </a>
          ` : ''}
        </div>
      ` : ''}
    </div>
  `

  document.getElementById('close-modal-btn').onclick = closeProjectModal

  modal.classList.remove('hidden')
  document.body.style.overflow = 'hidden'
  requestAnimationFrame(() => {
    backdrop.classList.remove('opacity-0')
    container.classList.remove('opacity-0', 'scale-95')
    container.classList.add('opacity-100', 'scale-100')
  })
}

function closeProjectModal() {
  const modal = document.getElementById('project-modal')
  const backdrop = document.getElementById('modal-backdrop')
  const container = document.getElementById('modal-container')
  if (!modal || modal.classList.contains('hidden')) return

  backdrop.classList.add('opacity-0')
  container.classList.add('opacity-0', 'scale-95')
  container.classList.remove('opacity-100', 'scale-100')

  setTimeout(() => {
    modal.classList.add('hidden')
    document.body.style.overflow = ''
  }, 200)
}

function openCertModal(cert) {
  const modal = document.getElementById('cert-modal')
  const backdrop = document.getElementById('cert-backdrop')
  const container = document.getElementById('cert-container')
  const content = document.getElementById('cert-content')
  if (!modal || !content) return

  content.innerHTML = `
    <div class="aspect-[4/3] w-full bg-neutral-900">
      <img src="${cert.thumbnail}" alt="${cert.title}" class="w-full h-full object-contain" />
    </div>
    <div class="p-5 border-t border-paper-border dark:border-carbon-border bg-paper-card dark:bg-carbon-card">
      <div class="flex items-center justify-between text-xs font-mono text-neutral-500 mb-1">
        <span>${cert.issuer}</span>
        <span>Issued ${cert.issuedYear}</span>
      </div>
      <h3 class="font-serif text-lg font-normal text-neutral-900 dark:text-neutral-100">
        ${cert.title}
      </h3>
    </div>
  `

  modal.classList.remove('hidden')
  document.body.style.overflow = 'hidden'
  requestAnimationFrame(() => {
    backdrop.classList.remove('opacity-0')
    container.classList.remove('opacity-0', 'scale-95')
    container.classList.add('opacity-100', 'scale-100')
  })
}

function closeCertModal() {
  const modal = document.getElementById('cert-modal')
  const backdrop = document.getElementById('cert-backdrop')
  const container = document.getElementById('cert-container')
  if (!modal || modal.classList.contains('hidden')) return

  backdrop.classList.add('opacity-0')
  container.classList.add('opacity-0', 'scale-95')
  container.classList.remove('opacity-100', 'scale-100')

  setTimeout(() => {
    modal.classList.add('hidden')
    document.body.style.overflow = ''
  }, 200)
}

function showToast(message) {
  const toast = document.getElementById('toast')
  const msgEl = document.getElementById('toast-message')
  if (!toast || !msgEl) return

  msgEl.textContent = message
  toast.classList.remove('translate-y-16', 'opacity-0')
  toast.classList.add('translate-y-0', 'opacity-100')

  setTimeout(() => {
    toast.classList.add('translate-y-16', 'opacity-0')
    toast.classList.remove('translate-y-0', 'opacity-100')
  }, 2800)
}

// Live clock updater
setInterval(() => {
  const clock = document.getElementById('clock-display')
  if (clock) clock.textContent = getLocalTime()
}, 30000)

// Initialize
renderApp()

