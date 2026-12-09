import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { useLanguage } from '../context/LanguageContext';
import { CORE_COMPETENCIES, EXPERTISE_AREAS, TECHNICAL_SKILLS } from '../data/profile';

export function ExpertisePage() {
  const { language, copy, idBundle } = useLanguage();
  const profileId = language === 'id' ? idBundle?.profileId : undefined;
  const competencies = profileId?.CORE_COMPETENCIES_ID ?? CORE_COMPETENCIES;

  return (
    <>
      <PageMeta
        title={copy.expertise.metaTitle}
        description={copy.expertise.metaDescription}
      />

      <section className="border-b border-[#202020]/12 bg-[#F2EFE8]">
        <div className="max-w-[1360px] mx-auto px-6 md:px-12 pt-12 pb-14 md:pt-20 md:pb-16">
          <div className="max-w-3xl space-y-4">
            <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-[#202020]">
              {copy.expertise.title}
            </h1>
            <p className="text-base md:text-lg leading-relaxed text-[#202020]/75">
              {copy.expertise.subtitle}
            </p>
            <div className="pt-2 border-t border-[#202020]/10">
              <p className="text-xs font-medium text-[#5E5E5E] mb-1.5">
                {copy.expertise.competenciesTitle}
              </p>
              <p className="text-xs md:text-sm leading-relaxed text-[#202020]/80">
                {competencies.join(' · ')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Six Core Practice Areas */}
      <section className="bg-[#FFFFFF] py-16 md:py-24 border-b border-[#202020]/12">
        <div className="max-w-[1360px] mx-auto px-6 md:px-12 divide-y divide-[#202020]/12 border-t border-b border-[#202020]/12">
          {EXPERTISE_AREAS.map((area) => {
            const areaId = profileId?.EXPERTISE_AREAS_ID.find((item) => item.id === area.id);
            const title = areaId?.title ?? area.title;
            const summary = areaId?.summary ?? area.summary;
            const capabilities = areaId?.capabilities ?? area.capabilities;
            const groundedRoles = areaId?.groundedRoles ?? area.groundedRoles;

            return (
              <div
                key={area.id}
                className="py-10 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8"
              >
                <div className="lg:col-span-5 space-y-3">
                  <span className="text-xs font-semibold text-[#4656C8] tabular-nums">
                    {area.index}.
                  </span>
                  <h2 className="font-display text-2xl md:text-3xl font-bold text-[#202020]">
                    {title}
                  </h2>
                  <p className="text-sm md:text-base leading-relaxed text-[#202020]/75">
                    {summary}
                  </p>
                </div>

                <div className="lg:col-span-4 space-y-3">
                  <h3 className="text-xs font-medium text-[#5E5E5E]">
                    {copy.expertise.coreCapabilities}
                  </h3>
                  <ul className="space-y-2 text-sm text-[#202020]/85">
                    {capabilities.map((cap) => (
                      <li key={cap} className="leading-relaxed">
                        {cap}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-3 space-y-3">
                  <h3 className="text-xs font-medium text-[#5E5E5E]">
                    {copy.expertise.groundedIn}
                  </h3>
                  <ul className="space-y-2 text-xs leading-relaxed text-[#202020]/75">
                    {groundedRoles.map((role) => (
                      <li key={role}>{role}</li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Technical Skills Matrix */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1360px] mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="space-y-2">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-[#202020]">
                {copy.expertise.skillsTitle}
              </h2>
              <p className="text-sm text-[#5E5E5E]">
                {copy.expertise.skillsSubtitle}
              </p>
            </div>
            <Link
              to="/work"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#202020] hover:text-[#4656C8] transition-colors"
            >
              <span>{copy.expertise.seeAppliedProjects}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {TECHNICAL_SKILLS.map((group) => {
              const localizedCategory =
                profileId?.TECHNICAL_SKILL_CATEGORIES_ID[group.category] ?? group.category;
              return (
                <div
                  key={group.category}
                  className="bg-[#FFFFFF] border border-[#202020]/12 p-6 md:p-8 space-y-4"
                >
                  <h3 className="font-display text-lg font-semibold text-[#202020]">
                    {localizedCategory}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#202020]/75">
                    {group.items.join(' · ')}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
