import { useState } from 'react';
import { ArrowUpRight, Download } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { useLanguage } from '../context/LanguageContext';
import {
  AWARDS_AND_JUDGING,
  COMMUNITY_LEADERSHIP,
  EXPERIENCES,
  MANAGED_ACCOUNTS,
  PROFILE_META,
  TEACHING_AND_TRAINING,
  TEACHING_CURRICULUM_NOTE,
} from '../data/profile';

export function ExperiencePage() {
  const { language, copy, idBundle } = useLanguage();
  const [certImgFailed, setCertImgFailed] = useState(false);

  const profileId = language === 'id' ? idBundle?.profileId : undefined;
  const communityId = profileId?.COMMUNITY_LEADERSHIP_ID;
  const awardsId = profileId?.AWARDS_AND_JUDGING_ID;
  const curriculumNote = profileId?.TEACHING_CURRICULUM_NOTE_ID ?? TEACHING_CURRICULUM_NOTE;

  return (
    <>
      <PageMeta
        title={copy.experience.metaTitle}
        description={copy.experience.metaDescription}
      />

      <section className="border-b border-[#202020]/12 bg-[#F2EFE8]">
        <div className="max-w-[1360px] mx-auto px-6 md:px-12 pt-12 pb-14 md:pt-20 md:pb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-4">
            <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-[#202020]">
              {copy.experience.title}
            </h1>
            <p className="text-base md:text-lg leading-relaxed text-[#202020]/75">
              {copy.experience.subtitle}
            </p>
          </div>

          <a
            href={PROFILE_META.cvPdfPath}
            download="MUFAI-CV-2026.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 max-w-full px-5 py-3 text-sm font-medium bg-[#202020] text-[#FFFFFF] hover:bg-[#4656C8] transition-colors sm:whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{copy.about.downloadCv}</span>
          </a>
        </div>
      </section>

      {/* 1. Professional Employment Timeline */}
      <section className="bg-[#FFFFFF] py-16 md:py-24 border-b border-[#202020]/12">
        <div className="max-w-[1360px] mx-auto px-6 md:px-12">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-[#202020] mb-10">
            {copy.experience.employmentTitle}
          </h2>

          <div className="divide-y divide-[#202020]/12 border-t border-b border-[#202020]/12">
            {EXPERIENCES.map((exp) => {
              const expId = profileId?.EXPERIENCES_ID[exp.id];
              const period = expId?.period ?? exp.period;
              const employmentType =
                profileId?.EMPLOYMENT_TYPE_ID[exp.employmentType] ?? exp.employmentType;
              const note = expId?.note ?? exp.note;
              const responsibilities = expId?.responsibilities ?? exp.responsibilities;
              const selectedCredits = expId?.selectedCredits ?? exp.selectedCredits;

              return (
                <article
                  key={exp.id}
                  className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10"
                >
                  <div className="lg:col-span-4 space-y-2">
                    <p className="text-xs font-semibold text-[#4656C8] tabular-nums">
                      {period}
                    </p>
                    <h3 className="font-display text-xl font-bold text-[#202020]">
                      {exp.organization}
                    </h3>
                    <p className="text-sm font-medium text-[#202020]/85">{exp.role}</p>
                    <p className="text-xs text-[#5E5E5E]">
                      {employmentType} · {exp.location}
                    </p>
                    {note && (
                      <p className="text-xs italic text-[#5E5E5E] pt-1">{note}</p>
                    )}
                  </div>

                  <div className="lg:col-span-8 space-y-4">
                    <ul className="space-y-2.5 text-sm leading-relaxed text-[#202020]/80">
                      {responsibilities.map((item) => (
                        <li
                          key={item}
                          className="pl-4 relative before:content-[''] before:absolute before:left-0 before:top-2.5 before:w-1.5 before:h-px before:bg-[#202020]/40"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>

                    {selectedCredits && selectedCredits.length > 0 && (
                      <div className="pt-3 border-t border-[#202020]/10 space-y-1.5">
                        <p className="text-xs font-medium text-[#5E5E5E]">
                          {copy.experience.documentedCredits}
                        </p>
                        <ul className="space-y-1 text-xs md:text-sm text-[#202020]/85">
                          {selectedCredits.map((credit) => (
                            <li key={credit}>{credit}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
          <p className="mt-6 text-xs md:text-sm leading-relaxed text-[#5E5E5E]">
            {curriculumNote}
          </p>
        </div>
      </section>

      {/* 2. Merakinoia Leadership */}
      <section className="py-16 md:py-24 border-b border-[#202020]/12">
        <div className="max-w-[1360px] mx-auto px-6 md:px-12">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-[#202020] mb-10">
            {copy.experience.communityTitle}
          </h2>

          <div className="bg-[#FFFFFF] border border-[#202020]/12 p-6 sm:p-8 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 space-y-3">
              <p className="text-xs font-semibold text-[#4656C8] tabular-nums">
                {communityId?.period ?? COMMUNITY_LEADERSHIP.period}
              </p>
              <h3 className="font-display text-2xl font-bold text-[#202020]">
                {COMMUNITY_LEADERSHIP.organization}
              </h3>
              <p className="text-sm font-medium text-[#202020]/85">
                {communityId?.role ?? COMMUNITY_LEADERSHIP.role} · {COMMUNITY_LEADERSHIP.location}
              </p>
              <p className="text-sm leading-relaxed text-[#202020]/75 pt-2">
                {communityId?.summary ?? COMMUNITY_LEADERSHIP.summary}
              </p>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <ul className="space-y-2 text-sm leading-relaxed text-[#202020]/80">
                {(communityId?.highlights ?? COMMUNITY_LEADERSHIP.highlights).map((item) => (
                  <li
                    key={item}
                    className="pl-4 relative before:content-[''] before:absolute before:left-0 before:top-2.5 before:w-1.5 before:h-px before:bg-[#202020]/40"
                  >
                    {item}
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-[#202020]/10">
                <p className="text-xs font-medium text-[#5E5E5E] mb-3">
                  {copy.experience.programsDeveloped}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {(communityId?.programs ?? COMMUNITY_LEADERSHIP.programs).map((program) => (
                    <div key={program.name} className="bg-[#F2EFE8]/65 p-4 border border-[#202020]/10">
                      <p className="font-display text-sm font-semibold text-[#202020]">
                        {program.name}
                      </p>
                      <p className="mt-1 text-xs text-[#202020]/75">
                        {program.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Teaching & Training */}
      <section className="bg-[#FFFFFF] py-16 md:py-24 border-b border-[#202020]/12">
        <div className="max-w-[1360px] mx-auto px-6 md:px-12">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-[#202020] mb-10">
            {copy.experience.teachingTitle}
          </h2>

          <div className="divide-y divide-[#202020]/12 border-t border-b border-[#202020]/12">
            {TEACHING_AND_TRAINING.map((item) => {
              const itemId = profileId?.TEACHING_AND_TRAINING_ID[item.id];
              return (
                <div
                  key={item.id}
                  className="py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-center"
                >
                  <div className="md:col-span-3 text-xs text-[#5E5E5E] tabular-nums">
                    {itemId?.date ?? item.date}
                  </div>
                  <div className="md:col-span-6 space-y-1">
                    <h3 className="font-display text-base md:text-lg font-semibold text-[#202020]">
                      {itemId?.title ?? item.title}
                    </h3>
                    <p className="text-xs text-[#202020]/75">
                      {itemId?.role ?? item.role} · {itemId?.organizer ?? item.organizer}
                    </p>
                  </div>
                  <div className="md:col-span-3 md:text-right">
                    {item.documentationUrl && (
                      <a
                        href={item.documentationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#202020] hover:text-[#4656C8] transition-colors"
                      >
                        <span>{copy.experience.documentation}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Awards, Judging, Education, Development */}
      <section className="py-16 md:py-24 border-b border-[#202020]/12">
        <div className="max-w-[1360px] mx-auto px-6 md:px-12">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-[#202020] mb-10">
            {copy.experience.highlightsHeading}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#FFFFFF] border border-[#202020]/12 p-6 sm:p-8 space-y-3">
              <p className="text-xs font-medium text-[#5E5E5E]">
                {copy.experience.awardsTitle}
              </p>
              <h3 className="font-display text-xl font-bold text-[#202020]">
                {awardsId?.award.title ?? AWARDS_AND_JUDGING.award.title}
              </h3>
              <p className="text-sm text-[#202020]/80">
                {awardsId?.award.event ?? AWARDS_AND_JUDGING.award.event}
              </p>
              <p className="text-xs text-[#5E5E5E] tabular-nums">
                {awardsId?.award.date ?? AWARDS_AND_JUDGING.award.date}
              </p>
            </div>

            <div className="bg-[#FFFFFF] border border-[#202020]/12 p-6 sm:p-8 space-y-3">
              <p className="text-xs font-medium text-[#5E5E5E]">
                {copy.experience.judgingTitle}
              </p>
              <h3 className="font-display text-xl font-bold text-[#202020]">
                {awardsId?.judging.role ?? AWARDS_AND_JUDGING.judging.role}
              </h3>
              <p className="text-sm text-[#202020]/80">
                {awardsId?.judging.event ?? AWARDS_AND_JUDGING.judging.event}
              </p>
              <p className="text-xs text-[#202020]/70 leading-relaxed">
                {awardsId?.judging.criteria ?? AWARDS_AND_JUDGING.judging.criteria}
              </p>
              <div className="pt-1 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-[#5E5E5E] tabular-nums">
                  {awardsId?.judging.date ?? AWARDS_AND_JUDGING.judging.date}
                </span>
                <a
                  href={AWARDS_AND_JUDGING.judging.documentationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#202020] hover:text-[#4656C8]"
                >
                  <span>{copy.experience.documentation}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="bg-[#FFFFFF] border border-[#202020]/12 p-6 sm:p-8 space-y-3">
              <p className="text-xs font-medium text-[#5E5E5E]">
                {copy.experience.educationTitle}
              </p>
              <h3 className="font-display text-xl font-bold text-[#202020]">
                {AWARDS_AND_JUDGING.education.school}
              </h3>
              <p className="text-sm text-[#202020]/80">
                {awardsId?.education.major ?? AWARDS_AND_JUDGING.education.major} · {AWARDS_AND_JUDGING.education.location}
              </p>
              <p className="text-xs text-[#5E5E5E] tabular-nums">
                {AWARDS_AND_JUDGING.education.period}
              </p>
            </div>

            <div className="bg-[#FFFFFF] border border-[#202020]/12 p-6 sm:p-8 space-y-4">
              <p className="text-xs font-medium text-[#5E5E5E]">
                {copy.experience.developmentTitle}
              </p>
              <h3 className="font-display text-xl font-bold text-[#202020]">
                {awardsId?.professionalDevelopment.title ?? AWARDS_AND_JUDGING.professionalDevelopment.title}
              </h3>
              <p className="text-sm text-[#202020]/80">
                {AWARDS_AND_JUDGING.professionalDevelopment.organizer}
              </p>
              <div className="border border-[#202020]/10 bg-[#F2EFE8]/45 p-2 aspect-[1024/723] overflow-hidden">
                {!certImgFailed ? (
                  <img
                    src="/assets/projects/sertifikat-bootcamp-digital-marketing.webp"
                    srcSet="/assets/projects/sertifikat-bootcamp-digital-marketing-800w.webp 800w, /assets/projects/sertifikat-bootcamp-digital-marketing.webp 1024w"
                    sizes="(max-width: 767px) 100vw, 540px"
                    alt={copy.experience.certificateAlt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setCertImgFailed(true)}
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <div className="w-full h-full p-5 flex flex-col justify-between bg-[#202020] text-[#F2EFE8]">
                    <span className="text-[11px] text-[#F2EFE8]/70">
                      {AWARDS_AND_JUDGING.professionalDevelopment.organizer}
                    </span>
                    <p className="font-display text-base font-semibold text-[#FFFFFF]">
                      {awardsId?.professionalDevelopment.title ?? AWARDS_AND_JUDGING.professionalDevelopment.title}
                    </p>
                    <span className="text-[11px] text-[#F2EFE8]/75">
                      {copy.experience.certificateFallbackNote}
                    </span>
                  </div>
                )}
              </div>
              <div className="pt-1 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-[#5E5E5E] tabular-nums">
                  {awardsId?.professionalDevelopment.date ?? AWARDS_AND_JUDGING.professionalDevelopment.date}
                </span>
                <a
                  href={AWARDS_AND_JUDGING.professionalDevelopment.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#202020] hover:text-[#4656C8]"
                >
                  <span>{copy.experience.certificate}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Documented Social Media Channels Managed */}
      <section className="bg-[#FFFFFF] py-16 md:py-20">
        <div className="max-w-[1360px] mx-auto px-6 md:px-12">
          <h2 className="font-display text-2xl font-bold text-[#202020] mb-6">
            {copy.experience.managedAccountsTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {MANAGED_ACCOUNTS.map((acc) => (
              <a
                key={acc.url}
                href={acc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 border border-[#202020]/12 bg-[#F2EFE8]/40 hover:border-[#4656C8] transition-colors flex items-center justify-between gap-4"
              >
                <div>
                  <p className="text-xs text-[#5E5E5E]">{acc.platform}</p>
                  <p className="font-display text-base font-semibold text-[#202020]">
                    {acc.name}
                  </p>
                  <p className="text-xs text-[#202020]/70">{acc.handle}</p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#202020]/60 shrink-0" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
