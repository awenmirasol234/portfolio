import { ArrowUpRightIcon } from '@/components/ui/Icons';

export function ProjectLinks({ project }) {
  const githubUrl = project.links?.github;
  const demoUrl = project.links?.demo;

  if (!githubUrl && !demoUrl) {
    return (
      <p className="text-sm text-neutral-600 dark:text-neutral-400">
        Source code not publicly available for this project.
      </p>
    );
  }

  let githubLink = null;
  if (githubUrl) {
    githubLink = (
      <a
        href={githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="px-4 py-2 rounded-md bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 text-xs font-mono uppercase tracking-wider font-semibold inline-flex items-center gap-1.5"
      >
        <span>View Source</span>
        <ArrowUpRightIcon />
      </a>
    );
  }

  let demoLink = null;
  if (demoUrl) {
    demoLink = (
      <a
        href={demoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="px-4 py-2 rounded-md border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-200/50 dark:hover:bg-neutral-800/50 text-xs font-mono uppercase tracking-wider font-semibold inline-flex items-center gap-1.5"
      >
        <span>Live Demo</span>
        <ArrowUpRightIcon />
      </a>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      {githubLink}
      {demoLink}
    </div>
  );
}

export function ProjectHighlights({ highlights }) {
  if (!highlights || highlights.length === 0) {
    return null;
  }

  return (
    <ul className="space-y-2 text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
      {highlights.map((highlight) => (
        <li key={highlight} className="flex items-start gap-2">
          <span aria-hidden="true" className="text-neutral-400 select-none">•</span>
          <span>{highlight}</span>
        </li>
      ))}
    </ul>
  );
}
