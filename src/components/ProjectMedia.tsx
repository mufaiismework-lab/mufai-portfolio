import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Camera,
  Expand,
  Film,
  FolderOpen,
  Instagram,
  PlaySquare,
  X,
} from 'lucide-react';
import type { Project } from '../types/portfolio';
import { useLanguage } from '../context/LanguageContext';
import {
  resolveProjectCover,
  resolveProjectGallery,
  type GalleryAssetItem,
} from '../data/projectAssets';

interface ProjectThumbnailProps {
  project: Project;
  priority?: boolean;
  hideCaptionOverlay?: boolean;
  sizes?: string;
}

export function ProjectThumbnail({
  project,
  priority = false,
  hideCaptionOverlay = false,
  sizes = '(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw',
}: ProjectThumbnailProps) {
  const { language, copy } = useLanguage();
  const cover = resolveProjectCover(project, language);
  const [stage, setStage] = useState<'primary' | 'fallback' | 'failed'>('primary');

  useEffect(() => {
    setStage('primary');
  }, [project.id, cover.primaryUrl]);

  const activeUrl =
    stage === 'primary'
      ? cover.primaryUrl
      : stage === 'fallback'
      ? cover.fallbackUrl
      : undefined;

  const activeSrcSet = stage === 'primary' ? cover.srcSet : undefined;
  const showImage = Boolean(activeUrl) && stage !== 'failed';

  const handleImgError = () => {
    if (stage === 'primary' && cover.fallbackUrl) {
      setStage('fallback');
    } else {
      setStage('failed');
    }
  };

  const primaryMedia = project.mediaLinks[0];
  const sourcePlatformLabel =
    primaryMedia?.type === 'youtube-video'
      ? copy.work.youtubeFilmTag
      : primaryMedia?.type === 'youtube-playlist'
      ? copy.work.youtubeSeriesTag
      : primaryMedia?.type === 'instagram'
      ? 'Instagram'
      : copy.work.archiveFileTag;

  const aspectClass =
    cover.orientation === 'portrait'
      ? 'aspect-[4/5]'
      : cover.orientation === 'square'
      ? 'aspect-square'
      : cover.orientation === 'landscape-doc'
      ? 'aspect-[4/3]'
      : 'aspect-video';

  const isDocContain = cover.orientation === 'landscape-doc';

  return (
    <div
      className={`relative ${aspectClass} w-full overflow-hidden ${
        isDocContain ? 'bg-[#F2EFE8]/65 p-2.5' : 'bg-[#202020]'
      } border border-[#202020]/10`}
    >
      {showImage ? (
        <>
          <img
            src={activeUrl}
            srcSet={activeSrcSet}
            sizes={activeSrcSet ? sizes : undefined}
            alt={cover.alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={priority ? 'high' : 'auto'}
            referrerPolicy="no-referrer"
            onError={handleImgError}
            className={`w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
              isDocContain ? 'object-contain' : 'object-cover'
            }`}
          />
          {!hideCaptionOverlay && (
            <>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#202020]/50 via-transparent to-transparent pointer-events-none"
              />
              <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-[11px] font-medium text-[#FFFFFF]/90 pointer-events-none">
                <span>{project.sourceClassification}</span>
                <span className="tabular-nums">{project.yearLabel}</span>
              </div>
            </>
          )}
        </>
      ) : (
        <div className="w-full h-full p-5 md:p-6 flex flex-col justify-between bg-[#202020] text-[#F2EFE8]">
          <div className="flex items-center justify-between gap-2 text-[11px] text-[#F2EFE8]/75">
            <span className="truncate">
              {project.status === 'in-progress'
                ? project.statusLabel ?? copy.detail.inProgressDefaultLabel
                : sourcePlatformLabel}
            </span>
            <span className="tabular-nums shrink-0">{project.yearLabel}</span>
          </div>

          <div className="space-y-2 my-auto py-2">
            <p className="text-[11px] text-[#A3A3A3] truncate">{project.sourceClassification}</p>
            <h4 className="font-display text-base md:text-lg font-semibold leading-snug text-[#FFFFFF] line-clamp-3">
              {project.title}
            </h4>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-[#F2EFE8]/15 text-[11px] text-[#F2EFE8]/80">
            <span className="truncate pr-3">{project.role}</span>
            {primaryMedia?.type === 'instagram' ? (
              <Instagram className="w-3.5 h-3.5 shrink-0 text-[#F2EFE8]/75" aria-hidden="true" />
            ) : cover.orientation === 'portrait' ? (
              <Camera className="w-3.5 h-3.5 shrink-0 text-[#F2EFE8]/75" aria-hidden="true" />
            ) : primaryMedia?.type === 'google-drive' ? (
              <FolderOpen className="w-3.5 h-3.5 shrink-0 text-[#F2EFE8]/75" aria-hidden="true" />
            ) : (
              <Film className="w-3.5 h-3.5 shrink-0 text-[#F2EFE8]/75" aria-hidden="true" />
            )}
          </div>
        </div>
      )}
    </div>
  );
}

interface LightboxModalProps {
  items: GalleryAssetItem[];
  activeIndex: number;
  projectTitle: string;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

function LightboxModal({
  items,
  activeIndex,
  projectTitle,
  onClose,
  onNavigate,
}: LightboxModalProps) {
  const { copy } = useLanguage();
  const item = items[activeIndex];
  const hasMultiple = items.length > 1;
  const [imgFailed, setImgFailed] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const triggerElementRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setImgFailed(false);
  }, [item?.url]);

  // Move focus into modal on open, trap body scroll, and restore focus to trigger on close
  useEffect(() => {
    triggerElementRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.body.style.overflow = prevOverflow;
      if (triggerElementRef.current && document.contains(triggerElementRef.current)) {
        triggerElementRef.current.focus();
      }
    };
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (hasMultiple && e.key === 'ArrowRight') {
        e.preventDefault();
        onNavigate((activeIndex + 1) % items.length);
        return;
      }

      if (hasMultiple && e.key === 'ArrowLeft') {
        e.preventDefault();
        onNavigate((activeIndex - 1 + items.length) % items.length);
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => el.offsetParent !== null || el.getClientRects().length > 0);

        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first || !dialogRef.current.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last || !dialogRef.current.contains(document.activeElement)) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, hasMultiple, items.length, onClose, onNavigate]);

  if (!item) return null;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${projectTitle} — ${copy.detail.viewerSuffix}`}
      className="fixed inset-0 z-50 bg-[#141414]/95 text-[#FFFFFF] flex flex-col p-4 md:p-8"
      onClick={onClose}
    >
      <div
        className="flex items-center justify-between gap-4 pb-4 border-b border-[#FFFFFF]/15"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0">
          <p className="font-display text-sm md:text-base font-semibold truncate">{projectTitle}</p>
          <p className="text-xs text-[#A3A3A3] truncate">
            {item.label}
            {hasMultiple ? ` · ${activeIndex + 1} / ${items.length}` : ''}
          </p>
        </div>

        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label={copy.detail.closeViewerAria}
          className="inline-flex items-center justify-center w-11 h-11 bg-[#FFFFFF] text-[#202020] hover:bg-[#4656C8] hover:text-[#FFFFFF] transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      <div
        className="flex-1 flex items-center justify-center relative py-4 min-h-0"
        onClick={(e) => e.stopPropagation()}
      >
        {hasMultiple && (
          <button
            type="button"
            onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
            aria-label={copy.detail.prevImageAria}
            className="hidden sm:inline-flex items-center justify-center w-11 h-11 bg-[#202020] border border-[#FFFFFF]/25 text-[#FFFFFF] hover:bg-[#4656C8] transition-colors mr-4 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]"
          >
            <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          </button>
        )}

        {imgFailed ? (
          <div className="bg-[#202020] border border-[#FFFFFF]/20 p-8 max-w-md text-center space-y-3">
            <p className="font-display text-lg font-semibold text-[#FFFFFF]">{item.label}</p>
            <p className="text-xs text-[#A3A3A3]">
              {copy.detail.unableToRenderPreview}
            </p>
          </div>
        ) : (
          <img
            src={item.url}
            srcSet={item.srcSet}
            sizes={item.srcSet ? '100vw' : undefined}
            alt={item.alt}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="max-w-full max-h-[75vh] w-auto h-auto object-contain"
          />
        )}

        {hasMultiple && (
          <button
            type="button"
            onClick={() => onNavigate((activeIndex + 1) % items.length)}
            aria-label={copy.detail.nextImageAria}
            className="hidden sm:inline-flex items-center justify-center w-11 h-11 bg-[#202020] border border-[#FFFFFF]/25 text-[#FFFFFF] hover:bg-[#4656C8] transition-colors ml-4 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]"
          >
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </button>
        )}
      </div>

      <div
        className="pt-3 border-t border-[#FFFFFF]/15 flex flex-wrap items-center justify-between gap-3 text-xs"
        onClick={(e) => e.stopPropagation()}
      >
        {hasMultiple ? (
          <div className="flex sm:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
              className="px-3.5 py-2 border border-[#FFFFFF]/25 text-[#FFFFFF]"
            >
              {copy.detail.prevShort}
            </button>
            <button
              type="button"
              onClick={() => onNavigate((activeIndex + 1) % items.length)}
              className="px-3.5 py-2 border border-[#FFFFFF]/25 text-[#FFFFFF]"
            >
              {copy.detail.nextShort}
            </button>
          </div>
        ) : (
          <span className="text-[#A3A3A3]">{copy.detail.originalAspectNote}</span>
        )}

        {item.externalLink && (
          <a
            href={item.externalLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#FFFFFF] hover:text-[#A3B0FF] underline underline-offset-4 ml-auto"
          >
            <span>{copy.detail.openSourceFile}</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );
}

interface ProjectPlayerProps {
  project: Project;
}

export function ProjectPlayer({ project }: ProjectPlayerProps) {
  const { language, copy } = useLanguage();
  const primaryMedia = project.mediaLinks[0];
  const cover = resolveProjectCover(project, language);
  const galleryItems = resolveProjectGallery(project, language);
  const [localImgFailed, setLocalImgFailed] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    setLocalImgFailed(false);
    setLightboxIndex(null);
  }, [project.id, cover.primaryUrl]);

  if (primaryMedia?.type === 'youtube-video' && primaryMedia.youtubeId) {
    const startParam = primaryMedia.startSeconds ? `&start=${primaryMedia.startSeconds}` : '';
    const embedSrc = `https://www.youtube.com/embed/${primaryMedia.youtubeId}?rel=0${startParam}`;

    return (
      <div className="space-y-3">
        <div className="aspect-video w-full bg-[#202020] border border-[#202020]/15 overflow-hidden">
          <iframe
            src={embedSrc}
            title={project.title}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full border-0"
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#5E5E5E]">
          <span>{copy.detail.embeddedYoutube}</span>
          <a
            href={primaryMedia.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#202020] hover:text-[#4656C8] font-medium transition-colors"
          >
            <span>{copy.detail.openDirectlyYoutube}</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    );
  }

  if (primaryMedia?.type === 'youtube-playlist' && primaryMedia.youtubePlaylistId) {
    const embedSrc = `https://www.youtube.com/embed/videoseries?list=${primaryMedia.youtubePlaylistId}`;

    return (
      <div className="space-y-3">
        <div className="aspect-video w-full bg-[#202020] border border-[#202020]/15 overflow-hidden">
          <iframe
            src={embedSrc}
            title={project.title}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full border-0"
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#5E5E5E]">
          <span>{copy.detail.embeddedPlaylist}</span>
          <a
            href={primaryMedia.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#202020] hover:text-[#4656C8] font-medium transition-colors"
          >
            <span>{copy.detail.viewPlaylistYoutube}</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    );
  }

  if (
    cover.sourceKind === 'local' &&
    cover.primaryUrl &&
    !localImgFailed
  ) {
    const lightboxList: GalleryAssetItem[] =
      galleryItems.length > 0
        ? galleryItems
        : [
            {
              url: cover.primaryUrl,
              srcSet: cover.srcSet,
              externalLink: primaryMedia?.url,
              label: primaryMedia?.label ?? project.title,
              alt: cover.alt,
            },
          ];

    return (
      <div className="space-y-4">
        <div className="relative bg-[#F2EFE8]/45 border border-[#202020]/12 p-4 md:p-6 flex justify-center">
          <button
            type="button"
            onClick={() => setLightboxIndex(0)}
            aria-label={`${copy.detail.inspectFullscreen} — ${project.title}`}
            className="group relative flex flex-col items-center cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4656C8]"
          >
            <img
              src={cover.primaryUrl}
              srcSet={cover.srcSet}
              sizes={cover.srcSet ? '(max-width: 1024px) 100vw, 1100px' : undefined}
              alt={cover.alt}
              loading="eager"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setLocalImgFailed(true)}
              className="w-auto max-w-full max-h-[60vh] h-auto object-contain"
            />
            <span className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#202020] text-[#FFFFFF] opacity-90 group-hover:bg-[#4656C8] transition-colors">
              <Expand className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {lightboxList.length > 1
                  ? `${copy.detail.inspectArchivePrefix}${lightboxList.length} ${copy.detail.inspectArchiveSuffix}`
                  : copy.detail.inspectFullscreen}
              </span>
            </span>
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#5E5E5E]">
          <span>
            {project.sourceClassification} · {copy.detail.aspectRatioPreserved}
          </span>
          <div className="flex flex-wrap gap-4">
            {project.mediaLinks.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#202020] hover:text-[#4656C8] font-medium transition-colors"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        {lightboxIndex !== null && (
          <LightboxModal
            items={lightboxList}
            activeIndex={lightboxIndex}
            projectTitle={project.title}
            onClose={() => setLightboxIndex(null)}
            onNavigate={setLightboxIndex}
          />
        )}
      </div>
    );
  }

  const isInstagram = primaryMedia?.type === 'instagram';

  return (
    <div className="bg-[#202020] text-[#F2EFE8] p-8 md:p-12 border border-[#202020]">
      <div className="max-w-2xl space-y-5">
        <div className="flex items-center gap-2 text-xs text-[#F2EFE8]/75">
          {isInstagram ? (
            <Instagram className="w-4 h-4 text-[#F2EFE8]/85" aria-hidden="true" />
          ) : (
            <PlaySquare className="w-4 h-4 text-[#F2EFE8]/85" aria-hidden="true" />
          )}
          <span>{project.sourceClassification}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{project.yearLabel}</span>
        </div>

        <h2 className="font-display text-2xl md:text-3xl font-semibold text-[#FFFFFF] text-balance">
          {project.title}
        </h2>

        <p className="text-sm md:text-base leading-relaxed text-[#F2EFE8]/85">
          {project.status === 'in-progress'
            ? copy.detail.inProgressNotice
            : isInstagram
            ? copy.detail.instagramNotice
            : copy.detail.driveNotice}
        </p>

        <div className="flex flex-wrap gap-3 pt-2">
          {project.mediaLinks.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 max-w-full px-5 py-3 text-sm font-medium bg-[#FFFFFF] text-[#202020] hover:bg-[#4656C8] hover:text-[#FFFFFF] transition-colors"
            >
              <span>{link.label}</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

function GalleryFrame({
  item,
  onInspect,
}: {
  item: GalleryAssetItem;
  onInspect: () => void;
}) {
  const { copy } = useLanguage();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [item.url]);

  if (failed) {
    return (
      <div className="bg-[#202020] text-[#F2EFE8] p-6 border border-[#202020] flex flex-col justify-between min-h-[220px]">
        <span className="text-xs text-[#A3A3A3]">{copy.detail.archiveDocumentation}</span>
        <p className="font-display text-base font-semibold text-[#FFFFFF]">{item.label}</p>
        {item.externalLink && (
          <a
            href={item.externalLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F2EFE8] hover:text-[#A3B0FF] transition-colors pt-3 border-t border-[#F2EFE8]/15"
          >
            <span>{copy.detail.openSourceFile}</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        )}
      </div>
    );
  }

  return (
    <figure className="bg-[#F2EFE8]/45 border border-[#202020]/12 p-3 space-y-2.5">
      <button
        type="button"
        onClick={onInspect}
        aria-label={`${copy.detail.inspectFullscreen} — ${item.label}`}
        className="block w-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4656C8]"
      >
        <img
          src={item.url}
          srcSet={item.srcSet}
          sizes={item.srcSet ? '(max-width: 639px) 100vw, 50vw' : undefined}
          alt={item.alt}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-auto object-contain"
        />
      </button>
      <figcaption className="flex items-center justify-between gap-2 text-xs text-[#5E5E5E]">
        <span className="min-w-0 truncate">{item.label}</span>
        {item.externalLink && (
          <a
            href={item.externalLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#202020] hover:text-[#4656C8] shrink-0"
          >
            <span>{copy.detail.sourceShort}</span>
            <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
          </a>
        )}
      </figcaption>
    </figure>
  );
}

export function ProjectGallery({ project }: { project: Project }) {
  const { language, copy } = useLanguage();
  const allItems = resolveProjectGallery(project, language);
  const cover = resolveProjectCover(project, language);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    setLightboxIndex(null);
  }, [project.id]);

  if (allItems.length <= 1) return null;

  const skipFirst = cover.sourceKind === 'local';
  const displayedItems = skipFirst ? allItems.slice(1) : allItems;

  return (
    <div className="pt-8 border-t border-[#202020]/12 space-y-4">
      <h2 className="font-display text-xl font-semibold text-[#202020]">
        {skipFirst ? copy.detail.additionalFrames : copy.detail.documentedImageArchive}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">
        {displayedItems.map((item, idx) => (
          <GalleryFrame
            key={item.url}
            item={item}
            onInspect={() => setLightboxIndex(skipFirst ? idx + 1 : idx)}
          />
        ))}
      </div>

      {lightboxIndex !== null && (
        <LightboxModal
          items={allItems}
          activeIndex={lightboxIndex}
          projectTitle={project.title}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </div>
  );
}
