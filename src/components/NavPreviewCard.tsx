import { Mail, MapPin, Phone } from 'lucide-react';
import {
  ABOUT_PARAGRAPHS,
  EDUCATION_LIST,
  EXPERIENCE_TIMELINE,
  GALLERY_ITEMS,
  LANGUAGES,
  LETS_VIBE_DETAILS,
  PROFESSIONAL_INTERESTS,
  PROFILE,
  SKILL_GROUPS,
  SOCIAL_CHANNELS,
  VIDEO_PLACEHOLDERS,
  type GalleryCategory,
} from '../data/portfolioData';

export type NavSectionHref =
  | '#about'
  | '#experience'
  | '#lets-vibe'
  | '#credentials'
  | '#gallery'
  | '#contact';

interface NavPreviewCardProps {
  href: NavSectionHref;
}

const GALLERY_FOLDERS: Exclude<GalleryCategory, 'All'>[] = [
  'Television & Presenting',
  "Let's Vibe",
  'Interviews & Events',
  'Behind the Scenes',
];

const HEADER_META: Record<NavSectionHref, { kicker: string; title: string }> = {
  '#about': {
    kicker: '01. Executive Profile',
    title: 'About Churchill Baldeh',
  },
  '#experience': {
    kicker: '02. Career & Selected Projects',
    title: 'Professional Experience',
  },
  '#lets-vibe': {
    kicker: '03. Featured Media Project',
    title: LETS_VIBE_DETAILS.title,
  },
  '#credentials': {
    kicker: '04–05. Academic & Capabilities',
    title: 'Education & Core Skills',
  },
  '#gallery': {
    kicker: '06. Visual Archive',
    title: `Media Gallery · ${GALLERY_ITEMS.length} Photos`,
  },
  '#contact': {
    kicker: '07. Enquiries & Representation',
    title: 'Get in Touch',
  },
};

export function NavPreviewCard({ href }: NavPreviewCardProps) {
  const meta = HEADER_META[href];

  const folderPreviews = GALLERY_FOLDERS.map((folder) => {
    const items = GALLERY_ITEMS.filter((item) => item.category === folder);
    const thumb = items.find((item) => item.imageSrc);
    return {
      folder,
      count: items.length,
      thumbSrc: thumb?.imageSrc,
      thumbAlt: thumb?.title ?? folder,
    };
  });

  return (
    <div className="w-[340px] sm:w-[376px] max-w-[calc(100vw-3rem)] bg-white border border-[#D4AF37]/50 rounded-2xl shadow-2xl overflow-hidden text-left">
      {/* Navy & Gold Header */}
      <div className="bg-[#0B1D3A] px-5 py-3.5 border-b border-[#D4AF37]/30">
        <p className="text-[11px] font-semibold tracking-wide text-[#DFBC5E]">{meta.kicker}</p>
        <p className="mt-0.5 font-display text-base font-semibold text-white leading-snug">
          {meta.title}
        </p>
      </div>

      {/* Section Content Preview */}
      <div className="px-5 py-4 text-xs text-slate-600">
        {href === '#about' && (
          <div className="space-y-3">
            <p className="leading-relaxed text-slate-700">{ABOUT_PARAGRAPHS[0]}</p>
            <div className="pt-2.5 border-t border-slate-100">
              <p className="text-[11px] font-semibold text-[#8B6914]">Focus Areas</p>
              <p className="mt-1 text-slate-700 leading-relaxed">
                {PROFESSIONAL_INTERESTS.slice(0, 4).join(' · ')}
              </p>
            </div>
            <div className="pt-2.5 border-t border-slate-100">
              <p className="text-[11px] font-semibold text-[#8B6914]">Languages</p>
              <p className="mt-1 text-slate-700">
                {LANGUAGES.map((lang) => `${lang.name} (${lang.proficiency})`).join(' · ')}
              </p>
            </div>
          </div>
        )}

        {href === '#experience' && (
          <ul className="divide-y divide-slate-100">
            {EXPERIENCE_TIMELINE.map((item) => (
              <li key={item.id} className="py-2 first:pt-0 last:pb-0">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-semibold text-[#0B1D3A] leading-snug">
                    {item.organization}
                  </span>
                  <span className="font-mono tabular-nums text-[11px] text-[#8B6914] shrink-0">
                    {item.period}
                  </span>
                </div>
                <p className="mt-0.5 text-slate-600">{item.role}</p>
                {item.programmes && item.programmes.length > 0 && (
                  <p className="mt-0.5 text-[11px] text-[#8B6914]">
                    Programmes: {item.programmes.join(' · ')}
                  </p>
                )}
              </li>
            ))}
          </ul>
        )}

        {href === '#lets-vibe' && (
          <div className="space-y-3">
            <p className="leading-relaxed text-slate-700">{LETS_VIBE_DETAILS.summary}</p>
            <div className="grid grid-cols-2 gap-2 pt-2.5 border-t border-slate-100">
              <div className="bg-[#F8F9FB] border border-slate-200/80 rounded-lg p-2.5">
                <p className="text-[11px] font-semibold text-[#8B6914]">Production</p>
                <p className="mt-0.5 font-medium text-[#0B1D3A]">Fandema Multimedia</p>
              </div>
              <div className="bg-[#F8F9FB] border border-slate-200/80 rounded-lg p-2.5">
                <p className="text-[11px] font-semibold text-[#8B6914]">Broadcast &amp; Video</p>
                <p className="mt-0.5 font-medium text-[#0B1D3A]">
                  QTV · {VIDEO_PLACEHOLDERS.length} YouTube Features
                </p>
              </div>
            </div>
            <p className="text-[11px] text-slate-500">
              Pillars: {LETS_VIBE_DETAILS.pillars.slice(0, 3).map((p) => p.heading).join(' · ')}
            </p>
          </div>
        )}

        {href === '#credentials' && (
          <div className="space-y-3">
            <div>
              <p className="text-[11px] font-semibold text-[#8B6914]">Academic Background</p>
              <ul className="mt-1.5 space-y-1.5">
                {EDUCATION_LIST.slice(0, 2).map((edu) => (
                  <li key={edu.id} className="flex items-baseline justify-between gap-2">
                    <span className="font-semibold text-[#0B1D3A]">
                      {edu.institution} — <span className="font-normal text-slate-700">{edu.qualification}</span>
                    </span>
                    <span className="font-mono tabular-nums text-[10px] text-[#8B6914] shrink-0">
                      {edu.period}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="pt-2.5 border-t border-slate-100">
              <p className="text-[11px] font-semibold text-[#8B6914]">Core Skill Pillars</p>
              <ul className="mt-1 space-y-1 text-slate-700">
                {SKILL_GROUPS.map((group) => (
                  <li key={group.category}>
                    <span className="font-semibold text-[#0B1D3A]">{group.category}:</span>{' '}
                    {group.skills.slice(0, 2).join(', ')}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {href === '#gallery' && (
          <div className="space-y-3">
            <div className="grid grid-cols-4 gap-2">
              {folderPreviews.map((item) => (
                <div
                  key={item.folder}
                  className="aspect-[3/4] rounded-lg overflow-hidden border border-[#D4AF37]/40 bg-[#0B1D3A]"
                >
                  {item.thumbSrc && (
                    <img
                      src={item.thumbSrc}
                      alt={item.thumbAlt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-top"
                    />
                  )}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 pt-2 border-t border-slate-100">
              {folderPreviews.map((item) => (
                <div key={item.folder} className="flex items-center justify-between gap-2">
                  <span className="truncate font-medium text-[#0B1D3A]">{item.folder}</span>
                  <span className="font-mono tabular-nums text-[11px] text-[#8B6914] shrink-0">
                    {item.count}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {href === '#contact' && (
          <div className="space-y-3">
            <p className="leading-relaxed text-slate-700">
              Available for strategic communications, corporate affairs, broadcasting, programme
              hosting, marketing initiatives and institutional collaboration.
            </p>
            <div className="space-y-2 pt-2.5 border-t border-slate-100">
              <div className="flex items-center gap-2 text-[#0B1D3A]">
                <Mail className="w-3.5 h-3.5 text-[#8B6914] shrink-0" />
                <span className="font-semibold truncate">{PROFILE.email}</span>
              </div>
              <div className="flex items-center gap-2 text-[#0B1D3A]">
                <Phone className="w-3.5 h-3.5 text-[#8B6914] shrink-0" />
                <span className="font-mono tabular-nums font-medium">
                  {PROFILE.phones.join(' / ')}
                </span>
              </div>
              <div className="flex items-center gap-2 text-[#0B1D3A]">
                <MapPin className="w-3.5 h-3.5 text-[#8B6914] shrink-0" />
                <span className="font-medium">{PROFILE.location}</span>
              </div>
            </div>
            <div className="pt-2.5 border-t border-slate-100">
              <p className="text-[11px] font-semibold text-[#8B6914]">Digital Channels</p>
              <p className="mt-1 text-slate-700">
                {SOCIAL_CHANNELS.filter((c) => Boolean(c.url))
                  .map((c) => c.platform)
                  .join(' · ')}
              </p>
            </div>
          </div>
        )}

        <p className="mt-3 pt-2.5 border-t border-slate-100 text-[11px] font-semibold text-[#8B6914]">
          {href === '#contact' ? 'Click to open contact form & links ↓' : 'Click to view full section ↓'}
        </p>
      </div>
    </div>
  );
}
