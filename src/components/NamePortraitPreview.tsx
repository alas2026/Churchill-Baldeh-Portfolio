import { type ReactNode, useState } from 'react';
import { User } from 'lucide-react';
import { PORTRAIT_SRC, PROFILE } from '../data/portfolioData';

interface NamePortraitPreviewProps {
  children: ReactNode;
  placement?: 'top' | 'bottom';
  className?: string;
}

export function NamePortraitPreview({
  children,
  placement = 'bottom',
  className = '',
}: NamePortraitPreviewProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [imgError, setImgError] = useState(false);

  const positionClass =
    placement === 'top'
      ? 'bottom-full left-0 mb-3 origin-bottom-left'
      : 'top-full left-0 mt-3 origin-top-left';

  const hiddenTransformClass =
    placement === 'top' ? 'opacity-0 translate-y-2 scale-95' : 'opacity-0 -translate-y-2 scale-95';

  return (
    <span
      className={`relative inline-flex items-center ${className}`}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
      onFocus={() => setIsOpen(true)}
      onBlur={() => setIsOpen(false)}
    >
      {children}

      <span
        role="tooltip"
        aria-hidden={!isOpen}
        className={`pointer-events-none absolute z-50 w-52 sm:w-56 max-w-[calc(100vw-3rem)] rounded-2xl overflow-hidden border-2 border-[#D4AF37]/80 bg-[#0B1D3A] shadow-2xl not-italic tracking-normal font-normal transition-all duration-200 ease-out ${positionClass} ${
          isOpen ? 'opacity-100 translate-y-0 scale-100' : hiddenTransformClass
        }`}
      >
        <span className="relative block aspect-[3/4] w-full bg-[#0B1D3A]">
          {!imgError ? (
            <img
              src={PORTRAIT_SRC}
              alt={`${PROFILE.name} portrait preview`}
              referrerPolicy="no-referrer"
              decoding="async"
              onError={() => setImgError(true)}
              className="block w-full h-full object-cover object-top"
            />
          ) : (
            <span className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#0B1D3A] to-[#162D54] text-white">
              <User className="w-10 h-10 text-[#DFBC5E] mb-2" strokeWidth={1.5} />
              <span className="font-display text-base font-semibold">{PROFILE.name}</span>
            </span>
          )}

          <span className="absolute inset-x-0 bottom-0 block bg-gradient-to-t from-[#071327]/95 via-[#071327]/55 to-transparent px-4 pt-8 pb-3 text-left">
            <span className="block font-display text-sm font-semibold text-white leading-tight">
              {PROFILE.name}
            </span>
            <span className="mt-0.5 block font-sans text-[11px] font-medium tracking-normal text-[#DFBC5E] leading-tight">
              {PROFILE.title}
            </span>
          </span>
        </span>
      </span>
    </span>
  );
}
