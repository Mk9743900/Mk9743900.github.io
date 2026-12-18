import React from 'react';
import { ExternalLink } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { ContactSection } from '../components/ContactSection';

export const ContactPage: React.FC = () => {
  return (
    <main>
      <section className="mx-auto max-w-7xl px-6 pt-16 sm:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E5E5] pb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#DC2626]">
              <span className="h-2 w-2 rounded-full bg-[#DC2626]" />
              {PROFILE.availability}
            </div>
            <h1 className="mt-3 font-display text-6xl tracking-tight text-[#181818] sm:text-8xl">
              CONTACT
            </h1>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#D4D4D4] bg-white px-5 py-2.5 text-xs font-medium text-[#181818] hover:border-[#181818]"
            >
              GitHub <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#D4D4D4] bg-white px-5 py-2.5 text-xs font-medium text-[#181818] hover:border-[#181818]"
            >
              LinkedIn <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#D4D4D4] bg-white px-5 py-2.5 text-xs font-medium text-[#181818] hover:border-[#181818]"
            >
              Resume PDF <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      <ContactSection />
    </main>
  );
};
