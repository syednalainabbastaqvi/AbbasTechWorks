import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Layers, X } from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/12 bg-[#0b0b11] shadow-2xl animate-modal-enter">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#07070b]">
          {!imgError ? (
            <img
              src={project.image}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-blue-950/50 via-[#0a0a10] to-purple-950/50 p-6 text-center">
              <Layers className="h-10 w-10 text-blue-400/80" aria-hidden="true" />
              <p className="mt-3 text-sm font-medium text-zinc-300">{project.title}</p>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-md transition-colors hover:bg-black/90"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
            <span className="text-blue-300 font-medium">{project.categoryLabel}</span>
            <span aria-hidden="true">&middot;</span>
            <span className="tabular-nums">{project.year}</span>
            <span aria-hidden="true">&middot;</span>
            <span>{project.stack.join(' / ')}</span>
          </div>

          <h3
            id="project-modal-title"
            className="mt-3 text-2xl sm:text-3xl font-semibold tracking-tight text-white"
          >
            {project.title}
          </h3>

          <p className="mt-4 text-base leading-relaxed text-zinc-300">{project.details}</p>

          <div className="mt-7 border-t border-white/[0.08] pt-6">
            <h4 className="text-sm font-semibold text-white">Engineering Scope</h4>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {project.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-400"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                    aria-hidden="true"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-6">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
              >
                View on GitHub
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                onClick={onClose}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-5 text-sm font-medium text-zinc-100 whitespace-nowrap shrink-0 transition-colors hover:bg-white/[0.08]"
              >
                View Live Preview
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              className="ml-auto inline-flex h-11 items-center justify-center rounded-lg px-4 text-sm font-medium text-zinc-400 transition-colors hover:text-white"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
