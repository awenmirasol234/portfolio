import { memo } from 'react';
import { projects, getProjectImages } from '@/data/projects';
import { ArrowUpRightIcon } from '@/components/ui/Icons';

function ProjectLinks({ project }) {
  if (!project.links?.github && !project.links?.demo) {
    return (
      <p className="text-sm text-neutral-600 dark:text-neutral-400">
        Source code is not publicly available for this project.
      </p>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      {project.links.github ? (
        <a
          href={project.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 rounded-md bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 text-xs font-mono uppercase tracking-wider font-semibold inline-flex items-center gap-1.5"
        >
          <span>View Source</span>
          <ArrowUpRightIcon />
        </a>
      ) : null}
      {project.links.demo ? (
        <a
          href={project.links.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 rounded-md border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-200/50 dark:hover:bg-neutral-800/50 text-xs font-mono uppercase tracking-wider font-semibold inline-flex items-center gap-1.5"
        >
          <span>Live Demo</span>
          <ArrowUpRightIcon />
        </a>
      ) : null}
    </div>
  );
}

function ProjectPage({ project }) {
  const otherProjects = projects.filter((item) => item.slug !== project?.slug);

  if (!project) {
    return (
      <section id="top" className="space-y-10">
        <nav aria-label="Breadcrumb" className="text-xs font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
          <a href="/" className="hover:text-neutral-900 dark:hover:text-neutral-100">Home</a>
          <span aria-hidden="true"> / </span>
          <a href="/#projects" className="hover:text-neutral-900 dark:hover:text-neutral-100">Projects</a>
        </nav>
        <h1 className="font-serif text-4xl sm:text-5xl font-normal text-neutral-900 dark:text-neutral-100">
          Project not found
        </h1>
        <p className="text-base text-neutral-700 dark:text-neutral-300 leading-relaxed max-w-2xl">
          This project page does not exist. Browse the projects below instead.
        </p>
        <ul className="space-y-2">
          {projects.map((item) => (
            <li key={item.slug}>
              <a href={`/projects/${item.slug}/`} className="text-neutral-900 dark:text-neutral-100 underline underline-offset-4">
                {item.title}
              </a>
            </li>
          ))}
        </ul>
      </section>
    );
  }

  const images = getProjectImages(project);

  return (
    <section id="top" className="space-y-10">
      <nav aria-label="Breadcrumb" className="text-xs font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
        <a href="/" className="hover:text-neutral-900 dark:hover:text-neutral-100">Home</a>
        <span aria-hidden="true"> / </span>
        <a href="/#projects" className="hover:text-neutral-900 dark:hover:text-neutral-100">Projects</a>
        <span aria-hidden="true"> / </span>
        <span aria-current="page" className="text-neutral-900 dark:text-neutral-100">{project.title}</span>
      </nav>

      <header className="space-y-4">
        <p className="text-xs font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
          {project.capstone ? 'Capstone · ' : ''}
          <span className="capitalize">{project.type}</span> · {project.year} · <span className="capitalize">{project.status}</span>
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal leading-tight text-neutral-900 dark:text-neutral-100">
          {project.title}
        </h1>
        <p className="text-sm font-mono text-neutral-600 dark:text-neutral-400">
          Role: {project.role}
        </p>
        <p className="text-base sm:text-lg text-neutral-700 dark:text-neutral-300 leading-relaxed max-w-3xl">
          {project.description}
        </p>
      </header>

      {images.length > 0 ? (
        <div className="space-y-4">
          {images.map((src, index) => (
            <img
              key={src}
              src={src}
              alt={`${project.title} — project screenshot ${index + 1} of ${images.length}`}
              loading={index === 0 ? 'eager' : 'lazy'}
              fetchPriority={index === 0 ? 'high' : 'auto'}
              decoding="async"
              className="w-full rounded-2xl border border-paper-border dark:border-carbon-border object-cover"
            />
          ))}
        </div>
      ) : null}

      {project.highlights && project.highlights.length > 0 ? (
        <div className="space-y-3">
          <h2 className="font-serif text-2xl font-normal text-neutral-900 dark:text-neutral-100">
            Features &amp; highlights
          </h2>
          <ul className="space-y-2 text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
            {project.highlights.map((highlight) => (
              <li key={highlight} className="flex items-start gap-2">
                <span aria-hidden="true" className="text-neutral-400 select-none">•</span>
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="space-y-3 border-t border-paper-border dark:border-carbon-border pt-6">
        <h2 className="font-serif text-2xl font-normal text-neutral-900 dark:text-neutral-100">
          Technologies
        </h2>
        <ul className="flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="px-2.5 py-1 text-xs font-mono rounded bg-paper-subtle dark:bg-carbon-subtle border border-paper-border dark:border-carbon-border text-neutral-800 dark:text-neutral-200"
            >
              {tech}
            </li>
          ))}
        </ul>
        <p className="text-sm text-neutral-600 dark:text-neutral-400 pt-2">
          See the full <a href="/#skills" className="underline underline-offset-4 hover:text-neutral-900 dark:hover:text-neutral-100">skills list</a> or{' '}
          <a href="/#contact" className="underline underline-offset-4 hover:text-neutral-900 dark:hover:text-neutral-100">discuss a similar project</a>.
        </p>
      </div>

      <div className="border-t border-paper-border dark:border-carbon-border pt-6">
        <ProjectLinks project={project} />
      </div>

      <nav aria-label="More projects" className="space-y-4 border-t border-paper-border dark:border-carbon-border pt-8">
        <h2 className="font-serif text-2xl font-normal text-neutral-900 dark:text-neutral-100">
          More projects
        </h2>
        <ul className="grid gap-2 sm:grid-cols-2">
          {otherProjects.map((item) => (
            <li key={item.slug}>
              <a
                href={`/projects/${item.slug}/`}
                className="block rounded-xl border border-paper-border dark:border-carbon-border bg-paper-card dark:bg-carbon-card px-4 py-3 text-sm text-neutral-900 dark:text-neutral-100 transition-colors hover:border-neutral-400 dark:hover:border-neutral-600"
              >
                {item.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}

export default memo(ProjectPage);
