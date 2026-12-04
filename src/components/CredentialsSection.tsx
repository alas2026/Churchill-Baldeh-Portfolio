import { GraduationCap } from 'lucide-react';
import { EDUCATION_LIST, SKILL_GROUPS } from '../data/portfolioData';

export function CredentialsSection() {
  const currentStudy = EDUCATION_LIST.find((e) => e.isCurrent);
  const pastEducation = EDUCATION_LIST.filter((e) => !e.isCurrent);

  return (
    <section
      id="credentials"
      className="bg-[#F8F9FB] border-b border-slate-200/80 py-16 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-16 lg:space-y-20">
        {/* Education & Academic Development */}
        <div>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#8B6914]">
              04. Academic &amp; Technical Foundation
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1D3A]">
              Education &amp; Professional Development
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Ongoing university scholarship in Political Science complementing technical networking
              training and secondary academic qualifications.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Emphasized Current University Studies */}
            {currentStudy && (
              <div className="lg:col-span-5 bg-[#0B1D3A] text-white rounded-2xl p-7 sm:p-8 border border-[#D4AF37]/50">
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#DFBC5E]">
                    <GraduationCap className="w-4 h-4" />
                    <span>Ongoing Academic Study</span>
                  </span>
                  <span className="font-mono tabular-nums text-xs text-slate-300">
                    {currentStudy.period}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold text-white">
                  {currentStudy.institution}
                </h3>
                <p className="mt-1.5 text-base font-semibold text-[#DFBC5E]">
                  {currentStudy.qualification}
                </p>

                {currentStudy.focus && (
                  <p className="mt-4 pt-4 border-t border-[#D4AF37]/25 text-sm text-slate-300 leading-relaxed">
                    {currentStudy.focus}
                  </p>
                )}
              </div>
            )}

            {/* Prior Education Records */}
            <div className="lg:col-span-7 bg-white border border-[#D4AF37]/40 rounded-2xl px-6 sm:px-8 divide-y divide-slate-200">
              {pastEducation.map((edu) => (
                <div
                  key={edu.id}
                  className="py-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
                >
                  <div>
                    <h3 className="text-base font-semibold text-[#0B1D3A]">
                      {edu.institution}
                    </h3>
                    <p className="mt-0.5 text-sm text-slate-600">
                      {edu.qualification}
                    </p>
                  </div>
                  <span className="font-mono tabular-nums text-xs sm:text-sm font-semibold text-[#8B6914] shrink-0">
                    {edu.period}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Core Skills & Competencies */}
        <div className="pt-12 border-t border-[#D4AF37]/30">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#8B6914]">
              05. Capabilities Matrix
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1D3A]">
              Core Skills &amp; Competencies
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.category}
                className="bg-white border border-[#D4AF37]/40 rounded-2xl p-6 sm:p-7"
              >
                <h3 className="font-display text-lg font-semibold text-[#0B1D3A] pb-4 border-b border-[#D4AF37]/25">
                  {group.category}
                </h3>
                <ul className="mt-4 space-y-3">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-start gap-2.5 text-sm font-medium text-slate-700"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-[#D4AF37] shrink-0"
                      />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
