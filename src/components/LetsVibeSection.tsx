import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Play, Tv, Video, X } from 'lucide-react';
import {
  LETS_VIBE_DETAILS,
  VIDEO_PLACEHOLDERS,
  YOUTUBE_CHANNEL_URL,
  type VideoPlaceholder,
} from '../data/portfolioData';

function extractYouTubeId(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;
  const match = trimmed.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
  );
  return match ? match[1] : null;
}

function buildYouTubeEmbedUrl(
  embedUrl: string,
  { autoplay, mute }: { autoplay: boolean; mute: boolean }
): string {
  try {
    const url = new URL(embedUrl);
    if (autoplay) {
      url.searchParams.set('autoplay', '1');
      url.searchParams.set('playsinline', '1');
      url.searchParams.set('rel', '0');
    }
    if (mute) {
      url.searchParams.set('mute', '1');
    } else {
      url.searchParams.delete('mute');
    }
    return url.toString();
  } catch {
    return embedUrl;
  }
}

export function LetsVibeSection() {
  const [activeVideo, setActiveVideo] = useState<VideoPlaceholder | null>(null);
  const [customUrls, setCustomUrls] = useState<Record<string, string>>({});
  const [clickedVideos, setClickedVideos] = useState<Record<string, boolean>>({});
  const [hoveredVideoId, setHoveredVideoId] = useState<string | null>(null);
  const hoverTimerRef = useRef<number | null>(null);
  const [urlInput, setUrlInput] = useState('');
  const [urlError, setUrlError] = useState('');

  useEffect(() => {
    return () => {
      if (hoverTimerRef.current !== null) {
        window.clearTimeout(hoverTimerRef.current);
      }
    };
  }, []);

  const handleCardMouseEnter = (slotId: string, hasEmbed: boolean) => {
    if (!hasEmbed || activeVideo) return;
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
    }
    hoverTimerRef.current = window.setTimeout(() => {
      setHoveredVideoId(slotId);
    }, 120);
  };

  const handleCardMouseLeave = (slotId: string) => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
    setHoveredVideoId((prev) => (prev === slotId ? null : prev));
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveVideo(null);
      }
    };
    if (activeVideo) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeVideo]);

  const openModal = (slot: VideoPlaceholder) => {
    setHoveredVideoId(null);
    setActiveVideo(slot);
    setUrlInput(customUrls[slot.id] ?? slot.youtubeEmbedUrl ?? '');
    setUrlError('');
  };

  const handleConnectYoutube = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeVideo) return;
    const videoId = extractYouTubeId(urlInput);
    if (!videoId) {
      setUrlError('Enter a valid YouTube video URL (youtube.com/watch?v=... or youtu.be/...).');
      return;
    }
    setCustomUrls((prev) => ({
      ...prev,
      [activeVideo.id]: `https://www.youtube.com/embed/${videoId}`,
    }));
    setUrlError('');
  };

  const handleResetSlot = () => {
    if (!activeVideo) return;
    setCustomUrls((prev) => {
      const next = { ...prev };
      delete next[activeVideo.id];
      return next;
    });
    setUrlInput('');
    setUrlError('');
  };

  return (
    <section
      id="lets-vibe"
      className="bg-[#0B1D3A] text-white border-b border-[#D4AF37]/30 py-16 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Top Overview Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wide text-[#DFBC5E]">
              03. {LETS_VIBE_DETAILS.kicker}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
              {LETS_VIBE_DETAILS.title}
            </h2>
            <p className="mt-5 text-[15px] sm:text-base text-slate-300 leading-[1.75]">
              {LETS_VIBE_DETAILS.summary}
            </p>

            <div className="mt-8 pt-6 border-t border-[#D4AF37]/30 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-200">
              <span className="inline-flex items-center gap-2">
                <Video className="w-4 h-4 text-[#DFBC5E]" />
                <span>Production: Fandema Multimedia</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <Tv className="w-4 h-4 text-[#DFBC5E]" />
                <span>Television Broadcast: QTV</span>
              </span>
            </div>
          </div>

          {/* Programme Pillars */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {LETS_VIBE_DETAILS.pillars.map((pillar, idx) => (
              <div
                key={pillar.heading}
                className="bg-[#0F264B] border border-[#D4AF37]/25 rounded-xl p-6"
              >
                <span className="font-mono tabular-nums text-xs font-semibold text-[#DFBC5E]">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 text-base font-semibold text-white">
                  {pillar.heading}
                </h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Embedded Video & YouTube Placeholders */}
        <div className="mt-14 pt-12 border-t border-[#D4AF37]/30">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                Broadcast &amp; YouTube Video Showcase
              </h3>
              <p className="mt-1.5 text-sm text-slate-300 max-w-2xl">
                Dedicated episode, interview and behind-the-scenes video slots connected to
                Churchill Baldeh&apos;s YouTube channel. Select any slot to preview an episode URL
                or visit the official channel directly.
              </p>
            </div>
            <a
              href={YOUTUBE_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-bold text-[#0B1D3A] bg-[#D4AF37] rounded-lg hover:bg-[#DFBC5E] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Visit YouTube Channel</span>
              <ArrowUpRight className="w-4 h-4 text-[#0B1D3A]" />
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {VIDEO_PLACEHOLDERS.map((slot) => {
              const connectedEmbed =
                slot.id in customUrls
                  ? customUrls[slot.id]
                  : slot.youtubeEmbedUrl || undefined;
              const isClicked = Boolean(clickedVideos[slot.id]);
              const isHoverPlaying = hoveredVideoId === slot.id && !isClicked;
              const shouldRenderPlayer = Boolean(connectedEmbed && (isClicked || isHoverPlaying));
              const iframeSrc = connectedEmbed
                ? buildYouTubeEmbedUrl(connectedEmbed, {
                    autoplay: true,
                    mute: !isClicked,
                  })
                : undefined;

              return (
                <article
                  key={slot.id}
                  onMouseEnter={() => handleCardMouseEnter(slot.id, Boolean(connectedEmbed))}
                  onMouseLeave={() => handleCardMouseLeave(slot.id)}
                  className="bg-[#071327] border border-[#D4AF37]/30 rounded-2xl overflow-hidden flex flex-col hover:border-[#D4AF37]/70 transition-colors"
                >
                  {/* 16:9 Broadcast Frame */}
                  <div className="relative aspect-video bg-gradient-to-br from-[#10284E] to-[#071327] border-b border-[#D4AF37]/20">
                    {shouldRenderPlayer && iframeSrc ? (
                      <iframe
                        src={iframeSrc}
                        title={slot.title}
                        referrerPolicy="strict-origin-when-cross-origin"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="w-full h-full border-0"
                      />
                    ) : connectedEmbed ? (
                      <button
                        type="button"
                        onClick={() =>
                          setClickedVideos((previous) => ({ ...previous, [slot.id]: true }))
                        }
                        className="group relative w-full h-full flex items-center justify-center overflow-hidden bg-[#071327] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#D4AF37]"
                        aria-label={`Play video: ${slot.title}`}
                      >
                        <img
                          src={`https://i.ytimg.com/vi/${extractYouTubeId(connectedEmbed)}/hqdefault.jpg`}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                        />
                        <span className="relative z-10 w-14 h-14 rounded-full bg-[#D4AF37] text-[#0B1D3A] flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                          <Play className="w-6 h-6 ml-0.5" />
                        </span>
                        <span className="sr-only">Load this YouTube video</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openModal(slot)}
                        className="group w-full h-full flex flex-col items-center justify-center p-6 text-center hover:bg-white/[0.03] transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#D4AF37]"
                        aria-label={`Open video slot: ${slot.title}`}
                      >
                        <span className="w-12 h-12 rounded-full border border-[#D4AF37] bg-[#D4AF37]/15 flex items-center justify-center text-[#DFBC5E] group-hover:scale-105 group-hover:bg-[#D4AF37] group-hover:text-[#0B1D3A] transition-all duration-150">
                          <Play className="w-5 h-5 ml-0.5" />
                        </span>
                        <span className="mt-3 text-xs font-medium tracking-wide text-[#DFBC5E]">
                          {slot.format}
                        </span>
                        <span className="mt-1 text-xs text-slate-300">
                          Click to preview or connect YouTube link
                        </span>
                      </button>
                    )}
                  </div>

                  {/* Metadata & Action */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-medium text-slate-400">
                        {slot.productionNote}
                      </p>
                      <h4 className="mt-1.5 font-display text-lg font-semibold text-white">
                        {slot.title}
                      </h4>
                      <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                        {slot.description}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                      <span className="text-xs text-slate-400">
                        {connectedEmbed ? 'YouTube Embed Connected' : 'YouTube Embed Ready'}
                      </span>
                      <button
                        type="button"
                        onClick={() => openModal(slot)}
                        className="text-xs font-semibold text-[#DFBC5E] hover:text-white transition-colors whitespace-nowrap shrink-0"
                      >
                        {connectedEmbed ? 'Manage Video' : 'Connect / Preview'}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Video / YouTube Embed Preview Modal */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="w-full max-w-3xl bg-[#0B1D3A] border border-[#D4AF37]/40 rounded-2xl overflow-hidden text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-white/15 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#DFBC5E]">
                  {activeVideo.productionNote}
                </p>
                <h3 id="video-modal-title" className="font-display text-xl font-semibold">
                  {activeVideo.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video modal"
                className="w-10 h-10 rounded-lg border border-white/15 flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div className="aspect-video rounded-xl overflow-hidden bg-[#071327] border border-white/15 flex items-center justify-center">
                {(activeVideo.id in customUrls
                  ? customUrls[activeVideo.id]
                  : activeVideo.youtubeEmbedUrl) ? (
                  <iframe
                    src={
                      activeVideo.id in customUrls
                        ? customUrls[activeVideo.id]
                        : activeVideo.youtubeEmbedUrl
                    }
                    title={activeVideo.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                ) : (
                  <div className="max-w-md px-6 text-center">
                    <Video className="w-10 h-10 text-[#DFBC5E] mx-auto mb-3" />
                    <p className="text-sm font-semibold text-white">
                      YouTube Channel Integration Slot
                    </p>
                    <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
                      {activeVideo.description}
                    </p>
                  </div>
                )}
              </div>

              <form onSubmit={handleConnectYoutube} className="space-y-3">
                <label
                  htmlFor="youtube-url-input"
                  className="block text-xs font-medium text-slate-300"
                >
                  Preview a YouTube Episode Link in this Slot
                </label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    id="youtube-url-input"
                    type="url"
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    placeholder="https://www.youtube.com/watch?v=..."
                    className="flex-1 px-4 py-2.5 text-sm bg-[#071327] border border-white/20 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:border-[#D4AF37]"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 text-xs font-bold text-[#0B1D3A] bg-[#D4AF37] rounded-lg hover:bg-[#DFBC5E] transition-colors whitespace-nowrap shrink-0"
                  >
                    Load YouTube Video
                  </button>
                  {customUrls[activeVideo.id] && (
                    <button
                      type="button"
                      onClick={handleResetSlot}
                      className="px-4 py-2.5 text-xs font-medium text-slate-300 border border-white/20 rounded-lg hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
                    >
                      Clear
                    </button>
                  )}
                </div>
                {urlError && (
                  <p className="text-xs text-amber-300" role="alert">
                    {urlError}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
