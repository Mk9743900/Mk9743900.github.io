import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export const Navbar: React.FC = () => {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const [scrolledPastHero, setScrolledPastHero] = useState(!isHome);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
    if (!isHome) {
      setScrolledPastHero(true);
      return;
    }

    const onScroll = () => {
      setScrolledPastHero(window.scrollY > 220);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome, pathname]);

  const navLinkClass = (path: string) =>
    `text-sm font-medium transition-colors duration-200 ${
      pathname === path
        ? 'text-[#DC2626]'
        : 'text-[#525252] hover:text-[#181818]'
    }`;

  return (
    <header className="sticky top-0 z-50 w-full bg-[#FAFAFA]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 sm:px-10">
        {/* Left Nav Links */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          <Link to="/case-studies" className={navLinkClass('/case-studies')}>
            Case Studies
          </Link>
          <Link to="/about" className={navLinkClass('/about')}>
            About
          </Link>
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-[#525252] transition-colors duration-200 hover:text-[#181818]"
          >
            Resume
          </a>
        </nav>

        {/* Mobile Brand */}
        <Link
          to="/"
          className="font-display text-xl tracking-tight text-[#181818] md:hidden"
        >
          {PROFILE.brandWordmark}
        </Link>

        {/* Centered Sticky Wordmark (Nura signature behavior) */}
        <Link
          to="/"
          aria-label="Home"
          className={`hidden font-display text-2xl tracking-tight text-[#181818] transition-all duration-300 md:block ${
            scrolledPastHero
              ? 'translate-y-0 opacity-100'
              : 'pointer-events-none -translate-y-2 opacity-0'
          }`}
        >
          {PROFILE.brandWordmark}
        </Link>

        {/* Right Contact Link */}
        <div className="hidden items-center gap-6 md:flex">
          <Link to="/contact" className={navLinkClass('/contact')}>
            Contact
          </Link>
        </div>

        {/* Mobile Red Hamburger (Nura signature detail) */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          className="inline-flex items-center justify-center p-2 text-[#DC2626] md:hidden"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E5E5E5] bg-[#FAFAFA] px-6 py-6 md:hidden">
          <nav className="flex flex-col gap-4" aria-label="Mobile navigation">
            <Link to="/" className={navLinkClass('/')}>
              Home
            </Link>
            <Link to="/case-studies" className={navLinkClass('/case-studies')}>
              Case Studies
            </Link>
            <Link to="/about" className={navLinkClass('/about')}>
              About
            </Link>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-[#525252]"
            >
              Resume PDF ↗
            </a>
            <Link to="/contact" className={navLinkClass('/contact')}>
              Contact
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};
