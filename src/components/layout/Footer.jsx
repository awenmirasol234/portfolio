import React from 'react';
import { bio } from '@/data/bio';
import { navItems, SECTION_IDS } from '@/data/navigation';
import { ArrowUpRightIcon, GitHubIcon, LinkedInIcon, XIcon } from '@/components/ui/Icons';

// Static build and year timestamps computed once at module load
const CURRENT_YEAR = new Date().getFullYear();
const DEPLOY_TIME_PHT = import.meta.env.VITE_DEPLOY_TIME_PHT || '';
const DEPLOY_TIME_ISO = import.meta.env.VITE_DEPLOY_TIME_ISO || '';
const FOOTER_NAV_ITEMS = navItems.filter((item) => item.id !== SECTION_IDS.CONTACT);

function Footer() {
  const xLink = bio.social.x;

  return (
    <footer
      id={SECTION_IDS.CONTACT}
      className="border-t border-paper-border dark:border-carbon-border scroll-mt-28 md:scroll-mt-32"
    >
      <div className="max-w-6xl mx-auto px-6 pt-20 md:pt-28 pb-12 md:pb-16 space-y-16 md:space-y-20">
        {/* Tier 1: Contact / CTA Band */}
        <div className="max-w-3xl space-y-5">
          <span className="text-xs font-mono uppercase tracking-widest text-neutral-600 dark:text-neutral-400">
            {bio.cta.eyebrow}
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-neutral-900 dark:text-neutral-50 tracking-tight">
            {bio.cta.headline}
          </h2>

          <div className="space-y-3 pt-1 max-w-xl">
            <p className="text-xs font-mono uppercase tracking-widest text-neutral-600 dark:text-neutral-400 font-semibold">
              {bio.cta.tagline}
            </p>
            <blockquote className="font-serif text-lg sm:text-xl italic text-neutral-800 dark:text-neutral-200 border-l-2 border-neutral-400 dark:border-neutral-600 pl-4 py-0.5 leading-snug">
              "{bio.cta.quote}"
            </blockquote>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-sans pt-1">
              {bio.cta.description}
            </p>
          </div>

          <div className="pt-3 flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${bio.email}?subject=${encodeURIComponent(bio.cta.emailSubject)}`}
              className="px-6 py-3 rounded-md bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 text-xs font-mono uppercase tracking-wider font-semibold hover:opacity-90 transition-opacity inline-flex items-center space-x-2 shadow-sm"
            >
              <span>{bio.cta.buttonLabel}</span>
            </a>
            <a
              href={`mailto:${bio.email}`}
              className="text-xs sm:text-sm font-mono text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 underline underline-offset-4 decoration-neutral-300 dark:decoration-neutral-700 transition-colors break-all sm:break-normal"
            >
              {bio.email}
            </a>
          </div>
        </div>

        {/* Tier 2: Structured Directory Columns */}
        <div className="pt-12 border-t border-paper-border dark:border-carbon-border grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-10 md:gap-8">
          {/* Column 1: Brand & Status */}
          <div className="sm:col-span-2 md:col-span-5 space-y-3">
            <div>
              <p className="font-serif text-lg font-normal text-neutral-900 dark:text-neutral-100">
                {bio.name}
              </p>
              <p className="text-sm font-sans text-neutral-600 dark:text-neutral-400 mt-0.5">
                {bio.role}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-mono text-neutral-600 dark:text-neutral-400">
              <span>{bio.location}</span>
              <span className="text-neutral-300 dark:text-neutral-700" aria-hidden="true">•</span>
              <span className="inline-flex items-center gap-1.5 text-neutral-700 dark:text-neutral-300">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                {bio.status}
              </span>
            </div>
          </div>

          {/* Column 2: Site Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
              Navigation
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs font-mono">
              {FOOTER_NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Connect & Resources */}
          <div className="md:col-span-4 space-y-3 md:flex md:flex-col md:items-end">
            <h3 className="text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
              Connect
            </h3>
            <div className="flex items-center gap-3">
              <a
                href={bio.social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2.5 rounded-lg border border-paper-border dark:border-carbon-border hover:bg-neutral-200/50 dark:hover:bg-neutral-800/50 transition-colors"
              >
                <GitHubIcon />
              </a>
              <a
                href={bio.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2.5 rounded-lg border border-paper-border dark:border-carbon-border hover:bg-[#0A66C2]/10 hover:border-[#0A66C2]/40 transition-colors"
              >
                <LinkedInIcon />
              </a>
              <a
                href={xLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X / Twitter"
                className="p-2.5 rounded-lg border border-paper-border dark:border-carbon-border hover:bg-neutral-200/50 dark:hover:bg-neutral-800/50 transition-colors"
              >
                <XIcon />
              </a>
            </div>
            <a
              href={bio.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-xs font-mono text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors pt-1 group"
            >
              <span>Download Resume (PDF)</span>
              <ArrowUpRightIcon />
            </a>
          </div>
        </div>

        {/* Tier 3: Bottom Legal & Metadata Bar */}
        <div className="pt-8 border-t border-paper-border dark:border-carbon-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono text-neutral-600 dark:text-neutral-400">
          <p>© {CURRENT_YEAR} {bio.name}. All rights reserved.</p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-neutral-500 dark:text-neutral-500">
            {DEPLOY_TIME_PHT ? (
              <p className="tracking-tight">
                Last updated{' '}
                <time dateTime={DEPLOY_TIME_ISO} title={`Production deployment: ${DEPLOY_TIME_ISO}`}>
                  {DEPLOY_TIME_PHT}
                </time>
              </p>
            ) : null}
            <a
              href="#"
              className="text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
            >
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default React.memo(Footer);
