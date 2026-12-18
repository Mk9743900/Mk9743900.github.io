import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name || 'Visitor'}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:py-32">
      <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
        {/* Left Column: Editorial Heading */}
        <div className="lg:col-span-5">
          <h2 className="font-display text-5xl leading-[0.95] tracking-tight text-[#181818] sm:text-6xl">
            Say Hello, Let&apos;s Build
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-[#666666] sm:text-base">
            Available for freelance BI dashboards, SQL/Python analytics, and custom AI automation—plus full-time Data Analyst roles. I reply within 24 hours.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-full border border-[#D4D4D4] bg-white px-4 py-2 text-xs font-medium text-[#181818] transition-colors hover:border-[#181818]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#DC2626]" />
                  Copied {PROFILE.email}
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#666666]" />
                  {PROFILE.email}
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Column: Nura Underline-Only Form */}
        <div className="lg:col-span-7">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div>
              <label
                htmlFor="contact-name"
                className="block font-display text-xs tracking-[0.16em] text-[#181818]"
              >
                NAME
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name or company"
                className="input-underline"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block font-display text-xs tracking-[0.16em] text-[#181818]"
              >
                EMAIL
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="input-underline"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-display text-xs tracking-[0.16em] text-[#181818]"
              >
                MESSAGE
              </label>
              <textarea
                id="contact-message"
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share the metric you want to move or the system you want to build..."
                className="input-underline resize-y"
              />
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="submit"
                className="btn-chamfer inline-flex items-center gap-2.5 bg-[#1A1A1A] px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-white uppercase hover:bg-[#2A2A2A]"
              >
                <span className="h-2 w-2 rounded-full bg-[#DC2626]" />
                SUBMIT
              </button>

              {submitted && (
                <span className="text-xs font-medium text-[#DC2626]">
                  Opening your mail client to send to {PROFILE.email}.
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
