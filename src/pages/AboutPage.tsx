import React from 'react';
import { EXPERIENCES, METRICS, PROFILE, SKILLS_MATRIX } from '../data/portfolio';
import { Reveal } from '../components/Reveal';
import { ContactSection } from '../components/ContactSection';

const ABOUT_CARDS = [
  {
    tag: 'FOUNDER',
    title: 'Mohammed Israhar',
    subtitle: 'Data Analyst & AI Builder',
    image: '/images/israhar-cutout.png',
    tilt: '-rotate-2',
  },
  {
    tag: 'BUDDY',
    title: 'Buddy for Mac',
    subtitle: 'On-device AI in the Notch',
    image: '/images/case-buddy.png',
    tilt: 'rotate-2',
  },
  {
    tag: 'ORIGIN',
    title: 'B.Tech Mechanical',
    subtitle: 'Design Engineer → Data & AI',
    image: '/images/play-03.jpg',
    tilt: '-rotate-1',
  },
  {
    tag: 'MEESHO',
    title: '23% → 8% RTO',
    subtitle: '25,000+ monthly orders',
    image: '/images/play-01.jpg',
    tilt: 'rotate-2',
  },
];

export const AboutPage: React.FC = () => {
  return (
    <main>
      {/* Hero Headline + Tilted Overlapping Gallery (Nura /about signature) */}
      <section className="mx-auto max-w-7xl px-6 pt-16 pb-20 sm:px-10">
        <div className="max-w-4xl">
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[#DC2626]">
            About {PROFILE.fullName}
          </div>
          <h1 className="mt-4 font-display text-5xl leading-[0.94] tracking-tight text-[#181818] sm:text-7xl lg:text-8xl">
            FROM MECHANICAL DESIGN TO PRODUCTION DATA &amp; AI.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#525252] sm:text-lg">
            {PROFILE.originNote}
          </p>
        </div>

        {/* Tilted Editorial Photo Cards */}
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ABOUT_CARDS.map((card, i) => (
            <Reveal key={card.tag} delayMs={i * 75}>
              <div
                className={`group relative flex h-72 flex-col justify-between overflow-hidden rounded-2xl border border-[#E5E5E5] bg-[#181818] p-6 text-white shadow-sm transition-transform duration-300 hover:rotate-0 hover:-translate-y-1 ${card.tilt}`}
              >
                <img
                  src={card.image}
                  alt={card.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/25" />
                <span className="relative z-10 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/85">
                  {card.tag}
                </span>
                <div className="relative z-10">
                  <div className="font-display text-3xl tracking-tight">{card.title}</div>
                  <div className="mt-1 text-xs text-white/80">{card.subtitle}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* 4-Column Vertical-Divider Metrics Strip (Nura /about signature) */}
        <div className="mt-20 grid grid-cols-1 gap-8 border-y border-[#E5E5E5] py-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#E5E5E5]">
          {METRICS.map((m, idx) => (
            <Reveal key={m.label} delayMs={idx * 80} className="lg:px-8 first:lg:pl-0 last:lg:pr-0">
              <div className="font-display text-5xl tracking-tight text-[#181818]">{m.value}</div>
              <div className="mt-2 text-sm font-semibold text-[#DC2626]">{m.label}</div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#666666]">{m.detail}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="mx-auto max-w-7xl px-6 py-12 sm:px-10">
        <h2 className="font-display text-5xl tracking-tight text-[#181818] sm:text-6xl">
          WHERE I&apos;VE DELIVERED
        </h2>
        <div className="mt-10 divide-y divide-[#E5E5E5] border-t border-[#E5E5E5]">
          {EXPERIENCES.map((exp, idx) => (
            <Reveal key={exp.company} delayMs={idx * 60}>
              <div className="grid grid-cols-1 gap-6 py-10 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <div className="font-display text-3xl text-[#181818]">{exp.company}</div>
                  <div className="mt-1 text-sm font-medium text-[#525252]">{exp.role}</div>
                  <div className="mt-2 flex items-center gap-3 text-xs text-[#666666]">
                    <span>{exp.period}</span>
                    <span className="rounded-full bg-[#181818] px-2.5 py-0.5 text-[10px] font-medium text-white">
                      {exp.highlight}
                    </span>
                  </div>
                </div>
                <div className="lg:col-span-8">
                  <p className="text-base font-medium text-[#181818]">{exp.summary}</p>
                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#525252]">
                    {exp.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#DC2626]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Skills Matrix */}
      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-10">
        <div className="rounded-[2rem] bg-[#1A1A1A] px-7 py-14 text-white sm:px-12">
          <h2 className="font-display text-4xl tracking-tight sm:text-5xl">
            TOOLS I USE IN PRODUCTION
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {SKILLS_MATRIX.map((group) => (
              <div key={group.group}>
                <div className="text-xs font-semibold uppercase tracking-widest text-[#DC2626]">
                  {group.group}
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-neutral-700 bg-neutral-900 px-3.5 py-1.5 text-xs text-neutral-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </main>
  );
};
