import type { LanguageCode, Project } from '../types/portfolio';

export type AssetOrientation = 'wide' | 'square' | 'landscape-doc' | 'portrait';

export interface ProjectVisualOverride {
  /** Path to verified locally hosted WebP image inside /public/assets/projects/ or /public/images/projects/ */
  coverUrl?: string;
  /** Responsive srcset string matching exact generated WebP widths */
  srcSet?: string;
  /** Preferred container orientation matching the actual asset dimensions */
  orientation?: AssetOrientation;
  /** Descriptive English alt text for the verified frame or photograph */
  alt?: string;
  /** Descriptive Indonesian alt text for the verified frame or photograph */
  altId?: string;
  /** Optional additional verified photographs for the detail gallery */
  gallery?: Array<{
    url: string;
    srcSet?: string;
    externalLink?: string;
    caption?: string;
    captionId?: string;
    alt?: string;
    altId?: string;
  }>;
}

function wideSrcSet(basePath: string, fullWidth = 1600): string {
  const stem = basePath.replace(/\.webp$/, '');
  return `${stem}-800w.webp 800w, ${basePath} ${fullWidth}w`;
}

function squareSrcSet(basePath: string, fullWidth = 1200): string {
  const stem = basePath.replace(/\.webp$/, '');
  return `${stem}-640w.webp 640w, ${basePath} ${fullWidth}w`;
}

/**
 * Verified local WebP image registry keyed by project slug.
 * All assets preserve original aspect ratios and include responsive srcset variants.
 */
export const LOCAL_PROJECT_ASSETS: Record<string, ProjectVisualOverride> = {
  // Film & Documentary
  'negeri-nua-nea': {
    coverUrl: '/assets/projects/negeri-nua-nea.webp',
    srcSet: wideSrcSet('/assets/projects/negeri-nua-nea.webp', 1600),
    orientation: 'wide',
    alt: 'Film frame from Negeri Nua Nea documentary edited by MUFAI',
    altId: 'Cuplikan film dokumenter Negeri Nua Nea yang disunting oleh MUFAI',
  },
  'regenerasi-balian': {
    coverUrl: '/images/projects/regenerasi-balian.webp',
    srcSet: wideSrcSet('/images/projects/regenerasi-balian.webp', 1600),
    orientation: 'wide',
    alt: 'Title frame for Regenerasi Balian documentary film — Balian Lintas Generasi',
    altId: 'Bingkai judul film dokumenter Regenerasi Balian — Balian Lintas Generasi',
  },
  'pekaba-warisan-atok': {
    coverUrl: '/images/projects/pekaba-warisan-atok-poster.webp',
    srcSet: wideSrcSet('/images/projects/pekaba-warisan-atok-poster.webp', 1600),
    orientation: 'wide',
    alt: 'Official theatrical film poster for Pekaba Warisan Atok directed by Muhammad Fadilah Ikhwan',
    altId: 'Poster resmi film Pekaba Warisan Atok yang disutradarai oleh Muhammad Fadilah Ikhwan',
  },

  // Documentary Content
  'mengembalikan-kehidupan-tnghs': {
    coverUrl: '/assets/projects/mengembalikan-kehidupan-tnghs.webp',
    srcSet: wideSrcSet('/assets/projects/mengembalikan-kehidupan-tnghs.webp', 1600),
    orientation: 'wide',
    alt: 'Misty tropical forest ridge frame from Mengembalikan Kehidupan TNGHS',
    altId: 'Cuplikan lanskap hutan tropis berkabut dari Mengembalikan Kehidupan TNGHS',
  },
  'meniti-jalan-melestarikan-hutan-kerinci-seblat': {
    coverUrl: '/assets/projects/meniti-jalan-kerinci-seblat.webp',
    srcSet: wideSrcSet('/assets/projects/meniti-jalan-kerinci-seblat.webp', 1600),
    orientation: 'wide',
    alt: 'Forest patrol documentary frame from Meniti Jalan Melestarikan Hutan Kerinci Seblat',
    altId: 'Cuplikan dokumentasi patroli hutan dari Meniti Jalan Melestarikan Hutan Kerinci Seblat',
  },
  'custodians-of-the-sea': {
    coverUrl: '/assets/projects/custodians-of-the-sea.webp',
    srcSet: wideSrcSet('/assets/projects/custodians-of-the-sea.webp', 1600),
    orientation: 'wide',
    alt: 'Aerial coastal community frame from Custodians of the Sea',
    altId: 'Cuplikan udara komunitas pesisir dari Custodians of the Sea',
  },
  'ikan-lestari-nelayan-berseri': {
    coverUrl: '/images/projects/ikan-lestari-nelayan-berseri.webp',
    srcSet: wideSrcSet('/images/projects/ikan-lestari-nelayan-berseri.webp', 1600),
    orientation: 'wide',
    alt: 'Coastal fishing boat title frame from Ikan Lestari Nelayan Berseri in Sangihe, North Sulawesi',
    altId: 'Bingkai judul perahu nelayan pesisir dari Ikan Lestari Nelayan Berseri di Sangihe, Sulawesi Utara',
  },

  // Journalism & Editorial
  'plastic-smart-city': {
    coverUrl: '/assets/projects/plastic-smart-city.webp',
    srcSet: wideSrcSet('/assets/projects/plastic-smart-city.webp', 1600),
    orientation: 'wide',
    alt: 'Riverbank plastic pollution documentation frame from Plastic Smart City',
    altId: 'Cuplikan dokumentasi pencemaran plastik tepi sungai dari Plastic Smart City',
  },
  'podcast-tamiang-talks': {
    coverUrl: '/images/projects/podcast-tamiang-talks.webp',
    srcSet: wideSrcSet('/images/projects/podcast-tamiang-talks.webp', 1600),
    orientation: 'wide',
    alt: 'Title graphic for Podcast Tamiang Talks — Suaranya Generasi Digital',
    altId: 'Grafis judul Podcast Tamiang Talks — Suaranya Generasi Digital',
  },
  'talkshow-empower-me': {
    coverUrl: '/images/projects/talkshow-empower-me.webp',
    srcSet: wideSrcSet('/images/projects/talkshow-empower-me.webp', 1600),
    orientation: 'wide',
    alt: 'Key visual banner for Talkshow Empower Me: Perempuan Beraksi dan Berdampak',
    altId: 'Visual utama Talkshow Empower Me: Perempuan Beraksi dan Berdampak',
  },

  // Social Impact & Advocacy
  'intimidasi': {
    coverUrl: '/images/projects/intimidasi.webp',
    srcSet: wideSrcSet('/images/projects/intimidasi.webp', 1600),
    orientation: 'wide',
    alt: 'Official title card for Intimidasi campaign film produced by PEREMPUAN AMAN and Indonesia Nature Film Society',
    altId: 'Kartu judul resmi film kampanye Intimidasi produksi PEREMPUAN AMAN dan Indonesia Nature Film Society',
  },
  'suara-perempuan': {
    coverUrl: '/images/projects/suara-perempuan.webp',
    srcSet: wideSrcSet('/images/projects/suara-perempuan.webp', 1600),
    orientation: 'wide',
    alt: 'Official title card for Suara Perempuan campaign film produced by PEREMPUAN AMAN and Indonesia Nature Film Society',
    altId: 'Kartu judul resmi film kampanye Suara Perempuan produksi PEREMPUAN AMAN dan Indonesia Nature Film Society',
  },
  'today-for-our-tomorrow-the-rain': {
    coverUrl: '/assets/projects/today-for-our-tomorrow.webp',
    srcSet: wideSrcSet('/assets/projects/today-for-our-tomorrow.webp', 1600),
    orientation: 'wide',
    alt: 'Campaign title still for Today for Our Tomorrow (The Rain) edited by MUFAI',
    altId: 'Bingkai judul kampanye Today for Our Tomorrow (The Rain) yang disunting oleh MUFAI',
  },

  // Brand & Digital Communication
  'sampoerna-kayoe': {
    coverUrl: '/assets/projects/sampoerna-kayoe.webp',
    srcSet: wideSrcSet('/assets/projects/sampoerna-kayoe.webp', 1600),
    orientation: 'wide',
    alt: 'Tropical woodland frame from SAMPOERNA KAYOE brand documentary',
    altId: 'Cuplikan hutan tropis dari film dokumenter merek SAMPOERNA KAYOE',
  },
  'sarana-multi-infrastruktur': {
    coverUrl: '/assets/projects/sarana-multi-infrastruktur.webp',
    srcSet: wideSrcSet('/assets/projects/sarana-multi-infrastruktur.webp', 1600),
    orientation: 'wide',
    alt: 'Aerial rural landscape frame from Sarana Multi Infrastruktur video',
    altId: 'Cuplikan udara lanskap pedesaan dari video Sarana Multi Infrastruktur',
  },
  'wear-arume-digital-marketing-deck': {
    coverUrl: '/assets/projects/wear-arume-deck.webp',
    srcSet: wideSrcSet('/assets/projects/wear-arume-deck.webp', 1024),
    orientation: 'wide',
    alt: 'Cover slide of WEAR ARUME Business Recovery and Growth Strategy deck by Mufaiisme',
    altId: 'Salindia sampul dek Strategi Pemulihan dan Pertumbuhan Bisnis WEAR ARUME oleh Mufaiisme',
  },
  'lior-digital-marketing-deck': {
    coverUrl: '/assets/projects/lior-deck.webp',
    srcSet: wideSrcSet('/assets/projects/lior-deck.webp', 1024),
    orientation: 'wide',
    alt: 'Cover slide of LIOR Strategic Marketing Canvas executive blueprint deck',
    altId: 'Salindia sampul dek cetak biru eksekutif LIOR Strategic Marketing Canvas',
  },
  'self-healing-transformation-deck': {
    coverUrl: '/assets/projects/self-healing-transformation-deck.webp',
    srcSet: wideSrcSet('/assets/projects/self-healing-transformation-deck.webp', 1024),
    orientation: 'wide',
    alt: 'Cover slide of Self Healing Transformation digital marketing final project deck by Muhammad Fadilah Ikhwan',
    altId: 'Salindia sampul dek tugas akhir pemasaran digital Self Healing Transformation oleh Muhammad Fadilah Ikhwan',
  },

  // Event & Activity Documentation
  'liputan-tvone': {
    coverUrl: '/images/projects/liputan-tvone.webp',
    srcSet: wideSrcSet('/images/projects/liputan-tvone.webp', 1600),
    orientation: 'wide',
    alt: 'Field broadcast documentation photograph beside tvOne news and sports vehicle',
    altId: 'Foto dokumentasi liputan lapangan di samping kendaraan berita dan olahraga tvOne',
  },
  'pembimbing-intern-saint-technologies': {
    coverUrl: '/images/projects/pembimbing-intern-saint-technologies.webp',
    srcSet: wideSrcSet('/images/projects/pembimbing-intern-saint-technologies.webp', 1600),
    orientation: 'wide',
    alt: 'Internship mentoring documentation collage from PT Saint Technologies Indonesia',
    altId: 'Kolase dokumentasi pembimbingan magang di PT Saint Technologies Indonesia',
  },
  'pelatihan-bintang-sekorong': {
    coverUrl: '/images/projects/pelatihan-bintang-sekorong.webp',
    srcSet: wideSrcSet('/images/projects/pelatihan-bintang-sekorong.webp', 1600),
    orientation: 'wide',
    alt: 'Group photograph from Akademi Kreator Muda Tradisi Lisan video production workshop at Pelatihan Bintang Sekorong',
    altId: 'Foto bersama peserta lokakarya produksi video Akademi Kreator Muda Tradisi Lisan pada Pelatihan Bintang Sekorong',
  },
  'pelatihan-ukm-titik': {
    coverUrl: '/assets/projects/pelatihan-ukm-titik.webp',
    srcSet: wideSrcSet('/assets/projects/pelatihan-ukm-titik.webp', 1280),
    orientation: 'landscape-doc',
    alt: 'Speaker certificate for Workshop Jobdesk, Sinopsis, dan Tata Kamera at UKMS Titik, Universitas Jember',
    altId: 'Sertifikat pemateri Workshop Jobdesk, Sinopsis, dan Tata Kamera di UKMS Titik, Universitas Jember',
  },
  'pelatihan-perempuan-aman': {
    coverUrl: '/assets/projects/pelatihan-perempuan-aman.webp',
    srcSet: wideSrcSet('/assets/projects/pelatihan-perempuan-aman.webp', 1280),
    orientation: 'landscape-doc',
    alt: 'Mentor certificate for Pelatihan Media Digital Perempuan Adat by PEREMPUAN AMAN',
    altId: 'Sertifikat mentor Pelatihan Media Digital Perempuan Adat oleh PEREMPUAN AMAN',
  },
  'pelatihan-by-bumoe': {
    coverUrl: '/assets/projects/pelatihan-by-bumoe.webp',
    srcSet: wideSrcSet('/assets/projects/pelatihan-by-bumoe.webp', 1600),
    orientation: 'wide',
    alt: 'Group photograph of participants at Aneska Coffee video shooting and editing workshop',
    altId: 'Foto bersama peserta lokakarya pengambilan gambar dan penyuntingan video di Aneska Coffee',
  },
  'pelatihan-coffee-care': {
    coverUrl: '/images/projects/pelatihan-coffee-care.webp',
    srcSet: wideSrcSet('/images/projects/pelatihan-coffee-care.webp', 1600),
    orientation: 'wide',
    alt: 'Group photograph of participants outside Coffee Care Kopikeraja during Mastering Cinematic Aesthetics workshop',
    altId: 'Foto bersama peserta di luar Coffee Care Kopikeraja dalam lokakarya Mastering Cinematic Aesthetics',
  },
  'juri-fotografi-fls2n': {
    coverUrl: '/assets/projects/juri-fotografi-fls2n.webp',
    srcSet: squareSrcSet('/assets/projects/juri-fotografi-fls2n.webp', 1200),
    orientation: 'square',
    alt: 'Judging documentation sheet and scoring folders for FLS2N Aceh Tamiang Photography competition',
    altId: 'Lembar dokumentasi dan berkas penilaian penjurian lomba Fotografi FLS2N Aceh Tamiang',
  },

  // Community & Creative Projects
  'merakinoia-kanjuruhan': {
    coverUrl: '/assets/projects/merakinoia-kanjuruhan.webp',
    srcSet: wideSrcSet('/assets/projects/merakinoia-kanjuruhan.webp', 1600),
    orientation: 'wide',
    alt: 'Documentary frame from Setahun Tragedi Kanjuruhan solidarity discussion by Komunitas Film Merakinoia',
    altId: 'Cuplikan dokumentasi diskusi solidaritas Setahun Tragedi Kanjuruhan oleh Komunitas Film Merakinoia',
  },
  'merakinoia-grind-society-fest': {
    coverUrl: '/assets/projects/merakinoia-grind-society-fest-1.webp',
    srcSet: squareSrcSet('/assets/projects/merakinoia-grind-society-fest-1.webp', 1200),
    orientation: 'square',
    alt: 'Documentation Frame 01 from Komunitas Film Merakinoia participation at Grind Society Fest',
    altId: 'Bingkai Dokumentasi 01 partisipasi Komunitas Film Merakinoia di Grind Society Fest',
    gallery: [
      {
        url: '/assets/projects/merakinoia-grind-society-fest-1.webp',
        srcSet: squareSrcSet('/assets/projects/merakinoia-grind-society-fest-1.webp', 1200),
        externalLink: 'https://drive.google.com/file/d/1dFJBL-BcPrnhbhyBpBE4jgDjTlFXu5Tu/view?usp=sharing',
        caption: 'Documentation Frame 01 (Google Drive)',
        captionId: 'Bingkai Dokumentasi 01 (Google Drive)',
        alt: 'Merakinoia — Grind Society Fest — Documentation Frame 1',
        altId: 'Merakinoia — Grind Society Fest — Bingkai Dokumentasi 1',
      },
      {
        url: '/assets/projects/merakinoia-grind-society-fest-2.webp',
        srcSet: squareSrcSet('/assets/projects/merakinoia-grind-society-fest-2.webp', 1200),
        externalLink: 'https://drive.google.com/file/d/1VL8mDhcHYdlrGr-UeJBm-X5gfnQoj3kY/view?usp=sharing',
        caption: 'Documentation Frame 02 (Google Drive)',
        captionId: 'Bingkai Dokumentasi 02 (Google Drive)',
        alt: 'Merakinoia — Grind Society Fest — Documentation Frame 2',
        altId: 'Merakinoia — Grind Society Fest — Bingkai Dokumentasi 2',
      },
      {
        url: '/assets/projects/merakinoia-grind-society-fest-3.webp',
        srcSet: squareSrcSet('/assets/projects/merakinoia-grind-society-fest-3.webp', 1200),
        externalLink: 'https://drive.google.com/file/d/1xoHy42E1z0nc-cqdDGTVGf2haqEnw2c6/view?usp=sharing',
        caption: 'Documentation Frame 03 (Google Drive)',
        captionId: 'Bingkai Dokumentasi 03 (Google Drive)',
        alt: 'Merakinoia — Grind Society Fest — Documentation Frame 3',
        altId: 'Merakinoia — Grind Society Fest — Bingkai Dokumentasi 3',
      },
    ],
  },
  'merakinoia-rentak-melayu': {
    coverUrl: '/assets/projects/merakinoia-rentak-melayu-1.webp',
    srcSet: squareSrcSet('/assets/projects/merakinoia-rentak-melayu-1.webp', 1200),
    orientation: 'square',
    alt: 'Documentation Frame 01 from Komunitas Film Merakinoia Rentak Melayu screening initiative',
    altId: 'Bingkai Dokumentasi 01 inisiatif pemutaran Rentak Melayu oleh Komunitas Film Merakinoia',
    gallery: [
      {
        url: '/assets/projects/merakinoia-rentak-melayu-1.webp',
        srcSet: squareSrcSet('/assets/projects/merakinoia-rentak-melayu-1.webp', 1200),
        externalLink: 'https://drive.google.com/file/d/1plc_SIYJayrCDVW87SNZSQA7IdZwV9E1/view?usp=sharing',
        caption: 'Documentation Frame 01 (Google Drive)',
        captionId: 'Bingkai Dokumentasi 01 (Google Drive)',
        alt: 'Merakinoia — Rentak Melayu — Documentation Frame 1',
        altId: 'Merakinoia — Rentak Melayu — Bingkai Dokumentasi 1',
      },
      {
        url: '/assets/projects/merakinoia-rentak-melayu-2.webp',
        srcSet: squareSrcSet('/assets/projects/merakinoia-rentak-melayu-2.webp', 1080),
        externalLink: 'https://drive.google.com/file/d/16iXFnHRj8PCC5QBaQhvhsJgJWRGj5nrJ/view?usp=sharing',
        caption: 'Documentation Frame 02 (Google Drive Video Frame)',
        captionId: 'Bingkai Dokumentasi 02 (Cuplikan Video Google Drive)',
        alt: 'Merakinoia — Rentak Melayu — Documentation Frame 2',
        altId: 'Merakinoia — Rentak Melayu — Bingkai Dokumentasi 2',
      },
    ],
  },
};

export interface ResolvedCoverAsset {
  primaryUrl?: string;
  srcSet?: string;
  fallbackUrl?: string;
  orientation: AssetOrientation;
  alt: string;
  sourceKind: 'local' | 'youtube' | 'none';
}

export function getPreferredOrientation(project: Project): AssetOrientation {
  const override = LOCAL_PROJECT_ASSETS[project.slug];
  if (override?.orientation) return override.orientation;
  return 'wide';
}

export const YOUTUBE_MQ_ONLY_IDS = new Set([
  'Wa-FQXK5h2g',
  'lzq-7tUk2Lg',
  'Il7T80RH2D8',
  'oQxvcX2M2y4',
  'BV6q_J8b03Y',
  'pSzPpMlX5GI',
  'Cf51wOn5ZzM',
]);

export function resolveProjectCover(
  project: Project,
  language: LanguageCode = 'en'
): ResolvedCoverAsset {
  const override = LOCAL_PROJECT_ASSETS[project.slug];
  const orientation = getPreferredOrientation(project);
  const alt =
    language === 'id'
      ? override?.altId ?? override?.alt ?? `${project.title} — ${project.sourceClassification}`
      : override?.alt ?? `${project.title} — ${project.sourceClassification}`;

  if (override?.coverUrl) {
    return {
      primaryUrl: override.coverUrl,
      srcSet: override.srcSet,
      orientation,
      alt,
      sourceKind: 'local',
    };
  }

  const primaryMedia = project.mediaLinks[0];

  if (primaryMedia?.type === 'youtube-video' && primaryMedia.youtubeId) {
    const useMqOnly = YOUTUBE_MQ_ONLY_IDS.has(primaryMedia.youtubeId);
    return {
      primaryUrl: useMqOnly
        ? `https://i.ytimg.com/vi/${primaryMedia.youtubeId}/mqdefault.jpg`
        : `https://i.ytimg.com/vi/${primaryMedia.youtubeId}/maxresdefault.jpg`,
      fallbackUrl: useMqOnly
        ? undefined
        : `https://i.ytimg.com/vi/${primaryMedia.youtubeId}/mqdefault.jpg`,
      orientation: 'wide',
      alt,
      sourceKind: 'youtube',
    };
  }

  return {
    orientation,
    alt,
    sourceKind: 'none',
  };
}

export interface GalleryAssetItem {
  url: string;
  srcSet?: string;
  externalLink?: string;
  label: string;
  alt: string;
}

export function resolveProjectGallery(
  project: Project,
  language: LanguageCode = 'en'
): GalleryAssetItem[] {
  const override = LOCAL_PROJECT_ASSETS[project.slug];
  if (override?.gallery && override.gallery.length > 0) {
    return override.gallery.map((item, index) => ({
      url: item.url,
      srcSet: item.srcSet,
      externalLink: item.externalLink ?? project.mediaLinks[index]?.url,
      label:
        language === 'id'
          ? item.captionId ?? item.caption ?? `${project.title} — Bingkai ${index + 1}`
          : item.caption ?? `${project.title} — Frame ${index + 1}`,
      alt:
        language === 'id'
          ? item.altId ?? item.alt ?? `${project.title} gambar dokumentasi ${index + 1}`
          : item.alt ?? `${project.title} documentation image ${index + 1}`,
    }));
  }

  return [];
}
