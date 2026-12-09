import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, AlertCircle } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { ProjectGallery, ProjectPlayer } from '../components/ProjectMedia';
import { ProjectCard } from '../components/ProjectCard';
import { useLanguage } from '../context/LanguageContext';
import { PROJECTS } from '../data/projects';
import { resolveProjectSocialImage } from '../data/seo';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { language, copy, getCategoryLabel, localizeProject } = useLanguage();

  const currentIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const rawProject = currentIndex >= 0 ? PROJECTS[currentIndex] : undefined;
  const project = rawProject ? localizeProject(rawProject) : undefined;

  if (!project) {
    return (
      <>
        <PageMeta
          title={copy.detail.notFoundMetaTitle}
          description={copy.detail.notFoundMetaDesc}
        />
        <section className="py-24">
          <div className="max-w-[1360px] mx-auto px-6 md:px-12 text-center space-y-6">
            <h1 className="font-display text-3xl md:text-4xl font-bold text-[#202020]">
              {copy.detail.notFoundTitle}
            </h1>
            <p className="text-sm text-[#202020]/70 max-w-md mx-auto">
              {copy.detail.notFoundBody}
            </p>
            <Link
              to="/work"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium bg-[#202020] text-[#FFFFFF] hover:bg-[#4656C8] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{copy.detail.backToWork}</span>
            </Link>
          </div>
        </section>
      </>
    );
  }

  const prevProject = currentIndex > 0 ? localizeProject(PROJECTS[currentIndex - 1]) : null;
  const nextProject =
    currentIndex >= 0 && currentIndex < PROJECTS.length - 1
      ? localizeProject(PROJECTS[currentIndex + 1])
      : null;

  const relatedProjects = PROJECTS.filter(
    (p) => p.category === project.category && p.id !== project.id
  ).slice(0, 3);

  const yearFilterValue = (() => {
    if (project.year !== null) return String(project.year);
    if (rawProject?.yearLabel === 'Undated') return 'Undated';
    const matches = rawProject?.yearLabel.match(/\d{4}/g);
    return matches && matches.length > 0 ? matches[matches.length - 1] : 'All';
  })();

  const primaryMedia = project.mediaLinks[0];
  const categoryDisplay = getCategoryLabel(project.category);
  const socialImage = resolveProjectSocialImage(project, language);

  return (
    <>
      <PageMeta
        title={`${project.title} (${project.yearLabel}) — MUFAI`}
        description={`${project.shortDescription} ${copy.detail.role}: ${project.role}.`}
        canonicalPath={`/work/${project.slug}`}
        ogType="article"
        imageUrl={socialImage.url}
        imageAlt={socialImage.alt}
        imageWidth={socialImage.width}
        imageHeight={socialImage.height}
      />

      {/* Breadcrumb & Header */}
      <section className="border-b border-[#202020]/10 bg-[#F2EFE8]">
        <div className="max-w-[1360px] mx-auto px-6 md:px-12 pt-10 pb-12 md:pt-14 md:pb-16 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              to={`/work?category=${encodeURIComponent(project.category)}`}
              className="inline-flex items-center gap-2 text-xs font-medium text-[#202020]/80 hover:text-[#4656C8] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{copy.detail.backToWork}</span>
            </Link>

            <span className="text-xs text-[#5E5E5E] tabular-nums">
              {copy.detail.archiveEntryLabel} {String(currentIndex + 1).padStart(2, '0')} / {PROJECTS.length}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs md:text-sm text-[#5E5E5E]">
                <Link
                  to={`/work?year=${encodeURIComponent(yearFilterValue)}`}
                  className="tabular-nums font-semibold text-[#202020] hover:text-[#4656C8] transition-colors"
                >
                  {project.yearLabel}
                </Link>
                <Link
                  to={`/work?category=${encodeURIComponent(project.category)}`}
                  className="hover:text-[#4656C8] transition-colors"
                >
                  <span aria-hidden="true" className="mr-2.5 text-[#5E5E5E]">·</span>
                  {categoryDisplay}
                </Link>
                <span>
                  <span aria-hidden="true" className="mr-2.5 text-[#5E5E5E]">·</span>
                  {project.sourceClassification}
                </span>
                {project.featured && (
                  <span className="font-medium text-[#4656C8]">
                    <span aria-hidden="true" className="mr-2.5 text-[#5E5E5E]">·</span>
                    {copy.detail.featuredBadge}
                  </span>
                )}
                {project.status === 'in-progress' && (
                  <span className="font-semibold text-[#4656C8]">
                    <span aria-hidden="true" className="mr-2.5 text-[#5E5E5E]">·</span>
                    {project.statusLabel ?? copy.detail.inProgressDefaultLabel}
                  </span>
                )}
              </div>

              <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.02em] text-[#202020] text-balance">
                {project.title}
              </h1>

              <p className="text-base md:text-lg leading-relaxed text-[#202020]/80 max-w-3xl">
                {project.shortDescription}
              </p>
            </div>

            {primaryMedia && (
              <div className="lg:col-span-4 flex flex-col lg:items-end gap-2.5 min-w-0">
                <a
                  href={primaryMedia.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 max-w-full px-5 py-3 text-sm font-medium text-center leading-snug bg-[#202020] text-[#FFFFFF] hover:bg-[#4656C8] transition-colors"
                >
                  <span>{primaryMedia.label}</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
                <p className="text-xs text-[#5E5E5E] lg:text-right">
                  {project.role}
                </p>
              </div>
            )}
          </div>

          {project.status === 'in-progress' && (
            <div className="bg-[#FFFFFF] border border-[#4656C8]/35 p-4 md:p-5 flex items-start gap-3 max-w-3xl">
              <AlertCircle className="w-5 h-5 text-[#4656C8] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1">
                <p className="text-sm font-semibold text-[#202020]">
                  {project.statusLabel ?? copy.detail.inProgressDefaultLabel}
                </p>
                <p className="text-xs md:text-sm text-[#202020]/75 leading-relaxed">
                  {copy.detail.inProgressNotice}
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Media Showcase */}
      <section className="py-10 md:py-14 bg-[#FFFFFF] border-b border-[#202020]/10">
        <div className="max-w-[1360px] mx-auto px-6 md:px-12">
          <ProjectPlayer project={project} />
        </div>
      </section>

      {/* Verified Metadata & Narrative Sections */}
      <section className="py-12 md:py-16 border-b border-[#202020]/10">
        <div className="max-w-[1360px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Specs Column */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="bg-[#FFFFFF] border border-[#202020]/12 p-6 md:p-8 space-y-7">
                <div className="space-y-4">
                  <p className="text-xs font-semibold text-[#4656C8]">
                    {copy.detail.personalContribution}
                  </p>

                  <div>
                    <p className="text-xs text-[#5E5E5E]">{copy.detail.role}</p>
                    <p className="mt-1 text-sm font-semibold text-[#202020]">{project.role}</p>
                  </div>

                  {project.sourceRole !== project.role && (
                    <div className="pt-3 border-t border-[#202020]/10">
                      <p className="text-xs text-[#5E5E5E]">{copy.detail.sourceRole}</p>
                      <p className="mt-1 text-sm text-[#202020]/85">{project.sourceRole}</p>
                    </div>
                  )}
                </div>

                <div className="pt-6 border-t border-[#202020]/15 space-y-4">
                  <p className="text-xs font-semibold text-[#202020]">
                    {copy.detail.productionContext}
                  </p>

                  {project.organization && (
                    <div>
                      <p className="text-xs text-[#5E5E5E]">{copy.detail.organization}</p>
                      <p className="mt-1 text-sm font-medium text-[#202020]">
                        {project.organization}
                      </p>
                    </div>
                  )}

                  <div className={project.organization ? 'pt-3 border-t border-[#202020]/10' : ''}>
                    <p className="text-xs text-[#5E5E5E]">{copy.detail.year}</p>
                    <p className="mt-1 text-sm font-medium text-[#202020] tabular-nums">
                      {project.yearLabel}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#202020]/10">
                    <p className="text-xs text-[#5E5E5E]">{copy.detail.category}</p>
                    <Link
                      to={`/work?category=${encodeURIComponent(project.category)}`}
                      className="mt-1 inline-block text-sm text-[#202020] hover:text-[#4656C8] transition-colors"
                    >
                      {categoryDisplay}
                    </Link>
                  </div>

                  <div className="pt-3 border-t border-[#202020]/10">
                    <p className="text-xs text-[#5E5E5E]">{copy.detail.classification}</p>
                    <p className="mt-1 text-sm text-[#202020]">{project.sourceClassification}</p>
                  </div>

                  {project.status === 'in-progress' && (
                    <div className="pt-3 border-t border-[#202020]/10">
                      <p className="text-xs text-[#5E5E5E]">{copy.detail.status}</p>
                      <p className="mt-1 text-sm font-semibold text-[#4656C8]">
                        {project.statusLabel ?? copy.detail.inProgressDefaultLabel}
                      </p>
                    </div>
                  )}
                </div>

                <div className="pt-6 border-t border-[#202020]/15 space-y-2.5">
                  <p className="text-xs font-semibold text-[#202020]">{copy.detail.externalLinks}</p>
                  <div className="flex flex-col gap-2">
                    {project.mediaLinks.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full min-w-0 inline-flex items-center justify-between gap-2 px-4 py-2.5 text-xs font-medium bg-[#F2EFE8] text-[#202020] border border-[#202020]/15 hover:border-[#4656C8] hover:text-[#4656C8] transition-colors"
                      >
                        <span className="min-w-0 truncate">{link.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </aside>

            {/* Right Editorial Details */}
            <div className="lg:col-span-8 space-y-10">
              <div className="space-y-3">
                <h2 className="font-display text-2xl font-semibold text-[#202020]">
                  {copy.detail.overview}
                </h2>
                <p className="text-base leading-relaxed text-[#202020]/80">
                  {project.shortDescription}
                </p>
              </div>

              {project.backgroundContext && (
                <div className="pt-8 border-t border-[#202020]/12 space-y-3">
                  <h2 className="font-display text-xl font-semibold text-[#202020]">
                    {copy.detail.background}
                  </h2>
                  <p className="text-base leading-relaxed text-[#202020]/80">
                    {project.backgroundContext}
                  </p>
                </div>
              )}

              {project.creativeApproach && (
                <div className="pt-8 border-t border-[#202020]/12 space-y-3">
                  <h2 className="font-display text-xl font-semibold text-[#202020]">
                    {copy.detail.approach}
                  </h2>
                  <p className="text-base leading-relaxed text-[#202020]/80">
                    {project.creativeApproach}
                  </p>
                </div>
              )}

              {project.productionProcess && (
                <div className="pt-8 border-t border-[#202020]/12 space-y-3">
                  <h2 className="font-display text-xl font-semibold text-[#202020]">
                    {copy.detail.process}
                  </h2>
                  <p className="text-base leading-relaxed text-[#202020]/80">
                    {project.productionProcess}
                  </p>
                </div>
              )}

              {project.finalOutput && (
                <div className="pt-8 border-t border-[#202020]/12 space-y-3">
                  <h2 className="font-display text-xl font-semibold text-[#202020]">
                    {copy.detail.output}
                  </h2>
                  <p className="text-base leading-relaxed text-[#202020]/80">
                    {project.finalOutput}
                  </p>
                </div>
              )}

              {project.collaborators && project.collaborators.length > 0 && (
                <div className="pt-8 border-t border-[#202020]/12 space-y-3">
                  <h2 className="font-display text-xl font-semibold text-[#202020]">
                    {copy.detail.collaborators}
                  </h2>
                  <ul className="space-y-1.5 text-sm text-[#202020]/80">
                    {project.collaborators.map((collab) => (
                      <li key={collab}>{collab}</li>
                    ))}
                  </ul>
                </div>
              )}

              <ProjectGallery project={project} />
            </div>
          </div>
        </div>
      </section>

      {/* Subtle Collaboration CTA */}
      <section className="py-10 md:py-12 bg-[#F2EFE8] border-b border-[#202020]/10">
        <div className="max-w-[1360px] mx-auto px-6 md:px-12">
          <div className="bg-[#FFFFFF] border border-[#202020]/12 p-6 sm:p-7 md:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-2xl">
              <h2 className="font-display text-xl md:text-2xl font-semibold text-[#202020] text-balance">
                {copy.detail.collabHeading}
              </h2>
              <p className="text-sm text-[#202020]/75 leading-relaxed">
                {copy.detail.collabBody}
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 max-w-full px-6 py-3.5 text-sm font-medium text-center bg-[#202020] text-[#FFFFFF] hover:bg-[#4656C8] transition-colors sm:whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              <span>{copy.detail.collabCta}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Previous / Next Archive Navigation */}
      {(prevProject || nextProject) && (
        <section className="bg-[#FFFFFF] border-b border-[#202020]/10">
          <div className="max-w-[1360px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#202020]/10">
            <div className="py-8 md:pr-8">
              {prevProject ? (
                <Link
                  to={`/work/${prevProject.slug}`}
                  className="group block space-y-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4656C8]"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#5E5E5E] group-hover:text-[#4656C8] transition-colors">
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{copy.detail.previousProject}</span>
                  </span>
                  <p className="font-display text-lg md:text-xl font-semibold text-[#202020] group-hover:text-[#4656C8] transition-colors line-clamp-1">
                    {prevProject.title}
                  </p>
                  <p className="text-xs text-[#5E5E5E]">
                    {prevProject.yearLabel} · {getCategoryLabel(prevProject.category)}
                  </p>
                </Link>
              ) : (
                <Link
                  to="/work"
                  className="inline-flex items-center gap-2 text-xs font-medium text-[#5E5E5E] hover:text-[#202020]"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{copy.detail.returnToArchive}</span>
                </Link>
              )}
            </div>

            <div className="py-8 md:pl-8 md:text-right">
              {nextProject ? (
                <Link
                  to={`/work/${nextProject.slug}`}
                  className="group block space-y-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4656C8]"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#5E5E5E] group-hover:text-[#4656C8] transition-colors">
                    <span>{copy.detail.nextProject}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <p className="font-display text-lg md:text-xl font-semibold text-[#202020] group-hover:text-[#4656C8] transition-colors line-clamp-1">
                    {nextProject.title}
                  </p>
                  <p className="text-xs text-[#5E5E5E]">
                    {nextProject.yearLabel} · {getCategoryLabel(nextProject.category)}
                  </p>
                </Link>
              ) : (
                <Link
                  to="/work"
                  className="inline-flex items-center gap-2 text-xs font-medium text-[#5E5E5E] hover:text-[#202020]"
                >
                  <span>{copy.detail.browseFullArchive}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <section className="py-14 md:py-20 bg-[#F2EFE8]">
          <div className="max-w-[1360px] mx-auto px-6 md:px-12">
            <div className="flex flex-wrap items-baseline justify-between gap-4 mb-8">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-[#202020]">
                {copy.detail.relatedWorks}
              </h2>
              <Link
                to={`/work?category=${encodeURIComponent(project.category)}`}
                className="text-xs font-medium text-[#202020] hover:text-[#4656C8] transition-colors"
              >
                {copy.detail.viewAllInPrefix} {categoryDisplay}
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {relatedProjects.map((rel) => (
                <ProjectCard key={rel.id} project={rel} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
