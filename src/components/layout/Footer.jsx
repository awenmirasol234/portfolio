import React from 'react';
import { bio } from '../../../data/index.js';
import { GitHubIcon, LinkedInIcon, XIcon } from '../common/Icons';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const xLink = bio.social.x || bio.social.facebook;

  return (
    <footer id="contact" className="pt-20 md:pt-28 pb-16 md:pb-24 border-t border-paper-border dark:border-carbon-border space-y-12 scroll-mt-28 md:scroll-mt-32">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        <div className="md:col-span-6 space-y-4">
          <span className="text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
            Inquiries
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-normal text-neutral-900 dark:text-neutral-50">
            Let's create together.
          </h2>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 max-w-md leading-relaxed">
            Open for full-stack engineering roles, mobile projects, and technical collaborations. Reach out via email or connect on socials.
          </p>
          <div className="pt-2">
            <a
              href={`mailto:${bio.email}`}
              className="text-lg md:text-xl font-serif underline underline-offset-8 decoration-1 text-neutral-900 dark:text-neutral-100 hover:opacity-75 transition-opacity"
            >
              {bio.email}
            </a>
          </div>
        </div>

        <div className="md:col-span-6 flex flex-col md:items-end justify-between space-y-8">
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

          <div className="text-xs font-mono text-neutral-500 dark:text-neutral-400 text-left md:text-right space-y-1">
            <p>© {currentYear} {bio.name}. All rights reserved.</p>
            <p>Designed with Modern Editorial Monochromatic minimalism.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

