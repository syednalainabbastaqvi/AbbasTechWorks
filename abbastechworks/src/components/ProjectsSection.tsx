import { useState } from 'react';
import { ArrowUpRight, Layers } from 'lucide-react';
import { PROJECT_FILTERS, PROJECTS } from '../data/portfolioData';
import type { ProjectCategory, ProjectItem } from '../types/portfolio';
import { useReveal } from '../hooks/useReveal';
import { ProjectDetailModal } from './ProjectDetailModal';

interface ProjectCardProps {
  project: ProjectItem;
  onInspect: (project: ProjectItem) => void;
}

function ProjectCard({ project, onInspect }: ProjectCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a0a0f] transition-colors duration-200 hover:border-blue-400/35">
      <button
        type="button"
        onClick={() => onInspect(project)}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-[#07070b] text-left focus-visible:outline-2"
        aria-label={`Inspect ${project.title}`}
      >
        {!imgError ? (
          <img
            src={project.image}
            alt={project.imageAlt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-blue-950/50 via-[#0a0a10] to-purple-950/50 p-6 text-center">
            <Layers className="h-9 w-9 text-blue-400/80" aria-hidden="true" />
            <p className="mt-2 text-sm font-medium text-zinc-300">{project.title}</p>
          </div>
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0f]/80 via-transparent to-transparent"
        />
      </button>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-2 text-xs text-zinc-400">
          <span className="text-blue-300/95 font-medium">{project.categoryLabel}</span>
          <span aria-hidden="true">&middot;</span>
          <span className="tabular-nums">{project.year}</span>
        </div>

        <h3 className="mt-2.5 text-xl font-semibold tracking-tight text-white">
          <button
            type="button"
            onClick={() => onInspect(project)}
            className="text-left transition-colors hover:text-blue-200"
          >
            {project.title}
          </button>
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">{project.summary}</p>

        <p className="mt-4 text-xs text-zinc-500">{project.stack.join(' · ')}</p>

        <div className="mt-6 flex items-center gap-5 border-t border-white/[0.07] pt-4 text-sm font-medium">
          <button
            type="button"
            onClick={() => onInspect(project)}
            className="inline-flex items-center gap-1.5 text-zinc-100 transition-colors hover:text-blue-300 whitespace-nowrap shrink-0"
          >
            View Details
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-zinc-400 transition-colors hover:text-white whitespace-nowrap shrink-0"
            >
              Source
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const { ref, visible } = useReveal<HTMLElement>();

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section
      id="projects"
      ref={ref}
      className={`border-b border-white/[0.07] py-20 sm:py-24 lg:py-28 reveal-base ${
        visible ? 'reveal-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              Selected Projects
            </h2>
            <p className="mt-3 max-w-xl text-base text-zinc-400">
              Hardware layouts, bare-metal embedded firmware, and web engineering builds. Select any project for specifications and links.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.08] bg-[#0a0a0f] p-1 self-start"
          >
            {PROJECT_FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-600/90 to-purple-600/90 text-white'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onInspect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
