import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { ProjectVisual } from '../components/ProjectVisual';
import { ContactSection } from '../components/ContactSection';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  const project = index >= 0 ? PROJECTS[index] : PROJECTS[0];
  const nextProject = PROJECTS[(index >= 0 ? index + 1 : 1) % PROJECTS.length];

  return (
    <main>
      <article className="mx-auto max-w-5xl px-6 pt-12 pb-16 sm:px-10">
        <Link
          to="/case-studies"
          className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[#666666] hover:text-[#181818]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All Case Studies
        </Link>

        {/* Header */}
        <header className="mt-8">
          <div className="flex flex-wrap items-center gap-3 text-xs font-medium uppercase tracking-widest text-[#666666]">
            <span className="text-[#DC2626]">{project.category}</span>
            <span>·</span>
            <span>{project.year}</span>
            <span>·</span>
            <span>{project.metricBadge}</span>
          </div>

          <h1 className="mt-4 font-display text-6xl leading-[0.92] tracking-tight text-[#181818] sm:text-8xl">
            {project.title}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#525252] sm:text-lg">
            {project.summary}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-chamfer inline-flex items-center gap-2.5 bg-[#1A1A1A] px-6 py-3 text-sm font-medium text-white hover:bg-[#2A2A2A]"
              >
                <span className="h-2 w-2 rounded-full bg-[#DC2626]" />
                View Live Demo
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#D4D4D4] bg-white px-6 py-3 text-sm font-medium text-[#181818] transition-colors hover:border-[#181818]"
              >
                View GitHub Repo
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            {project.statusNote && !project.repoUrl && !project.liveUrl && (
              <span className="rounded-full border border-[#E5E5E5] bg-white px-5 py-2.5 text-xs font-medium text-[#666666]">
                {project.statusNote}
              </span>
            )}
          </div>
        </header>

        {/* Large Visual Showcase */}
        <div className="mt-12">
          <ProjectVisual project={project} large />
        </div>

        {/* Problem -> Solution -> Outcome */}
        <div className="mt-16 grid grid-cols-1 gap-10 border-t border-[#E5E5E5] pt-12 md:grid-cols-3">
          <div>
            <div className="font-display text-2xl text-[#DC2626]">01 / PROBLEM</div>
            <p className="mt-3 text-sm leading-relaxed text-[#525252]">{project.problem}</p>
          </div>
          <div>
            <div className="font-display text-2xl text-[#181818]">02 / SOLUTION</div>
            <p className="mt-3 text-sm leading-relaxed text-[#525252]">{project.solution}</p>
          </div>
          <div>
            <div className="font-display text-2xl text-[#181818]">03 / OUTCOME</div>
            <p className="mt-3 text-sm leading-relaxed text-[#525252]">{project.outcome}</p>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="mt-12 border-t border-[#E5E5E5] pt-8">
          <div className="text-xs font-semibold uppercase tracking-widest text-[#9CA3AF]">
            Stack &amp; Methods
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-[#E5E5E5] bg-white px-4 py-1.5 text-xs font-medium text-[#181818]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Next Case Study */}
        <div className="mt-16 rounded-2xl bg-[#1A1A1A] p-8 text-white sm:p-10">
          <div className="text-xs uppercase tracking-widest text-neutral-400">Next Case Study</div>
          <div className="mt-3 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-4xl tracking-tight sm:text-5xl">
                {nextProject.title}
              </h2>
              <p className="mt-1 text-sm text-neutral-400">{nextProject.tagline}</p>
            </div>
            <Link
              to={`/project/${nextProject.slug}`}
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#181818] transition-colors hover:bg-[#DC2626] hover:text-white"
            >
              Read Case Study
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </article>

      <ContactSection />
    </main>
  );
};
