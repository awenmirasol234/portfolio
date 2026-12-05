import React, { useEffect, useRef, useState } from 'react';
import { bio } from '@/data/bio';
import { SECTION_IDS } from '@/data/navigation';
import { ArrowUpRightIcon, GitHubIcon, LinkedInIcon, XIcon } from '@/components/ui/Icons';

const CURRENT_YEAR = new Date().getFullYear();
const COPY_FEEDBACK_MS = 2000;
const FORM_ENDPOINT = 'https://formspree.io/f/mvzbpqkk';

function Footer() {
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef(null);
  const bookingUrl = bio.cta.bookingUrl?.trim();
  const ctaHref =
    bookingUrl || `mailto:${bio.email}?subject=${encodeURIComponent(bio.cta.emailSubject)}`;

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard?.writeText(bio.email);
      setCopied(true);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
        copyTimerRef.current = null;
      }, COPY_FEEDBACK_MS);
    } catch {
      // Clipboard unavailable (e.g. non-secure context); mailto link remains available
    }
  };

  return (
    <footer
      id={SECTION_IDS.CONTACT}
      className="scroll-mt-28 md:scroll-mt-32"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="border-t border-paper-border dark:border-carbon-border pt-20 md:pt-28 pb-12 space-y-14 md:space-y-16">
          <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,0.8fr)] lg:gap-16">
            <div className="max-w-3xl space-y-5">
              <span className="text-xs font-mono uppercase tracking-widest text-neutral-600 dark:text-neutral-400">
                {bio.cta.eyebrow}
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-neutral-900 dark:text-neutral-50 tracking-tight">
                {bio.cta.headline}
              </h2>

              {bio.cta.description ? (
                <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed font-sans max-w-xl">
                  {bio.cta.description}
                </p>
              ) : null}

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href={ctaHref}
                  target={bookingUrl ? '_blank' : undefined}
                  rel={bookingUrl ? 'noopener noreferrer' : undefined}
                  className="px-6 py-3 rounded-md bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 text-xs font-mono uppercase tracking-wider font-semibold hover:opacity-90 transition-opacity inline-flex items-center space-x-2 shadow-sm"
                >
                  <span>{bio.cta.buttonLabel}</span>
                </a>
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={`mailto:${bio.email}`}
                    className="text-xs sm:text-sm font-mono text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 underline underline-offset-4 decoration-neutral-300 dark:decoration-neutral-700 transition-colors break-all sm:break-normal"
                  >
                    {bio.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-live="polite"
                    className="px-2.5 py-1 rounded border border-paper-border dark:border-carbon-border text-xs font-mono text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 hover:bg-neutral-200/50 dark:hover:bg-neutral-800/50 transition-colors"
                  >
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>
            </div>

            <div className="border-l-0 border-paper-border dark:border-carbon-border lg:border-l lg:pl-10">
              <div className="space-y-2">
                <h3 className="font-serif text-2xl font-normal text-neutral-900 dark:text-neutral-100">
                  Send a message
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  Have a project in mind? Let’s talk.
                </p>
              </div>

              <form
                action={FORM_ENDPOINT}
                method="POST"
                className="mt-8 space-y-5"
              >
                <input type="hidden" name="_subject" value={bio.cta.emailSubject} />

                <div className="space-y-2">
                  <label
                    htmlFor="contact-name"
                    className="text-xs font-mono text-neutral-600 dark:text-neutral-400"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    className="w-full rounded-md border border-paper-border dark:border-carbon-border bg-transparent px-3.5 py-3 text-sm text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 dark:placeholder:text-neutral-600 focus:border-neutral-900 dark:focus:border-neutral-100 focus:outline-none focus:ring-2 focus:ring-neutral-900/10 dark:focus:ring-neutral-100/10"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-email"
                    className="text-xs font-mono text-neutral-600 dark:text-neutral-400"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    className="w-full rounded-md border border-paper-border dark:border-carbon-border bg-transparent px-3.5 py-3 text-sm text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 dark:placeholder:text-neutral-600 focus:border-neutral-900 dark:focus:border-neutral-100 focus:outline-none focus:ring-2 focus:ring-neutral-900/10 dark:focus:ring-neutral-100/10"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-message"
                    className="text-xs font-mono text-neutral-600 dark:text-neutral-400"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="5"
                    required
                    className="w-full resize-y rounded-md border border-paper-border dark:border-carbon-border bg-transparent px-3.5 py-3 text-sm text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 dark:placeholder:text-neutral-600 focus:border-neutral-900 dark:focus:border-neutral-100 focus:outline-none focus:ring-2 focus:ring-neutral-900/10 dark:focus:ring-neutral-100/10"
                  />
                </div>

                <button
                  type="submit"
                  className="group inline-flex items-center rounded-md bg-neutral-900 px-5 py-3 text-xs font-mono uppercase tracking-wider font-semibold text-white transition-opacity hover:opacity-90 dark:bg-neutral-100 dark:text-neutral-900"
                >
                  <span>Send message</span>
                  <ArrowUpRightIcon />
                </button>
              </form>
            </div>
          </div>

          <div className="pt-10 border-t border-paper-border dark:border-carbon-border space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <p className="font-serif text-lg font-normal text-neutral-900 dark:text-neutral-100">
                  {bio.name}
                </p>
                <p className="text-xs font-mono text-neutral-500 dark:text-neutral-400 mt-0.5">
                  {bio.role} · {bio.location}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={bio.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-2 rounded-lg border border-paper-border dark:border-carbon-border hover:bg-neutral-200/50 dark:hover:bg-neutral-800/50 transition-colors"
                >
                  <GitHubIcon />
                </a>
                <a
                  href={bio.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-2 rounded-lg border border-paper-border dark:border-carbon-border hover:bg-[#0A66C2]/10 hover:border-[#0A66C2]/40 transition-colors"
                >
                  <LinkedInIcon />
                </a>
                <a
                  href={bio.social.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X / Twitter"
                  className="p-2 rounded-lg border border-paper-border dark:border-carbon-border hover:bg-neutral-200/50 dark:hover:bg-neutral-800/50 transition-colors"
                >
                  <XIcon />
                </a>
                <a
                  href={bio.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-3 py-2 rounded-lg border border-paper-border dark:border-carbon-border text-xs font-mono text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 hover:bg-neutral-200/50 dark:hover:bg-neutral-800/50 transition-colors"
                >
                  <span>Resume</span>
                  <ArrowUpRightIcon />
                </a>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono text-neutral-500 dark:text-neutral-400">
              <p>© {CURRENT_YEAR} {bio.name}</p>
              <a
                href="#"
                className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
              >
                Back to top ↑
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default React.memo(Footer);
