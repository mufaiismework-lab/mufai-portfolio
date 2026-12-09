import type { LanguageCode, Project } from '../types/portfolio.ts';
import {
  LOCAL_PROJECT_ASSETS,
  resolveProjectCover,
  YOUTUBE_MQ_ONLY_IDS,
} from './projectAssets.ts';

export const PRODUCTION_ORIGIN = 'https://mufaiisme-works.netlify.app';
export const DEFAULT_SOCIAL_IMAGE = `${PRODUCTION_ORIGIN}/og-image.jpg`;
export const DEFAULT_SOCIAL_WIDTH = 1200;
export const DEFAULT_SOCIAL_HEIGHT = 630;
export const DEFAULT_SOCIAL_ALT =
  'MUFAI — Independent Multidisciplinary Creative: Creative Strategist, Filmmaker, Visual Storyteller, and Creative Producer';

const LOCAL_OG_DIMENSIONS: Record<string, { w: number; h: number }> = {
  'negeri-nua-nea': { w: 1200, h: 675 },
  'regenerasi-balian': { w: 1200, h: 675 },
  'pekaba-warisan-atok': { w: 1200, h: 675 },
  'mengembalikan-kehidupan-tnghs': { w: 1200, h: 675 },
  'meniti-jalan-melestarikan-hutan-kerinci-seblat': { w: 1200, h: 675 },
  'custodians-of-the-sea': { w: 1200, h: 675 },
  'ikan-lestari-nelayan-berseri': { w: 1200, h: 675 },
  'plastic-smart-city': { w: 1200, h: 675 },
  'podcast-tamiang-talks': { w: 1200, h: 675 },
  'talkshow-empower-me': { w: 1200, h: 675 },
  intimidasi: { w: 1200, h: 675 },
  'suara-perempuan': { w: 1200, h: 675 },
  'today-for-our-tomorrow-the-rain': { w: 1200, h: 675 },
  'sampoerna-kayoe': { w: 1200, h: 675 },
  'sarana-multi-infrastruktur': { w: 1200, h: 675 },
  'wear-arume-digital-marketing-deck': { w: 1024, h: 576 },
  'lior-digital-marketing-deck': { w: 1024, h: 576 },
  'self-healing-transformation-deck': { w: 1024, h: 576 },
  'liputan-tvone': { w: 1200, h: 675 },
  'pembimbing-intern-saint-technologies': { w: 1200, h: 675 },
  'pelatihan-bintang-sekorong': { w: 1200, h: 675 },
  'pelatihan-ukm-titik': { w: 1200, h: 848 },
  'pelatihan-perempuan-aman': { w: 1200, h: 848 },
  'pelatihan-by-bumoe': { w: 1200, h: 674 },
  'pelatihan-coffee-care': { w: 1200, h: 675 },
  'juri-fotografi-fls2n': { w: 1200, h: 1165 },
  'merakinoia-kanjuruhan': { w: 1200, h: 675 },
  'merakinoia-grind-society-fest': { w: 1000, h: 1000 },
  'merakinoia-rentak-melayu': { w: 1000, h: 1000 },
};

export interface SocialImageMeta {
  url: string;
  alt: string;
  width: number;
  height: number;
}

export function resolveProjectSocialImage(
  project: Project,
  language: LanguageCode = 'en'
): SocialImageMeta {
  const cover = resolveProjectCover(project, language);
  const localAsset = LOCAL_PROJECT_ASSETS[project.slug];

  if (localAsset?.coverUrl) {
    const dims = LOCAL_OG_DIMENSIONS[project.slug];
    return {
      url: `${PRODUCTION_ORIGIN}/og/projects/${project.slug}.jpg`,
      alt: cover.alt,
      width: dims?.w ?? DEFAULT_SOCIAL_WIDTH,
      height: dims?.h ?? DEFAULT_SOCIAL_HEIGHT,
    };
  }

  const primaryMedia = project.mediaLinks[0];
  if (primaryMedia?.type === 'youtube-video' && primaryMedia.youtubeId) {
    const isMqOnly = YOUTUBE_MQ_ONLY_IDS.has(primaryMedia.youtubeId);
    if (isMqOnly) {
      return {
        url: `https://i.ytimg.com/vi/${primaryMedia.youtubeId}/hqdefault.jpg`,
        alt: cover.alt,
        width: 480,
        height: 360,
      };
    }
    return {
      url: `https://i.ytimg.com/vi/${primaryMedia.youtubeId}/maxresdefault.jpg`,
      alt: cover.alt,
      width: 1280,
      height: 720,
    };
  }

  return {
    url: DEFAULT_SOCIAL_IMAGE,
    alt: DEFAULT_SOCIAL_ALT,
    width: DEFAULT_SOCIAL_WIDTH,
    height: DEFAULT_SOCIAL_HEIGHT,
  };
}

export interface StaticRouteSeo {
  path: string;
  title: string;
  description: string;
}

export const STATIC_PAGE_SEO: StaticRouteSeo[] = [
  {
    path: '/work',
    title: 'Work Archive — MUFAI | Film, Documentary & Creative Strategy',
    description:
      'Complete archive of 66 documented projects by MUFAI (Muhammad Fadilah Ikhwan) across documentary film, journalism, social impact, commercial production, and digital strategy.',
  },
  {
    path: '/about',
    title: 'About MUFAI — Muhammad Fadilah Ikhwan | Creative Strategist & Filmmaker',
    description:
      'Learn about Muhammad Fadilah Ikhwan (MUFAI): 8+ years across filmmaking, documentary production, visual storytelling, creative strategy, and digital communication.',
  },
  {
    path: '/expertise',
    title: 'Expertise — MUFAI | Creative Strategy, Film & Digital Communication',
    description:
      'Six multidisciplinary expertise areas by MUFAI: Creative Strategy & Brand Development, Film & Documentary Production, Visual Storytelling, Creative Production, Digital Communication, and Education & Community.',
  },
  {
    path: '/experience',
    title: 'Experience & Recognition — MUFAI | Professional Timeline',
    description:
      'Complete professional timeline of Muhammad Fadilah Ikhwan (MUFAI), including full-time, freelance, contract, internship roles, Komunitas Film Merakinoia leadership, workshops, and awards.',
  },
  {
    path: '/contact',
    title: 'Contact — MUFAI | Collaborations, Creative Strategy & Filmmaking',
    description:
      'Contact Muhammad Fadilah Ikhwan (MUFAI) in Jakarta, Indonesia for creative strategy, documentary filmmaking, visual storytelling, and multidisciplinary collaborations.',
  },
];
