import React, { useEffect } from 'react';
import { CloseIcon, ArrowUpRightIcon } from './Icons';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 animate-fadeIn"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="fixed inset-0 z-10 overflow-y-auto flex items-center justify-center p-4 sm:p-6 md:p-10">
        <div
          className="relative w-full max-w-3xl rounded-2xl bg-paper-card dark:bg-carbon-card border border-paper-border dark:border-carbon-border shadow-2xl overflow-hidden transition-all duration-300 transform animate-modalEnter"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header Image */}
          <div className="relative">
            <div className="aspect-[16/9] w-full bg-neutral-900 border-b border-paper-border dark:border-carbon-border overflow-hidden">
              <img
                src={project.thumbnail}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            </div>
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full bg-black/60 hover:bg-black/80 text-white transition-colors"
              aria-label="Close modal"
            >
              <CloseIcon className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Body */}
          <div className="p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-xs font-mono text-neutral-500">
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

            {project.highlights && project.highlights.length > 0 && (
              <div className="space-y-2.5 pt-4 border-t border-paper-border dark:border-carbon-border">
                <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  Key Accomplishments & Architecture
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
            )}

            <div className="space-y-2.5 pt-4 border-t border-paper-border dark:border-carbon-border">
              <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                Technologies Used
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

            {(project.links?.github || project.links?.demo) && (
              <div className="flex items-center space-x-3 pt-6 border-t border-paper-border dark:border-carbon-border">
                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-md bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 text-xs font-mono uppercase tracking-wider font-semibold inline-flex items-center"
                  >
                    <span>View Source</span>
                    <ArrowUpRightIcon />
                  </a>
                )}
                {project.links.demo && (
                  <a
                    href={project.links.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-md border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-200/50 dark:hover:bg-neutral-800/50 text-xs font-mono uppercase tracking-wider inline-flex items-center"
                  >
                    <span>Live Demonstration</span>
                    <ArrowUpRightIcon />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
