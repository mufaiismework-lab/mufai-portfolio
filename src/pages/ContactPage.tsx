import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, Mail, MapPin, Phone } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { useLanguage } from '../context/LanguageContext';
import { PROFILE_META } from '../data/profile';

const INQUIRY_TRACKS = [
  {
    code: 'A',
    title: 'Full-Time, Remote & Hybrid Opportunities',
    description:
      'Creative direction, content strategy, multimedia production, and marketing roles with companies or organizations.',
    subject: 'Professional Opportunity Inquiry',
  },
  {
    code: 'B',
    title: 'Film, Documentary & Production Assignments',
    description:
      'Directing, cinematography (DoP), field documentary production, behind-the-scenes coverage, and editing collaborations.',
    subject: 'Film & Production Inquiry',
  },
  {
    code: 'C',
    title: 'Creative Strategy, Brand & Digital Campaigns',
    description:
      'Brand positioning, campaign planning, marketing decks, website/landing page execution, and digital storytelling.',
    subject: 'Creative Strategy & Brand Inquiry',
  },
  {
    code: 'D',
    title: 'Workshops, Speaking & Community Collaborations',
    description:
      'Filmmaking workshops, visual storytelling sessions, digital media mentoring, judging, and community screenings.',
    subject: 'Workshop & Collaboration Inquiry',
  },
];

const WHAT_TO_INCLUDE_ITEMS = [
  'Project, role, or collaboration context.',
  'Expected timeline.',
  'Location and working format.',
];

export function ContactPage() {
  const { language, copy, idBundle } = useLanguage();
  const [copied, setCopied] = useState(false);
  const resetTimerRef = useRef<number | null>(null);

  const profileId = language === 'id' ? idBundle?.profileId : undefined;
  const inquiryTracks = profileId?.INQUIRY_TRACKS_ID ?? INQUIRY_TRACKS;
  const whatToInclude = profileId?.WHAT_TO_INCLUDE_ITEMS_ID ?? WHAT_TO_INCLUDE_ITEMS;

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    let didCopy = false;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(PROFILE_META.email);
        didCopy = true;
      } catch {
        didCopy = false;
      }
    }

    if (!didCopy) {
      try {
        const temp = document.createElement('textarea');
        temp.value = PROFILE_META.email;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        temp.style.pointerEvents = 'none';
        document.body.appendChild(temp);
        temp.focus();
        temp.select();
        didCopy = document.execCommand('copy');
        document.body.removeChild(temp);
      } catch {
        didCopy = false;
      }
    }

    setCopied(didCopy);
    if (didCopy) {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
      resetTimerRef.current = window.setTimeout(() => {
        setCopied(false);
        resetTimerRef.current = null;
      }, 2500);
    }
  };

  return (
    <>
      <PageMeta
        title={copy.contact.metaTitle}
        description={copy.contact.metaDescription}
      />

      <section className="border-b border-[#202020]/12 bg-[#F2EFE8]">
        <div className="max-w-[1360px] mx-auto px-6 md:px-12 pt-12 pb-14 md:pt-20 md:pb-20">
          <div className="max-w-3xl space-y-4">
            <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-[#202020]">
              {copy.contact.title}
            </h1>
            <p className="text-base md:text-lg leading-relaxed text-[#202020]/75">
              {copy.contact.subtitle}
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-[1360px] mx-auto px-6 md:px-12 space-y-12 md:space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            {/* Collaboration Invitation & What to Include */}
            <div className="lg:col-span-7 bg-[#202020] text-[#F2EFE8] p-6 sm:p-8 md:p-12 flex flex-col justify-between gap-10">
              <div className="space-y-6">
                <h2 className="font-display text-2xl md:text-4xl font-bold text-[#FFFFFF] text-balance">
                  {copy.contact.invitationTitle}
                </h2>
                <p className="text-sm md:text-base leading-relaxed text-[#F2EFE8]/85 max-w-xl">
                  {copy.contact.invitationBody}
                </p>

                <div className="pt-5 border-t border-[#F2EFE8]/15 space-y-3">
                  <p className="text-xs font-semibold text-[#FFFFFF]">
                    {copy.contact.whatToIncludeTitle}
                  </p>
                  <ul className="space-y-2 text-sm text-[#F2EFE8]/85">
                    {whatToInclude.map((item, idx) => (
                      <li key={item} className="flex items-baseline gap-2.5">
                        <span className="text-xs font-semibold text-[#A3B0FF] tabular-nums">
                          0{idx + 1}.
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={`mailto:${PROFILE_META.email}`}
                  className="inline-flex items-center justify-center gap-2 max-w-full px-6 py-3.5 text-sm font-medium bg-[#4656C8] text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#202020] transition-colors sm:whitespace-nowrap"
                >
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{copy.contact.directEmail}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center justify-center gap-2 max-w-full px-5 py-3.5 text-sm font-medium border border-[#F2EFE8]/30 text-[#F2EFE8] hover:bg-[#F2EFE8] hover:text-[#202020] transition-colors sm:whitespace-nowrap"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>{copy.contact.copiedEmail}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>{copy.contact.copyEmail}</span>
                    </>
                  )}
                </button>
                <span className="sr-only" aria-live="polite">
                  {copied ? `${PROFILE_META.email} ${copy.contact.copiedAnnouncement}` : ''}
                </span>
              </div>
            </div>

            {/* Verified Direct Details */}
            <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#202020]/12 p-6 sm:p-8 md:p-10 space-y-8">
              <div>
                <p className="text-xs font-medium text-[#5E5E5E]">
                  {copy.contact.directEmailLabel}
                </p>
                <a
                  href={`mailto:${PROFILE_META.email}`}
                  className="mt-2 inline-flex items-center gap-2 font-display text-xl md:text-2xl font-semibold text-[#202020] hover:text-[#4656C8] transition-colors break-all"
                >
                  <span>{PROFILE_META.email}</span>
                  <ArrowUpRight className="w-5 h-5 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <div className="pt-6 border-t border-[#202020]/10">
                <p className="text-xs font-medium text-[#5E5E5E]">
                  {copy.contact.phoneLabel}
                </p>
                <a
                  href={`tel:${PROFILE_META.phone.replace(/[^+\d]/g, '')}`}
                  className="mt-2 inline-flex items-center gap-2 text-base font-medium text-[#202020] hover:text-[#4656C8] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#4656C8]" aria-hidden="true" />
                  <span>{PROFILE_META.phone}</span>
                </a>
              </div>

              <div className="pt-6 border-t border-[#202020]/10">
                <p className="text-xs font-medium text-[#5E5E5E]">
                  {copy.contact.locationLabel}
                </p>
                <p className="mt-2 inline-flex items-center gap-2 text-base font-medium text-[#202020]">
                  <MapPin className="w-4 h-4 text-[#4656C8]" aria-hidden="true" />
                  <span>{PROFILE_META.location}</span>
                </p>
              </div>

              <div className="pt-6 border-t border-[#202020]/10 space-y-3">
                <p className="text-xs font-medium text-[#5E5E5E]">
                  {copy.contact.socialLabel}
                </p>
                <div className="flex flex-col gap-3">
                  <a
                    href={PROFILE_META.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-4 py-3 border border-[#202020]/15 text-sm font-medium text-[#202020] hover:border-[#4656C8] hover:text-[#4656C8] transition-colors"
                  >
                    <span>LinkedIn — /in/mufai</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    href={PROFILE_META.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-4 py-3 border border-[#202020]/15 text-sm font-medium text-[#202020] hover:border-[#4656C8] hover:text-[#4656C8] transition-colors"
                  >
                    <span>Instagram — @mufaiisme</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="pt-6 border-t border-[#202020]/10">
                <a
                  href={PROFILE_META.cvPdfPath}
                  download="MUFAI-CV-2026.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium bg-[#202020] text-[#FFFFFF] hover:bg-[#4656C8] transition-colors"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>{copy.contact.downloadCv}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Structured Direct Inquiry Tracks */}
          <div className="pt-12 border-t border-[#202020]/12 space-y-8">
            <div className="max-w-2xl space-y-2">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-[#202020]">
                {copy.contact.inquiryTracksTitle}
              </h2>
              <p className="text-sm md:text-base text-[#202020]/75">
                {copy.contact.inquiryTracksSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#202020]/12 border border-[#202020]/12">
              {inquiryTracks.map((track) => {
                const mailtoHref = `mailto:${PROFILE_META.email}?subject=${encodeURIComponent(
                  track.subject
                )}`;
                return (
                  <a
                    key={track.code}
                    href={mailtoHref}
                    className="group bg-[#FFFFFF] p-6 sm:p-7 md:p-8 flex flex-col justify-between gap-6 hover:bg-[#F2EFE8]/45 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4656C8]"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-xs font-semibold text-[#4656C8]">
                          {copy.contact.trackPrefix} {track.code}
                        </span>
                        <ArrowUpRight
                          className="w-4 h-4 text-[#5E5E5E] group-hover:text-[#4656C8] transition-colors"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="font-display text-xl font-semibold text-[#202020] group-hover:text-[#4656C8] transition-colors">
                        {track.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#202020]/75">
                        {track.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#202020]/10 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 text-xs font-medium text-[#202020]">
                      <span className="min-w-0 text-[#5E5E5E]">
                        {copy.contact.subjectPrefix} {track.subject}
                      </span>
                      <span className="inline-flex items-center gap-1.5 group-hover:text-[#4656C8] transition-colors shrink-0">
                        <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{copy.contact.directEmail}</span>
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
