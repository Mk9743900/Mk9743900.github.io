import React from 'react';
import { Link } from 'react-router-dom';
import { PROFILE } from '../data/portfolio';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#181818] bg-[#FAFAFA] pt-16 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="grid grid-cols-1 gap-12 pb-16 lg:grid-cols-12">
          {/* Left Statement */}
          <div className="lg:col-span-5">
            <p className="font-display text-3xl leading-[1.02] tracking-tight text-[#181818] sm:text-4xl">
              {PROFILE.footerTagline}
            </p>
          </div>

          {/* Right 3 Link Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7 lg:pl-12">
            <div className="space-y-3 text-sm">
              <div className="text-xs font-semibold uppercase tracking-widest text-[#9CA3AF]">
                Pages
              </div>
              <ul className="space-y-2.5 text-[#525252]">
                <li>
                  <Link to="/" className="hover:text-[#181818]">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/case-studies" className="hover:text-[#181818]">
                    Case Studies
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-[#181818]">
                    About
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-[#181818]">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3 text-sm">
              <div className="text-xs font-semibold uppercase tracking-widest text-[#9CA3AF]">
                Connect
              </div>
              <ul className="space-y-2.5 text-[#525252]">
                <li>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#181818]"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#181818]"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href={`mailto:${PROFILE.email}`} className="hover:text-[#181818]">
                    Email
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#181818]"
                  >
                    Resume PDF
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3 text-sm">
              <div className="text-xs font-semibold uppercase tracking-widest text-[#9CA3AF]">
                Featured
              </div>
              <ul className="space-y-2.5 text-[#525252]">
                <li>
                  <Link to="/project/jarvis-ai-assistant" className="hover:text-[#181818]">
                    J.A.R.V.I.S.
                  </Link>
                </li>
                <li>
                  <Link to="/project/telco-customer-churn" className="hover:text-[#181818]">
                    Telco Churn ML
                  </Link>
                </li>
                <li>
                  <Link to="/project/ai-prompt-generator" className="hover:text-[#181818]">
                    Prompt Studio
                  </Link>
                </li>
                <li>
                  <Link to="/project/sql-social-media-analysis" className="hover:text-[#181818]">
                    SQL Analytics
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Credit Row */}
        <div className="flex flex-col items-start justify-between gap-2 border-t border-[#E5E5E5] py-6 text-xs text-[#666666] sm:flex-row sm:items-center">
          <span>© 2026 {PROFILE.fullName}</span>
          <span>{PROFILE.location}</span>
        </div>
      </div>

      {/* Giant Edge-to-Edge Cropped Footer Wordmark (Nura Signature) */}
      <div className="w-full select-none overflow-hidden pt-2">
        <div className="font-display text-[23vw] leading-[0.76] tracking-tighter text-[#181818] text-center">
          {PROFILE.brandWordmark}
        </div>
      </div>
    </footer>
  );
};
