import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE, SOCIAL_CHANNELS } from '../data/portfolioData';
import { NamePortraitPreview } from './NamePortraitPreview';

export function ContactFooterSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [activeSocialNote, setActiveSocialNote] = useState<string | null>(null);
  const [formState, setFormState] = useState({
    name: '',
    organization: '',
    email: '',
    topic: 'Strategic Communications & Corporate Affairs',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [submissionError, setSubmissionError] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      return;
    }

    setSending(true);
    setSubmissionError('');

    try {
      const response = await fetch('https://formsubmit.co/ajax/churboy7@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formState.name.trim(),
          organization: formState.organization.trim() || 'Not provided',
          email: formState.email.trim(),
          _replyto: formState.email.trim(),
          topic: formState.topic,
          message: formState.message.trim(),
          _subject: `Portfolio enquiry: ${formState.topic}`,
          _template: 'table',
        }),
      });

      const result = await response.json();
      if (!response.ok || String(result.success).toLowerCase() !== 'true') {
        throw new Error(result.message || 'The message could not be sent. Please try again.');
      }

      setSubmitted(true);
    } catch (error) {
      setSubmissionError(
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please try again or email Churchill directly.'
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <section id="contact" className="bg-[#F8F9FB] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Direct Contact & Social Channels */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wide text-[#8B6914]">
                07. Enquiries &amp; Representation
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1D3A]">
                Get in Touch
              </h2>
              <p className="mt-4 text-base text-slate-600 leading-relaxed">
                Available for discussions across strategic communications, corporate affairs,
                broadcasting, programme hosting, marketing initiatives and institutional
                collaboration.
              </p>

              {/* Direct Directory */}
              <div className="mt-8 bg-white border border-[#D4AF37]/40 rounded-2xl p-6 space-y-5">
                <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-100">
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-[#8B6914] mt-1 shrink-0" />
                    <div>
                      <p className="text-xs font-medium text-slate-500">Email</p>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="text-sm font-semibold text-[#0B1D3A] hover:underline"
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#0B1D3A] bg-[#FAF5E6] border border-[#D4AF37]/40 hover:bg-[#D4AF37]/20 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#0B1D3A]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#8B6914]" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-start gap-3 pb-4 border-b border-slate-100">
                  <Phone className="w-4 h-4 text-[#8B6914] mt-1 shrink-0" />
                  <div>
                    <p className="text-xs font-medium text-slate-500">Telephone</p>
                    <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono tabular-nums text-sm font-medium text-[#0B1D3A]">
                      {PROFILE.phones.map((phone, idx) => (
                        <span key={phone} className="inline-flex items-center gap-3">
                          {idx > 0 && (
                            <span aria-hidden="true" className="text-[#D4AF37] font-sans">
                              /
                            </span>
                          )}
                          <a
                            href={`tel:${phone.replace(/\s+/g, '')}`}
                            className="hover:underline"
                          >
                            {phone}
                          </a>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#8B6914] mt-1 shrink-0" />
                  <div>
                    <p className="text-xs font-medium text-slate-500">Location</p>
                    <p className="text-sm font-semibold text-[#0B1D3A]">
                      {PROFILE.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Media Channels */}
              <div className="mt-6 bg-white border border-[#D4AF37]/40 rounded-2xl p-6">
                <h3 className="text-sm font-semibold text-[#0B1D3A]">
                  Digital &amp; Broadcast Channels
                </h3>
                <div className="mt-4 divide-y divide-slate-100">
                  {SOCIAL_CHANNELS.map((channel) => (
                    <div key={channel.platform} className="py-3 first:pt-1 last:pb-1">
                      {channel.url ? (
                        <a
                          href={channel.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full flex items-center justify-between gap-4 text-left group"
                        >
                          <div>
                            <p className="text-sm font-semibold text-[#0B1D3A] group-hover:text-[#8B6914] transition-colors">
                              {channel.platform}
                            </p>
                            <p className="text-xs text-slate-600">
                              {channel.handlePlaceholder}
                            </p>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-[#8B6914] group-hover:text-[#0B1D3A] transition-colors shrink-0" />
                        </a>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              setActiveSocialNote(
                                activeSocialNote === channel.platform ? null : channel.platform
                              )
                            }
                            className="w-full flex items-center justify-between gap-4 text-left group"
                          >
                            <div>
                              <p className="text-sm font-semibold text-[#0B1D3A] group-hover:text-[#8B6914] transition-colors">
                                {channel.platform}
                              </p>
                              <p className="text-xs text-slate-500">
                                {channel.handlePlaceholder}
                              </p>
                            </div>
                            <ArrowUpRight className="w-4 h-4 text-[#8B6914] group-hover:text-[#0B1D3A] transition-colors shrink-0" />
                          </button>

                          {activeSocialNote === channel.platform && (
                            <p className="mt-2 text-xs text-[#8B6914] bg-[#FAF5E6] px-3 py-2 rounded-lg border border-[#D4AF37]/40">
                              Placeholder profile slot — {channel.note}.
                            </p>
                          )}
                        </>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Inquiry Form */}
            <div className="lg:col-span-7 bg-white border border-[#D4AF37]/40 rounded-2xl p-7 sm:p-10">
              <h3 className="font-display text-2xl font-bold text-[#0B1D3A]">
                Send a Professional Inquiry
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Compose a message directly for Churchill Baldeh regarding media engagements,
                marketing projects or corporate affairs opportunities.
              </p>

              {submitted ? (
                <div className="mt-8 p-6 rounded-xl bg-[#FAF5E6] border border-[#D4AF37]/50 space-y-4" role="status" aria-live="polite">
                  <p className="text-base font-semibold text-[#0B1D3A]">
                    Inquiry Prepared for {PROFILE.name}
                  </p>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Your inquiry has been sent successfully to{' '}
                    <span className="font-semibold text-[#0B1D3A]">{PROFILE.email}</span>.
                    Churchill can now review your message and reply to the email address you provided.
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-[#0B1D3A] bg-[#D4AF37] rounded-lg hover:bg-[#DFBC5E] transition-colors"
                    >
                      <Mail className="w-4 h-4 text-[#0B1D3A]" />
                      <span>Email Churchill</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setSubmissionError('');
                        setFormState({
                          name: '',
                          organization: '',
                          email: '',
                          topic: 'Strategic Communications & Corporate Affairs',
                          message: '',
                        });
                      }}
                      className="px-4 py-2.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors"
                    >
                      New Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                  <p className="text-xs text-slate-500" id="contact-form-note">
                    Your message is sent through our email form service. Churchill can reply directly to your email address.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[#0B1D3A] mb-2"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        autoComplete="name"
                        maxLength={100}
                        required
                        value={formState.name}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, name: e.target.value }))
                        }
                        placeholder="Your full name"
                        className="w-full px-4 py-3 text-sm bg-[#F8F9FB] border border-slate-200 rounded-lg text-[#1E2430] focus:outline-none focus:bg-white focus:border-[#D4AF37]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-org"
                        className="block text-xs font-semibold text-[#0B1D3A] mb-2"
                      >
                        Organization / Institution
                      </label>
                      <input
                        id="contact-org"
                        type="text"
                        autoComplete="organization"
                        maxLength={120}
                        value={formState.organization}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, organization: e.target.value }))
                        }
                        placeholder="Company or agency (optional)"
                        className="w-full px-4 py-3 text-sm bg-[#F8F9FB] border border-slate-200 rounded-lg text-[#1E2430] focus:outline-none focus:bg-white focus:border-[#D4AF37]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-[#0B1D3A] mb-2"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        autoComplete="email"
                        maxLength={254}
                        required
                        value={formState.email}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, email: e.target.value }))
                        }
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 text-sm bg-[#F8F9FB] border border-slate-200 rounded-lg text-[#1E2430] focus:outline-none focus:bg-white focus:border-[#D4AF37]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-topic"
                        className="block text-xs font-semibold text-[#0B1D3A] mb-2"
                      >
                        Inquiry Area
                      </label>
                      <select
                        id="contact-topic"
                        value={formState.topic}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, topic: e.target.value }))
                        }
                        className="w-full px-4 py-3 text-sm bg-[#F8F9FB] border border-slate-200 rounded-lg text-[#1E2430] focus:outline-none focus:bg-white focus:border-[#D4AF37]"
                      >
                        <option>Strategic Communications &amp; Corporate Affairs</option>
                        <option>Television Presenting &amp; Event Hosting</option>
                        <option>Let&apos;s Vibe Collaboration &amp; Media</option>
                        <option>Marketing &amp; Brand Promotion</option>
                        <option>General Professional Inquiry</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[#0B1D3A] mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      maxLength={4000}
                      required
                      value={formState.message}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, message: e.target.value }))
                      }
                      placeholder="Share details regarding your engagement, collaboration or opportunity..."
                      className="w-full px-4 py-3 text-sm bg-[#F8F9FB] border border-slate-200 rounded-lg text-[#1E2430] focus:outline-none focus:bg-white focus:border-[#D4AF37] resize-y"
                    />
                  </div>

                  {submissionError && (
                    <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-3" role="alert">
                      {submissionError} You can also email {PROFILE.email} directly.
                    </p>
                  )}

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <p className="text-xs text-slate-500">
                      Messages are delivered to {PROFILE.email}
                    </p>
                    <button
                      type="submit"
                      disabled={sending}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-[#0B1D3A] bg-[#D4AF37] rounded-lg hover:bg-[#DFBC5E] disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-150 whitespace-nowrap shrink-0"
                    >
                      <Send className="w-4 h-4 text-[#0B1D3A]" />
                      <span>{sending ? 'Sending...' : 'Send Message'}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Executive Footer */}
      <footer className="bg-[#071327] text-slate-300 border-t border-[#D4AF37]/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 pb-10 border-b border-white/10">
            <div className="max-w-md">
              <p className="font-display text-xl font-semibold text-white">
                <NamePortraitPreview placement="top">
                  <span className="cursor-pointer transition-colors duration-150 hover:text-[#DFBC5E] decoration-[#D4AF37]/70 hover:underline underline-offset-4">
                    {PROFILE.name}
                  </span>
                </NamePortraitPreview>
              </p>
              <p className="mt-1.5 text-xs font-medium text-[#DFBC5E]">
                {PROFILE.fullTitle}
              </p>
              <p className="mt-3 text-sm text-slate-400 italic font-display">
                “{PROFILE.tagline}”
              </p>
            </div>

            <div className="flex flex-wrap gap-x-10 gap-y-6 text-sm">
              <div>
                <p className="text-xs font-semibold text-[#DFBC5E] mb-3">Navigation</p>
                <ul className="space-y-2 text-xs text-slate-400">
                  <li>
                    <a href="#about" className="hover:text-white transition-colors">
                      About Me
                    </a>
                  </li>
                  <li>
                    <a href="#experience" className="hover:text-white transition-colors">
                      Experience
                    </a>
                  </li>
                  <li>
                    <a href="#lets-vibe" className="hover:text-white transition-colors">
                      Let&apos;s Vibe
                    </a>
                  </li>
                  <li>
                    <a href="#credentials" className="hover:text-white transition-colors">
                      Education &amp; Skills
                    </a>
                  </li>
                  <li>
                    <a href="#gallery" className="hover:text-white transition-colors">
                      Media Gallery
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#DFBC5E] mb-3">Direct Contact</p>
                <ul className="space-y-2 text-xs text-slate-400">
                  <li>{PROFILE.location}</li>
                  <li>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="hover:text-white transition-colors"
                    >
                      {PROFILE.email}
                    </a>
                  </li>
                  <li className="font-mono tabular-nums">
                    {PROFILE.phones.join(' / ')}
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-400">
            <p>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[#DFBC5E]/80">
              {SOCIAL_CHANNELS.map((channel, idx) => (
                <span key={channel.platform} className="inline-flex items-center gap-2">
                  {idx > 0 && <span aria-hidden="true">·</span>}
                  {channel.url ? (
                    <a
                      href={channel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-[#DFBC5E]/50 hover:text-white transition-colors"
                    >
                      {channel.platform}
                    </a>
                  ) : (
                    <span>{channel.platform}</span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
