import { useEffect, useState } from 'react';
import { Camera, Maximize2, Upload, X } from 'lucide-react';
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
  const [uploadedPreviews, setUploadedPreviews] = useState<Record<string, string>>({});

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveItem(null);
      }
    };
    if (activeItem) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeItem]);

  const filteredItems =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const handleFileUpload = (itemId: string, file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUploadedPreviews((prev) => ({
          ...prev,
          [itemId]: reader.result as string,
        }));
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <section id="gallery" className="bg-white border-b border-slate-200/80 py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header & Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#8B6914]">
              06. Visual Archive
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1D3A]">
              Media Gallery
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Curated showcase covering television appearances, hosting, Let&apos;s Vibe
              productions, interviews and behind-the-scenes activities, with dedicated frames ready
              for additional photography uploads.
            </p>
          </div>

          {/* Interactive Filter Bar */}
          <div
            role="group"
            aria-label="Filter media gallery by category"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F8F9FB] border border-[#D4AF37]/40 rounded-xl"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#D4AF37] text-[#0B1D3A] shadow-sm'
                      : 'text-slate-600 hover:text-[#0B1D3A] hover:bg-white/70'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Media-First Bento Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-4 auto-rows-[240px] gap-5">
          {filteredItems.map((item) => {
            const previewUrl = uploadedPreviews[item.id] ?? item.imageSrc;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveItem(item)}
                className={`group relative rounded-2xl overflow-hidden border border-[#D4AF37]/40 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1D3A] ${
                  selectedCategory === 'All' ? item.aspectClass : 'md:col-span-2 md:row-span-1'
                }`}
              >
                {previewUrl ? (
                  <>
                    <img
                      src={previewUrl}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071327]/90 via-[#071327]/35 to-transparent" />
                  </>
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#F8F9FB] via-[#FAF7EE] to-[#F3ECD6]/60 p-6 flex flex-col justify-between">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#8B6914]">
                        {item.category}
                      </span>
                      <Camera className="w-4 h-4 text-[#8B6914]/70 group-hover:text-[#0B1D3A] transition-colors" />
                    </div>
                  </div>
                )}

                {/* Caption Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-3">
                  <div>
                    <p
                      className={`text-xs font-medium ${
                        previewUrl ? 'text-[#DFBC5E]' : 'text-slate-600'
                      }`}
                    >
                      {item.context}
                    </p>
                    <h3
                      className={`mt-1 font-display text-lg font-semibold leading-snug ${
                        previewUrl ? 'text-white' : 'text-[#0B1D3A]'
                      }`}
                    >
                      {item.title}
                    </h3>
                  </div>
                  <span
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                      previewUrl
                        ? 'bg-white/15 text-[#DFBC5E] group-hover:bg-[#D4AF37] group-hover:text-[#0B1D3A]'
                        : 'bg-white border border-[#D4AF37]/50 text-[#0B1D3A] group-hover:bg-[#D4AF37]'
                    }`}
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6"
          onClick={() => setActiveItem(null)}
        >
          <div
            className="w-full max-w-3xl bg-white rounded-2xl overflow-hidden border border-[#D4AF37]/50 shadow-2xl"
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
                onClick={() => setActiveItem(null)}
                aria-label="Close media lightbox"
                className="w-10 h-10 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:text-[#0B1D3A] hover:bg-slate-50 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div className="aspect-[16/10] rounded-xl overflow-hidden bg-[#F8F9FB] border border-slate-200 flex items-center justify-center">
                {uploadedPreviews[activeItem.id] || activeItem.imageSrc ? (
                  <img
                    src={uploadedPreviews[activeItem.id] ?? activeItem.imageSrc}
                    alt={activeItem.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain bg-[#071327]"
                  />
                ) : (
                  <div className="max-w-md px-6 text-center">
                    <Camera className="w-10 h-10 text-[#8B6914] mx-auto mb-3" />
                    <p className="text-sm font-semibold text-[#0B1D3A]">
                      Photography Upload Slot
                    </p>
                    <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                      {activeItem.description}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <p className="text-sm text-slate-600 leading-relaxed">
                  {activeItem.description}
                </p>

                {!activeItem.imageSrc && (
                  <label className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold text-[#0B1D3A] bg-[#D4AF37] rounded-lg hover:bg-[#DFBC5E] transition-colors cursor-pointer whitespace-nowrap shrink-0">
                    <Upload className="w-3.5 h-3.5 text-[#0B1D3A]" />
                    <span>Preview Local Photo</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) =>
                        handleFileUpload(activeItem.id, e.target.files?.[0])
                      }
                    />
                  </label>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
