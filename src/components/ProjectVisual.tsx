import React from 'react';
import { Project } from '../data/portfolio';

interface ProjectVisualProps {
  project: Project;
  large?: boolean;
}

/**
 * Renders full-bleed editorial photography/mockups for each project,
 * matching the Nura template's high-contrast visual framing.
 */
export const ProjectVisual: React.FC<ProjectVisualProps> = ({ project, large = false }) => {
  const heightClass = large ? 'h-[340px] sm:h-[480px]' : 'aspect-[4/3]';

  return (
    <div
      className={`${heightClass} relative w-full overflow-hidden rounded-2xl border border-[#E5E5E5] bg-[#181818]`}
    >
      <img
        src={project.image}
        alt={`${project.title} — ${project.tagline}`}
        loading={large ? 'eager' : 'lazy'}
        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />
      <div className="pointer-events-none absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.14em] text-white/90">
        <span className="rounded-full bg-black/55 px-3 py-1 backdrop-blur-sm">
          {project.metricBadge}
        </span>
      </div>
    </div>
  );
};
