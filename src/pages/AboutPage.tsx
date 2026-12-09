import { Link } from 'react-router-dom';
import { ArrowRight, Download } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { EditorialPortrait } from '../components/EditorialPortrait';
import { useLanguage } from '../context/LanguageContext';
import { PROFILE_META } from '../data/profile';

const SELECTED_MILESTONES = [
  {
    year: '2017',
    title: '1st Place — Short Film, FLS2N Aceh Provincial Level',
    detail:
      'Recognized at provincial level in July 2017 while completing Multimedia studies at SMK Negeri 1 Karang Baru; began field broadcast internship at PT Lativi Mediakarya (tvOne) in Medan later that year.',
  },
  {
    year: '2018',
    title: 'Launched Independent Practice — MUFAI Work',
    detail:
      'Started independent freelance and collaborative practice across film, documentary, photography, visual content, and digital communication alongside agency and studio production roles in Aceh Tamiang.',
  },
  {
    year: '2019–2021',
    title: 'Documentary Filmmaker — Indonesia Nature Film Society',
    detail:
      'Directed, wrote, photographed, and edited environmental and cultural heritage documentaries including Masa Depan Kaloy, Ekowisata Citalahab, Penjaga Asa Gunung Ciremai, Menari Untuk Tubuh dan Bumi, and Menanam Pohon Menanam Kehidupan.',
  },
  {
    year: '2022–2024',
    title: 'Founded & Led Komunitas Film Merakinoia',
    detail:
      'Built an audiovisual learning and production community in Aceh Tamiang (12–15 active members), launching BERTAMU, MERAMU, BIOSKOP RAKYAT, BIOSKOP MINI, and supporting the short film Pekaba Warisan Atok.',
  },
  {
    year: '2022–2023',
    title: 'Conservation, Advocacy & Commercial Cinematography',
    detail:
      'Worked across International Animal Rescue, PEREMPUAN AMAN, and Anatman Pictures (including Behind the Scenes: Anatman x Canon for Google Bangkit and Axioo), and served as Photography Judge for FLS2N (May 2023).',
  },
  {
    year: '2024–2026',
    title: 'Creative Strategy, Digital Products & Documentary Slates',
    detail:
      'Co-Founder, Strategic & Operations Lead at Self Healing Transformation (Oct 2024–Present); Creative Content & Marketing at PT Saint Technologies Indonesia (Oct 2024–Sep 2025); currently editing Regenerasi Balian (2026) and completed Full-Stack Digital Marketing Bootcamp at Belajarlagi (May 2026).',
  },
];

const WORKING_APPROACH_STAGES = [
  {
    index: '01',
    title: 'Research & Context',
    description:
      'Understanding people, cultural realities, audiences, and project objectives.',
  },
  {
    index: '02',
    title: 'Narrative & Strategy',
    description:
      'Developing concepts, story structures, positioning, and communication approaches.',
  },
  {
    index: '03',
    title: 'Visual Production',
    description:
      'Translating ideas into films, photography, visual content, and other creative outputs.',
  },
  {
    index: '04',
    title: 'Distribution & Community',
    description:
      'Connecting creative outputs with audiences through digital platforms, campaigns, screenings, and community engagement.',
  },
];

const ENGAGEMENT_FIT_GROUPS = [
  {
    title: 'Companies & Organizations',
    detail:
      'Full-time, remote, or hybrid creative content, brand development, digital communication, and marketing initiatives.',
  },
  {
    title: 'Brands & Creative Agencies',
    detail:
      'Campaign strategy, positioning decks, digital storytelling, commercial video production, and funnel execution.',
  },
  {
    title: 'Production Houses & Filmmakers',
    detail:
      'Directing, cinematography (DoP), field documentary production, script development, and post-production editing.',
  },
  {
    title: 'NGOs & Social Impact Organizations',
    detail:
      'Conservation, cultural, Indigenous, and advocacy storytelling grounded in field research and respectful documentation.',
  },
  {
    title: 'Communities & Creative Collaborators',
    detail:
      'Workshops, mentoring sessions, community film programming, screenings, and collaborative visual projects.',
  },
];

export function AboutPage() {
  const { language, copy, idBundle } = useLanguage();
  const profileId = language === 'id' ? idBundle?.profileId : undefined;

  const aboutIntro = profileId?.PROFILE_META_ID.aboutIntro ?? PROFILE_META.aboutIntro;
  const philosophy = profileId?.PROFILE_META_ID.philosophy ?? PROFILE_META.philosophy;
  const professionalSummary =
    profileId?.PROFILE_META_ID.professionalSummary ?? PROFILE_META.professionalSummary;
  const stages = profileId?.WORKING_APPROACH_STAGES_ID ?? WORKING_APPROACH_STAGES;
  const engagementGroups = profileId?.ENGAGEMENT_FIT_GROUPS_ID ?? ENGAGEMENT_FIT_GROUPS;
  const milestones = profileId?.SELECTED_MILESTONES_ID ?? SELECTED_MILESTONES;

  return (
    <>
      <PageMeta
        title={copy.about.metaTitle}
        description={copy.about.metaDescription}
      />

      <section className="border-b border-[#202020]/12 bg-[#F2EFE8]">
        <div className="max-w-[1360px] mx-auto px-6 md:px-12 pt-12 pb-14 md:pt-20 md:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs font-medium text-[#5E5E5E]">
                {PROFILE_META.fullName} · {PROFILE_META.location}
              </p>

              <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-[#202020] text-balance">
                {copy.about.subtitle}
              </h1>

              <div className="space-y-4 text-base md:text-lg leading-relaxed text-[#202020]/80">
                {aboutIntro.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <a
                  href={PROFILE_META.cvPdfPath}
                  download="MUFAI-CV-2026.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 max-w-full px-6 py-3.5 text-sm font-medium bg-[#202020] text-[#FFFFFF] hover:bg-[#4656C8] transition-colors sm:whitespace-nowrap"
                >
                  <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{copy.about.downloadCv}</span>
                </a>

                <Link
                  to="/work"
                  className="inline-flex items-center justify-center gap-2 max-w-full px-6 py-3.5 text-sm font-medium border border-[#202020]/25 text-[#202020] hover:border-[#202020] bg-[#FFFFFF] transition-colors sm:whitespace-nowrap"
                >
                  <span>{copy.about.exploreArchive}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <EditorialPortrait preferredIndex={0} />
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy & Multidisciplinary Practice */}
      <section className="bg-[#FFFFFF] py-16 md:py-24 border-b border-[#202020]/12">
        <div className="max-w-[1360px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
            <div className="space-y-4">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-[#202020]">
                {copy.about.philosophyTitle}
              </h2>
              <div className="space-y-4 text-base leading-relaxed text-[#202020]/80">
                {philosophy.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-[#202020]">
                {copy.about.multidisciplinaryTitle}
              </h2>
              <p className="text-base leading-relaxed text-[#202020]/80">
                {professionalSummary}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Working Approach — Flexible Working Framework */}
      <section className="py-16 md:py-24 bg-[#F2EFE8] border-b border-[#202020]/12">
        <div className="max-w-[1360px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-4 space-y-3">
              <p className="text-xs font-medium text-[#5E5E5E]">
                {copy.about.flexibleFrameworkEyebrow}
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-[-0.02em] text-[#202020]">
                {copy.about.workingApproachTitle}
              </h2>
              <p className="text-sm md:text-base leading-relaxed text-[#202020]/75">
                {copy.about.workingApproachSubtitle}
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-px bg-[#202020]/12 border border-[#202020]/12">
              {stages.map((stage) => (
                <div key={stage.index} className="bg-[#FFFFFF] p-6 sm:p-7 md:p-8 space-y-3">
                  <p className="text-xs font-semibold text-[#4656C8] tabular-nums">
                    {stage.index}.
                  </p>
                  <h3 className="font-display text-xl font-semibold text-[#202020]">
                    {stage.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#202020]/75">
                    {stage.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Engagement & Collaboration Fit */}
      <section className="py-16 md:py-24 bg-[#FFFFFF] border-b border-[#202020]/12">
        <div className="max-w-[1360px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-4 space-y-3">
              <p className="text-xs font-medium text-[#5E5E5E]">
                {copy.about.whoWorkWithEyebrow}
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-[-0.02em] text-[#202020]">
                {copy.about.engagementFitTitle}
              </h2>
              <p className="text-sm md:text-base leading-relaxed text-[#202020]/75">
                {copy.about.engagementFitSubtitle}
              </p>
              <div className="pt-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#202020] hover:text-[#4656C8] transition-colors"
                >
                  <span>{copy.about.discussCollaboration}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#202020]/12 border-t border-b border-[#202020]/12">
              {engagementGroups.map((group) => (
                <div
                  key={group.title}
                  className="py-6 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8 items-baseline"
                >
                  <h3 className="md:col-span-5 font-display text-lg font-semibold text-[#202020]">
                    {group.title}
                  </h3>
                  <p className="md:col-span-7 text-sm leading-relaxed text-[#202020]/75">
                    {group.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Career Journey & Selected Milestones */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1360px] mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="space-y-2">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-[#202020]">
                {copy.about.milestonesTitle}
              </h2>
              <p className="text-sm text-[#5E5E5E]">
                {copy.about.milestonesSubtitle}
              </p>
            </div>
            <Link
              to="/experience"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#202020] hover:text-[#4656C8] transition-colors"
            >
              <span>{copy.about.fullEmploymentTimeline}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="divide-y divide-[#202020]/12 border-t border-b border-[#202020]/12">
            {milestones.map((item) => (
              <div
                key={item.year}
                className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8"
              >
                <div className="md:col-span-3 font-display text-lg font-semibold text-[#4656C8] tabular-nums">
                  {item.year}
                </div>
                <div className="md:col-span-9 space-y-2">
                  <h3 className="font-display text-xl font-semibold text-[#202020]">
                    {item.title}
                  </h3>
                  <p className="text-sm md:text-base leading-relaxed text-[#202020]/75">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
