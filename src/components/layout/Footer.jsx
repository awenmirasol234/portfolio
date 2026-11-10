import React from 'react';
import { bio } from '@/data/bio';
import { SECTION_IDS } from '@/data/navigation';
import { GitHubIcon, LinkedInIcon, XIcon } from '@/components/ui/Icons';

// Static build and year timestamps computed once at module load
const CURRENT_YEAR = new Date().getFullYear();
const DEPLOY_TIME_PHT = import.meta.env.VITE_DEPLOY_TIME_PHT || '';
const DEPLOY_TIME_ISO = import.meta.env.VITE_DEPLOY_TIME_ISO || '';

function Footer() {
  const xLink = bio.social.x;

  return (
    <footer id={SECTION_IDS.CONTACT} className="pt-20 md:pt-28 pb-16 md:pb-24 border-t border-paper-border dark:border-carbon-border space-y-12 scroll-mt-28 md:scroll-mt-32">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        <div className="md:col-span-7 lg:col-span-8 space-y-5">
          <span className="text-xs font-mono uppercase tracking-widest text-neutral-600 dark:text-neutral-400">
            Inquiries · Free Systems Session
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-neutral-900 dark:text-neutral-50 tracking-tight">
            Turning complex problems into simple solutions.
          </h2>

          <div className="space-y-3 pt-1 max-w-xl">
            <p className="text-xs font-mono uppercase tracking-widest text-neutral-600 dark:text-neutral-400 font-semibold">
              No Clutter. No Complexity. Just Results.
            </p>
            <blockquote className="font-serif text-lg sm:text-xl italic text-neutral-800 dark:text-neutral-200 border-l-2 border-neutral-400 dark:border-neutral-600 pl-4 py-0.5 leading-snug">
              "Efficiency Comes from Better Systems, Not More Effort."
            </blockquote>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-sans pt-1">
              Book a free session to diagnose your bottlenecks and map out reliable, automated web and mobile software that simply gets work done.
            </p>
          </div>

          <div className="pt-3 flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${bio.email}?subject=Free%20Systems%20Session%20Inquiry`}
              className="px-6 py-3 rounded-md bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 text-xs font-mono uppercase tracking-wider font-semibold hover:opacity-90 transition-opacity inline-flex items-center space-x-2 shadow-sm"
            >
              <span>Book Free Session →</span>
            </a>
            <a
              href={`mailto:${bio.email}`}
              className="text-xs sm:text-sm font-mono text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 underline underline-offset-4 decoration-neutral-300 dark:decoration-neutral-700 transition-colors break-all sm:break-normal"
            >
              {bio.email}
            </a>
          </div>
        </div>

        <div className="md:col-span-5 lg:col-span-4 flex flex-col md:items-end justify-between space-y-8 md:min-h-[260px]">
          <div className="flex items-center space-x-4">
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
              className="p-2.5 rounded-lg border border-paper-border dark:border-carbon-border hover:bg-neutral-200/50 dark:hover:bg-neutral-800/50 transition-colors"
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

          <div className="text-xs font-mono text-neutral-600 dark:text-neutral-400 text-left md:text-right space-y-1">
            <p>© {CURRENT_YEAR} {bio.name}. All rights reserved.</p>
            {DEPLOY_TIME_PHT ? (
              <p className="text-[11px] text-neutral-600 dark:text-neutral-500 tracking-tight">
                Last updated{' '}
                <time dateTime={DEPLOY_TIME_ISO} title={`Production deployment: ${DEPLOY_TIME_ISO}`}>
                  {DEPLOY_TIME_PHT}
                </time>
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default React.memo(Footer);
