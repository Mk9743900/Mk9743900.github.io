import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  EXPERIENCES,
  METRICS,
  PLAYGROUND_ITEMS,
  PROCESS_STEPS,
  PROFILE,
  PROJECTS,
} from '../data/portfolio';
import { RedWorkScribble } from '../components/Annotations';
import { KineticReelHero } from '../components/KineticReelHero';
import { ProjectVisual } from '../components/ProjectVisual';
import { Reveal } from '../components/Reveal';
import { ContactSection } from '../components/ContactSection';

export const HomePage: React.FC = () => {
  const playgroundRef = useRef<HTMLDivElement>(null);
  const impactRef = useRef<HTMLDivElement>(null);

  const featuredProjects = PROJECTS.filter((p) => p.featured).slice(0, 6);

  const scrollTrack = (ref: React.RefObject<HTMLDivElement | null>, dir: 'prev' | 'next') => {
    const el = ref.current;
    if (!el) return;
    const step = Math.min(420, el.clientWidth * 0.8);
    el.scrollBy({ left: dir === 'next' ? step : -step, behavior: 'smooth' });
  };

  return (
    <main>
      {/* 1. KINETIC REEL HERO SECTION */}
      <KineticReelHero />

      {/* 2. DARK INTRO & STAGGERED PROCESS BLOCK (Nura Signature) */}
      <section id="process" className="mx-auto max-w-[1400px] px-3 sm:px-6">
        <div className="rounded-[2rem] bg-[#1A1A1A] px-6 py-16 text-white sm:rounded-[3rem] sm:px-12 sm:py-24 lg:px-16">
          <Reveal>
            <p className="max-w-4xl text-2xl font-normal leading-[1.28] tracking-tight text-white/95 sm:text-4xl lg:text-[42px]">
              {PROFILE.introStatement}
            </p>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3 md:items-start">
            {PROCESS_STEPS.map((step, idx) => (
              <Reveal
                key={step.title}
                delayMs={idx * 100}
                className={idx === 1 ? 'md:mt-6' : idx === 2 ? 'md:mt-12' : ''}
              >
                <div className="rounded-2xl border border-neutral-200 bg-white p-7 text-[#181818] shadow-sm transition-transform duration-300 hover:-translate-y-1">
                  <div className="flex items-center justify-between">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#181818]" />
                    <span className="text-xs font-medium text-neutral-400">{step.number}</span>
                  </div>
                  <h3 className="mt-8 font-display text-3xl tracking-tight text-[#DC2626] sm:text-4xl">
                    {step.title}
                  </h3>
                  <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                    {step.subtitle}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#525252]">
                    {step.description}
                  </p>
                  <ul className="mt-5 space-y-1.5 border-t border-neutral-100 pt-4 text-xs text-neutral-600">
                    {step.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2">
                        <span className="h-1 w-1 rounded-full bg-[#DC2626]" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CASE STUDIES GRID (3x2 Nura Layout) */}
      <section id="case-studies" className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:py-32">
        <div className="border-t border-[#E5E5E5] pt-20 text-center">
          <Reveal>
            <div className="relative inline-block">
              <RedWorkScribble className="pointer-events-none absolute -top-8 -left-10 w-24 sm:-top-10 sm:-left-14 sm:w-28" />
              <h2 className="font-display text-6xl tracking-tight text-[#181818] sm:text-7xl md:text-8xl">
                CASE STUDIES
              </h2>
            </div>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#666666] sm:text-base">
              Selected data analytics, machine learning, and AI automation builds—each structured around a real operational bottleneck.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, idx) => (
            <Reveal key={project.slug} delayMs={idx * 60}>
              <Link to={`/project/${project.slug}`} className="group block">
                <div className="overflow-hidden rounded-2xl transition-transform duration-300 group-hover:-translate-y-1">
                  <ProjectVisual project={project} />
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-[#181818] group-hover:text-[#DC2626] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-[#666666]">{project.category}</p>
                  </div>
                  <span className="text-xs font-medium text-neutral-400">{project.year}</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 text-center">
          <Link
            to="/case-studies"
            className="btn-chamfer inline-flex items-center gap-3 bg-[#1A1A1A] px-7 py-3.5 text-sm font-medium text-white hover:bg-[#2A2A2A]"
          >
            <span className="h-2 w-2 rounded-full bg-[#DC2626]" />
            View All 8 Case Studies
          </Link>
        </div>
      </section>

      {/* 4. PLAYGROUND HORIZONTAL CAROUSEL */}
      <section id="playground" className="mx-auto max-w-7xl px-6 py-16 sm:px-10">
        <div className="flex flex-col justify-between gap-6 border-t border-[#E5E5E5] pt-16 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-5xl tracking-tight text-[#181818] sm:text-6xl">
              PLAYGROUND
            </h2>
            <p className="mt-2 text-sm text-[#666666]">
              Experiments, internal tools, and production pipelines in active rotation.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollTrack(playgroundRef, 'prev')}
              aria-label="Previous playground items"
              className="inline-flex items-center gap-2 rounded-full border border-[#D4D4D4] bg-white px-4 py-2 text-xs font-medium text-[#181818] transition-colors hover:border-[#181818]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Previous
            </button>
            <button
              type="button"
              onClick={() => scrollTrack(playgroundRef, 'next')}
              aria-label="Next playground items"
              className="inline-flex items-center gap-2 rounded-full border border-[#D4D4D4] bg-white px-4 py-2 text-xs font-medium text-[#181818] transition-colors hover:border-[#181818]"
            >
              Next
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div
          ref={playgroundRef}
          className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4"
        >
          {PLAYGROUND_ITEMS.map((item) => {
            const cardBody = (
              <div className="group block h-full">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[#E5E5E5] bg-[#181818]">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <span className="absolute top-3.5 right-3.5 rounded-full bg-black/60 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                    {item.tag}
                  </span>
                </div>
                <div className="mt-4 flex items-baseline gap-3">
                  <span className="font-display text-2xl text-[#181818]">{item.index}</span>
                  <div>
                    <h3 className="text-base font-semibold text-[#181818] transition-colors group-hover:text-[#DC2626]">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#666666]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            );

            return (
              <div
                key={item.index}
                className="w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-[31%]"
              >
                {item.slug ? (
                  <Link to={`/project/${item.slug}`} className="block h-full">
                    {cardBody}
                  </Link>
                ) : (
                  <Link to="/about" className="block h-full">
                    {cardBody}
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 4B. ABOUT SNAPSHOT SECTION ON HOMEPAGE */}
      <section id="about-home" className="mx-auto max-w-7xl px-6 py-16 sm:px-10">
        <div className="grid grid-cols-1 items-center gap-12 border-t border-[#E5E5E5] pt-20 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[#DC2626]">
              About Me
            </div>
            <h2 className="mt-3 font-display text-5xl leading-[0.95] tracking-tight text-[#181818] sm:text-6xl">
              FROM MECHANICAL DESIGN TO PRODUCTION DATA &amp; AI.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-[#525252] sm:text-base">
              {PROFILE.originNote}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/about"
                className="btn-chamfer inline-flex items-center gap-3 bg-[#1A1A1A] px-7 py-3.5 text-sm font-medium text-white hover:bg-[#2A2A2A]"
              >
                <span className="h-2 w-2 rounded-full bg-[#DC2626]" />
                Read Full Story
              </Link>
              <Link
                to="/contact"
                className="rounded-full border border-[#D4D4D4] bg-white px-6 py-3.5 text-sm font-medium text-[#181818] transition-colors hover:border-[#181818]"
              >
                Get in Touch
              </Link>
            </div>
          </Reveal>

          <Reveal delayMs={90} className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4 items-end">
              <div className="relative aspect-[3/4] overflow-visible rounded-2xl bg-[#F2F2F0] border border-[#E5E5E5] -rotate-1 transition-transform duration-300 hover:rotate-0">
                <img
                  src="/images/israhar-cutout.png"
                  alt="Mohammed Israhar — Data Analyst & AI Builder"
                  loading="lazy"
                  className="h-full w-full object-contain object-bottom drop-shadow-[0_14px_22px_rgba(0,0,0,0.22)]"
                />
              </div>
              <div className="mt-8 aspect-[3/4] overflow-hidden rounded-2xl border border-[#E5E5E5] bg-[#181818] rotate-1 transition-transform duration-300 hover:rotate-0">
                <img
                  src="/images/play-04.jpg"
                  alt="Data analytics and AI engineering workspace"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. PRODUCTION IMPACT & EXPERIENCE CAROUSEL (Nura Impression-style) */}
      <section id="impact" className="mx-auto max-w-7xl px-6 py-16 sm:px-10">
        <div className="flex flex-col justify-between gap-6 border-t border-[#E5E5E5] pt-16 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-5xl tracking-tight text-[#181818] sm:text-6xl">
              PRODUCTION IMPACT
            </h2>
            <p className="mt-2 text-sm text-[#666666]">
              Numbers that stood up in production across Meesho, MFHIT Solutions, and Infosys.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollTrack(impactRef, 'prev')}
              aria-label="Previous impact cards"
              className="inline-flex items-center gap-2 rounded-full border border-[#D4D4D4] bg-white px-4 py-2 text-xs font-medium text-[#181818] transition-colors hover:border-[#181818]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Previous
            </button>
            <button
              type="button"
              onClick={() => scrollTrack(impactRef, 'next')}
              aria-label="Next impact cards"
              className="inline-flex items-center gap-2 rounded-full border border-[#D4D4D4] bg-white px-4 py-2 text-xs font-medium text-[#181818] transition-colors hover:border-[#181818]"
            >
              Next
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div
          ref={impactRef}
          className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4"
        >
          {METRICS.map((m) => (
            <div
              key={m.label}
              className="w-[84%] shrink-0 snap-start rounded-2xl border border-[#E5E5E5] bg-white p-8 sm:w-[46%] lg:w-[31%]"
            >
              <div className="font-display text-5xl tracking-tight text-[#181818]">{m.value}</div>
              <div className="mt-3 text-base font-semibold text-[#DC2626]">{m.label}</div>
              <p className="mt-2 text-sm leading-relaxed text-[#666666]">{m.detail}</p>
            </div>
          ))}

          {EXPERIENCES.map((exp) => (
            <div
              key={exp.company}
              className="w-[84%] shrink-0 snap-start rounded-2xl border border-[#E5E5E5] bg-[#1A1A1A] p-8 text-white sm:w-[46%] lg:w-[31%]"
            >
              <div className="flex items-center justify-between text-xs uppercase tracking-widest text-neutral-400">
                <span>{exp.period}</span>
                <span className="text-[#DC2626]">{exp.highlight}</span>
              </div>
              <div className="mt-4 font-display text-3xl tracking-tight">{exp.company}</div>
              <div className="mt-1 text-sm font-medium text-neutral-300">{exp.role}</div>
              <p className="mt-3 text-sm leading-relaxed text-neutral-400">{exp.summary}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. CONTACT SECTION */}
      <ContactSection />
    </main>
  );
};
