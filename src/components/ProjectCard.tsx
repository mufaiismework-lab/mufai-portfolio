import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { Project } from '../types/portfolio';
import { ProjectThumbnail } from './ProjectMedia';
import { useLanguage } from '../context/LanguageContext';

interface ProjectCardProps {
  project: Project;
  priority?: boolean;
}

export function ProjectCard({ project, priority = false }: ProjectCardProps) {
  const { copy, getCategoryLabel, localizeProject } = useLanguage();
  const displayProject = localizeProject(project);
  const primaryMedia = displayProject.mediaLinks[0];
  const formatTag =
    primaryMedia?.type === 'youtube-video'
      ? copy.work.youtubeFilmTag
      : primaryMedia?.type === 'youtube-playlist'
      ? copy.work.youtubeSeriesTag
      : primaryMedia?.type === 'instagram'
      ? 'Instagram'
      : copy.work.archiveFileTag;

  return (
    <article
      className={`group flex flex-col h-full bg-[#FFFFFF] border transition-colors duration-200 ${
        displayProject.featured
          ? 'border-[#202020]/15 border-t-2 border-t-[#4656C8] hover:border-[#202020]/40 hover:border-t-[#4656C8]'
          : 'border-[#202020]/10 hover:border-[#202020]/35'
      }`}
    >
      <Link
        to={`/work/${displayProject.slug}`}
        className="flex flex-col h-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4656C8]"
      >
        <ProjectThumbnail project={displayProject} priority={priority} hideCaptionOverlay />

        <div className="p-6 flex flex-col flex-1 justify-between gap-5">
          <div className="space-y-2.5">
            {/* Unboxed metadata with attached middot separators so wraps never leave trailing dots */}
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#5E5E5E]">
              <span className="tabular-nums font-semibold text-[#202020]">
                {displayProject.yearLabel}
              </span>
              <span>
                <span aria-hidden="true" className="mr-2">·</span>
                {getCategoryLabel(displayProject.category)}
              </span>
              {displayProject.featured && (
                <span className="font-medium text-[#4656C8]">
                  <span aria-hidden="true" className="mr-2 text-[#5E5E5E]">·</span>
                  {copy.work.featuredBadge}
                </span>
              )}
              {displayProject.status === 'in-progress' && (
                <span className="font-semibold text-[#4656C8]">
                  <span aria-hidden="true" className="mr-2 text-[#5E5E5E]">·</span>
                  {displayProject.statusLabel ?? copy.detail.inProgressDefaultLabel}
                </span>
              )}
            </div>

            <h3 className="font-display text-lg md:text-xl font-semibold leading-snug text-[#202020] group-hover:text-[#4656C8] transition-colors">
              {displayProject.title}
            </h3>

            <p className="text-xs font-medium text-[#202020]/85">{displayProject.role}</p>

            <p className="text-sm leading-relaxed text-[#202020]/70 line-clamp-2">
              {displayProject.shortDescription}
            </p>
          </div>

          <div className="pt-4 border-t border-[#202020]/10 flex items-center justify-between gap-3 text-xs font-medium text-[#202020]">
            <div className="min-w-0 flex-1 flex items-center gap-1.5 text-[#5E5E5E]">
              <span className="min-w-0 truncate">
                {displayProject.organization ?? displayProject.sourceClassification}
              </span>
              <span aria-hidden="true" className="shrink-0">·</span>
              <span className="truncate max-w-[110px] shrink-0">{formatTag}</span>
            </div>
            <span className="inline-flex items-center gap-1 text-[#202020] group-hover:text-[#4656C8] transition-colors shrink-0">
              <span>{copy.work.inspectShort}</span>
              <ArrowRight
                className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
