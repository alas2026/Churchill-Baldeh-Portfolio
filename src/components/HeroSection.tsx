import { useState } from 'react';
import { ArrowDownRight, Mail, User } from 'lucide-react';
import { EXECUTIVE_HIGHLIGHTS, PORTRAIT_SRC, PROFILE } from '../data/portfolioData';
import { NamePortraitPreview } from './NamePortraitPreview';
import { NavPreviewCard } from './NavPreviewCard';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);
  const [contactPreviewOpen, setContactPreviewOpen] = useState(false);

  return (
    <section id="top" className="bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-10 pb-14 lg:pt-16 lg:pb-20">
        {/* Split-screen Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Typographic Hierarchy */}
          <div className="lg:col-span-7 min-w-0 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs sm:text-sm font-semibold text-[#8B6914] tracking-wide mb-4">
                <span>{PROFILE.location}</span>
                <span aria-hidden="true" className="mx-2 text-[#D4AF37]">
                  ·
                </span>
                <span className="text-slate-700">{PROFILE.subtitle}</span>
              </p>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#0B1D3A] leading-[1.08]">
                <NamePortraitPreview placement="bottom">
                  <span className="cursor-pointer transition-colors duration-150 hover:text-[#132B52] decoration-[#D4AF37]/70 hover:underline underline-offset-8 decoration-2">
                    {PROFILE.name}
                  </span>
                </NamePortraitPreview>
              </h1>

              <p className="mt-3 text-lg sm:text-xl font-semibold text-[#1E2430]">
                {PROFILE.title}
              </p>

              {/* Editorial Tagline — Running Ticker */}
              <blockquote className="tagline-marquee-wrap relative mt-6 py-4 border-y border-[#D4AF37]/50 overflow-hidden text-base sm:text-lg font-display italic text-[#0B1D3A] leading-relaxed">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-white to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-white to-transparent"
                />
                <div className="animate-tagline-marquee items-center">
                  <span className="tagline-marquee-item inline-flex items-center whitespace-nowrap pr-10">
                    <span>“{PROFILE.tagline}”</span>
                    <span aria-hidden="true" className="ml-10 text-[#D4AF37] not-italic">
                      ✦
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="tagline-marquee-duplicate tagline-marquee-item inline-flex items-center whitespace-nowrap pr-10"
                  >
                    <span>“{PROFILE.tagline}”</span>
                    <span className="ml-10 text-[#D4AF37] not-italic">✦</span>
                  </span>
                </div>
              </blockquote>

              {/* Professional Introduction */}
              <div className="mt-6 space-y-4 text-[15px] sm:text-base text-slate-600 leading-[1.7] max-w-2xl">
                {PROFILE.heroIntro.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Navigation Actions */}
            <div className="mt-8 pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#experience"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-[#0B1D3A] bg-[#D4AF37] rounded-lg hover:bg-[#DFBC5E] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1D3A]"
              >
                <span>Explore My Portfolio</span>
                <ArrowDownRight className="w-4 h-4 text-[#0B1D3A]" />
              </a>

              <div
                className="relative inline-flex"
                onMouseEnter={() => setContactPreviewOpen(true)}
                onMouseLeave={() => setContactPreviewOpen(false)}
                onFocus={() => setContactPreviewOpen(true)}
                onBlur={() => setContactPreviewOpen(false)}
              >
                <a
                  href="#contact"
                  onClick={() => setContactPreviewOpen(false)}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#0B1D3A] bg-white border border-[#D4AF37] rounded-lg hover:bg-[#FAF5E6] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1D3A]"
                >
                  <Mail className="w-4 h-4 text-[#8B6914]" />
                  <span>Contact Me</span>
                </a>

                <div
                  aria-hidden={!contactPreviewOpen}
                  className={`pointer-events-none absolute top-full left-0 mt-3 z-50 origin-top-left transition-all duration-200 ease-out ${
                    contactPreviewOpen
                      ? 'opacity-100 translate-y-0 scale-100'
                      : 'opacity-0 -translate-y-2 scale-95'
                  }`}
                >
                  <NavPreviewCard href="#contact" />
                </div>
              </div>
            </div>
          </div>

          {/* Right Portrait Column */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[390px] aspect-[4/5] rounded-2xl overflow-hidden border-2 border-[#D4AF37]/60 bg-[#0B1D3A] shadow-md">
              {!imgError ? (
                <img
                  src={PORTRAIT_SRC}
                  alt="Portrait of Churchill Baldeh, Gambian Marketing and Media Professional"
                  referrerPolicy="no-referrer"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#0B1D3A] to-[#162D54] text-white">
                  <User className="w-14 h-14 text-[#DFBC5E] mb-4" strokeWidth={1.5} />
                  <p className="font-display text-2xl font-semibold">{PROFILE.name}</p>
                  <p className="mt-1 text-sm text-slate-300">{PROFILE.title}</p>
                </div>
              )}

              {/* Subtle bottom gradient caption strip */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071327]/90 via-[#071327]/45 to-transparent px-6 pt-12 pb-5">
                <p className="text-xs font-medium tracking-wide text-[#DFBC5E]">
                  {PROFILE.location} · Media &amp; Strategic Communications
                </p>
                <p className="mt-0.5 text-sm font-medium text-white">
                  QTV Gambia · After Lunch &amp; Let&apos;s Vibe
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width Executive Summary Row */}
        <div className="mt-12 pt-8 border-t border-[#D4AF37]/40 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {EXECUTIVE_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="flex flex-col">
              <span className="text-xs font-semibold text-[#8B6914]">
                {item.label}
              </span>
              <span className="mt-1 font-display text-xl font-semibold text-[#0B1D3A]">
                {item.value}
              </span>
              <span className="mt-1 text-sm text-slate-600 leading-snug">
                {item.detail}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
