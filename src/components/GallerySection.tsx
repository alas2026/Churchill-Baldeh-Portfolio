import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, FolderOpen, Maximize2, X } from 'lucide-react';
import {
  GALLERY_ITEMS,
  type GalleryCategory,
  type GalleryItem,
} from '../data/portfolioData';

const CATEGORIES: GalleryCategory[] = [
  'All',
  'Television & Presenting',
  "Let's Vibe",
  'Interviews & Events',
  'Behind the Scenes',
];

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const filteredItems =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const activeIndex = activeItem
    ? filteredItems.findIndex((item) => item.id === activeItem.id)
    : -1;

  const goToPrev = () => {
    if (filteredItems.length === 0 || activeIndex === -1) return;
    const prevIdx = (activeIndex - 1 + filteredItems.length) % filteredItems.length;
    setActiveItem(filteredItems[prevIdx]);
  };

  const goToNext = () => {
    if (filteredItems.length === 0 || activeIndex === -1) return;
    const nextIdx = (activeIndex + 1) % filteredItems.length;
    setActiveItem(filteredItems[nextIdx]);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveItem(null);
      } else if (e.key === 'ArrowLeft') {
        if (filteredItems.length > 0 && activeIndex !== -1) {
          const prevIdx = (activeIndex - 1 + filteredItems.length) % filteredItems.length;
          setActiveItem(filteredItems[prevIdx]);
        }
      } else if (e.key === 'ArrowRight') {
        if (filteredItems.length > 0 && activeIndex !== -1) {
          const nextIdx = (activeIndex + 1) % filteredItems.length;
          setActiveItem(filteredItems[nextIdx]);
        }
      }
    };
    if (activeItem) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeItem, activeIndex, filteredItems]);

  const getCategoryCount = (cat: GalleryCategory) =>
    cat === 'All'
      ? GALLERY_ITEMS.length
      : GALLERY_ITEMS.filter((item) => item.category === cat).length;

  return (
    <section id="gallery" className="bg-white border-b border-slate-200/80 py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header & Folder Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#8B6914]">
              06. Visual Archive
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1D3A]">
              Media Gallery
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Organized by folder across television presenting, Let&apos;s Vibe productions,
              on-location interviews and behind-the-scenes studio activities. Select any photograph
              to view full details.
            </p>
          </div>

          {/* Interactive Folder Filter Tabs */}
          <div
            role="group"
            aria-label="Filter media gallery by folder"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F8F9FB] border border-[#D4AF37]/40 rounded-xl"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              const count = getCategoryCount(category);
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#D4AF37] text-[#0B1D3A] shadow-sm'
                      : 'text-slate-600 hover:text-[#0B1D3A] hover:bg-white/70'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`font-mono tabular-nums text-[11px] ${
                      active ? 'text-[#0B1D3A]/80' : 'text-slate-600'
                    }`}
                  >
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Portrait-Aligned Editorial Gallery Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className={`group bg-white border border-[#D4AF37]/40 rounded-2xl overflow-hidden flex flex-col hover:border-[#D4AF37] transition-colors duration-200 ${
                item.isLandscape ? 'sm:col-span-2' : ''
              }`}
            >
              <button
                type="button"
                onClick={() => setActiveItem(item)}
                className={`relative ${
                  item.isLandscape ? 'aspect-[16/10]' : 'aspect-[3/4]'
                } w-full overflow-hidden bg-[#071327] text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#D4AF37]`}
                aria-label={`View ${item.title}`}
              >
                {item.imageSrc && (
                  <img
                    src={item.imageSrc}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    className={`w-full h-full object-cover ${
                      item.isLandscape ? 'object-center' : 'object-top'
                    } transition-transform duration-300 group-hover:scale-[1.03]`}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#071327]/90 via-[#071327]/20 to-transparent" />

                {/* Bottom Caption inside Frame */}
                <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-semibold text-[#DFBC5E]">
                      {item.category}
                    </p>
                    <h3 className="mt-0.5 font-display text-base font-semibold text-white leading-snug">
                      {item.title}
                    </h3>
                  </div>
                  <span className="w-8 h-8 rounded-lg bg-white/15 text-[#DFBC5E] group-hover:bg-[#D4AF37] group-hover:text-[#0B1D3A] flex items-center justify-center shrink-0 transition-colors">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>

              {/* Editorial Description Below Portrait */}
              <div className="p-4 flex-1 flex flex-col justify-between bg-[#F8F9FB]/60">
                <p className="text-xs text-slate-600 leading-relaxed">
                  {item.description}
                </p>
                <div className="mt-3 pt-2.5 border-t border-slate-200/80 flex items-center justify-between gap-2 text-[11px] font-medium text-[#8B6914]">
                  <span className="inline-flex items-center gap-1.5 truncate">
                    <FolderOpen className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{item.context}</span>
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 sm:p-6"
          onClick={() => setActiveItem(null)}
          onKeyDown={(event) => {
            if (event.key !== 'Tab') return;
            const focusable = event.currentTarget.querySelectorAll<HTMLElement>(
              'button:not([disabled]), a[href], input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
            );
            if (focusable.length === 0) return;
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (event.shiftKey && document.activeElement === first) {
              event.preventDefault();
              last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
              event.preventDefault();
              first.focus();
            }
          }}
        >
          <div
            className="w-full max-w-4xl bg-white rounded-2xl overflow-hidden border border-[#D4AF37]/50 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#8B6914]">
                  {activeItem.category} · {activeItem.context}
                </p>
                <h3
                  id="gallery-modal-title"
                  className="font-display text-xl font-semibold text-[#0B1D3A]"
                >
                  {activeItem.title}
                </h3>
              </div>
              <button
                type="button"
                autoFocus
                onClick={() => setActiveItem(null)}
                aria-label="Close media lightbox"
                className="w-10 h-10 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:text-[#0B1D3A] hover:bg-slate-50 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div className="relative h-[55vh] max-h-[540px] rounded-xl overflow-hidden bg-[#071327] border border-slate-200 flex items-center justify-center">
                {activeItem.imageSrc && (
                  <img
                    src={activeItem.imageSrc}
                    alt={activeItem.title}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain"
                  />
                )}

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={goToPrev}
                      aria-label="Previous photograph"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0B1D3A]/85 border border-[#D4AF37]/50 text-[#DFBC5E] hover:bg-[#D4AF37] hover:text-[#0B1D3A] flex items-center justify-center transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={goToNext}
                      aria-label="Next photograph"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0B1D3A]/85 border border-[#D4AF37]/50 text-[#DFBC5E] hover:bg-[#D4AF37] hover:text-[#0B1D3A] flex items-center justify-center transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                <p className="text-sm text-slate-700 leading-relaxed">
                  {activeItem.description}
                </p>
                {filteredItems.length > 1 && (
                  <span className="font-mono tabular-nums text-xs font-semibold text-[#8B6914] whitespace-nowrap shrink-0">
                    {activeIndex + 1} / {filteredItems.length}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
