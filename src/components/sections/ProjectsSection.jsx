import React, { useState, useCallback, Suspense, lazy } from 'react';
import ScrollStack, { ScrollStackItem } from '@/components/ui/ScrollStack';
import { projects } from '@/data/projects';

const ProjectModal = lazy(() => import('./ProjectModal'));
// Preload chunk on user hover/focus before click (bundle-preload)
const preloadProjectModal = () => import('./ProjectModal');

function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);

  const handleOpenProject = useCallback((project) => {
    setSelectedProject(project);
  }, []);

  const handleCloseProject = useCallback(() => {
    setSelectedProject(null);
  }, []);

  return (
    <section id="projects" className="space-y-8 scroll-mt-28 md:scroll-mt-32">
      <div className="pb-4 border-b border-paper-border dark:border-carbon-border">
        <span className="text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
          Catalogue / Index
        </span>
        <h2 className="font-serif text-3xl md:text-4xl font-normal text-neutral-900 dark:text-neutral-50 mt-1">
          Selected Works
        </h2>
      </div>

      {(!projects || projects.length === 0) ? (
        <div className="w-full h-72 flex items-center justify-center rounded-2xl border border-dashed border-paper-border dark:border-carbon-border text-neutral-500 text-xs font-mono">
          No projects match the selected filter.
        </div>
      ) : (
        <div className="relative w-full">
          <ScrollStack
            itemDistance={50}
            itemStackDistance={18}
            stackPosition="17%"
            dimAmount={0.12}
            holdDistance={200}
          >
            {projects.map((project) => (
              <ScrollStackItem
                key={project.slug}
                itemClassName="group cursor-pointer p-5 sm:p-7 md:p-8 h-[440px] md:h-[360px]"
              >
                <div
                  className="h-full flex flex-col md:flex-row items-stretch gap-6 md:gap-8 justify-between"
                  onClick={() => handleOpenProject(project)}
                  onMouseEnter={preloadProjectModal}
                  onFocus={preloadProjectModal}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleOpenProject(project);
                    }
                  }}
                  aria-label={`View details for ${project.title}`}
                >
                  {/* Left Column: Narrative & Meta */}
                  <div className="flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      {/* Badges Row */}
                      <div className="flex items-center space-x-2 text-xs font-mono">
                        {project.featured ? (
                          <>
                            <span className="px-2 py-0.5 text-[10px] font-mono uppercase bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 rounded border border-neutral-300 dark:border-neutral-700">
                              Featured
                            </span>
                            <span className="text-neutral-400 select-none">•</span>
                          </>
                        ) : null}
                        <span className="text-neutral-500 dark:text-neutral-400 uppercase">{project.type}</span>
                        <span className="text-neutral-400 select-none">•</span>
                        <span className="text-neutral-500 dark:text-neutral-400">{project.year}</span>
                      </div>

                      {/* Title */}
                      <h3 className="font-serif text-2xl sm:text-3xl font-normal text-neutral-900 dark:text-neutral-100 group-hover:underline underline-offset-4 decoration-1">
                        {project.title}
                      </h3>

                      {/* Description */}
                      <p className="text-sm text-neutral-600 dark:text-neutral-400 line-clamp-2 sm:line-clamp-3 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    <div className="space-y-3 pt-2">
                      {/* Technology Badges */}
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.slice(0, 5).map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 text-[11px] font-mono text-neutral-600 dark:text-neutral-400 bg-neutral-100 dark:bg-neutral-900 rounded border border-paper-border dark:border-carbon-border"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 5 ? (
                          <span className="px-1.5 py-0.5 text-[11px] font-mono text-neutral-400">
                            +{project.technologies.length - 5}
                          </span>
                        ) : null}
                      </div>

                      {/* CTA link hint */}
                      <div className="flex items-center text-xs font-mono text-neutral-800 dark:text-neutral-200 group-hover:text-neutral-950 dark:group-hover:text-white transition-colors pt-1">
                        <span>View project details</span>
                        <span className="ml-1.5 transition-transform group-hover:translate-x-1">→</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Visual Thumbnail */}
                  <div className="w-full md:w-5/12 h-44 sm:h-52 md:h-full rounded-xl overflow-hidden border border-paper-border dark:border-carbon-border bg-neutral-100 dark:bg-neutral-950 relative flex-shrink-0">
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>
              </ScrollStackItem>
            ))}
          </ScrollStack>
        </div>
      )}

      {/* Co-located Portaled Project Details Modal */}
      {selectedProject ? (
        <Suspense fallback={null}>
          <ProjectModal
            project={selectedProject}
            onClose={handleCloseProject}
          />
        </Suspense>
      ) : null}
    </section>
  );
}

export default React.memo(ProjectsSection);
