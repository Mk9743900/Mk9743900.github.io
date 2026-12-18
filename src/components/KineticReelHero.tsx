import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const FRAME_COUNT = 24;
const FRAMES = Array.from(
  { length: FRAME_COUNT },
  (_, i) => `/images/reel/frame-${String(i + 1).padStart(2, '0')}.jpg`
);

interface FontPreset {
  fontFamily: string;
  text: string;
  className: string;
}

const FONT_PRESETS: FontPreset[] = [
  { fontFamily: '"Anton", sans-serif', text: 'ISRAHAR', className: 'tracking-tight uppercase' },
  { fontFamily: '"Great Vibes", cursive', text: 'Israhar', className: 'tracking-normal' },
  { fontFamily: '"UnifrakturMaguntia", serif', text: 'Israhar', className: 'tracking-normal' },
  { fontFamily: '"Bodoni Moda", serif', text: 'ISRAHAR', className: 'italic tracking-tight uppercase' },
  { fontFamily: '"Pacifico", cursive', text: 'Israhar', className: 'tracking-normal' },
  { fontFamily: '"Bebas Neue", sans-serif', text: 'ISRAHAR', className: 'tracking-wider uppercase' },
  { fontFamily: '"Playfair Display", serif', text: 'Israhar', className: 'italic font-bold tracking-tight' },
  { fontFamily: '"Syne", sans-serif', text: 'ISRAHAR', className: 'font-extrabold tracking-tighter uppercase' },
  { fontFamily: '"Caveat", cursive', text: 'Israhar', className: 'font-bold tracking-normal' },
  { fontFamily: '"Rubik Mono One", monospace', text: 'ISRAHAR', className: 'tracking-tighter uppercase text-[10vw] sm:text-[108px]' },
];

type LayoutMode = 'full' | 'pip' | 'split' | 'triptych';
const LAYOUT_MODES: LayoutMode[] = [
  'full',
  'full',
  'pip',
  'full',
  'triptych',
  'full',
  'split',
  'full',
];

export const KineticReelHero: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [tick, setTick] = useState(0);
  const [inView, setInView] = useState(true);
  const [paused, setPaused] = useState(false);

  // Preload all 24 frames so 280ms cuts never flash blank
  useEffect(() => {
    FRAMES.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  // Pause automatically once scrolled beyond the Hero viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // 550ms beat-synced reel loop while in view
  useEffect(() => {
    if (!inView || paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const id = window.setInterval(() => {
      setTick((prev) => prev + 1);
    }, 550);

    return () => window.clearInterval(id);
  }, [inView, paused]);

  const frameA = FRAMES[tick % FRAMES.length];
  const frameB = FRAMES[(tick + 7) % FRAMES.length];
  const frameC = FRAMES[(tick + 13) % FRAMES.length];
  const font = FONT_PRESETS[tick % FONT_PRESETS.length];
  const layout = LAYOUT_MODES[tick % LAYOUT_MODES.length];

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative mx-auto max-w-[1440px] px-3 pt-2 pb-10 sm:px-6"
      aria-label="Hero showcase"
    >
      <div className="relative h-[82vh] min-h-[580px] max-h-[820px] w-full overflow-hidden rounded-[2rem] bg-[#141414] shadow-xl sm:rounded-[2.75rem]">
        {/* LAYER 1: CYCLING NATURE BACKGROUNDS (Full / PiP / Split / Triptych) */}
        {layout === 'full' && (
          <img
            src={frameA}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover brightness-90 contrast-105"
          />
        )}

        {layout === 'pip' && (
          <>
            <img
              src={frameB}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full scale-105 object-cover blur-sm brightness-50"
            />
            <div className="absolute inset-8 overflow-hidden rounded-2xl border border-white/15 shadow-2xl sm:inset-14 md:inset-x-24 md:inset-y-14">
              <img
                src={frameA}
                alt=""
                aria-hidden="true"
                className="h-full w-full object-cover"
              />
            </div>
          </>
        )}

        {layout === 'split' && (
          <div className="absolute inset-0 grid grid-cols-2 gap-1.5 bg-black p-1.5">
            <img src={frameA} alt="" aria-hidden="true" className="h-full w-full object-cover" />
            <img src={frameB} alt="" aria-hidden="true" className="h-full w-full object-cover" />
          </div>
        )}

        {layout === 'triptych' && (
          <div className="absolute inset-0 grid grid-cols-3 gap-1.5 bg-black p-1.5">
            <img src={frameB} alt="" aria-hidden="true" className="h-full w-full object-cover brightness-90" />
            <img src={frameA} alt="" aria-hidden="true" className="h-full w-full object-cover" />
            <img src={frameC} alt="" aria-hidden="true" className="h-full w-full object-cover brightness-90" />
          </div>
        )}

        {/* Cinematic readability scrim */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/35 via-black/15 to-black/75" />

        {/* Top-right pause/play control */}
        <div className="absolute top-5 right-5 z-30 flex items-center justify-end text-[11px] font-medium uppercase tracking-[0.18em] text-white/80 sm:top-7 sm:right-8">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Play reel loop' : 'Pause reel loop'}
            className="inline-flex items-center gap-1.5 rounded-full bg-black/45 px-3.5 py-1.5 text-white/90 backdrop-blur-md transition-colors hover:bg-black/70"
          >
            {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
            <span>{paused ? 'Play' : 'Pause'}</span>
          </button>
        </div>

        {/* LAYER 2: DEAD-CENTER CRIMSON KINETIC TYPOGRAPHY (Behind Cutout) */}
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-4 pb-16">
          <div className="relative text-center">
            <img
              src="/images/signature-red.png"
              alt=""
              aria-hidden="true"
              className="mx-auto -mb-3 w-32 -rotate-6 opacity-95 drop-shadow-[0_4px_12px_rgba(0,0,0,0.45)] sm:-mb-5 sm:w-44"
            />
            <h1
              style={{ fontFamily: font.fontFamily }}
              className={`select-none text-[16vw] leading-[0.88] text-[#EF2323] drop-shadow-[0_8px_28px_rgba(0,0,0,0.55)] sm:text-[138px] md:text-[168px] ${font.className}`}
            >
              {font.text}
            </h1>
          </div>
        </div>

        {/* LAYER 3: TRANSPARENT CUTOUT IN FRONT OF ISRAHAR (Depth Masking like the Reel) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center">
          <img
            src="/images/israhar-cutout.png"
            alt={PROFILE.fullName}
            className="h-[46vh] min-h-[300px] max-h-[470px] w-auto object-contain object-bottom drop-shadow-[0_20px_35px_rgba(0,0,0,0.65)]"
          />
        </div>

        {/* LAYER 4: BOTTOM EDITORIAL BIO & CTAs */}
        <div className="absolute inset-x-0 bottom-0 z-30 flex flex-col items-center justify-between gap-4 px-6 pb-6 sm:flex-row sm:items-end sm:px-10 sm:pb-8">
          <p className="max-w-md text-center text-xs leading-relaxed text-white/90 drop-shadow sm:text-left sm:text-sm">
            {PROFILE.heroBio}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="#case-studies"
              className="btn-chamfer inline-flex items-center gap-2.5 bg-[#1A1A1A] px-6 py-3 text-xs font-medium text-white ring-1 ring-white/20 hover:bg-[#DC2626] sm:text-sm"
            >
              <span className="h-2 w-2 rounded-full bg-[#DC2626]" />
              Explore Work
            </a>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/30 bg-black/40 px-5 py-3 text-xs font-medium text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#181818] sm:text-sm"
            >
              Resume ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
