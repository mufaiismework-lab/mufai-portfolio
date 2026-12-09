import type { MediaLink, Project, ProjectCategory } from '../types/portfolio';

export const ARCHIVE_CATEGORIES: ProjectCategory[] = [
  'Film & Documentary',
  'Documentary Content',
  'Journalism & Editorial',
  'Social Impact & Advocacy',
  'Creative & Commercial Production',
  'Brand & Digital Communication',
  'Event & Activity Documentation',
  'Community & Creative Projects',
];

function ytVideo(url: string, label = 'Watch on YouTube'): MediaLink {
  const match = url.match(/[?&]v=([^&]+)/);
  const startMatch = url.match(/[?&]t=(\d+)s?/);
  return {
    label,
    url,
    type: 'youtube-video',
    youtubeId: match ? match[1] : undefined,
    startSeconds: startMatch ? Number(startMatch[1]) : undefined,
  };
}

function ytPlaylist(url: string, label = 'Open YouTube Playlist'): MediaLink {
  const match = url.match(/[?&]list=([^&]+)/);
  return {
    label,
    url,
    type: 'youtube-playlist',
    youtubePlaylistId: match ? match[1] : undefined,
  };
}

function gDrive(url: string, label = 'Open Source File on Google Drive'): MediaLink {
  const match = url.match(/\/d\/([^/]+)/);
  return {
    label,
    url,
    type: 'google-drive',
    driveFileId: match ? match[1] : undefined,
  };
}

function igLink(url: string, label = 'View Post on Instagram'): MediaLink {
  return {
    label,
    url,
    type: 'instagram',
  };
}

export const PROJECTS: Project[] = [
  // =========================================================================
  // 1. FILM & DOCUMENTARY (Documentary Films + Fiction & Short Films)
  // =========================================================================
  {
    id: 'masa-depan-kaloy',
    slug: 'masa-depan-kaloy',
    title: 'Masa Depan Kaloy',
    year: 2019,
    yearLabel: '2019',
    category: 'Film & Documentary',
    sourceClassification: 'Documentary Film',
    role: 'Director, Writer, Director of Photography, Editor',
    sourceRole: 'Sutradara, Penulis Naskah, DoP, Editor',
    organization: 'Indonesia Nature Film Society (Rekam Nusantara Foundation)',
    featured: true,
    status: 'completed',
    shortDescription:
      'Documentary film directed, written, filmed, and edited as part of Indonesia Nature Film Society’s natural and cultural heritage slate.',
    backgroundContext:
      'Produced during MUFAI’s full-time tenure as Documentary Filmmaker at Indonesia Nature Film Society (Sep 2019 – Nov 2021), a business unit of Rekam Nusantara Foundation focusing on Indonesia’s natural and cultural heritage.',
    creativeApproach:
      'Connects field research into natural and cultural heritage with character-focused documentary storytelling.',
    productionProcess:
      'MUFAI led the full-cycle documentary workflow—from research and scriptwriting through directing, cinematography (DoP), and post-production editing—within Indonesia Nature Film Society’s production slate.',
    finalOutput: 'Completed documentary film published on YouTube.',
    collaborators: ['Indonesia Nature Film Society', 'Rekam Nusantara Foundation'],
    primaryUrl: 'https://www.youtube.com/watch?v=WsFjiEjWJgk',
    mediaLinks: [ytVideo('https://www.youtube.com/watch?v=WsFjiEjWJgk', 'Watch Documentary on YouTube')],
  },
  {
    id: 'ekowisata-citalahab',
    slug: 'ekowisata-citalahab',
    title: 'Ekowisata Citalahab',
    year: 2019,
    yearLabel: '2019',
    category: 'Film & Documentary',
    sourceClassification: 'Documentary Film',
    role: 'Director of Photography, Editor',
    sourceRole: 'DoP, Editor',
    organization: 'Indonesia Nature Film Society (Rekam Nusantara Foundation)',
    featured: false,
    status: 'completed',
    shortDescription:
      'Documentary film exploring ecotourism in Citalahab, filmed and edited during MUFAI’s work with Indonesia Nature Film Society.',
    backgroundContext:
      'Documented as a selected project at Indonesia Nature Film Society (Rekam Nusantara Foundation) focusing on Indonesia’s natural and cultural heritage.',
    finalOutput: 'Documentary film published on YouTube.',
    collaborators: ['Indonesia Nature Film Society'],
    primaryUrl: 'https://www.youtube.com/watch?v=Wa-FQXK5h2g',
    mediaLinks: [ytVideo('https://www.youtube.com/watch?v=Wa-FQXK5h2g', 'Watch Documentary on YouTube')],
  },
  {
    id: 'penjaga-asa-gunung-ciremai',
    slug: 'penjaga-asa-gunung-ciremai',
    title: 'Penjaga Asa Gunung Ciremai',
    year: 2020,
    yearLabel: '2020',
    category: 'Film & Documentary',
    sourceClassification: 'Documentary Film',
    role: 'Director of Photography, Editor',
    sourceRole: 'DoP, Editor',
    organization: 'Indonesia Nature Film Society (Rekam Nusantara Foundation)',
    featured: false,
    status: 'completed',
    shortDescription:
      'Documentary film centered on Mount Ciremai conservation and community stewardship, with cinematography and editing by MUFAI.',
    backgroundContext:
      'Selected project produced at Indonesia Nature Film Society examining local environmental conservation.',
    finalOutput: 'Documentary film published on YouTube.',
    collaborators: ['Indonesia Nature Film Society'],
    primaryUrl: 'https://www.youtube.com/watch?v=JKdUmWwkLc4',
    mediaLinks: [ytVideo('https://www.youtube.com/watch?v=JKdUmWwkLc4', 'Watch Documentary on YouTube')],
  },
  {
    id: 'klanceng-dan-kalipoh',
    slug: 'klanceng-dan-kalipoh',
    title: 'Klanceng dan Kalipoh',
    year: 2020,
    yearLabel: '2020',
    category: 'Film & Documentary',
    sourceClassification: 'Documentary Film',
    role: 'Director of Photography, Editor',
    sourceRole: 'DoP, Editor',
    featured: false,
    status: 'completed',
    shortDescription:
      'Documentary film with MUFAI serving as Director of Photography and Editor.',
    finalOutput: 'Documentary film published on YouTube.',
    primaryUrl: 'https://www.youtube.com/watch?v=42u6QzydnIo',
    mediaLinks: [ytVideo('https://www.youtube.com/watch?v=42u6QzydnIo', 'Watch Documentary on YouTube')],
  },
  {
    id: 'negeri-nua-nea',
    slug: 'negeri-nua-nea',
    title: 'Negeri Nua Nea',
    year: 2020,
    yearLabel: '2020',
    category: 'Film & Documentary',
    sourceClassification: 'Documentary Film',
    role: 'Editor',
    sourceRole: 'Editor',
    featured: false,
    status: 'completed',
    shortDescription:
      'Documentary film edited by MUFAI and archived in the portfolio project collection.',
    finalOutput: 'Documentary film archived on Google Drive.',
    primaryUrl: 'https://drive.google.com/file/d/136ZlRTJfYtwG6U3ToHUmdi6vOlhd99Pn/view?usp=sharing',
    mediaLinks: [
      gDrive(
        'https://drive.google.com/file/d/136ZlRTJfYtwG6U3ToHUmdi6vOlhd99Pn/view?usp=sharing',
        'Open Film File on Google Drive'
      ),
    ],
  },
  {
    id: 'menari-untuk-tubuh-dan-bumi',
    slug: 'menari-untuk-tubuh-dan-bumi',
    title: 'Menari Untuk Tubuh dan Bumi',
    year: 2021,
    yearLabel: '2021',
    category: 'Film & Documentary',
    sourceClassification: 'Documentary Film',
    role: 'Director of Photography, Editor',
    sourceRole: 'DoP, Editor',
    organization: 'Indonesia Nature Film Society (Rekam Nusantara Foundation)',
    featured: false,
    status: 'completed',
    shortDescription:
      'Documentary film exploring movement, human expression, and nature, photographed and edited by MUFAI.',
    backgroundContext:
      'Selected project produced during MUFAI’s documentary filmmaking role at Indonesia Nature Film Society.',
    finalOutput: 'Documentary film published on YouTube.',
    collaborators: ['Indonesia Nature Film Society'],
    primaryUrl: 'https://www.youtube.com/watch?v=yKYETBXLb9A',
    mediaLinks: [ytVideo('https://www.youtube.com/watch?v=yKYETBXLb9A', 'Watch Documentary on YouTube')],
  },
  {
    id: 'pecinta-alam-dan-konservasi',
    slug: 'pecinta-alam-dan-konservasi',
    title: 'Pecinta Alam dan Konservasi',
    year: 2021,
    yearLabel: '2021',
    category: 'Film & Documentary',
    sourceClassification: 'Documentary Film',
    role: 'Director of Photography, Editor',
    sourceRole: 'DoP, Editor',
    featured: false,
    status: 'completed',
    shortDescription:
      'Documentary film highlighting nature enthusiasts and conservation practices, filmed and edited by MUFAI.',
    finalOutput: 'Documentary film published on YouTube.',
    primaryUrl: 'https://www.youtube.com/watch?v=Qc9VmabCgsk',
    mediaLinks: [ytVideo('https://www.youtube.com/watch?v=Qc9VmabCgsk', 'Watch Documentary on YouTube')],
  },
  {
    id: 'menanam-pohon-menanam-kehidupan',
    slug: 'menanam-pohon-menanam-kehidupan',
    title: 'Menanam Pohon Menanam Kehidupan',
    year: 2021,
    yearLabel: '2021',
    category: 'Film & Documentary',
    sourceClassification: 'Documentary Film',
    role: 'Director, Writer, Director of Photography',
    sourceRole: 'Sutradara, Penulis Naskah, DoP',
    organization: 'Indonesia Nature Film Society (Rekam Nusantara Foundation)',
    featured: false,
    status: 'completed',
    shortDescription:
      'Documentary film directed, written, and photographed by MUFAI as part of Indonesia Nature Film Society’s conservation slate.',
    backgroundContext:
      'Developed during MUFAI’s tenure at Indonesia Nature Film Society, combining field research, story development, and cinematography.',
    finalOutput: 'Documentary film published on YouTube.',
    collaborators: ['Indonesia Nature Film Society'],
    primaryUrl: 'https://www.youtube.com/watch?v=cMQmNdTTm2U',
    mediaLinks: [ytVideo('https://www.youtube.com/watch?v=cMQmNdTTm2U', 'Watch Documentary on YouTube')],
  },
  {
    id: 'hutan-hujan-tropis-di-dasar-laut',
    slug: 'hutan-hujan-tropis-di-dasar-laut',
    title: 'Hutan Hujan Tropis di Dasar Laut',
    year: 2021,
    yearLabel: '2021',
    category: 'Film & Documentary',
    sourceClassification: 'Documentary Film',
    role: 'Editor',
    sourceRole: 'Editor',
    featured: false,
    status: 'completed',
    shortDescription:
      'Documentary film focusing on marine ecosystems, edited by MUFAI.',
    finalOutput: 'Documentary film published on YouTube.',
    primaryUrl: 'https://www.youtube.com/watch?v=nBxcwBge1co',
    mediaLinks: [ytVideo('https://www.youtube.com/watch?v=nBxcwBge1co', 'Watch Documentary on YouTube')],
  },
  {
    id: 'melihat-dengan-hati-melestarikan-satwa-dilindungi',
    slug: 'melihat-dengan-hati-melestarikan-satwa-dilindungi',
    title: 'Melihat dengan Hati Melestarikan Satwa Dilindungi',
    year: 2022,
    yearLabel: '2022',
    category: 'Film & Documentary',
    sourceClassification: 'Documentary Film',
    role: 'Director, Writer, Director of Photography, Editor',
    sourceRole: 'Sutradara, Penulis Naskah, DoP, Editor',
    featured: false,
    status: 'completed',
    shortDescription:
      'Wildlife conservation documentary directed, written, photographed, and edited by MUFAI.',
    finalOutput: 'Documentary film published on YouTube.',
    primaryUrl: 'https://www.youtube.com/watch?v=EtOR_M_o_W8',
    mediaLinks: [ytVideo('https://www.youtube.com/watch?v=EtOR_M_o_W8', 'Watch Documentary on YouTube')],
  },
  {
    id: 'longgok-cemas-mengeruk-emas-menimbun-cemas',
    slug: 'longgok-cemas-mengeruk-emas-menimbun-cemas',
    title: 'Longgok (C)emas: Mengeruk Emas Menimbun Cemas',
    year: 2022,
    yearLabel: '2022',
    category: 'Film & Documentary',
    sourceClassification: 'Investigative & Issue-Based Documentary',
    role: 'Director of Photography (Cinematographer)',
    sourceRole: 'DoP',
    featured: true,
    status: 'completed',
    shortDescription:
      'Investigative and issue-based documentary film for which MUFAI served as Director of Photography / Cinematographer.',
    backgroundContext:
      'Featured in MUFAI’s CV under Selected Film & Creative Projects as an investigative and issue-based documentary released in 2022.',
    creativeApproach:
      'Grounds an investigative environmental and social issue narrative in deliberate observational cinematography suited to documentary fieldwork.',
    productionProcess:
      'MUFAI contributed specifically as Director of Photography (DoP), handling camera framing and field visual capture for the documentary production team.',
    finalOutput: 'Investigative documentary film published on YouTube.',
    primaryUrl: 'https://www.youtube.com/watch?v=w1GayXzWDRo',
    mediaLinks: [ytVideo('https://www.youtube.com/watch?v=w1GayXzWDRo', 'Watch Documentary on YouTube')],
  },
  {
    id: 'regenerasi-balian',
    slug: 'regenerasi-balian',
    title: 'Regenerasi Balian',
    year: 2026,
    yearLabel: '2026',
    category: 'Film & Documentary',
    sourceClassification: 'Documentary Film',
    role: 'Director, Writer, Director of Photography, Editor',
    sourceRole: 'Sutradara, Penulis Naskah, DoP, Editor',
    featured: true,
    status: 'in-progress',
    statusLabel: 'In Progress — Editing & Preview',
    shortDescription:
      'Ongoing documentary film currently in editing with a published preview reel on Instagram.',
    backgroundContext:
      'Documented in Daftar Karya (2026) as an ongoing documentary currently in post-production ("Film is being edited & preview").',
    creativeApproach:
      'Explores cultural regeneration through an observational documentary lens shaped from direct story development, field cinematography, and personal editorial authorship.',
    productionProcess:
      'MUFAI works across directing, writing, cinematography (DoP), and editing; principal footage has been filmed and post-production editing is currently underway alongside a shared Instagram preview.',
    finalOutput: 'Work in Progress — Edited preview reel published on Instagram.',
    primaryUrl: 'https://www.instagram.com/p/DgAAF_MTIVg/',
    mediaLinks: [igLink('https://www.instagram.com/p/DgAAF_MTIVg/', 'View Preview on Instagram')],
  },
  // Fiction & Short Films
  {
    id: 'sang-pejuang',
    slug: 'sang-pejuang',
    title: 'Sang Pejuang',
    year: 2017,
    yearLabel: '2017',
    category: 'Film & Documentary',
    sourceClassification: 'Fiction & Short Film',
    role: 'Director, Writer, Cast, Director of Photography, Editor',
    sourceRole: 'Sutradara, Penulis Naskah, Pemeran, DoP, Editor',
    featured: false,
    status: 'completed',
    shortDescription:
      'Early independent short fiction film written, directed, acted in, filmed, and edited by MUFAI.',
    finalOutput: 'Short film published on YouTube.',
    primaryUrl: 'https://www.youtube.com/watch?v=pXgL37fuRno',
    mediaLinks: [ytVideo('https://www.youtube.com/watch?v=pXgL37fuRno', 'Watch Short Film on YouTube')],
  },
  {
    id: 'tanah-harapan',
    slug: 'tanah-harapan',
    title: 'Tanah Harapan',
    year: 2017,
    yearLabel: '2017',
    category: 'Film & Documentary',
    sourceClassification: 'Fiction & Short Film',
    role: 'Director, Writer, Cast, Editor',
    sourceRole: 'Sutradara, Penulis Naskah, Pemeran, Editor',
    featured: false,
    status: 'completed',
    shortDescription:
      'Short fiction film directed, scripted, performed, and edited by MUFAI in 2017.',
    finalOutput: 'Short film published on YouTube.',
    primaryUrl: 'https://www.youtube.com/watch?v=3jUXwAdLam0',
    mediaLinks: [ytVideo('https://www.youtube.com/watch?v=3jUXwAdLam0', 'Watch Short Film on YouTube')],
  },
  {
    id: 'diam-dalam-rasa',
    slug: 'diam-dalam-rasa',
    title: 'Diam dalam Rasa',
    year: 2018,
    yearLabel: '2018',
    category: 'Film & Documentary',
    sourceClassification: 'Fiction & Short Film',
    role: 'Director, Writer, Cast, Editor',
    sourceRole: 'Sutradara, Penulis Naskah, Pemeran, Editor',
    featured: false,
    status: 'completed',
    shortDescription:
      'Short fiction film directed, written, performed, and edited by MUFAI in 2018.',
    finalOutput: 'Short film published on YouTube.',
    primaryUrl: 'https://www.youtube.com/watch?v=kzawJOr1nRM',
    mediaLinks: [ytVideo('https://www.youtube.com/watch?v=kzawJOr1nRM', 'Watch Short Film on YouTube')],
  },
  {
    id: 'cerita-tentang-hal-baik',
    slug: 'cerita-tentang-hal-baik',
    title: 'Cerita Tentang Hal Baik',
    year: 2020,
    yearLabel: '2020',
    category: 'Film & Documentary',
    sourceClassification: 'Fiction & Short Film',
    role: 'Director, Writer, Cast, Director of Photography, Editor',
    sourceRole: 'Sutradara, Penulis Naskah, Pemeran, DoP, Editor',
    featured: false,
    status: 'completed',
    shortDescription:
      'Short fiction film directed, written, acted in, filmed, and edited by MUFAI.',
    finalOutput: 'Short film published on YouTube.',
    primaryUrl: 'https://www.youtube.com/watch?v=lzq-7tUk2Lg',
    mediaLinks: [ytVideo('https://www.youtube.com/watch?v=lzq-7tUk2Lg', 'Watch Short Film on YouTube')],
  },
  {
    id: 'kontemplasi',
    slug: 'kontemplasi',
    title: 'Kontemplasi',
    year: 2021,
    yearLabel: '2021',
    category: 'Film & Documentary',
    sourceClassification: 'Fiction & Short Film',
    role: 'Director, Writer, Director of Photography, Editor',
    sourceRole: 'Sutradara, Penulis Naskah, DoP, Editor',
    featured: false,
    status: 'completed',
    shortDescription:
      'Short narrative film created by MUFAI across directing, scriptwriting, cinematography, and editing.',
    finalOutput: 'Short film published on YouTube.',
    primaryUrl: 'https://www.youtube.com/watch?v=Il7T80RH2D8',
    mediaLinks: [ytVideo('https://www.youtube.com/watch?v=Il7T80RH2D8', 'Watch Short Film on YouTube')],
  },
  {
    id: 'namaku-puan',
    slug: 'namaku-puan',
    title: 'Namaku Puan',
    year: 2021,
    yearLabel: '2021',
    category: 'Film & Documentary',
    sourceClassification: 'Fiction & Short Film',
    role: 'Director, Writer, Director of Photography, Editor',
    sourceRole: 'Sutradara, Penulis Naskah, DoP, Editor',
    featured: false,
    status: 'completed',
    shortDescription:
      'Short fiction film directed, written, photographed, and edited by MUFAI.',
    finalOutput: 'Short film published on YouTube.',
    primaryUrl: 'https://www.youtube.com/watch?v=-183Io_wF6U',
    mediaLinks: [ytVideo('https://www.youtube.com/watch?v=-183Io_wF6U', 'Watch Short Film on YouTube')],
  },
  {
    id: 'melangkah',
    slug: 'melangkah',
    title: 'Melangkah',
    year: 2022,
    yearLabel: '2022',
    category: 'Film & Documentary',
    sourceClassification: 'Fiction & Short Film',
    role: 'Director, Writer, Cast, Director of Photography, Editor',
    sourceRole: 'Sutradara, Penulis Naskah, Pemeran, DoP, Editor',
    featured: false,
    status: 'completed',
    shortDescription:
      'Short fiction film written, directed, performed, photographed, and edited by MUFAI.',
    finalOutput: 'Short film published on YouTube.',
    primaryUrl: 'https://www.youtube.com/watch?v=m_owrJo21vM',
    mediaLinks: [ytVideo('https://www.youtube.com/watch?v=m_owrJo21vM', 'Watch Short Film on YouTube')],
  },
  {
    id: 'pekaba-warisan-atok',
    slug: 'pekaba-warisan-atok',
    title: 'Pekaba Warisan Atok',
    year: 2024,
    yearLabel: '2024',
    category: 'Film & Documentary',
    sourceClassification: 'Fiction & Short Film',
    role: 'Executive Producer, Director, Writer, Director of Photography, Editor',
    sourceRole: 'Produser Eksekutif, Sutradara, Penulis Naskah, DoP, Editor',
    organization: 'Komunitas Film Merakinoia',
    featured: true,
    status: 'completed',
    shortDescription:
      'Short film produced in collaboration with Komunitas Film Merakinoia, with MUFAI serving as Executive Producer, Director, Writer, DoP, and Editor.',
    backgroundContext:
      'Produced as a community short film collaboration with Komunitas Film Merakinoia in Aceh Tamiang during MUFAI’s tenure as Founder & Leader (Sep 2022 – Sep 2024), and listed under Selected Film & Creative Projects in the CV.',
    creativeApproach:
      'Combines narrative scripting and visual direction within a collaborative community production model rooted in Merakinoia’s shared audiovisual learning ecosystem.',
    productionProcess:
      'MUFAI held multi-role creative and production leadership across Executive Producing, Directing, Scriptwriting, Cinematography (DoP), and Post-Production Editing alongside Komunitas Film Merakinoia.',
    collaborators: ['Komunitas Film Merakinoia'],
    finalOutput: 'Completed short film archived on Google Drive.',
    primaryUrl: 'https://drive.google.com/file/d/1ybhBh5uCQ8Mxa5XgJfpYPyKQDZx_WsAo/view?usp=sharing',
    mediaLinks: [
      gDrive(
        'https://drive.google.com/file/d/1ybhBh5uCQ8Mxa5XgJfpYPyKQDZx_WsAo/view?usp=sharing',
        'Open Short Film on Google Drive'
      ),
    ],
  },

  // =========================================================================
  // 2. DOCUMENTARY CONTENT
  // =========================================================================
  {
    id: 'semangat-dalam-keterbatasan',
    slug: 'semangat-dalam-keterbatasan',
    title: 'Semangat dalam Keterbatasan',
    year: 2018,
    yearLabel: '2018',
    category: 'Documentary Content',
    sourceClassification: 'Documentary Content',
    role: 'Director, Writer, Director of Photography, Editor',
    sourceRole: 'Sutradara, Penulis Naskah, DoP, Editor',
    featured: false,
    status: 'completed',
    shortDescription:
      'Human-interest documentary profile directed, written, photographed, and edited by MUFAI.',
    finalOutput: 'Documentary content published on YouTube.',
    primaryUrl: 'https://www.youtube.com/watch?v=a7eyQ9vz9Aw',
    mediaLinks: [ytVideo('https://www.youtube.com/watch?v=a7eyQ9vz9Aw', 'Watch on YouTube')],
  },
  {
    id: 'capaian-perempuan-aman',
    slug: 'capaian-perempuan-aman',
    title: 'Capaian PEREMPUAN AMAN',
    year: 2021,
    yearLabel: '2021',
    category: 'Documentary Content',
    sourceClassification: 'Documentary Content',
    role: 'Videographer, Editor',
    sourceRole: 'Videographer, Editor',
    organization: 'PEREMPUAN AMAN',
    featured: false,
    status: 'completed',
    shortDescription:
      'Documentary overview capturing milestones and initiatives of PEREMPUAN AMAN, filmed and edited by MUFAI.',
    backgroundContext:
      'Created in partnership with PEREMPUAN AMAN to document community activities and issues affecting Indigenous Women of Nusantara.',
    collaborators: ['PEREMPUAN AMAN'],
    finalOutput: 'Documentary content published on YouTube.',
    primaryUrl: 'https://www.youtube.com/watch?v=oQxvcX2M2y4',
    mediaLinks: [ytVideo('https://www.youtube.com/watch?v=oQxvcX2M2y4', 'Watch on YouTube')],
  },
  {
    id: 'mengembalikan-kehidupan-tnghs',
    slug: 'mengembalikan-kehidupan-tnghs',
    title: 'Mengembalikan Kehidupan TNGHS',
    year: 2021,
    yearLabel: '2021',
    category: 'Documentary Content',
    sourceClassification: 'Documentary Content',
    role: 'Editor',
    sourceRole: 'Editor',
    featured: false,
    status: 'completed',
    shortDescription:
      'Documentary content focused on Gunung Halimun Salak National Park (TNGHS), edited by MUFAI.',
    finalOutput: 'Documentary content archived on Google Drive.',
    primaryUrl: 'https://drive.google.com/file/d/1yhUcrhfme67mn0TDwaIsA93v-Ru5oD-A/view?usp=sharing',
    mediaLinks: [
      gDrive(
        'https://drive.google.com/file/d/1yhUcrhfme67mn0TDwaIsA93v-Ru5oD-A/view?usp=sharing',
        'Open Documentary Content on Google Drive'
      ),
    ],
  },
  {
    id: 'meniti-jalan-melestarikan-hutan-kerinci-seblat',
    slug: 'meniti-jalan-melestarikan-hutan-kerinci-seblat',
    title: 'Meniti Jalan Melestarikan Hutan Kerinci Seblat',
    year: 2021,
    yearLabel: '2021',
    category: 'Documentary Content',
    sourceClassification: 'Documentary Content',
    role: 'Editor',
    sourceRole: 'Editor',
    featured: false,
    status: 'completed',
    shortDescription:
      'Conservation documentary piece covering Kerinci Seblat forest preservation, edited by MUFAI.',
    finalOutput: 'Documentary content archived on Google Drive.',
    primaryUrl: 'https://drive.google.com/file/d/1HUDLsdA9O-r8QUtXrIP64DYxhXmsl6Qw/view?usp=sharing',
    mediaLinks: [
      gDrive(
        'https://drive.google.com/file/d/1HUDLsdA9O-r8QUtXrIP64DYxhXmsl6Qw/view?usp=sharing',
        'Open Documentary Content on Google Drive'
      ),
    ],
  },
  {
    id: 'ikan-lestari-nelayan-berseri',
    slug: 'ikan-lestari-nelayan-berseri',
    title: 'Ikan Lestari Nelayan Berseri',
    year: 2021,
    yearLabel: '2021',
    category: 'Documentary Content',
    sourceClassification: 'Documentary Content',
    role: 'Editor',
    sourceRole: 'Editor',
    featured: false,
    status: 'completed',
    shortDescription:
      'Documentary content exploring sustainable fisheries and coastal livelihoods, edited by MUFAI.',
    finalOutput: 'Documentary content archived on Google Drive.',
    primaryUrl: 'https://drive.google.com/file/d/1RAxFxwAZzQCrfJksnw9VI5FI_FQy60-F/view?usp=sharing',
    mediaLinks: [
      gDrive(
        'https://drive.google.com/file/d/1RAxFxwAZzQCrfJksnw9VI5FI_FQy60-F/view?usp=sharing',
        'Open Documentary Content on Google Drive'
      ),
    ],
  },
  {
    id: 'custodians-of-the-sea',
    slug: 'custodians-of-the-sea',
    title: 'Custodians of the Sea',
    year: 2021,
    yearLabel: '2021',
    category: 'Documentary Content',
    sourceClassification: 'Documentary Content',
    role: 'Editor',
    sourceRole: 'Editor',
    featured: false,
    status: 'completed',
    shortDescription:
      'Marine conservation documentary feature edited by MUFAI.',
    finalOutput: 'Documentary content archived on Google Drive.',
    primaryUrl: 'https://drive.google.com/file/d/1ohZQ4HYlFHJ7hIIar61Voh5pbteERzMd/view?usp=sharing',
    mediaLinks: [
      gDrive(
        'https://drive.google.com/file/d/1ohZQ4HYlFHJ7hIIar61Voh5pbteERzMd/view?usp=sharing',
        'Open Documentary Content on Google Drive'
      ),
    ],
  },
  {
    id: 'selayang-kisah-edisi-natal',
    slug: 'selayang-kisah-edisi-natal',
    title: 'Selayang Kisah Edisi Natal',
    year: 2022,
    yearLabel: '2022',
    category: 'Documentary Content',
    sourceClassification: 'Documentary Content',
    role: 'Writer, Director of Photography, Editor',
    sourceRole: 'Penulis Naskah, DoP, Editor',
    organization: 'Anatman Pictures',
    featured: false,
    status: 'completed',
    shortDescription:
      'Documentary narrative produced during MUFAI’s cinematography and editing internship at Anatman Pictures.',
    backgroundContext:
      'Selected project credited in CV under Anatman Pictures (Nov 2022 – Jan 2023).',
    collaborators: ['Anatman Pictures'],
    finalOutput: 'Documentary content published on YouTube.',
    primaryUrl: 'https://www.youtube.com/watch?v=SqXXJ7yBnMk',
    mediaLinks: [ytVideo('https://www.youtube.com/watch?v=SqXXJ7yBnMk', 'Watch on YouTube')],
  },
  {
    id: 'mantan-berandal-menjadi-seorang-healer',
    slug: 'mantan-berandal-menjadi-seorang-healer',
    title: 'TAK ADA YANG MENDUGA! Perjalanan MANTAN BERANDAL Menjadi Seorang HEALER!',
    year: 2025,
    yearLabel: '2025',
    category: 'Documentary Content',
    sourceClassification: 'Documentary Content',
    role: 'Director, Writer, Director of Photography, Editor',
    sourceRole: 'Sutradara, Penulis Naskah, DoP, Editor',
    organization: 'PT Saint Technologies Indonesia',
    featured: true,
    status: 'completed',
    shortDescription:
      'Real-life inspirational documentary profile developed from concept and scriptwriting through filming and editing during MUFAI’s tenure at PT Saint Technologies Indonesia.',
    backgroundContext:
      'Listed in MUFAI’s CV under PT Saint Technologies Indonesia (Oct 2024 – Sep 2025), where his responsibilities included researching real-life inspirational stories and turning them into documentary-style digital content.',
    creativeApproach:
      'Shapes a real-life personal transformation story into an accessible documentary narrative designed for digital audiences and organic audience engagement.',
    productionProcess:
      'MUFAI oversaw concept development, scriptwriting, directing, cinematography (DoP), and editing within PT Saint Technologies Indonesia’s content production workflow.',
    collaborators: ['PT Saint Technologies Indonesia'],
    finalOutput: 'Long-form documentary profile published on YouTube.',
    primaryUrl: 'https://www.youtube.com/watch?v=Laab0WSBDg8',
    mediaLinks: [ytVideo('https://www.youtube.com/watch?v=Laab0WSBDg8', 'Watch on YouTube')],
  },
  {
    id: 'raup-omzet-bisnis-parfum',
    slug: 'raup-omzet-bisnis-parfum',
    title: 'SIAPA SANGKA? Raup OMZET 40 JUTA/HARI dari Bisnis PARFUM yang Lagi Naik Daun!',
    year: 2025,
    yearLabel: '2025',
    category: 'Documentary Content',
    sourceClassification: 'Documentary Content',
    role: 'Director, Writer, Director of Photography, Editor',
    sourceRole: 'Sutradara, Penulis Naskah, DoP, Editor',
    organization: 'PT Saint Technologies Indonesia',
    featured: false,
    status: 'completed',
    shortDescription:
      'Documentary business profile directed, scripted, photographed, and edited by MUFAI at PT Saint Technologies Indonesia.',
    backgroundContext:
      'Selected project credited in CV under PT Saint Technologies Indonesia.',
    collaborators: ['PT Saint Technologies Indonesia'],
    finalOutput: 'Documentary content published on YouTube.',
    primaryUrl: 'https://www.youtube.com/watch?v=LurfsJAfjXk',
    mediaLinks: [ytVideo('https://www.youtube.com/watch?v=LurfsJAfjXk', 'Watch on YouTube')],
  },
  {
    id: 'steward-leo-firstwave-coffee',
    slug: 'steward-leo-firstwave-coffee',
    title: 'Siapa Sangka! Steward Leo Jatuh Bangun Sebelum Sukses Besar dengan Firstwave Coffee!',
    year: 2025,
    yearLabel: '2025',
    category: 'Documentary Content',
    sourceClassification: 'Documentary Content',
    role: 'Director, Writer, Director of Photography, Editor',
    sourceRole: 'Sutradara, Penulis Naskah, DoP, Editor',
    featured: false,
    status: 'completed',
    shortDescription:
      'Entrepreneurial documentary story featuring Steward Leo and Firstwave Coffee, directed, written, filmed, and edited by MUFAI.',
    finalOutput: 'Documentary content published on YouTube.',
    primaryUrl: 'https://www.youtube.com/watch?v=F9KrcAD3N-A',
    mediaLinks: [ytVideo('https://www.youtube.com/watch?v=F9KrcAD3N-A', 'Watch on YouTube')],
  },
  {
    id: 'calvin-hadi-riders-and-rules',
    slug: 'calvin-hadi-riders-and-rules',
    title: 'Modal Nekat, Calvin Hadi Sukses Bisnis Helm Custom, Riders & Rules Jadi Favorit Artis!',
    year: 2025,
    yearLabel: '2025',
    category: 'Documentary Content',
    sourceClassification: 'Documentary Content',
    role: 'Director, Writer, Director of Photography',
    sourceRole: 'Sutradara, Penulis Naskah, DoP',
    featured: false,
    status: 'completed',
    shortDescription:
      'Documentary profile on custom helmet entrepreneur Calvin Hadi (Riders & Rules), directed, scripted, and shot by MUFAI.',
    finalOutput: 'Documentary content published on YouTube.',
    primaryUrl: 'https://www.youtube.com/watch?v=N62X1XyS4eM',
    mediaLinks: [ytVideo('https://www.youtube.com/watch?v=N62X1XyS4eM', 'Watch on YouTube')],
  },
  {
    id: 'patrick-effendy-cjr-ke-mli',
    slug: 'patrick-effendy-cjr-ke-mli',
    title: 'Patrick Effendy: Dari CJR ke MLI — Perjalanan Gila di Balik Industri Kreatif Indonesia!',
    year: 2025,
    yearLabel: '2025',
    category: 'Documentary Content',
    sourceClassification: 'Documentary Content',
    role: 'Director, Writer, Director of Photography',
    sourceRole: 'Sutradara, Penulis Naskah, DoP',
    featured: false,
    status: 'completed',
    shortDescription:
      'Creative-industry documentary interview with Patrick Effendy, directed, written, and photographed by MUFAI.',
    finalOutput: 'Documentary content published on YouTube.',
    primaryUrl: 'https://www.youtube.com/watch?v=D249XdYLhmo',
    mediaLinks: [ytVideo('https://www.youtube.com/watch?v=D249XdYLhmo', 'Watch on YouTube')],
  },

  // =========================================================================
  // 3. JOURNALISM & EDITORIAL
  // =========================================================================
  {
    id: 'haze-free-sustainable-land-management',
    slug: 'haze-free-sustainable-land-management',
    title: 'The Measurable Action for Haze-Free Sustainable Land Management in Southeast Asia',
    year: 2021,
    yearLabel: '2021',
    category: 'Journalism & Editorial',
    sourceClassification: 'Journalism & Editorial Content',
    role: 'Editor',
    sourceRole: 'Editor',
    featured: false,
    status: 'completed',
    shortDescription:
      'Editorial documentary feature on regional haze-free sustainable land management in Southeast Asia, edited by MUFAI.',
    finalOutput: 'Editorial video published on YouTube.',
    primaryUrl: 'https://www.youtube.com/watch?v=M_vvGgm9RX8',
    mediaLinks: [ytVideo('https://www.youtube.com/watch?v=M_vvGgm9RX8', 'Watch on YouTube')],
  },
  {
    id: 'indonesian-community-opposes-coal-power-plant',
    slug: 'indonesian-community-opposes-coal-power-plant',
    title: 'Indonesian community opposes coal power plant expansion financed by Korea',
    year: 2021,
    yearLabel: '2021',
    category: 'Journalism & Editorial',
    sourceClassification: 'Journalism & Editorial Content',
    role: 'Editor',
    sourceRole: 'Editor',
    featured: false,
    status: 'completed',
    shortDescription:
      'Journalistic video report examining community opposition to coal power plant expansion, edited by MUFAI.',
    finalOutput: 'Editorial report published on YouTube.',
    primaryUrl: 'https://www.youtube.com/watch?v=Fz_2vw2wIdU&t=253s',
    mediaLinks: [
      ytVideo('https://www.youtube.com/watch?v=Fz_2vw2wIdU&t=253s', 'Watch on YouTube'),
    ],
  },
  {
    id: 'plastic-smart-city',
    slug: 'plastic-smart-city',
    title: 'Plastic Smart City',
    year: 2021,
    yearLabel: '2021',
    category: 'Journalism & Editorial',
    sourceClassification: 'Journalism & Editorial Content',
    role: 'Editor',
    sourceRole: 'Editor',
    featured: false,
    status: 'completed',
    shortDescription:
      'Editorial video coverage addressing urban plastic waste initiatives, edited by MUFAI.',
    finalOutput: 'Editorial video archived on Google Drive.',
    primaryUrl: 'https://drive.google.com/file/d/1D7dfNOWHI9V4-mH6VKmFN_yLpvEne6Ul/view?usp=sharing',
    mediaLinks: [
      gDrive(
        'https://drive.google.com/file/d/1D7dfNOWHI9V4-mH6VKmFN_yLpvEne6Ul/view?usp=sharing',
        'Open Video File on Google Drive'
      ),
    ],
  },
  {
    id: 'penangkapan-monyet-kritik-pedas',
    slug: 'penangkapan-monyet-kritik-pedas',
    title: 'BARBAR! DEMI EKSPOR, PENANGKAPAN MONYET MENDAPAT KRITIK PEDAS',
    year: 2022,
    yearLabel: '2022',
    category: 'Journalism & Editorial',
    sourceClassification: 'Journalism & Editorial Content',
    role: 'Editor',
    sourceRole: 'Editor',
    featured: false,
    status: 'completed',
    shortDescription:
      'Wildlife journalism piece covering public criticism of primate capture for export, edited by MUFAI.',
    finalOutput: 'Editorial video published on YouTube.',
    primaryUrl: 'https://www.youtube.com/watch?v=LYQsSJibukg',
    mediaLinks: [ytVideo('https://www.youtube.com/watch?v=LYQsSJibukg', 'Watch on YouTube')],
  },
  {
    id: 'sampah-momok-keanekaragaman-hayati',
    slug: 'sampah-momok-keanekaragaman-hayati',
    title: 'Sampah, Momok Menakutkan Keanekaragaman Hayati',
    year: 2022,
    yearLabel: '2022',
    category: 'Journalism & Editorial',
    sourceClassification: 'Journalism & Editorial Content',
    role: 'Editor',
    sourceRole: 'Editor',
    featured: false,
    status: 'completed',
    shortDescription:
      'Environmental journalism segment examining waste threats to biodiversity, edited by MUFAI.',
    finalOutput: 'Editorial video published on YouTube.',
    primaryUrl: 'https://www.youtube.com/watch?v=BV6q_J8b03Y',
    mediaLinks: [ytVideo('https://www.youtube.com/watch?v=BV6q_J8b03Y', 'Watch on YouTube')],
  },
  {
    id: 'geger-ratusan-burung-mati-mendadak',
    slug: 'geger-ratusan-burung-mati-mendadak',
    title: 'GEGER! RATUSAN BURUNG MATI MENDADAK',
    year: 2022,
    yearLabel: '2022',
    category: 'Journalism & Editorial',
    sourceClassification: 'Journalism & Editorial Content',
    role: 'Editor',
    sourceRole: 'Editor',
    featured: false,
    status: 'completed',
    shortDescription:
      'Wildlife editorial news piece covering sudden mass bird mortality, edited by MUFAI.',
    finalOutput: 'Editorial video published on YouTube.',
    primaryUrl: 'https://www.youtube.com/watch?v=pSzPpMlX5GI&t=10s',
    mediaLinks: [
      ytVideo('https://www.youtube.com/watch?v=pSzPpMlX5GI&t=10s', 'Watch on YouTube'),
    ],
  },
  {
    id: 'permisi-gajah-mau-lewat',
    slug: 'permisi-gajah-mau-lewat',
    title: 'Permisi, Gajah Mau Lewat!',
    year: 2022,
    yearLabel: '2022',
    category: 'Journalism & Editorial',
    sourceClassification: 'Journalism & Editorial Content',
    role: 'Editor',
    sourceRole: 'Editor',
    featured: false,
    status: 'completed',
    shortDescription:
      'Editorial wildlife feature covering elephant corridors and human-wildlife coexistence, edited by MUFAI.',
    finalOutput: 'Editorial video published on YouTube.',
    primaryUrl: 'https://www.youtube.com/watch?v=WI6hLyHK1Rw&t=7s',
    mediaLinks: [
      ytVideo('https://www.youtube.com/watch?v=WI6hLyHK1Rw&t=7s', 'Watch on YouTube'),
    ],
  },
  {
    id: 'keluarga-owa-primata-jago-akrobat',
    slug: 'keluarga-owa-primata-jago-akrobat',
    title: 'INI DIA KELUARGA OWA, PRIMATA YANG JAGO AKROBAT',
    year: 2022,
    yearLabel: '2022',
    category: 'Journalism & Editorial',
    sourceClassification: 'Journalism & Editorial Content',
    role: 'Editor',
    sourceRole: 'Editor',
    featured: false,
    status: 'completed',
    shortDescription:
      'Editorial wildlife story highlighting gibbon conservation, edited by MUFAI.',
    finalOutput: 'Editorial video published on YouTube.',
    primaryUrl: 'https://www.youtube.com/watch?v=uFdCpudzMpc&t=13s',
    mediaLinks: [
      ytVideo('https://www.youtube.com/watch?v=uFdCpudzMpc&t=13s', 'Watch on YouTube'),
    ],
  },
  {
    id: 'pengepul-landak-jawa-diringkus',
    slug: 'pengepul-landak-jawa-diringkus',
    title: 'Pengepul Landak Jawa Diringkus Polresta Yogyakarta',
    year: 2022,
    yearLabel: '2022',
    category: 'Journalism & Editorial',
    sourceClassification: 'Journalism & Editorial Content',
    role: 'Videographer, Editor',
    sourceRole: 'Videographer, Editor',
    featured: false,
    status: 'completed',
    shortDescription:
      'Field news report on wildlife law enforcement in Yogyakarta, filmed and edited by MUFAI.',
    finalOutput: 'Editorial report published on YouTube.',
    primaryUrl: 'https://www.youtube.com/watch?v=SjdengHRQ7Q&t=8s',
    mediaLinks: [
      ytVideo('https://www.youtube.com/watch?v=SjdengHRQ7Q&t=8s', 'Watch on YouTube'),
    ],
  },
  {
    id: 'malapetaka-gajah-sumatera',
    slug: 'malapetaka-gajah-sumatera',
    title: 'Malapetaka Gajah Sumatera',
    year: 2022,
    yearLabel: '2022',
    category: 'Journalism & Editorial',
    sourceClassification: 'Journalism & Editorial Content',
    role: 'Writer, Director of Photography, Editor',
    sourceRole: 'Penulis Naskah, DoP, Editor',
    featured: true,
    status: 'completed',
    shortDescription:
      'In-depth editorial feature examining threats facing the Sumatran elephant, scripted, photographed, and edited by MUFAI.',
    backgroundContext:
      'Documented among MUFAI’s 2022 wildlife and environmental journalism pieces addressing conservation challenges facing the Sumatran elephant.',
    creativeApproach:
      'Combines journalistic script structuring with field visual capture and editorial pacing to communicate conservation issues clearly.',
    productionProcess:
      'MUFAI served across scriptwriting, cinematography (DoP), and video editing, shaping field material into a cohesive editorial report.',
    finalOutput: 'In-depth editorial documentary video published on YouTube.',
    primaryUrl: 'https://www.youtube.com/watch?v=DUCIIOeLbVA&t=89s',
    mediaLinks: [
      ytVideo('https://www.youtube.com/watch?v=DUCIIOeLbVA&t=89s', 'Watch on YouTube'),
    ],
  },
  {
    id: 'podcast-tamiang-talks',
    slug: 'podcast-tamiang-talks',
    title: 'Podcast Tamiang Talks',
    year: 2024,
    yearLabel: '2024',
    category: 'Journalism & Editorial',
    sourceClassification: 'Journalism & Editorial Content',
    role: 'Director of Photography, Editor',
    sourceRole: 'DoP, Editor',
    organization: 'Rakyat Digital',
    featured: false,
    status: 'completed',
    shortDescription:
      'Editorial podcast series produced for Rakyat Digital, with MUFAI serving as Director of Photography and Editor.',
    backgroundContext:
      'Credited in CV under Rakyat Digital (Mar 2024 – Jul 2024) as Director of Photography and Editor for TamiangTalks.',
    collaborators: ['Rakyat Digital'],
    finalOutput: 'YouTube video podcast playlist.',
    primaryUrl: 'https://youtube.com/playlist?list=PLQ8vWC-hk1j5n3Uj6qx22yFCGs-nRvcbu&si=Uyj0efKUe3jWZnV2',
    mediaLinks: [
      ytPlaylist(
        'https://youtube.com/playlist?list=PLQ8vWC-hk1j5n3Uj6qx22yFCGs-nRvcbu&si=Uyj0efKUe3jWZnV2',
        'Open Podcast Playlist on YouTube'
      ),
    ],
  },
  {
    id: 'talkshow-empower-me',
    slug: 'talkshow-empower-me',
    title: 'Talkshow Empower Me',
    year: 2024,
    yearLabel: '2024',
    category: 'Journalism & Editorial',
    sourceClassification: 'Journalism & Editorial Content',
    role: 'Director of Photography, Editor',
    sourceRole: 'DoP, Editor',
    featured: false,
    status: 'completed',
    shortDescription:
      'Multi-episode editorial talkshow series photographed and edited by MUFAI.',
    finalOutput: 'YouTube talkshow playlist.',
    primaryUrl: 'https://youtube.com/playlist?list=PLQ8vWC-hk1j471PmSnpo6MuEb-rsel9Hh&si=UZQkjYFA1VZkcoq5',
    mediaLinks: [
      ytPlaylist(
        'https://youtube.com/playlist?list=PLQ8vWC-hk1j471PmSnpo6MuEb-rsel9Hh&si=UZQkjYFA1VZkcoq5',
        'Open Talkshow Playlist on YouTube'
      ),
    ],
  },

  // =========================================================================
  // 4. SOCIAL IMPACT & ADVOCACY
  // =========================================================================
  {
    id: 'hentikankekerasan-terhadap-perempuan',
    slug: 'hentikankekerasan-terhadap-perempuan',
    title: 'Hentikan Kekerasan Terhadap Perempuan',
    year: 2021,
    yearLabel: '2021',
    category: 'Social Impact & Advocacy',
    sourceClassification: 'Social Impact & Campaign Content',
    role: 'Director of Photography, Editor',
    sourceRole: 'DoP, Editor',
    featured: true,
    status: 'completed',
    shortDescription:
      'Social impact advocacy film addressing violence against women, photographed and edited by MUFAI.',
    backgroundContext:
      'Created in 2021 as an advocacy campaign piece raising public awareness against violence toward women.',
    creativeApproach:
      'Prioritizes respectful visual framing and deliberate editorial pacing suited to community and public-advocacy communication.',
    productionProcess:
      'MUFAI contributed as Director of Photography and Editor, overseeing visual capture and post-production assembly.',
    finalOutput: 'Advocacy campaign film published on YouTube.',
    primaryUrl: 'https://www.youtube.com/watch?v=Cf51wOn5ZzM',
    mediaLinks: [
      ytVideo('https://www.youtube.com/watch?v=Cf51wOn5ZzM', 'Watch Advocacy Video on YouTube'),
    ],
  },
  {
    id: 'intimidasi',
    slug: 'intimidasi',
    title: 'Intimidasi',
    year: 2021,
    yearLabel: '2021',
    category: 'Social Impact & Advocacy',
    sourceClassification: 'Social Impact & Campaign Content',
    role: 'Editor',
    sourceRole: 'Editor',
    featured: false,
    status: 'completed',
    shortDescription:
      'Social impact and campaign video edited by MUFAI.',
    finalOutput: 'Campaign video archived on Google Drive.',
    primaryUrl: 'https://drive.google.com/file/d/1UU9SF0oSV-PsSGnE_bnlYqSqIe7NxNSQ/view?usp=sharing',
    mediaLinks: [
      gDrive(
        'https://drive.google.com/file/d/1UU9SF0oSV-PsSGnE_bnlYqSqIe7NxNSQ/view?usp=sharing',
        'Open Campaign Video on Google Drive'
      ),
    ],
  },
  {
    id: 'suara-perempuan',
    slug: 'suara-perempuan',
    title: 'Suara Perempuan',
    year: 2021,
    yearLabel: '2021',
    category: 'Social Impact & Advocacy',
    sourceClassification: 'Social Impact & Campaign Content',
    role: 'Editor',
    sourceRole: 'Editor',
    featured: false,
    status: 'completed',
    shortDescription:
      'Social impact campaign piece centering women’s voices, edited by MUFAI.',
    finalOutput: 'Campaign video archived on Google Drive.',
    primaryUrl: 'https://drive.google.com/file/d/1CbLBhdqrcFiS2fsKCi3ZWIey5PuFX2Yd/view?usp=sharing',
    mediaLinks: [
      gDrive(
        'https://drive.google.com/file/d/1CbLBhdqrcFiS2fsKCi3ZWIey5PuFX2Yd/view?usp=sharing',
        'Open Campaign Video on Google Drive'
      ),
    ],
  },
  {
    id: 'today-for-our-tomorrow-the-rain',
    slug: 'today-for-our-tomorrow-the-rain',
    title: 'Today for Our Tomorrow (The Rain)',
    year: 2021,
    yearLabel: '2021',
    category: 'Social Impact & Advocacy',
    sourceClassification: 'Social Impact & Campaign Content',
    role: 'Editor',
    sourceRole: 'Editor',
    featured: false,
    status: 'completed',
    shortDescription:
      'Social impact campaign film edited by MUFAI.',
    finalOutput: 'Campaign video archived on Google Drive.',
    primaryUrl: 'https://drive.google.com/file/d/1f-vIYId-D319jZ1xJTrw9EEHnrsFUSRG/view?usp=sharing',
    mediaLinks: [
      gDrive(
        'https://drive.google.com/file/d/1f-vIYId-D319jZ1xJTrw9EEHnrsFUSRG/view?usp=sharing',
        'Open Campaign Video on Google Drive'
      ),
    ],
  },

  // =========================================================================
  // 5. CREATIVE & COMMERCIAL PRODUCTION
  // =========================================================================
  {
    id: 'anatman-canon-google-bangkit',
    slug: 'anatman-canon-google-bangkit',
    title: 'Behind the Scenes: Anatman x Canon for Google Bangkit',
    year: 2022,
    yearLabel: '2022',
    category: 'Creative & Commercial Production',
    sourceClassification: 'Creative & Commercial Production',
    role: 'Director of Photography',
    sourceRole: 'DoP',
    organization: 'Anatman Pictures',
    featured: true,
    status: 'completed',
    shortDescription:
      'Commercial behind-the-scenes production documenting Anatman Pictures and Canon’s collaboration for Google Bangkit, filmed by MUFAI as DoP.',
    backgroundContext:
      'Captured during MUFAI’s cinematography and editing tenure at Anatman Pictures in Jakarta Selatan (Nov 2022 – Jan 2023) for Anatman Pictures and Canon’s Google Bangkit assignment.',
    creativeApproach:
      'Documents commercial set workflows and crew collaboration cleanly, balancing documentary immediacy with polished commercial framing.',
    productionProcess:
      'MUFAI served specifically as Director of Photography (DoP), supporting camera and lighting setup and capturing behind-the-scenes footage aligned with Anatman Pictures’ production direction.',
    collaborators: ['Anatman Pictures'],
    finalOutput: 'Commercial BTS video published in Anatman Pictures’ YouTube series.',
    primaryUrl: 'https://www.youtube.com/watch?v=K76lm9q3ih8&list=PL57vGrjDjxrJjFZZTE6nGJuulW82Id93O&index=10',
    mediaLinks: [
      ytVideo(
        'https://www.youtube.com/watch?v=K76lm9q3ih8&list=PL57vGrjDjxrJjFZZTE6nGJuulW82Id93O&index=10',
        'Watch BTS on YouTube'
      ),
    ],
  },
  {
    id: 'anatman-canon-google-manufacture-axioo',
    slug: 'anatman-canon-google-manufacture-axioo',
    title: 'Behind the Scenes: Anatman x Canon for Google Manufacture Axioo',
    year: 2022,
    yearLabel: '2022',
    category: 'Creative & Commercial Production',
    sourceClassification: 'Creative & Commercial Production',
    role: 'Director of Photography',
    sourceRole: 'DoP',
    organization: 'Anatman Pictures',
    featured: false,
    status: 'completed',
    shortDescription:
      'Behind-the-scenes commercial cinematography for Anatman x Canon on Google Manufacture Axioo.',
    collaborators: ['Anatman Pictures'],
    finalOutput: 'Commercial BTS video published on YouTube.',
    primaryUrl: 'https://www.youtube.com/watch?v=UnSGIrncem8&list=PL57vGrjDjxrJjFZZTE6nGJuulW82Id93O&index=11',
    mediaLinks: [
      ytVideo(
        'https://www.youtube.com/watch?v=UnSGIrncem8&list=PL57vGrjDjxrJjFZZTE6nGJuulW82Id93O&index=11',
        'Watch BTS on YouTube'
      ),
    ],
  },

  // =========================================================================
  // 6. BRAND & DIGITAL COMMUNICATION
  // =========================================================================
  {
    id: 'sampoerna-kayoe',
    slug: 'sampoerna-kayoe',
    title: 'SAMPOERNA KAYOE',
    year: 2021,
    yearLabel: '2021',
    category: 'Brand & Digital Communication',
    sourceClassification: 'Brand & Digital Communication',
    role: 'Editor',
    sourceRole: 'Editor',
    featured: false,
    status: 'completed',
    shortDescription:
      'Brand and corporate communication video project for SAMPOERNA KAYOE, edited by MUFAI.',
    finalOutput: 'Brand video archived on Google Drive.',
    primaryUrl: 'https://drive.google.com/file/d/1ZkdLOlptcj0PkmEa7IfH6ImeNYsc6TKK/view?usp=sharing',
    mediaLinks: [
      gDrive(
        'https://drive.google.com/file/d/1ZkdLOlptcj0PkmEa7IfH6ImeNYsc6TKK/view?usp=sharing',
        'Open Brand Film on Google Drive'
      ),
    ],
  },
  {
    id: 'sarana-multi-infrastruktur',
    slug: 'sarana-multi-infrastruktur',
    title: 'Sarana Multi Infrastruktur',
    year: 2021,
    yearLabel: '2021',
    category: 'Brand & Digital Communication',
    sourceClassification: 'Brand & Digital Communication',
    role: 'Writer, Director of Photography, Editor',
    sourceRole: 'Penulis Naskah, DoP, Editor',
    featured: false,
    status: 'completed',
    shortDescription:
      'Institutional communication video for Sarana Multi Infrastruktur, scripted, photographed, and edited by MUFAI.',
    finalOutput: 'Corporate communication film archived on Google Drive.',
    primaryUrl: 'https://drive.google.com/file/d/1X5sIk3RfiK6JfY37zOx175-xwgMbEr_7/view?usp=sharing',
    mediaLinks: [
      gDrive(
        'https://drive.google.com/file/d/1X5sIk3RfiK6JfY37zOx175-xwgMbEr_7/view?usp=sharing',
        'Open Film on Google Drive'
      ),
    ],
  },
  {
    id: 'wear-arume-digital-marketing-deck',
    slug: 'wear-arume-digital-marketing-deck',
    title: 'WEAR-ARUME — Digital Marketing Deck',
    year: null,
    yearLabel: 'Undated',
    category: 'Brand & Digital Communication',
    sourceClassification: 'Deck Digital Marketing',
    role: 'Brand & Digital Marketing Strategist (Deck Author)',
    sourceRole: 'Deck Digital Marketing',
    featured: false,
    status: 'completed',
    shortDescription:
      'Business recovery and digital growth strategy deck for WEAR-ARUME covering brand audit, growth strategy, and marketplace optimization.',
    backgroundContext:
      'Documented in the archive under Brand & Digital Communication as a strategy presentation deck authored under Mufaiisme. Formal CV employment scope and post-delivery results are not specified separately.',
    finalOutput: 'Digital marketing strategy deck archived on Google Drive.',
    primaryUrl: 'https://drive.google.com/file/d/15rosVwCc1iOLDK_rdHDsYmbbJvx_4Ti8/view?usp=sharing',
    mediaLinks: [
      gDrive(
        'https://drive.google.com/file/d/15rosVwCc1iOLDK_rdHDsYmbbJvx_4Ti8/view?usp=sharing',
        'Open Digital Marketing Deck on Google Drive'
      ),
    ],
  },
  {
    id: 'lior-digital-marketing-deck',
    slug: 'lior-digital-marketing-deck',
    title: 'LIOR — Digital Marketing Deck',
    year: null,
    yearLabel: 'Undated',
    category: 'Brand & Digital Communication',
    sourceClassification: 'Deck Digital Marketing',
    role: 'Marketing Strategist (Deck Author)',
    sourceRole: 'Deck Digital Marketing',
    featured: false,
    status: 'completed',
    shortDescription:
      'Strategic marketing canvas and executive blueprint deck for LIOR focused on strategic marketing alignment.',
    backgroundContext:
      'Documented in the archive under Brand & Digital Communication as a strategic marketing canvas presentation deck. Formal CV employment scope and campaign outcomes are not specified separately.',
    finalOutput: 'Digital marketing strategy deck archived on Google Drive.',
    primaryUrl: 'https://drive.google.com/file/d/10YhrYvDlYgem79_jLg41k3QQfQLe9B4i/view?usp=sharing',
    mediaLinks: [
      gDrive(
        'https://drive.google.com/file/d/10YhrYvDlYgem79_jLg41k3QQfQLe9B4i/view?usp=sharing',
        'Open Digital Marketing Deck on Google Drive'
      ),
    ],
  },
  {
    id: 'self-healing-transformation-deck',
    slug: 'self-healing-transformation-deck',
    title: 'Self Healing Transformation — Digital Marketing Deck',
    year: 2024,
    yearLabel: '2024–Present',
    category: 'Brand & Digital Communication',
    sourceClassification: 'Deck Digital Marketing',
    role: 'Co-Founder, Strategic & Operations Lead',
    sourceRole: 'Deck Digital Marketing (Co-Founder, Strategic & Operations Lead)',
    organization: 'Self Healing Transformation',
    featured: true,
    status: 'completed',
    shortDescription:
      'Digital marketing and strategic positioning deck supporting Self Healing Transformation, aligned with MUFAI’s documented role as Co-Founder, Strategic & Operations Lead (Oct 2024 – Present).',
    backgroundContext:
      'Developed alongside MUFAI’s full-time role as Co-Founder, Strategic & Operations Lead at Self Healing Transformation (Oct 2024 – Present)—covering brand positioning, business direction, content strategy, digital products, websites, and marketing funnels—and presented individually as a Final Project for Belajarlagi Full-Stack Digital Marketing (FSDM-Cohort 23).',
    creativeApproach:
      'Positions Self Healing Transformation around the thesis “Reframing Healing as a System, Not a Feeling,” aligning expert-led storytelling with clear brand communication and audience journey structure.',
    productionProcess:
      'Authored individually as a comprehensive strategy deck synthesizing organizational positioning, content systems, Meta advertising considerations, and landing page funnel considerations.',
    collaborators: ['Self Healing Transformation'],
    finalOutput: 'Strategic digital marketing presentation deck archived on Google Drive.',
    primaryUrl: 'https://drive.google.com/file/d/1B-lOxDfRcfDHwWABMQmZYvfWK3vzPPQB/view?usp=sharing',
    mediaLinks: [
      gDrive(
        'https://drive.google.com/file/d/1B-lOxDfRcfDHwWABMQmZYvfWK3vzPPQB/view?usp=sharing',
        'Open Digital Marketing Deck on Google Drive'
      ),
    ],
  },

  // =========================================================================
  // 7. EVENT & ACTIVITY DOCUMENTATION
  // =========================================================================
  {
    id: 'liputan-tvone',
    slug: 'liputan-tvone',
    title: 'Broadcast Coverage — PT Lativi Mediakarya (tvOne)',
    year: 2018,
    yearLabel: '2017–2018',
    category: 'Event & Activity Documentation',
    sourceClassification: 'Event & Activity Documentation',
    role: 'Camera Person & Video Editor (Internship)',
    sourceRole: 'Liputan tvOne — Camera Person & Video Editor',
    organization: 'PT Lativi Mediakarya (tvOne)',
    featured: false,
    status: 'completed',
    shortDescription:
      'Field broadcast news and sports camera coverage documentation during internship at tvOne Medan.',
    backgroundContext:
      'Documented during MUFAI’s Oct 2017 – Jan 2018 internship at PT Lativi Mediakarya (tvOne) in Kota Medan, Sumatera Utara.',
    finalOutput: 'Event documentation archived on Instagram.',
    primaryUrl: 'https://www.instagram.com/p/BdS1dQBARG-/?img_index=1',
    mediaLinks: [
      igLink('https://www.instagram.com/p/BdS1dQBARG-/?img_index=1', 'Documentation Post 1 (Instagram)'),
      igLink('https://www.instagram.com/p/BdS1nSjAxd1/?img_index=1', 'Documentation Post 2 (Instagram)'),
    ],
  },
  {
    id: 'pembimbing-intern-saint-technologies',
    slug: 'pembimbing-intern-saint-technologies',
    title: 'Internship Mentoring — Content Production & Digital Marketing',
    year: 2025,
    yearLabel: '2024–2025',
    category: 'Event & Activity Documentation',
    sourceClassification: 'Event & Activity Documentation',
    role: 'Mentor / Creative Content & Marketing',
    sourceRole: 'Pembimbing Intern',
    organization: 'PT Saint Technologies Indonesia',
    featured: false,
    status: 'completed',
    shortDescription:
      'Documentation of mentoring interns in content production and digital marketing practices at PT Saint Technologies Indonesia.',
    finalOutput: 'Instagram Reel documentation.',
    primaryUrl: 'https://www.instagram.com/reel/DHx5DXapwwD/',
    mediaLinks: [igLink('https://www.instagram.com/reel/DHx5DXapwwD/', 'Watch Reel on Instagram')],
  },
  {
    id: 'pelatihan-bintang-sekorong',
    slug: 'pelatihan-bintang-sekorong',
    title: 'Pelatihan Bintang Sekorong',
    year: null,
    yearLabel: 'Undated',
    category: 'Event & Activity Documentation',
    sourceClassification: 'Event & Activity Documentation',
    role: 'Training Documentation',
    sourceRole: 'Pelatihan Bintang Sekorong',
    featured: false,
    status: 'completed',
    shortDescription:
      'Event and training activity documentation for Pelatihan Bintang Sekorong.',
    finalOutput: 'Training documentation on Instagram.',
    primaryUrl: 'https://www.instagram.com/p/C44VOqMygID/?img_index=1',
    mediaLinks: [igLink('https://www.instagram.com/p/C44VOqMygID/?img_index=1', 'View Training on Instagram')],
  },
  {
    id: 'pelatihan-ukm-titik',
    slug: 'pelatihan-ukm-titik',
    title: 'Pelatihan UKM Titik — University of Jember',
    year: 2021,
    yearLabel: '2021',
    category: 'Event & Activity Documentation',
    sourceClassification: 'Event & Activity Documentation',
    role: 'Speaker',
    sourceRole: 'Pelatihan UKM Titik (Speaker)',
    organization: 'UKMS Titik, University of Jember',
    featured: false,
    status: 'completed',
    shortDescription:
      'Workshop documentation from speaking on Job Descriptions, Synopses, and Camera Techniques on 17 August 2021.',
    finalOutput: 'Event documentation archived on Google Drive.',
    primaryUrl: 'https://drive.google.com/file/d/1GLdR3BrYUdsufy7dRDfGgd4eTvPzSLnE/view?usp=sharing',
    mediaLinks: [
      gDrive(
        'https://drive.google.com/file/d/1GLdR3BrYUdsufy7dRDfGgd4eTvPzSLnE/view?usp=sharing',
        'Open Event Documentation on Google Drive'
      ),
    ],
  },
  {
    id: 'pelatihan-perempuan-aman',
    slug: 'pelatihan-perempuan-aman',
    title: 'Pelatihan PEREMPUAN AMAN — Digital Media Training for Indigenous Women',
    year: 2021,
    yearLabel: '2021',
    category: 'Event & Activity Documentation',
    sourceClassification: 'Event & Activity Documentation',
    role: 'Mentor',
    sourceRole: 'Pelatihan PEREMPUAN AMAN (Mentor)',
    organization: 'PEREMPUAN AMAN',
    featured: false,
    status: 'completed',
    shortDescription:
      'Documentation from mentoring Indigenous women participants in digital media production (22–23 & 29 November 2021).',
    finalOutput: 'Training documentation archived on Google Drive.',
    primaryUrl: 'https://drive.google.com/file/d/1YN7uhUvo9LbjoU0rw11pKWLvjqQYyUdX/view?usp=sharing',
    mediaLinks: [
      gDrive(
        'https://drive.google.com/file/d/1YN7uhUvo9LbjoU0rw11pKWLvjqQYyUdX/view?usp=sharing',
        'Open Training Documentation on Google Drive'
      ),
    ],
  },
  {
    id: 'pelatihan-by-bumoe',
    slug: 'pelatihan-by-bumoe',
    title: 'Pelatihan By Bumoe',
    year: null,
    yearLabel: 'Undated',
    category: 'Event & Activity Documentation',
    sourceClassification: 'Event & Activity Documentation',
    role: 'Training Documentation',
    sourceRole: 'Pelatihan By Bumoe',
    featured: false,
    status: 'completed',
    shortDescription:
      'Visual documentation of the Pelatihan By Bumoe training activity.',
    finalOutput: 'Documentation archived on Google Drive and Instagram.',
    primaryUrl: 'https://drive.google.com/file/d/1ALBUHoPR6Yr83BAhI9-UmceXjz1I1fQe/view?usp=sharing',
    mediaLinks: [
      gDrive(
        'https://drive.google.com/file/d/1ALBUHoPR6Yr83BAhI9-UmceXjz1I1fQe/view?usp=sharing',
        'Open Documentation on Google Drive'
      ),
      igLink('https://www.instagram.com/p/C2jsl8jLSfW/', 'View Training Post on Instagram'),
    ],
  },
  {
    id: 'pelatihan-coffee-care',
    slug: 'pelatihan-coffee-care',
    title: 'Pelatihan Coffee Care — Mastering Cinematic Aesthetics',
    year: 2024,
    yearLabel: '2024',
    category: 'Event & Activity Documentation',
    sourceClassification: 'Event & Activity Documentation',
    role: 'Speaker',
    sourceRole: 'Pelatihan Coffee Care (Speaker)',
    organization: 'Merakinoia x Coffee Care',
    featured: false,
    status: 'completed',
    shortDescription:
      'Documentation from the Merakinoia x Coffee Care workshop “Mastering Cinematic Aesthetics for Compelling Visual Content in the Digital Era” (26 June 2024).',
    finalOutput: 'Workshop documentation on Instagram.',
    primaryUrl: 'https://www.instagram.com/p/C8sDG8JSKls/',
    mediaLinks: [igLink('https://www.instagram.com/p/C8sDG8JSKls/', 'View Post on Instagram')],
  },
  {
    id: 'juri-fotografi-fls2n',
    slug: 'juri-fotografi-fls2n',
    title: 'Photography Judge — FLS2N District/City Level',
    year: 2023,
    yearLabel: '2023',
    category: 'Event & Activity Documentation',
    sourceClassification: 'Event & Activity Documentation',
    role: 'Photography Judge',
    sourceRole: 'Juri Fotografi (FLS2N)',
    organization: 'Festival dan Lomba Seni Siswa Nasional (FLS2N)',
    featured: false,
    status: 'completed',
    shortDescription:
      'Official judging documentation from evaluating Photo Story submissions across narrative clarity, photographic aesthetics, technical photography, and originality (May 2023).',
    backgroundContext:
      'Evaluation rubric documented in CV: narrative clarity & context (30%), photographic aesthetics (30%), technical photography (25%), and originality (15%).',
    finalOutput: 'Judging documentation archived on Google Drive.',
    primaryUrl: 'https://drive.google.com/file/d/14I5Esmxfcvdm2RJ1sH54lJfDce72r_Qd/view?usp=sharing',
    mediaLinks: [
      gDrive(
        'https://drive.google.com/file/d/14I5Esmxfcvdm2RJ1sH54lJfDce72r_Qd/view?usp=sharing',
        'Open Judging Documentation on Google Drive'
      ),
    ],
  },

  // =========================================================================
  // 8. COMMUNITY & CREATIVE PROJECTS
  // =========================================================================
  {
    id: 'merakinoia-kanjuruhan',
    slug: 'merakinoia-kanjuruhan',
    title: 'Merakinoia — Kanjuruhan',
    year: null,
    yearLabel: '2022–2024',
    category: 'Community & Creative Projects',
    sourceClassification: 'Community & Event Documentation',
    role: 'Founder & Leader',
    sourceRole: 'Merakinoia Kanjuruhan (Komunitas Film Merakinoia)',
    organization: 'Komunitas Film Merakinoia',
    featured: false,
    status: 'completed',
    shortDescription:
      'Community activity documentation under Komunitas Film Merakinoia in Aceh Tamiang.',
    collaborators: ['Komunitas Film Merakinoia'],
    finalOutput: 'Community documentation archived on Google Drive.',
    primaryUrl: 'https://drive.google.com/file/d/1fnleZZZLg1MDwtsjXTZLI0dlXGXB1ihR/view?usp=sharing',
    mediaLinks: [
      gDrive(
        'https://drive.google.com/file/d/1fnleZZZLg1MDwtsjXTZLI0dlXGXB1ihR/view?usp=sharing',
        'Open Documentation on Google Drive'
      ),
    ],
  },
  {
    id: 'merakinoia-grind-society-fest',
    slug: 'merakinoia-grind-society-fest',
    title: 'Merakinoia — Grind Society Fest',
    year: null,
    yearLabel: '2022–2024',
    category: 'Community & Creative Projects',
    sourceClassification: 'Community & Event Documentation',
    role: 'Founder & Leader',
    sourceRole: 'Merakinoia Grind Society Fest (Komunitas Film Merakinoia)',
    organization: 'Komunitas Film Merakinoia',
    featured: true,
    status: 'completed',
    shortDescription:
      'Multi-part community event documentation led by Komunitas Film Merakinoia during MUFAI’s tenure as Founder & Leader (Sep 2022 – Sep 2024).',
    backgroundContext:
      'Documented during MUFAI’s tenure as Founder & Leader of Komunitas Film Merakinoia in Aceh Tamiang (Sep 2022 – Sep 2024), alongside community screening and collaborative programs including BERTAMU, MERAMU, BIOSKOP RAKYAT, and BIOSKOP MINI.',
    creativeApproach:
      'Positions grassroots film community activity as a participatory cultural platform integrating public screenings, visual documentation, and creative exchange.',
    productionProcess:
      'Developed through Merakinoia’s community coordination across members, partners, and multi-session event documentation.',
    collaborators: ['Komunitas Film Merakinoia'],
    finalOutput: 'Three-part community event documentation archive on Google Drive.',
    primaryUrl: 'https://drive.google.com/file/d/1dFJBL-BcPrnhbhyBpBE4jgDjTlFXu5Tu/view?usp=sharing',
    mediaLinks: [
      gDrive(
        'https://drive.google.com/file/d/1dFJBL-BcPrnhbhyBpBE4jgDjTlFXu5Tu/view?usp=sharing',
        'Archive Asset 1 (Google Drive)'
      ),
      gDrive(
        'https://drive.google.com/file/d/1VL8mDhcHYdlrGr-UeJBm-X5gfnQoj3kY/view?usp=sharing',
        'Archive Asset 2 (Google Drive)'
      ),
      gDrive(
        'https://drive.google.com/file/d/1xoHy42E1z0nc-cqdDGTVGf2haqEnw2c6/view?usp=sharing',
        'Archive Asset 3 (Google Drive)'
      ),
    ],
  },
  {
    id: 'merakinoia-rentak-melayu',
    slug: 'merakinoia-rentak-melayu',
    title: 'Merakinoia — Rentak Melayu',
    year: null,
    yearLabel: '2022–2024',
    category: 'Community & Creative Projects',
    sourceClassification: 'Community & Event Documentation',
    role: 'Founder & Leader',
    sourceRole: 'Merakinoia Rentak Melayu (Komunitas Film Merakinoia)',
    organization: 'Komunitas Film Merakinoia',
    featured: false,
    status: 'completed',
    shortDescription:
      'Community activity documentation by Komunitas Film Merakinoia during MUFAI’s tenure as Founder & Leader (Sep 2022 – Sep 2024).',
    collaborators: ['Komunitas Film Merakinoia'],
    finalOutput: 'Two-part documentation archive on Google Drive.',
    primaryUrl: 'https://drive.google.com/file/d/1plc_SIYJayrCDVW87SNZSQA7IdZwV9E1/view?usp=sharing',
    mediaLinks: [
      gDrive(
        'https://drive.google.com/file/d/1plc_SIYJayrCDVW87SNZSQA7IdZwV9E1/view?usp=sharing',
        'Archive Asset 1 (Google Drive)'
      ),
      gDrive(
        'https://drive.google.com/file/d/16iXFnHRj8PCC5QBaQhvhsJgJWRGj5nrJ/view?usp=sharing',
        'Archive Asset 2 (Google Drive)'
      ),
    ],
  },
];

export const FEATURED_PROJECT_SLUGS = [
  'pekaba-warisan-atok',
  'self-healing-transformation-deck',
  'mantan-berandal-menjadi-seorang-healer',
  'anatman-canon-google-bangkit',
  'regenerasi-balian',
  'longgok-cemas-mengeruk-emas-menimbun-cemas',
  'masa-depan-kaloy',
  'malapetaka-gajah-sumatera',
  'hentikankekerasan-terhadap-perempuan',
  'merakinoia-grind-society-fest',
] as const;

export const FEATURED_PROJECTS: Project[] = FEATURED_PROJECT_SLUGS.map((slug) =>
  PROJECTS.find((p) => p.slug === slug)
).filter((p): p is Project => Boolean(p));
