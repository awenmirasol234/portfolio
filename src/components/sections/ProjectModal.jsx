import { memo } from 'react';
import Modal from '@/components/ui/Modal';
import ImageCarousel from '@/components/ui/ImageCarousel';
import { ArrowUpRightIcon } from '@/components/ui/Icons';
import { getProjectImages } from '@/data/projects';

function ProjectModal({ project, onClose }) {
  if (!project) return null;

  const projectImages = getProjectImages(project);

  let capstoneBadge = null;
  if (project.capstone) {
    capstoneBadge = (
      <>
        <span className="px-2 py-0.5 text-[10px] font-mono uppercase bg-neutral-100 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 rounded border border-paper-border dark:border-carbon-border">
          Capstone
        </span>
        <span>•</span>
      </>
    );
  }

  let highlightsSection = null;
  if (project.highlights && project.highlights.length > 0) {
    highlightsSection = (
      <div className="space-y-2.5 pt-4 border-t border-paper-border dark:border-carbon-border">
        <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
          Technical Highlights
        </h4>
        <ul className="space-y-2 text-sm text-neutral-700 dark:text-neutral-300">
          {project.highlights.map((h, i) => (
            <li key={i} className="flex items-start space-x-2">
              <span className="text-neutral-400 select-none">•</span>
              <span>{h}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  let githubLink = null;
  if (project.links?.github) {
    githubLink = (
      <a
        href={project.links.github}
        target="_blank"
        rel="noopener noreferrer"
        className="px-4 py-2 rounded-md bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 text-xs font-mono uppercase tracking-wider font-semibold inline-flex items-center"
      >
        <span>View Source</span>
        <ArrowUpRightIcon />
      </a>
    );
  }

  let demoLink = null;
  if (project.links?.demo) {
    demoLink = (
      <a
        href={project.links.demo}
        target="_blank"
        rel="noopener noreferrer"
        className="px-4 py-2 rounded-md border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-200/50 dark:hover:bg-neutral-800/50 text-xs font-mono uppercase tracking-wider inline-flex items-center"
      >
        <span>Live Demo</span>
        <ArrowUpRightIcon />
      </a>
    );
  }

  let linksSection;
  if (project.links?.github || project.links?.demo) {
    linksSection = (
      <div className="flex items-center space-x-3 pt-6 border-t border-paper-border dark:border-carbon-border">
        {githubLink}
        {demoLink}
      </div>
    );
  } else {
    linksSection = (
      <div className="pt-6 border-t border-paper-border dark:border-carbon-border">
        <p className="text-sm text-neutral-600 dark:text-neutral-400">
          Source code is not publicly available for this project.
        </p>
      </div>
    );
  }

  return (
    <Modal
      isOpen={true}
      onClose={onClose}
      maxWidth="max-w-3xl"
      ariaLabel={project.title}
    >
      <ImageCarousel
        key={project.slug}
        images={projectImages}
        title={project.title}
        aspectRatio="aspect-[16/9]"
        renderBottomBar={() => null}
        renderBelow={({ currentIndex, count, goTo, items }) => {
          if (count < 2) return null;

          return (
            <div
              className="flex gap-2 overflow-x-auto px-4 py-3 bg-neutral-50 dark:bg-neutral-950 border-b border-paper-border dark:border-carbon-border"
              role="group"
              aria-label={`${project.title} images`}
            >
              {items.map((item, index) => {
                let thumbnailClassName =
                  'relative w-20 h-12 shrink-0 overflow-hidden rounded-md border bg-neutral-100 dark:bg-neutral-900 transition-[border-color,opacity] duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500 dark:focus-visible:ring-neutral-400';

                if (index === currentIndex) {
                  thumbnailClassName += ' border-neutral-900 dark:border-neutral-100 ring-2 ring-neutral-900/20 dark:ring-neutral-100/30';
                } else {
                  thumbnailClassName += ' border-paper-border dark:border-carbon-border opacity-70 hover:opacity-100';
                }

                return (
                  <button
                    key={item.src || index}
                    type="button"
                    onClick={(event) => goTo(index, event)}
                    aria-label={`View image ${index + 1} of ${count}`}
                    aria-pressed={index === currentIndex}
                    className={thumbnailClassName}
                  >
                    <img
                      src={item.src}
                      alt=""
                      className="w-full h-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                  </button>
                );
              })}
            </div>
          );
        }}
      />

      <div className="p-6 sm:p-8 space-y-6">
        <div className="space-y-2">
          <div className="flex items-center space-x-2 text-xs font-mono text-neutral-500">
            {capstoneBadge}
            <span className="uppercase">{project.type}</span>
            <span>•</span>
            <span>{project.year}</span>
            <span>•</span>
            <span className="capitalize">{project.status}</span>
          </div>
          <h2 className="font-serif text-3xl font-normal text-neutral-900 dark:text-neutral-100">
            {project.title}
          </h2>
          <p className="text-sm font-mono text-neutral-600 dark:text-neutral-400">
            Role: {project.role}
          </p>
        </div>

        <p className="text-base text-neutral-700 dark:text-neutral-300 leading-relaxed font-normal">
          {project.description}
        </p>

        {highlightsSection}

        <div className="space-y-2.5 pt-4 border-t border-paper-border dark:border-carbon-border">
          <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
            Tech Stack & Tools
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 text-xs font-mono rounded bg-neutral-100 dark:bg-neutral-900 border border-paper-border dark:border-carbon-border text-neutral-800 dark:text-neutral-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {linksSection}
      </div>
    </Modal>
  );
}

export default memo(ProjectModal);
