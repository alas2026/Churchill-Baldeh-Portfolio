import { Tv } from 'lucide-react';
import { EXPERIENCE_TIMELINE } from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section id="experience" className="bg-white border-b border-slate-200/80 py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#8B6914]">
            02. Career Trajectory
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1D3A]">
            Professional Experience &amp; Selected Projects
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            A progressive career spanning television broadcasting, national election broadcast
            production, marketing execution, customer relations and technical IT support.
          </p>
        </div>

        {/* Career Timeline */}
        <div className="mt-12 divide-y divide-slate-200 border-t border-[#D4AF37]/40">
          {EXPERIENCE_TIMELINE.map((item, index) => (
            <article
              key={item.id}
              className="py-10 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
            >
              {/* Date & Organization Column */}
              <div className="lg:col-span-4">
                <div className="flex items-center gap-3">
                  <span className="font-mono tabular-nums text-xs font-semibold text-[#8B6914]">
                    0{index + 1}
                  </span>
                  <span aria-hidden="true" className="h-px w-6 bg-[#D4AF37]" />
                  <span className="font-mono tabular-nums text-sm font-medium text-slate-700">
                    {item.period}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-bold text-[#0B1D3A]">
                  {item.organization}
                </h3>
                <p className="mt-1 text-base font-semibold text-[#1E2430]">
                  {item.role}
                </p>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  {item.location}
                </p>
              </div>

              {/* Responsibilities & Programmes Column */}
              <div className="lg:col-span-8">
                <p className="text-[15px] sm:text-base text-slate-700 leading-relaxed">
                  {item.summary}
                </p>

                <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5">
                  {item.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-slate-600 leading-relaxed"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-[#D4AF37] shrink-0"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {item.programmes && item.programmes.length > 0 && (
                  <div className="mt-6 pt-5 border-t border-[#D4AF37]/30 flex flex-wrap items-center gap-x-6 gap-y-2">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#0B1D3A]">
                      <Tv className="w-4 h-4 text-[#8B6914]" />
                      <span>Associated Television Programmes</span>
                    </span>
                    <div className="flex items-center gap-2 text-sm font-medium text-[#0B1D3A]">
                      {item.programmes.map((prog, pIdx) => (
                        <span key={prog} className="inline-flex items-center gap-2">
                          {pIdx > 0 && (
                            <span aria-hidden="true" className="text-[#D4AF37]">
                              ·
                            </span>
                          )}
                          <span className="font-display italic text-base">
                            {prog}
                          </span>
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
