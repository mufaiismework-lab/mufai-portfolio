import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { CATEGORY_LABELS, SITE_COPY, type SiteCopy } from '../data/i18n';
import type { LanguageCode, Project, ProjectCategory } from '../types/portfolio';
import type { ProjectTranslation } from '../data/projects.id';

const STORAGE_KEY = 'mufai_language';

function readStoredLanguage(): LanguageCode {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'id' || saved === 'en') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted contexts
  }
  return 'en';
}

type IdBundle = {
  projectsId: typeof import('../data/projects.id').PROJECTS_ID;
  localizeProject: typeof import('../data/projects.id').localizeProject;
  profileId: typeof import('../data/profile.id');
};

interface LanguageContextValue {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  copy: SiteCopy;
  getCategoryLabel: (category: ProjectCategory) => string;
  localizeProject: (project: Project) => Project;
  idBundle: IdBundle | null;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>(readStoredLanguage);
  const [idBundle, setIdBundle] = useState<IdBundle | null>(null);

  const setLanguage = useCallback((lang: LanguageCode) => {
    setLanguageState(lang);
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage write failures
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    if (language !== 'id' || idBundle) return;
    let active = true;
    Promise.all([import('../data/projects.id'), import('../data/profile.id')]).then(
      ([projMod, profMod]) => {
        if (!active) return;
        setIdBundle({
          projectsId: projMod.PROJECTS_ID,
          localizeProject: projMod.localizeProject,
          profileId: profMod,
        });
      }
    );
    return () => {
      active = false;
    };
  }, [language, idBundle]);

  const getCategoryLabel = useCallback(
    (category: ProjectCategory): string => CATEGORY_LABELS[language][category] ?? category,
    [language]
  );

  const localizeProject = useCallback(
    (project: Project): Project => {
      if (language !== 'id' || !idBundle) return project;
      const translations: Record<string, ProjectTranslation> = idBundle.projectsId;
      return idBundle.localizeProject(project, translations);
    },
    [language, idBundle]
  );

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        copy: SITE_COPY[language],
        getCategoryLabel,
        localizeProject,
        idBundle,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
