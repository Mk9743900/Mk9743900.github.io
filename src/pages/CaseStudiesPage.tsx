import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { PROJECTS, ProjectCategory } from '../data/portfolio';
import { RedWorkScribble } from '../components/Annotations';
import { ProjectVisual } from '../components/ProjectVisual';
import { Reveal } from '../components/Reveal';
import { ContactSection } from '../components/ContactSection';

const CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'AI & Automation',
  'Machine Learning',
  'Data Analysis',
  'Web & Interactive',
];

export const CaseStudiesPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const matchesCat = activeCategory === 'All' || p.category === activeCategory;
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [activeCategory, query]);

  return (
    <main>
      <section className="mx-auto max-w-7xl px-6 pt-16 pb-12 sm:px-10">
        <div className="text-center">
          <div className="relative inline-block">
            <RedWorkScribble className="pointer-events-none absolute -top-8 -left-10 w-24 sm:-top-10 sm:-left-14 sm:w-28" />
            <h1 className="font-display text-6xl tracking-tight text-[#181818] sm:text-8xl">
              CASE STUDIES
            </h1>
          </div>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#666666] sm:text-base">
            All 8 data analytics, machine learning, and AI automation builds—filter by discipline or search by tool.
          </p>
        </div>

        {/* Nura Filter Tabs & Search */}
        <div className="mt-12 flex flex-col items-center justify-between gap-5 border-y border-[#E5E5E5] py-5 lg:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-[#181818] text-white'
                      : 'bg-white text-[#525252] border border-[#E5E5E5] hover:border-[#181818]'
                  }`}
                >
                  {active && <span className="h-1.5 w-1.5 rounded-full bg-[#DC2626]" />}
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full max-w-xs">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search SQL, Whisper, Churn..."
              aria-label="Search case studies"
              className="w-full rounded-full border border-[#D4D4D4] bg-white py-2 pr-4 pl-10 text-xs text-[#181818] outline-none focus:border-[#181818]"
            />
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="py-24 text-center text-sm text-[#666666]">
            No projects match &ldquo;{query}&rdquo;.{' '}
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setQuery('');
              }}
              className="font-medium text-[#DC2626] underline"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-14 grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project, idx) => (
              <Reveal key={project.slug} delayMs={idx * 45}>
                <Link to={`/project/${project.slug}`} className="group block">
                  <div className="overflow-hidden rounded-2xl transition-transform duration-300 group-hover:-translate-y-1">
                    <ProjectVisual project={project} />
                  </div>
                  <div className="mt-4 flex items-baseline justify-between gap-3">
                    <div>
                      <h2 className="font-sans text-lg font-semibold tracking-tight text-[#181818] group-hover:text-[#DC2626] transition-colors">
                        {project.title}
                      </h2>
                      <p className="text-sm text-[#666666]">{project.tagline}</p>
                    </div>
                    <span className="text-xs font-medium text-neutral-400">{project.year}</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </section>

      <ContactSection />
    </main>
  );
};
