import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NamePortraitPreview } from './NamePortraitPreview';
import { NavPreviewCard, type NavSectionHref } from './NavPreviewCard';

const NAV_LINKS: { label: string; href: NavSectionHref; alignClass: string }[] = [
  { label: 'About', href: '#about', alignClass: 'left-0 origin-top-left' },
  { label: 'Experience', href: '#experience', alignClass: 'left-0 origin-top-left' },
  { label: "Let's Vibe", href: '#lets-vibe', alignClass: 'left-1/2 -translate-x-1/2 origin-top' },
  { label: 'Credentials', href: '#credentials', alignClass: 'right-0 origin-top-right' },
  { label: 'Gallery', href: '#gallery', alignClass: 'right-0 origin-top-right' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<NavSectionHref | null>(null);

  useEffect(() => {
    if (!mobileOpen && !hoveredHref) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        setHoveredHref(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen, hoveredHref]);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#D4AF37]/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark with hover portrait preview */}
        <NamePortraitPreview placement="bottom" className="shrink-0">
          <a
            href="#top"
            className="font-display text-xl font-semibold tracking-tight text-[#0B1D3A] whitespace-nowrap shrink-0 hover:text-[#8B6914] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
          >
            Churchill Baldeh
          </a>
        </NamePortraitPreview>

        {/* Zone 2: Concise single-line navigation links with section content preview */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {NAV_LINKS.map((link) => {
            const isPreviewOpen = hoveredHref === link.href;
            return (
              <div
                key={link.href}
                className="relative flex items-center"
                onMouseEnter={() => setHoveredHref(link.href)}
                onMouseLeave={() => setHoveredHref((prev) => (prev === link.href ? null : prev))}
                onFocus={() => setHoveredHref(link.href)}
                onBlur={() => setHoveredHref((prev) => (prev === link.href ? null : prev))}
              >
                <a
                  href={link.href}
                  onClick={() => setHoveredHref(null)}
                  className="relative py-1 hover:text-[#0B1D3A] transition-colors duration-150 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-[#D4AF37] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
                >
                  {link.label}
                </a>

                <div
                  aria-hidden={!isPreviewOpen}
                  className={`pointer-events-none absolute top-full mt-3 z-50 transition-all duration-200 ease-out ${link.alignClass} ${
                    isPreviewOpen
                      ? 'opacity-100 translate-y-0 scale-100'
                      : 'opacity-0 -translate-y-2 scale-95'
                  }`}
                >
                  <NavPreviewCard href={link.href} />
                </div>
              </div>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <div
            className="relative hidden sm:inline-flex items-center"
            onMouseEnter={() => setHoveredHref('#contact')}
            onMouseLeave={() => setHoveredHref((prev) => (prev === '#contact' ? null : prev))}
            onFocus={() => setHoveredHref('#contact')}
            onBlur={() => setHoveredHref((prev) => (prev === '#contact' ? null : prev))}
          >
            <a
              href="#contact"
              onClick={() => setHoveredHref(null)}
              className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-bold tracking-wide text-[#0B1D3A] bg-[#D4AF37] rounded-lg hover:bg-[#DFBC5E] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1D3A]"
            >
              Contact Me
            </a>

            <div
              aria-hidden={hoveredHref !== '#contact'}
              className={`pointer-events-none absolute top-full right-0 mt-3 z-50 origin-top-right transition-all duration-200 ease-out ${
                hoveredHref === '#contact'
                  ? 'opacity-100 translate-y-0 scale-100'
                  : 'opacity-0 -translate-y-2 scale-95'
              }`}
            >
              <NavPreviewCard href="#contact" />
            </div>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-[#0B1D3A] hover:bg-slate-50 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div id="mobile-navigation" className="md:hidden border-t border-slate-200 bg-white px-6 py-4">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-sm font-medium text-slate-700 hover:text-[#0B1D3A] border-b border-slate-100 last:border-b-0"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-3 inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-white bg-[#0B1D3A] rounded-lg hover:bg-[#132B52] transition-colors"
            >
              Contact Me
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
