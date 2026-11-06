import React from 'react';
import { bio } from '../../../data/index.js';
import { ArrowUpRightIcon, CopyIcon, CheckIcon } from '../common/Icons';
import AnimatedContent from '../ui/AnimatedContent';

export default function Hero({ onCopyEmail, copied }) {
  return (
    <section className="min-h-[calc(100dvh-5rem)] flex flex-col justify-center py-12 sm:py-16 md:py-20 isolate relative w-full space-y-8">
      <AnimatedContent
        trigger="mount"
        distance={30}
        duration={0.9}
        stagger={0.12}
        ease="power3.out"
        className="space-y-6 max-w-4xl"
      >
        <div className="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
          <span>{bio.location}</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-normal leading-[1.06] tracking-tight text-neutral-900 dark:text-neutral-50 break-words">
          Full-Stack Developer building software that <span className="italic font-light">delivers</span>.
        </h1>
        <p className="text-lg sm:text-xl text-neutral-600 dark:text-neutral-400 font-normal leading-relaxed max-w-2xl pt-2">
          {bio.bio}
        </p>
      </AnimatedContent>

      {/* Quick Action Row */}
      <AnimatedContent
        trigger="mount"
        distance={25}
        duration={0.8}
        delay={0.35}
        ease="power3.out"
      >
        <div className="flex flex-wrap items-center gap-3 pt-4">
          <a
            href="#projects"
            className="px-6 py-3 rounded-md bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 text-xs font-mono uppercase tracking-wider font-semibold hover:opacity-90 transition-opacity"
          >
            Explore Work ↓
          </a>
          <a
            href="#about"
            className="px-5 py-3 rounded-md border border-paper-border dark:border-carbon-border hover:bg-neutral-200/50 dark:hover:bg-neutral-800/50 text-xs font-mono uppercase tracking-wider transition-colors inline-flex items-center"
          >
            <span>About Profile</span>
          </a>
          <a
            href={bio.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-3 rounded-md border border-paper-border dark:border-carbon-border hover:bg-neutral-200/50 dark:hover:bg-neutral-800/50 text-xs font-mono uppercase tracking-wider transition-colors inline-flex items-center"
          >
            <span>Resume (PDF)</span>
            <ArrowUpRightIcon />
          </a>
          <button
            onClick={() => onCopyEmail(bio.email)}
            className="px-5 py-3 rounded-md border border-paper-border dark:border-carbon-border hover:bg-neutral-200/50 dark:hover:bg-neutral-800/50 text-xs font-mono uppercase tracking-wider transition-colors inline-flex items-center space-x-2"
          >
            {copied ? <CheckIcon className="w-3.5 h-3.5" /> : <CopyIcon className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy Email'}</span>
          </button>
        </div>
      </AnimatedContent>
    </section>
  );
}

