import React, { useState, useCallback, Suspense, lazy } from 'react';
import ScrollStack, { ScrollStackItem } from '@/components/ui/ScrollStack';
import SectionHeader from '@/components/ui/SectionHeader';
import { projects, defaultServiceHighlights, getProjectImages } from '@/data/projects';
import { SECTION_IDS } from '@/data/navigation';
import { ArrowUpRightIcon, ServiceIcon } from '@/components/ui/Icons';
import { preloadImage } from '@/lib/imageCache';

const ProjectModal = lazy(() => import('@/components/modals/ProjectModal'));
const preloadProjectModal = () => import('@/components/modals/ProjectModal');

function handleWarmProject(project) {
  preloadProjectModal();
  preloadImage(getProjectImages(project)[0]);
}

function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);

  const handleOpenProject = useCallback((project) => {
    setSelectedProject(project);
  }, []);

  const handleCloseProject = useCallback(() => {
    setSelectedProject(null);
  }, []);

  return (
    <section id={SECTION_IDS.PROJECTS} className="space-y-8 scroll-mt-28 md:scroll-mt-32">
      <SectionHeader eyebrow="Case Studies" title="What I’ve Built" />

      {(!projects || projects.length === 0) ? (
        <div className="w-full h-72 flex items-center justify-center rounded-2xl border border-dashed border-paper-border dark:border-carbon-border text-neutral-500 text-xs font-mono">
          No projects available.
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
            {projects.map((project, index) => {
              const highlights = project.serviceHighlights || defaultServiceHighlights;
              let imagePriority = 'low';
              let imageLoading = 'lazy';
              if (index === 0) imagePriority = 'high';
              if (index === 0) imageLoading = 'eager';

              return (
                <ScrollStackItem
                  key={project.slug}
                  itemClassName="group cursor-pointer p-5 sm:p-6 md:p-7 h-[460px] sm:h-[420px] md:h-[380px]"
                >
                  <div
                    className="h-full flex flex-col justify-between"
                    onClick={() => handleOpenProject(project)}
                    onMouseEnter={() => handleWarmProject(project)}
                    onFocus={() => handleWarmProject(project)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleOpenProject(project);
                      }
                    }}
                  >
                    <div className="flex-1 min-h-0 flex flex-col md:flex-row items-stretch gap-5 md:gap-8 justify-between">
                      <div className="flex-1 flex flex-col justify-between space-y-3 min-h-0">
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2 text-xs font-mono">
                            {project.featured ? (
                              <>
                                <span className="px-2 py-0.5 text-[10px] font-mono uppercase bg-featured-light dark:bg-featured-dark text-featured-text-light dark:text-featured-text-dark rounded border border-featured-border-light dark:border-featured-border-dark">
                                  Featured
                                </span>
                                <span className="text-neutral-400 select-none">•</span>
                              </>
                            ) : null}
                            {project.capstone ? (
                              <>
                                <span className="px-2 py-0.5 text-[10px] font-mono uppercase bg-neutral-100 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 rounded border border-paper-border dark:border-carbon-border">
                                  Capstone
                                </span>
                                <span className="text-neutral-400 select-none">•</span>
                              </>
                            ) : null}
                            <span className="text-neutral-600 dark:text-neutral-400 uppercase">{project.type}</span>
                            <span className="text-neutral-400 select-none">•</span>
                            <span className="text-neutral-600 dark:text-neutral-400">{project.year}</span>
                          </div>

                          <h3 className="font-serif text-2xl sm:text-3xl font-normal text-neutral-900 dark:text-neutral-100 group-hover:underline underline-offset-4 decoration-1">
                            {project.title}
                          </h3>

                          <p className="text-sm text-neutral-600 dark:text-neutral-400 line-clamp-2 sm:line-clamp-3 leading-relaxed">
                            {project.description}
                          </p>
                        </div>
                      </div>

                      <div className="w-full md:w-5/12 h-36 sm:h-44 md:h-full rounded-xl md:rounded-tr-none overflow-hidden border border-paper-border dark:border-carbon-border bg-neutral-100 dark:bg-neutral-950 relative flex-shrink-0">
                        <img
                          src={project.thumbnail}
                          alt={project.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 transform-gpu"
                          loading={imageLoading}
                          fetchPriority={imagePriority}
                          decoding="async"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute bottom-2.5 right-2.5 w-7 h-7 rounded-full bg-black/70 border border-white/15 text-white/90 grid place-items-center transition-transform duration-200 group-hover:scale-105"
                        >
                          <ArrowUpRightIcon className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </div>

                    <div className="border-t border-paper-border dark:border-carbon-border my-3 sm:my-3.5" />

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-2.5 sm:gap-y-0 sm:divide-x sm:divide-paper-border sm:dark:divide-carbon-border">
                      {highlights.map((item, idx) => (
                        <div
                          key={idx}
                          className={`flex items-center gap-2 sm:gap-2.5 min-w-0 ${
                            idx % 2 === 1
                              ? 'border-l border-paper-border dark:border-carbon-border pl-3 sm:border-l-0 sm:pl-3 md:pl-4'
                              : 'pr-2 sm:pr-0 sm:px-3 md:px-4 sm:first:pl-0'
                          } sm:last:pr-0`}
                        >
                          <div className="text-neutral-500 dark:text-neutral-400 flex-shrink-0">
                            <ServiceIcon name={item.icon} className="w-4 h-4" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-mono font-medium text-neutral-800 dark:text-neutral-200 truncate">
                              {item.title}
                            </p>
                            <p className="text-[11px] font-sans text-neutral-500 dark:text-neutral-400 truncate">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </ScrollStackItem>
              );
            })}
          </ScrollStack>
        </div>
      )}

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
