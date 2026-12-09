import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Download } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { ProjectThumbnail } from '../components/ProjectMedia';
import { EditorialPortrait } from '../components/EditorialPortrait';
import { useLanguage } from '../context/LanguageContext';
import { EXPERIENCES, EXPERTISE_AREAS, PROFILE_META } from '../data/profile';
import { FEATURED_PROJECTS, PROJECTS } from '../data/projects';

export function HomePage() {
  const { language, copy, getCategoryLabel, localizeProject, idBundle } = useLanguage();
  const [heroImgStage, setHeroImgStage] = useState<'maxres' | 'mq' | 'failed'>('maxres');

  const heroVisualUrl =
    heroImgStage === 'maxres'
      ? 'https://i.ytimg.com/vi/cMQmNdTTm2U/maxresdefault.jpg'
      : heroImgStage === 'mq'
      ? 'https://i.ytimg.com/vi/cMQmNdTTm2U/mqdefault.jpg'
      : undefined;

  const profileId = language === 'id' ? idBundle?.profileId : undefined;
  const positioning = profileId?.PROFILE_META_ID.positioning ?? PROFILE_META.positioning;
  const descriptor = profileId?.PROFILE_META_ID.descriptor ?? PROFILE_META.descriptor;
  const mainStatement = profileId?.PROFILE_META_ID.mainStatement ?? PROFILE_META.mainStatement;
  const aboutIntro = profileId?.PROFILE_META_ID.aboutIntro ?? PROFILE_META.aboutIntro;
  const philosophyLead = profileId?.PROFILE_META_ID.philosophy[0] ?? PROFILE_META.philosophy[0];

  const leadProject = FEATURED_PROJECTS[0] ? localizeProject(FEATURED_PROJECTS[0]) : undefined;
  const plateProjects = FEATURED_PROJECTS.slice(1, 5).map(localizeProject);
  const indexProjects = FEATURED_PROJECTS.slice(5, 10).map(localizeProject);
  const selectedExperiences = EXPERIENCES.slice(0, 6);

  return (
    <>
      <PageMeta
        title={copy.home.metaTitle}
        description={copy.home.metaDescription}
      />

      {/* 1. HERO SECTION — Editorial Broadsheet Scale & Asymmetric Composition */}
      <section className="border-b border-[#202020]/10">
        <div className="max-w-[1360px] mx-auto px-6 md:px-12 pt-10 pb-14 md:pt-14 md:pb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-4 md:space-y-6"
          >
            <p className="text-xs md:text-[13px] font-medium tracking-[0.015em] text-[#5E5E5E]">
              {PROFILE_META.fullName} ({PROFILE_META.brand}) <span aria-hidden="true" className="mx-1.5">·</span> {positioning} <span aria-hidden="true" className="mx-1.5">·</span> {PROFILE_META.location}
            </p>

            <h1 className="font-display text-[clamp(2.5rem,5.6vw,5rem)] font-bold tracking-[-0.03em] leading-[0.98] text-[#202020] max-w-5xl text-balance">
              {copy.hero.headline}
            </h1>
          </motion.div>

          <div className="mt-8 md:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 flex flex-col justify-between gap-8 lg:py-1"
            >
              <div className="space-y-4">
                <p className="font-display text-lg md:text-xl font-medium tracking-[-0.01em] text-[#4656C8]">
                  {copy.hero.supporting}
                </p>

                <p className="text-base md:text-[17px] leading-[1.65] text-[#202020]/80 max-w-lg">
                  {copy.hero.intro}
                </p>

                <p className="text-xs font-medium text-[#5E5E5E] pt-1">
                  {descriptor}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  to="/work"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium bg-[#202020] text-[#FFFFFF] hover:bg-[#4656C8] transition-colors duration-150 whitespace-nowrap"
                >
                  <span>{copy.hero.primaryCta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium border border-[#202020]/25 bg-transparent text-[#202020] hover:border-[#202020] hover:bg-[#FFFFFF] transition-colors duration-150 whitespace-nowrap"
                >
                  <span>{copy.hero.secondaryCta}</span>
                </Link>
              </div>
            </motion.div>

            {/* Right Cinema Still */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <Link
                to="/work/menanam-pohon-menanam-kehidupan"
                className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4656C8]"
              >
                <div className="relative aspect-video w-full bg-[#202020] overflow-hidden border border-[#202020]/12">
                  {heroVisualUrl && heroImgStage !== 'failed' ? (
                    <img
                      src={heroVisualUrl}
                      alt={copy.hero.heroFilmAlt}
                      loading="eager"
                      decoding="async"
                      fetchPriority="high"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setHeroImgStage((prev) => (prev === 'maxres' ? 'mq' : 'failed'))
                      }
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="w-full h-full p-8 flex flex-col justify-between bg-[#202020] text-[#F2EFE8]">
                      <span className="text-xs text-[#F2EFE8]/60">
                        {copy.hero.heroFilmClassification} · 2021
                      </span>
                      <span className="font-display text-3xl font-bold text-[#FFFFFF]">
                        Menanam Pohon Menanam Kehidupan
                      </span>
                      <span className="text-xs text-[#F2EFE8]/75">
                        Indonesia Nature Film Society
                      </span>
                    </div>
                  )}
                </div>

                <div className="mt-3 pt-2.5 border-t border-[#202020]/12 flex flex-wrap items-baseline justify-between gap-2 text-xs">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[#202020]">
                    <span className="font-semibold">Menanam Pohon Menanam Kehidupan</span>
                    <span className="text-[#5E5E5E]">
                      <span aria-hidden="true" className="mr-2">·</span>
                      {copy.hero.heroFilmClassification} (<span className="tabular-nums">2021</span>)
                    </span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-[#5E5E5E] group-hover:text-[#4656C8] transition-colors">
                    <span>{copy.hero.heroFilmRole}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </div>
                </div>
              </Link>
            </motion.div>
          </div>

          {/* Factual Practice Anchor Strip */}
          <div className="mt-10 md:mt-14 pt-7 border-t border-[#202020]/12 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            <div>
              <p className="font-display text-2xl md:text-3xl font-bold tracking-tight text-[#202020] tabular-nums">
                {copy.hero.statYearsValue}
              </p>
              <p className="mt-1 text-xs text-[#5E5E5E]">{copy.hero.statYearsLabel}</p>
            </div>
            <div>
              <p className="font-display text-2xl md:text-3xl font-bold tracking-tight text-[#202020] tabular-nums">
                {PROJECTS.length}
              </p>
              <p className="mt-1 text-xs text-[#5E5E5E]">{copy.hero.statArchiveLabel}</p>
            </div>
            <div>
              <p className="font-display text-2xl md:text-3xl font-bold tracking-tight text-[#202020] tabular-nums">
                {copy.hero.statDisciplinesValue}
              </p>
              <p className="mt-1 text-xs text-[#5E5E5E]">{copy.hero.statDisciplinesLabel}</p>
            </div>
            <div>
              <p className="font-display text-2xl md:text-3xl font-bold tracking-tight text-[#202020]">
                {copy.hero.statLocationValue}
              </p>
              <p className="mt-1 text-xs text-[#5E5E5E]">{copy.hero.statLocationLabel}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SELECTED WORKS — Editorial Asymmetry & Curated Rhythm */}
      <section className="py-20 md:py-28 lg:py-32 border-b border-[#202020]/10">
        <div className="max-w-[1360px] mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 mb-14 border-b border-[#202020]/12">
            <div className="space-y-3 max-w-xl">
              <p className="text-xs font-medium text-[#5E5E5E]">
                {copy.home.curatedEyebrow}
              </p>
              <h2 className="font-display text-3xl md:text-5xl font-bold tracking-[-0.02em] text-[#202020]">
                {copy.home.selectedWorksTitle}
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 md:max-w-md">
              <p className="text-sm leading-relaxed text-[#202020]/75">
                {copy.home.selectedWorksSubtitle}
              </p>
              <Link
                to="/work"
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#202020] hover:text-[#4656C8] transition-colors whitespace-nowrap shrink-0"
              >
                <span>
                  {copy.home.viewFullArchive} ({PROJECTS.length})
                </span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* 01. Lead Monograph Feature */}
          {leadProject && (
            <article className="mb-20 md:mb-28">
              <Link
                to={`/work/${leadProject.slug}`}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4656C8]"
              >
                <div className="lg:col-span-7">
                  <ProjectThumbnail
                    project={leadProject}
                    priority
                    hideCaptionOverlay
                    sizes="(max-width: 1023px) 100vw, 58vw"
                  />
                </div>

                <div className="lg:col-span-5 space-y-5">
                  <div className="flex items-center gap-2.5 text-xs text-[#5E5E5E]">
                    <span className="font-semibold text-[#4656C8] tabular-nums">01</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums font-medium text-[#202020]">
                      {leadProject.yearLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{leadProject.sourceClassification}</span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-[-0.02em] text-[#202020] group-hover:text-[#4656C8] transition-colors">
                    {leadProject.title}
                  </h3>

                  <p className="text-xs font-medium text-[#202020]/85">{leadProject.role}</p>

                  <p className="text-sm md:text-base leading-relaxed text-[#202020]/75">
                    {leadProject.shortDescription}
                  </p>

                  <div className="pt-3 border-t border-[#202020]/12 flex flex-wrap items-center justify-between gap-3 text-xs font-medium text-[#202020]">
                    <span className="min-w-0 truncate text-[#5E5E5E]">{leadProject.organization}</span>
                    <span className="inline-flex items-center gap-1.5 group-hover:text-[#4656C8] transition-colors shrink-0">
                      <span>{copy.home.inspectProject}</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </div>
              </Link>
            </article>
          )}

          {/* 02–05. Staggered Asymmetrical Editorial Plates */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-10 lg:gap-x-14 gap-y-16 md:gap-y-24 mb-20 md:mb-28">
            {plateProjects.map((project, idx) => {
              const num = `0${idx + 2}`;
              const layoutClasses =
                idx === 0
                  ? 'lg:col-span-7'
                  : idx === 1
                  ? 'lg:col-span-5 lg:mt-16'
                  : idx === 2
                  ? 'lg:col-span-5'
                  : 'lg:col-span-7 lg:mt-16';
              const plateSizes =
                idx === 0 || idx === 3
                  ? '(max-width: 1023px) 100vw, 58vw'
                  : '(max-width: 1023px) 100vw, 42vw';

              return (
                <article key={project.id} className={layoutClasses}>
                  <Link
                    to={`/work/${project.slug}`}
                    className="group block space-y-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4656C8]"
                  >
                    <ProjectThumbnail project={project} hideCaptionOverlay sizes={plateSizes} />

                    <div className="space-y-2.5 pt-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#5E5E5E]">
                        <span className="font-semibold text-[#4656C8] tabular-nums">{num}</span>
                        <span className="tabular-nums font-medium text-[#202020]">
                          <span aria-hidden="true" className="mr-2 text-[#5E5E5E]">·</span>
                          {project.yearLabel}
                        </span>
                        <span>
                          <span aria-hidden="true" className="mr-2 text-[#5E5E5E]">·</span>
                          {getCategoryLabel(project.category)}
                        </span>
                        {project.status === 'in-progress' && (
                          <span className="font-semibold text-[#4656C8]">
                            <span aria-hidden="true" className="mr-2 text-[#5E5E5E]">·</span>
                            {project.statusLabel ?? copy.detail.inProgressDefaultLabel}
                          </span>
                        )}
                      </div>

                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="font-display text-xl md:text-2xl font-bold tracking-[-0.015em] text-[#202020] group-hover:text-[#4656C8] transition-colors">
                          {project.title}
                        </h3>
                        <ArrowUpRight
                          className="w-4 h-4 text-[#202020]/50 group-hover:text-[#4656C8] transition-colors shrink-0"
                          aria-hidden="true"
                        />
                      </div>

                      <p className="text-xs font-medium text-[#202020]/80">{project.role}</p>

                      <p className="text-sm leading-relaxed text-[#202020]/70 max-w-xl">
                        {project.shortDescription}
                      </p>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>

          {/* 06–10. Discipline Index Ledger */}
          <div className="space-y-6">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-xs font-medium text-[#5E5E5E]">
                {copy.home.additionalWorksTitle}
              </h3>
              <Link
                to="/work"
                className="text-xs font-medium text-[#202020] hover:text-[#4656C8] transition-colors"
              >
                {copy.home.viewAllPrefix} {PROJECTS.length} {copy.home.viewAllSuffix}
              </Link>
            </div>

            <div className="divide-y divide-[#202020]/12 border-t border-b border-[#202020]/12">
              {indexProjects.map((project, idx) => {
                const indexLabel = idx + 6 < 10 ? `0${idx + 6}` : `${idx + 6}`;
                return (
                  <Link
                    key={project.id}
                    to={`/work/${project.slug}`}
                    className="group py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline hover:bg-[#FFFFFF]/60 transition-colors px-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4656C8]"
                  >
                    <div className="md:col-span-1 text-xs font-semibold text-[#4656C8] tabular-nums">
                      {indexLabel}
                    </div>
                    <div className="md:col-span-4 space-y-1">
                      <h4 className="font-display text-lg font-semibold text-[#202020] group-hover:text-[#4656C8] transition-colors">
                        {project.title}
                      </h4>
                      {project.organization && (
                        <p className="text-xs text-[#5E5E5E]">{project.organization}</p>
                      )}
                    </div>
                    <div className="md:col-span-3 text-xs text-[#202020]/75">
                      {getCategoryLabel(project.category)}
                    </div>
                    <div className="md:col-span-2 text-xs text-[#5E5E5E]">
                      {project.role}
                    </div>
                    <div className="md:col-span-2 flex items-center md:justify-end gap-2 text-xs text-[#202020] tabular-nums whitespace-nowrap">
                      <span>{project.yearLabel}</span>
                      <ArrowUpRight
                        className="w-3.5 h-3.5 text-[#5E5E5E] group-hover:text-[#4656C8] transition-colors shrink-0"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. ABOUT INTRODUCTION — Asymmetric Monograph Spread */}
      <section className="bg-[#FFFFFF] py-20 md:py-28 lg:py-32 border-b border-[#202020]/10">
        <div className="max-w-[1360px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
            <div className="lg:col-span-4">
              <EditorialPortrait />
            </div>

            <div className="lg:col-span-7 lg:col-start-6 space-y-8">
              <p className="text-xs font-medium text-[#5E5E5E]">
                {copy.home.aboutTitle}
              </p>

              <h2 className="font-display text-[clamp(1.75rem,3.4vw,2.85rem)] font-bold tracking-[-0.02em] leading-[1.12] text-[#202020] text-balance">
                “{mainStatement}”
              </h2>

              <div className="space-y-5 text-base md:text-[17px] leading-[1.7] text-[#202020]/80 max-w-xl">
                {aboutIntro.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <p>{philosophyLead}</p>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium bg-[#202020] text-[#FFFFFF] hover:bg-[#4656C8] transition-colors whitespace-nowrap"
                >
                  <span>{copy.home.readFullBio}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>

                <a
                  href={PROFILE_META.cvPdfPath}
                  download="MUFAI-CV-2026.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium border border-[#202020]/25 text-[#202020] hover:border-[#202020] transition-colors whitespace-nowrap"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>{copy.about.downloadCv}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. AREAS OF EXPERTISE — Two-Column Editorial Ledger */}
      <section className="py-20 md:py-28 lg:py-32 border-b border-[#202020]/10">
        <div className="max-w-[1360px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
            <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-28">
              <p className="text-xs font-medium text-[#5E5E5E]">
                {copy.home.practiceScopeEyebrow}
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-[-0.02em] text-[#202020] text-balance">
                {copy.home.expertiseTitle}
              </h2>
              <p className="text-sm md:text-base leading-relaxed text-[#202020]/75">
                {copy.home.expertiseIntro}
              </p>
              <div className="pt-2">
                <Link
                  to="/expertise"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#202020] hover:text-[#4656C8] transition-colors"
                >
                  <span>{copy.home.exploreExpertise}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 lg:col-start-6 divide-y divide-[#202020]/12 border-t border-b border-[#202020]/12">
              {EXPERTISE_AREAS.map((area) => {
                const areaId = profileId?.EXPERTISE_AREAS_ID.find((item) => item.id === area.id);
                return (
                  <div
                    key={area.id}
                    className="py-8 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
                  >
                    <div className="sm:col-span-2 text-xs font-semibold text-[#4656C8] tabular-nums">
                      {area.index}.
                    </div>
                    <div className="sm:col-span-10 space-y-2">
                      <h3 className="font-display text-xl md:text-2xl font-semibold tracking-[-0.01em] text-[#202020]">
                        {areaId?.title ?? area.title}
                      </h3>
                      <p className="text-sm md:text-base leading-relaxed text-[#202020]/75">
                        {areaId?.summary ?? area.summary}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. SELECTED EXPERIENCE — Swiss Chronological Table */}
      <section className="bg-[#FFFFFF] py-20 md:py-28 lg:py-32 border-b border-[#202020]/10">
        <div className="max-w-[1360px] mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-medium text-[#5E5E5E]">
                {copy.home.professionalHistoryEyebrow}
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-[-0.02em] text-[#202020]">
                {copy.home.experienceTitle}
              </h2>
              <p className="text-sm md:text-base text-[#202020]/75 leading-relaxed">
                {copy.home.experienceIntro}
              </p>
            </div>

            <Link
              to="/experience"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#202020] hover:text-[#4656C8] transition-colors whitespace-nowrap shrink-0"
            >
              <span>{copy.home.viewTimeline}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="divide-y divide-[#202020]/12 border-t border-b border-[#202020]/12">
            {selectedExperiences.map((exp) => {
              const expId = profileId?.EXPERIENCES_ID[exp.id];
              const period = expId?.period ?? exp.period;
              const employmentType =
                profileId?.EMPLOYMENT_TYPE_ID[exp.employmentType] ?? exp.employmentType;
              const isCurrent = exp.period.includes('Present');
              return (
                <div
                  key={exp.id}
                  className="py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline"
                >
                  <div className="md:col-span-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs tabular-nums">
                    <span className="text-[#5E5E5E]">{period}</span>
                    {isCurrent && (
                      <span className="font-medium text-[#4656C8]">{copy.home.currentBadge}</span>
                    )}
                  </div>
                  <div className="md:col-span-5 space-y-1">
                    <h3 className="font-display text-lg md:text-xl font-semibold text-[#202020]">
                      {exp.organization}
                    </h3>
                    <p className="text-sm text-[#202020]/80">{exp.role}</p>
                  </div>
                  <div className="md:col-span-4 text-xs text-[#5E5E5E] md:text-right">
                    <span>{employmentType}</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                    <span>{exp.location}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. COLLABORATION CTA — Monolithic Charcoal Contrast */}
      <section className="py-20 md:py-28 bg-[#F2EFE8]">
        <div className="max-w-[1360px] mx-auto px-6 md:px-12">
          <div className="bg-[#202020] text-[#F2EFE8] p-6 sm:p-10 md:p-16 lg:p-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-5">
              <p className="text-xs font-medium text-[#A3A3A3]">
                {copy.home.collabEyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.02em] leading-[1.08] text-[#FFFFFF] text-balance">
                {copy.home.collabTitle}
              </h2>
              <p className="text-sm md:text-base leading-relaxed text-[#F2EFE8]/80 max-w-2xl">
                {copy.home.collabBody}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-wrap lg:justify-end items-center gap-3.5">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 max-w-full px-6 py-3.5 text-sm font-medium text-center bg-[#4656C8] text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#202020] transition-colors sm:whitespace-nowrap"
              >
                <span>{copy.home.collabPrimary}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
              <a
                href={PROFILE_META.cvPdfPath}
                download="MUFAI-CV-2026.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 max-w-full px-6 py-3.5 text-sm font-medium text-center border border-[#F2EFE8]/30 text-[#F2EFE8] hover:bg-[#F2EFE8] hover:text-[#202020] transition-colors sm:whitespace-nowrap"
              >
                <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{copy.home.collabSecondary}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
