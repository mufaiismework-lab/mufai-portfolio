import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, LayoutGrid, List, RotateCcw, Search } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectThumbnail } from '../components/ProjectMedia';
import { useLanguage } from '../context/LanguageContext';
import { resolveProjectCover } from '../data/projectAssets';
import { ARCHIVE_CATEGORIES, FEATURED_PROJECT_SLUGS, PROJECTS } from '../data/projects';
import type { Project, ProjectCategory } from '../types/portfolio';

type SortOrder = 'featured' | 'newest' | 'oldest';
type ViewMode = 'grid' | 'index';

function getProjectSortYear(project: Project): number {
  if (project.year !== null) return project.year;
  const match = project.yearLabel.match(/\d{4}/g);
  if (match && match.length > 0) {
    return Number(match[match.length - 1]);
  }
  return 0;
}

function matchesYearFilter(project: Project, targetYear: string): boolean {
  if (targetYear === 'All') return true;
  if (targetYear === 'Undated') return project.yearLabel === 'Undated';
  if (project.year !== null && String(project.year) === targetYear) return true;

  const years = project.yearLabel.match(/\d{4}/g);
  if (!years) return false;
  if (years.length === 1) {
    if (project.yearLabel.includes('Present')) {
      return Number(targetYear) >= Number(years[0]) && Number(targetYear) <= 2026;
    }
    return years[0] === targetYear;
  }
  const start = Number(years[0]);
  const end = Number(years[1]);
  const num = Number(targetYear);
  return num >= start && num <= end;
}

export function WorkPage() {
  const { language, copy, getCategoryLabel, localizeProject } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();

  const rawCategory = searchParams.get('category') || 'All';
  const selectedCategory =
    rawCategory === 'All' || ARCHIVE_CATEGORIES.includes(rawCategory as ProjectCategory)
      ? rawCategory
      : 'All';
  const selectedYear = searchParams.get('year') || 'All';
  const featuredOnly = searchParams.get('featured') === 'true';

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortOrder, setSortOrder] = useState<SortOrder>('featured');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');

  const availableYears = useMemo(() => {
    const yearSet = new Set<string>();
    let hasUndated = false;

    for (const p of PROJECTS) {
      if (p.yearLabel === 'Undated') {
        hasUndated = true;
        continue;
      }
      if (p.year !== null) {
        yearSet.add(String(p.year));
      }
      const matches = p.yearLabel.match(/\d{4}/g);
      if (matches && matches.length === 2) {
        const start = Number(matches[0]);
        const end = Number(matches[1]);
        for (let y = start; y <= end; y++) {
          yearSet.add(String(y));
        }
      } else if (matches && matches.length === 1 && p.yearLabel.includes('Present')) {
        for (let y = Number(matches[0]); y <= 2026; y++) {
          yearSet.add(String(y));
        }
      }
    }

    const sorted = Array.from(yearSet).sort((a, b) => Number(b) - Number(a));
    if (hasUndated) sorted.push('Undated');
    return sorted;
  }, []);

  const updateParam = (key: string, value: string | null) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'All' || value === 'false') {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSortOrder('featured');
    setSearchParams({}, { replace: true });
  };

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = PROJECTS.filter((project) => {
      if (selectedCategory !== 'All' && project.category !== selectedCategory) {
        return false;
      }

      if (!matchesYearFilter(project, selectedYear)) {
        return false;
      }

      if (featuredOnly && !project.featured) {
        return false;
      }

      if (query) {
        const localized = localizeProject(project);
        const haystack = [
          project.title,
          project.role,
          project.sourceRole,
          project.sourceClassification,
          project.organization ?? '',
          project.shortDescription,
          project.yearLabel,
          localized.title,
          localized.role,
          localized.sourceClassification,
          localized.shortDescription,
          localized.yearLabel,
          getCategoryLabel(project.category),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(query)) {
          return false;
        }
      }

      return true;
    });

    return [...filtered]
      .sort((a, b) => {
        if (sortOrder === 'featured') {
          if (a.featured !== b.featured) return a.featured ? -1 : 1;
          if (a.featured && b.featured) {
            const idxA = FEATURED_PROJECT_SLUGS.indexOf(
              a.slug as (typeof FEATURED_PROJECT_SLUGS)[number]
            );
            const idxB = FEATURED_PROJECT_SLUGS.indexOf(
              b.slug as (typeof FEATURED_PROJECT_SLUGS)[number]
            );
            if (idxA !== -1 && idxB !== -1) return idxA - idxB;
          }
          return getProjectSortYear(b) - getProjectSortYear(a);
        }
        if (sortOrder === 'newest') {
          return getProjectSortYear(b) - getProjectSortYear(a);
        }
        const ya = getProjectSortYear(a) || 9999;
        const yb = getProjectSortYear(b) || 9999;
        return ya - yb;
      })
      .map(localizeProject);
  }, [
    selectedCategory,
    selectedYear,
    featuredOnly,
    searchQuery,
    sortOrder,
    localizeProject,
    getCategoryLabel,
  ]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: PROJECTS.length };
    for (const cat of ARCHIVE_CATEGORIES) {
      counts[cat] = PROJECTS.filter((p) => p.category === cat).length;
    }
    return counts;
  }, []);

  const hasActiveFilters =
    selectedCategory !== 'All' ||
    selectedYear !== 'All' ||
    featuredOnly ||
    searchQuery.trim().length > 0;

  const pageTitle =
    selectedCategory !== 'All'
      ? `${getCategoryLabel(selectedCategory as ProjectCategory)} — ${copy.work.metaTitle}`
      : copy.work.metaTitle;

  return (
    <>
      <PageMeta
        title={pageTitle}
        description={copy.work.metaDescription}
      />

      <section className="border-b border-[#202020]/10 bg-[#F2EFE8]">
        <div className="max-w-[1360px] mx-auto px-6 md:px-12 pt-12 pb-10 md:pt-16 md:pb-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-4">
              <p className="text-xs font-medium text-[#5E5E5E]">
                {copy.work.catalogLabelPrefix} <span className="tabular-nums">{PROJECTS.length}</span> {copy.work.catalogLabelSuffix}
              </p>
              <h1 className="font-display text-4xl md:text-5xl font-bold tracking-[-0.02em] text-[#202020]">
                {copy.work.title}
              </h1>
              <p className="text-base md:text-lg leading-relaxed text-[#202020]/75">
                {copy.work.subtitle}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0" role="group" aria-label={copy.work.viewModeAria}>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-pressed={viewMode === 'grid'}
                className={`inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 text-xs font-medium border transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-[#202020] text-[#FFFFFF] border-[#202020]'
                    : 'bg-[#FFFFFF] text-[#202020] border-[#202020]/15 hover:border-[#202020]/40'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{copy.work.gridView}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('index')}
                aria-pressed={viewMode === 'index'}
                className={`inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 text-xs font-medium border transition-colors ${
                  viewMode === 'index'
                    ? 'bg-[#202020] text-[#FFFFFF] border-[#202020]'
                    : 'bg-[#FFFFFF] text-[#202020] border-[#202020]/15 hover:border-[#202020]/40'
                }`}
              >
                <List className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{copy.work.indexView}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Toolbar */}
      <section className="bg-[#FFFFFF] border-b border-[#202020]/10">
        <div className="max-w-[1360px] mx-auto px-6 md:px-12 py-5 space-y-4">
          {/* Category Filter Tabs */}
          <div
            className="-mx-6 px-6 md:mx-0 md:px-0 flex flex-nowrap md:flex-wrap items-center gap-2 overflow-x-auto md:overflow-visible pb-1.5 md:pb-0"
            role="group"
            aria-label={copy.work.filterCategoryAria}
          >
            <button
              type="button"
              onClick={() => updateParam('category', 'All')}
              aria-pressed={selectedCategory === 'All'}
              className={`min-h-[38px] px-3 py-1.5 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                selectedCategory === 'All'
                  ? 'bg-[#202020] text-[#FFFFFF] border-[#202020]'
                  : 'bg-[#F2EFE8]/60 text-[#202020] border-[#202020]/15 hover:border-[#202020]/40'
              }`}
            >
              {copy.work.allCategories} (<span className="tabular-nums">{categoryCounts.All}</span>)
            </button>

            {ARCHIVE_CATEGORIES.map((category: ProjectCategory) => (
              <button
                key={category}
                type="button"
                onClick={() => updateParam('category', category)}
                aria-pressed={selectedCategory === category}
                className={`min-h-[38px] px-3 py-1.5 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                  selectedCategory === category
                    ? 'bg-[#202020] text-[#FFFFFF] border-[#202020]'
                    : 'bg-[#F2EFE8]/60 text-[#202020] border-[#202020]/15 hover:border-[#202020]/40'
                }`}
              >
                {getCategoryLabel(category)} (<span className="tabular-nums">{categoryCounts[category]}</span>)
              </button>
            ))}
          </div>

          {/* Secondary Filter Controls: Search, Year, Sort, Featured, Count & Reset */}
          <div className="flex flex-col lg:flex-row lg:flex-wrap lg:items-center gap-3 pt-3 border-t border-[#202020]/10">
            <div className="relative w-full lg:flex-1 lg:min-w-[220px]">
              <Search
                className="w-4 h-4 text-[#5E5E5E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={copy.work.searchPlaceholder}
                aria-label={copy.work.searchAria}
                className="w-full min-h-[42px] pl-10 pr-4 py-2.5 text-sm bg-[#F2EFE8]/50 border border-[#202020]/15 text-[#202020] placeholder:text-[#5E5E5E] focus:outline-none focus:border-[#4656C8]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 lg:flex lg:items-center gap-3 shrink-0">
              <div className="min-w-0">
                <label htmlFor="year-filter" className="sr-only">
                  {copy.work.yearFilterAria}
                </label>
                <select
                  id="year-filter"
                  value={selectedYear}
                  onChange={(e) => updateParam('year', e.target.value)}
                  className="w-full lg:w-auto lg:min-w-[128px] min-h-[42px] px-3.5 py-2.5 text-sm bg-[#F2EFE8]/50 border border-[#202020]/15 text-[#202020] focus:outline-none focus:border-[#4656C8] tabular-nums"
                >
                  <option value="All">{copy.work.allYears}</option>
                  {availableYears.map((year) => (
                    <option key={year} value={year}>
                      {year === 'Undated' ? copy.work.undatedLabel : year}
                    </option>
                  ))}
                </select>
              </div>

              <div className="min-w-0">
                <label htmlFor="sort-order" className="sr-only">
                  {copy.work.sortOrderAria}
                </label>
                <select
                  id="sort-order"
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value as SortOrder)}
                  className="w-full lg:w-auto lg:min-w-[144px] min-h-[42px] px-3.5 py-2.5 text-sm bg-[#F2EFE8]/50 border border-[#202020]/15 text-[#202020] focus:outline-none focus:border-[#4656C8]"
                >
                  <option value="featured">{copy.work.sortFeatured}</option>
                  <option value="newest">{copy.work.sortNewest}</option>
                  <option value="oldest">{copy.work.sortOldest}</option>
                </select>
              </div>

              <button
                type="button"
                onClick={() => updateParam('featured', featuredOnly ? 'false' : 'true')}
                aria-pressed={featuredOnly}
                className={`w-full lg:w-auto min-h-[42px] px-4 py-2.5 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                  featuredOnly
                    ? 'bg-[#4656C8] text-[#FFFFFF] border-[#4656C8]'
                    : 'bg-transparent text-[#202020] border-[#202020]/20 hover:border-[#202020]'
                }`}
              >
                {featuredOnly ? copy.work.featuredOnly : copy.work.allProjects}
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between lg:justify-end gap-x-3 gap-y-2 lg:ml-auto shrink-0">
              <span
                aria-live="polite"
                className="text-xs text-[#5E5E5E] tabular-nums whitespace-nowrap"
              >
                {filteredProjects.length} {copy.work.showingCount}
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 min-h-[36px] px-2 text-xs font-medium text-[#4656C8] hover:text-[#202020] transition-colors whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{copy.work.resetShort}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Project Grid / Index or Empty State */}
      <section className="py-12 md:py-16">
        <div className="max-w-[1360px] mx-auto px-6 md:px-12">
          {filteredProjects.length === 0 ? (
            <div className="bg-[#FFFFFF] border border-[#202020]/15 p-12 text-center max-w-xl mx-auto space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[#202020]">
                {copy.work.emptyTitle}
              </h2>
              <p className="text-sm text-[#202020]/70 leading-relaxed">
                {copy.work.emptyBody}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#202020] text-[#FFFFFF] hover:bg-[#4656C8] transition-colors"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>{copy.work.resetFilters}</span>
                </button>
              </div>
            </div>
          ) : viewMode === 'grid' ? (
            (() => {
              const firstProject = filteredProjects[0];
              const showLeadSpotlight =
                sortOrder === 'featured' &&
                filteredProjects.length > 1 &&
                Boolean(firstProject?.featured) &&
                resolveProjectCover(firstProject, language).orientation === 'wide';
              const leadItem = showLeadSpotlight ? firstProject : null;
              const gridItems = showLeadSpotlight ? filteredProjects.slice(1) : filteredProjects;

              return (
                <div className="space-y-8 md:space-y-10">
                  {leadItem && (
                    <article className="group bg-[#FFFFFF] border border-[#202020]/15 border-t-2 border-t-[#4656C8] hover:border-[#202020]/40 hover:border-t-[#4656C8] transition-colors">
                      <Link
                        to={`/work/${leadItem.slug}`}
                        className="grid grid-cols-1 lg:grid-cols-12 items-stretch focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4656C8]"
                      >
                        <div className="lg:col-span-7">
                          <ProjectThumbnail
                            project={leadItem}
                            priority
                            hideCaptionOverlay
                            sizes="(max-width: 1023px) 100vw, 58vw"
                          />
                        </div>

                        <div className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-between gap-6">
                          <div className="space-y-3">
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#5E5E5E]">
                              <span className="tabular-nums font-semibold text-[#202020]">
                                {leadItem.yearLabel}
                              </span>
                              <span>
                                <span aria-hidden="true" className="mr-2">·</span>
                                {getCategoryLabel(leadItem.category)}
                              </span>
                              <span className="font-medium text-[#4656C8]">
                                <span aria-hidden="true" className="mr-2 text-[#5E5E5E]">·</span>
                                {copy.work.leadFeatured}
                              </span>
                              {leadItem.status === 'in-progress' && (
                                <span className="font-semibold text-[#4656C8]">
                                  <span aria-hidden="true" className="mr-2 text-[#5E5E5E]">·</span>
                                  {leadItem.statusLabel ?? copy.detail.inProgressDefaultLabel}
                                </span>
                              )}
                            </div>

                            <h2 className="font-display text-2xl md:text-3xl font-bold tracking-[-0.015em] text-[#202020] group-hover:text-[#4656C8] transition-colors">
                              {leadItem.title}
                            </h2>

                            <p className="text-xs font-medium text-[#202020]/85">{leadItem.role}</p>

                            <p className="text-sm md:text-base leading-relaxed text-[#202020]/75">
                              {leadItem.shortDescription}
                            </p>
                          </div>

                          <div className="pt-4 border-t border-[#202020]/10 flex items-center justify-between gap-3 text-xs font-medium text-[#202020]">
                            <span className="min-w-0 truncate text-[#5E5E5E]">
                              {leadItem.organization ?? leadItem.sourceClassification}
                            </span>
                            <span className="inline-flex items-center gap-1.5 text-[#202020] group-hover:text-[#4656C8] transition-colors shrink-0">
                              <span>{copy.work.inspectProject}</span>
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

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    {gridItems.map((project, index) => (
                      <ProjectCard
                        key={project.id}
                        project={project}
                        priority={!leadItem && index < 3}
                      />
                    ))}
                  </div>
                </div>
              );
            })()
          ) : (
            <div className="bg-[#FFFFFF] border border-[#202020]/12 divide-y divide-[#202020]/10">
              {filteredProjects.map((project) => (
                <Link
                  key={project.id}
                  to={`/work/${project.slug}`}
                  className="group px-6 py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline hover:bg-[#F2EFE8]/45 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4656C8]"
                >
                  <div className="md:col-span-2 flex flex-wrap items-center gap-x-2 text-xs tabular-nums">
                    <span className="font-semibold text-[#202020]">{project.yearLabel}</span>
                    {project.featured && (
                      <span className="font-medium text-[#4656C8]">
                        <span aria-hidden="true" className="mr-2 text-[#5E5E5E]">·</span>
                        {copy.work.featuredBadge}
                      </span>
                    )}
                  </div>

                  <div className="md:col-span-4 space-y-1">
                    <h3 className="font-display text-base md:text-lg font-semibold text-[#202020] group-hover:text-[#4656C8] transition-colors">
                      {project.title}
                    </h3>
                    {project.status === 'in-progress' && (
                      <p className="text-xs font-semibold text-[#4656C8]">
                        {project.statusLabel ?? copy.detail.inProgressDefaultLabel}
                      </p>
                    )}
                  </div>

                  <div className="md:col-span-3 text-xs text-[#5E5E5E]">
                    {getCategoryLabel(project.category)}
                  </div>

                  <div className="md:col-span-2 text-xs font-medium text-[#202020]/80">
                    {project.role}
                  </div>

                  <div className="md:col-span-1 flex items-center md:justify-end">
                    <ArrowUpRight
                      className="w-4 h-4 text-[#5E5E5E] group-hover:text-[#4656C8] transition-colors"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
