import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { X } from 'lucide-react';

interface SectionMood {
  id: string;
  emoji: string;
  label: string;
  side: 'left' | 'right';
}

const HOME_MOODS: SectionMood[] = [
  { id: 'process', emoji: '🔍', label: 'Discover · Design · Deliver', side: 'left' },
  { id: 'case-studies', emoji: '🚀', label: 'Real builds & AI tools', side: 'right' },
  { id: 'playground', emoji: '🧪', label: 'Inside the AI lab', side: 'left' },
  { id: 'about-home', emoji: '⚙️', label: 'Mech Eng → Data & AI', side: 'right' },
  { id: 'impact', emoji: '📈', label: '23% → 8% RTO in prod', side: 'left' },
  { id: 'contact', emoji: '👋', label: 'Say hello — 24h reply', side: 'right' },
];

export const FloatingCompanion: React.FC = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [activeMood, setActiveMood] = useState<SectionMood>(HOME_MOODS[0]);
  const [visible, setVisible] = useState(pathname !== '/');
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (pathname === '/case-studies') {
      setVisible(true);
      setActiveMood({ id: 'archive', emoji: '📂', label: 'Browsing all 8 builds', side: 'right' });
      return;
    }
    if (pathname.startsWith('/project/')) {
      setVisible(true);
      setActiveMood({ id: 'detail', emoji: '💡', label: 'Problem → Solution → Outcome', side: 'right' });
      return;
    }
    if (pathname === '/about') {
      setVisible(true);
      setActiveMood({ id: 'about', emoji: '🛠️', label: 'Experience & Stack', side: 'right' });
      return;
    }
    if (pathname === '/contact') {
      setVisible(true);
      setActiveMood({ id: 'contact-page', emoji: '✉️', label: 'Replies within 24h', side: 'right' });
      return;
    }

    const updateFromScroll = () => {
      const heroEl = document.getElementById('hero');
      if (heroEl) {
        const rect = heroEl.getBoundingClientRect();
        // Appear only after the Hero section (and its cutout) has scrolled away
        setVisible(rect.bottom <= 100);
      }

      const marker = window.scrollY + window.innerHeight * 0.45;
      let current = HOME_MOODS[0];
      for (const mood of HOME_MOODS) {
        const el = document.getElementById(mood.id);
        if (el && el.offsetTop <= marker) {
          current = mood;
        }
      }
      setActiveMood(current);
    };

    updateFromScroll();
    window.addEventListener('scroll', updateFromScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateFromScroll);
  }, [pathname]);

  if (dismissed) return null;

  const isRight = activeMood.side === 'right';

  const handleClick = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/contact');
    }
  };

  return (
    <div
      className={`pointer-events-none fixed inset-x-4 bottom-0 z-40 flex items-end transition-all duration-500 ease-out sm:inset-x-8 ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
      }`}
      style={{ perspective: '1000px' }}
    >
      <div
        className={`flex items-end gap-2.5 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          visible ? 'pointer-events-auto' : 'pointer-events-none'
        } ${
          isRight
            ? 'translate-x-[calc(100vw-100%-2rem)] sm:translate-x-[calc(100vw-100%-4rem)] flex-row'
            : 'translate-x-0 flex-row-reverse'
        }`}
      >
        {/* Context-aware speech pill */}
        <button
          type="button"
          onClick={handleClick}
          className="mb-4 flex items-center gap-2 rounded-full border border-[#E5E5E5] bg-white/95 px-3.5 py-2 text-left shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#181818]"
        >
          <span className="text-base leading-none" role="img" aria-hidden="true">
            {activeMood.emoji}
          </span>
          <span className="whitespace-nowrap text-xs font-medium text-[#181818]">
            {activeMood.label}
          </span>
        </button>

        {/* High-res Transparent Cutout with Smooth 3D Y-Flip */}
        <div className="relative">
          <button
            type="button"
            onClick={handleClick}
            aria-label="Jump to contact"
            className="block transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105"
            style={{
              transformStyle: 'preserve-3d',
              transform: isRight ? 'rotateY(180deg)' : 'rotateY(0deg)',
            }}
          >
            <img
              src="/images/israhar-cutout.png"
              alt="Mohammed Israhar"
              className="h-[23vh] min-h-[140px] max-h-[220px] w-auto object-contain object-bottom drop-shadow-[0_14px_24px_rgba(0,0,0,0.32)]"
            />
          </button>

          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Hide floating avatar"
            className="absolute top-1 right-1 flex h-5 w-5 items-center justify-center rounded-full border border-[#E5E5E5] bg-white/90 text-[#666666] shadow-sm hover:text-[#181818]"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      </div>
    </div>
  );
};
