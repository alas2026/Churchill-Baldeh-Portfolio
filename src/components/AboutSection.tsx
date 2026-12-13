import {
  ABOUT_PARAGRAPHS,
  LANGUAGES,
  PROFESSIONAL_INTERESTS,
} from '../data/portfolioData';
import { NamePortraitPreview } from './NamePortraitPreview';

export function AboutSection() {
  return (
    <section id="about" className="bg-[#F8F9FB] border-b border-slate-200/80 py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Biography Column */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wide text-[#8B6914]">
              01. Executive Profile
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1D3A]">
              About{' '}
              <NamePortraitPreview placement="bottom">
                <span className="cursor-pointer transition-colors duration-150 hover:text-[#132B52] decoration-[#D4AF37]/70 hover:underline underline-offset-4 decoration-2">
                  Churchill Baldeh
                </span>
              </NamePortraitPreview>
            </h2>

            <div className="mt-7 space-y-5 text-[15px] sm:text-base text-slate-700 leading-[1.75]">
              {ABOUT_PARAGRAPHS.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>

          {/* Right Structured Columns: Interests & Languages */}
          <div className="lg:col-span-5 space-y-10">
            {/* Professional Interests */}
            <div className="bg-white border border-[#D4AF37]/40 rounded-2xl p-6 sm:p-8">
              <h3 className="font-display text-xl font-semibold text-[#0B1D3A]">
                Professional Interests
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Core areas guiding ongoing academic study and career direction.
              </p>

              <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 border-t border-[#D4AF37]/25 pt-5">
                {PROFESSIONAL_INTERESTS.map((interest) => (
                  <li
                    key={interest}
                    className="text-sm font-medium text-[#1E2430] py-1 border-b border-slate-100 last:border-b-0 sm:border-b"
                  >
                    {interest}
                  </li>
                ))}
              </ul>
            </div>

            {/* Languages */}
            <div className="bg-white border border-[#D4AF37]/40 rounded-2xl p-6 sm:p-8">
              <h3 className="font-display text-xl font-semibold text-[#0B1D3A]">
                Languages
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Multilingual communication across national and international contexts.
              </p>

              <dl className="mt-6 divide-y divide-slate-100 border-t border-[#D4AF37]/25">
                {LANGUAGES.map((lang) => (
                  <div
                    key={lang.name}
                    className="py-3.5 flex items-baseline justify-between gap-4"
                  >
                    <dt className="text-sm font-semibold text-[#0B1D3A]">
                      {lang.name}
                    </dt>
                    <dd className="text-sm text-slate-600 text-right">
                      <span>{lang.proficiency}</span>
                      {lang.note && (
                        <span className="text-[#8B6914] font-medium"> · {lang.note}</span>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
