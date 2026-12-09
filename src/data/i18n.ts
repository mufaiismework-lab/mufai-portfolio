import type { LanguageCode, ProjectCategory } from '../types/portfolio';

export const CATEGORY_LABELS: Record<LanguageCode, Record<ProjectCategory, string>> = {
  en: {
    'Film & Documentary': 'Film & Documentary',
    'Documentary Content': 'Documentary Content',
    'Journalism & Editorial': 'Journalism & Editorial',
    'Social Impact & Advocacy': 'Social Impact & Advocacy',
    'Creative & Commercial Production': 'Creative & Commercial Production',
    'Brand & Digital Communication': 'Brand & Digital Communication',
    'Event & Activity Documentation': 'Event & Activity Documentation',
    'Community & Creative Projects': 'Community & Creative Projects',
  },
  id: {
    'Film & Documentary': 'Film & Dokumenter',
    'Documentary Content': 'Konten Dokumenter',
    'Journalism & Editorial': 'Jurnalisme & Editorial',
    'Social Impact & Advocacy': 'Dampak Sosial & Advokasi',
    'Creative & Commercial Production': 'Produksi Kreatif & Komersial',
    'Brand & Digital Communication': 'Komunikasi Merek & Digital',
    'Event & Activity Documentation': 'Dokumentasi Kegiatan & Acara',
    'Community & Creative Projects': 'Proyek Komunitas & Kreatif',
  },
};

export interface SiteCopy {
  nav: {
    home: string;
    homeAria: string;
    primaryNavAria: string;
    mobileNavAria: string;
    openMenuAria: string;
    closeMenuAria: string;
    work: string;
    about: string;
    expertise: string;
    experience: string;
    contact: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    supporting: string;
    intro: string;
    primaryCta: string;
    secondaryCta: string;
    heroFilmClassification: string;
    heroFilmRole: string;
    heroFilmAlt: string;
    statYearsValue: string;
    statYearsLabel: string;
    statArchiveLabel: string;
    statDisciplinesValue: string;
    statDisciplinesLabel: string;
    statLocationValue: string;
    statLocationLabel: string;
  };
  home: {
    metaTitle: string;
    metaDescription: string;
    curatedEyebrow: string;
    selectedWorksTitle: string;
    selectedWorksSubtitle: string;
    viewFullArchive: string;
    inspectProject: string;
    additionalWorksTitle: string;
    viewAllPrefix: string;
    viewAllSuffix: string;
    aboutTitle: string;
    readFullBio: string;
    practiceScopeEyebrow: string;
    expertiseTitle: string;
    expertiseIntro: string;
    exploreExpertise: string;
    professionalHistoryEyebrow: string;
    experienceTitle: string;
    experienceIntro: string;
    viewTimeline: string;
    currentBadge: string;
    collabEyebrow: string;
    collabTitle: string;
    collabBody: string;
    collabPrimary: string;
    collabSecondary: string;
  };
  work: {
    metaTitle: string;
    metaDescription: string;
    catalogLabelPrefix: string;
    catalogLabelSuffix: string;
    title: string;
    subtitle: string;
    viewModeAria: string;
    gridView: string;
    indexView: string;
    filterCategoryAria: string;
    allCategories: string;
    allYears: string;
    undatedLabel: string;
    yearFilterAria: string;
    sortOrderAria: string;
    sortFeatured: string;
    sortNewest: string;
    sortOldest: string;
    featuredOnly: string;
    allProjects: string;
    searchPlaceholder: string;
    searchAria: string;
    resetShort: string;
    resetFilters: string;
    emptyTitle: string;
    emptyBody: string;
    showingCount: string;
    leadFeatured: string;
    featuredBadge: string;
    inspectShort: string;
    inspectProject: string;
    archiveFileTag: string;
    youtubeFilmTag: string;
    youtubeSeriesTag: string;
  };
  detail: {
    notFoundMetaTitle: string;
    notFoundMetaDesc: string;
    notFoundTitle: string;
    notFoundBody: string;
    backToWork: string;
    archiveEntryLabel: string;
    personalContribution: string;
    productionContext: string;
    year: string;
    category: string;
    classification: string;
    organization: string;
    role: string;
    sourceRole: string;
    status: string;
    featuredBadge: string;
    overview: string;
    background: string;
    approach: string;
    process: string;
    output: string;
    collaborators: string;
    externalLinks: string;
    relatedWorks: string;
    viewAllInPrefix: string;
    previousProject: string;
    nextProject: string;
    returnToArchive: string;
    browseFullArchive: string;
    driveNotice: string;
    instagramNotice: string;
    inProgressNotice: string;
    inProgressDefaultLabel: string;
    collabHeading: string;
    collabBody: string;
    collabCta: string;
    embeddedYoutube: string;
    openDirectlyYoutube: string;
    embeddedPlaylist: string;
    viewPlaylistYoutube: string;
    inspectFullscreen: string;
    inspectArchivePrefix: string;
    inspectArchiveSuffix: string;
    aspectRatioPreserved: string;
    originalAspectNote: string;
    openSourceFile: string;
    sourceShort: string;
    archiveDocumentation: string;
    additionalFrames: string;
    documentedImageArchive: string;
    unableToRenderPreview: string;
    closeViewerAria: string;
    prevImageAria: string;
    nextImageAria: string;
    prevShort: string;
    nextShort: string;
    viewerSuffix: string;
  };
  about: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    subtitle: string;
    downloadCv: string;
    exploreArchive: string;
    careerJourneyTitle: string;
    philosophyTitle: string;
    multidisciplinaryTitle: string;
    flexibleFrameworkEyebrow: string;
    workingApproachTitle: string;
    workingApproachSubtitle: string;
    whoWorkWithEyebrow: string;
    engagementFitTitle: string;
    engagementFitSubtitle: string;
    discussCollaboration: string;
    milestonesTitle: string;
    milestonesSubtitle: string;
    fullEmploymentTimeline: string;
  };
  expertise: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    subtitle: string;
    competenciesTitle: string;
    coreCapabilities: string;
    skillsTitle: string;
    skillsSubtitle: string;
    seeAppliedProjects: string;
    groundedIn: string;
  };
  experience: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    subtitle: string;
    employmentTitle: string;
    documentedCredits: string;
    communityTitle: string;
    programsDeveloped: string;
    teachingTitle: string;
    documentation: string;
    highlightsHeading: string;
    awardsTitle: string;
    judgingTitle: string;
    educationTitle: string;
    developmentTitle: string;
    certificate: string;
    certificateFallbackNote: string;
    certificateAlt: string;
    managedAccountsTitle: string;
  };
  contact: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    subtitle: string;
    invitationTitle: string;
    invitationBody: string;
    inquiryTracksTitle: string;
    inquiryTracksSubtitle: string;
    trackPrefix: string;
    subjectPrefix: string;
    whatToIncludeTitle: string;
    directEmailLabel: string;
    phoneLabel: string;
    directEmail: string;
    copyEmail: string;
    copiedEmail: string;
    copiedAnnouncement: string;
    locationLabel: string;
    socialLabel: string;
    downloadCv: string;
  };
  portrait: {
    sourcePortraitFile: string;
    fallbackSub: string;
  };
  notFound: {
    metaTitle: string;
    metaDescription: string;
    codeLabel: string;
    title: string;
    body: string;
    backHome: string;
    exploreWork: string;
  };
  footer: {
    positioning: string;
    location: string;
    navigationHeading: string;
    connectHeading: string;
    languageLabel: string;
    languageGroupAria: string;
    rights: string;
  };
}

export const SITE_COPY: Record<LanguageCode, SiteCopy> = {
  en: {
    nav: {
      home: 'Home',
      homeAria: 'MUFAI — Home',
      primaryNavAria: 'Primary Navigation',
      mobileNavAria: 'Mobile Navigation',
      openMenuAria: 'Open navigation menu',
      closeMenuAria: 'Close navigation menu',
      work: 'Work',
      about: 'About',
      expertise: 'Expertise',
      experience: 'Experience',
      contact: 'Contact',
    },
    hero: {
      eyebrow: 'Muhammad Fadilah Ikhwan · Jakarta, Indonesia · 8+ Years Experience',
      headline: 'Stories have the power to make things matter.',
      supporting: 'Creative Strategy. Visual Storytelling. Meaningful Work.',
      intro:
        'An independent multidisciplinary creative connecting research, creative strategy, filmmaking, and digital communication to turn complex ideas and real-world stories into purposeful films, campaigns, and brand experiences.',
      primaryCta: 'Explore Selected Works',
      secondaryCta: 'Get in Touch',
      heroFilmClassification: 'Documentary Film',
      heroFilmRole: 'Director, Writer, DoP',
      heroFilmAlt: 'Documentary film frame from Menanam Pohon Menanam Kehidupan by MUFAI',
      statYearsValue: '8+ Years',
      statYearsLabel: 'Multidisciplinary Practice',
      statArchiveLabel: 'Documented Archive Works',
      statDisciplinesValue: '6 Disciplines',
      statDisciplinesLabel: 'Strategy, Film, Digital & Community',
      statLocationValue: 'Jakarta, ID',
      statLocationLabel: 'Remote, Hybrid & On-Location',
    },
    home: {
      metaTitle: 'MUFAI — Creative Strategist, Filmmaker & Visual Storyteller',
      metaDescription:
        'Portfolio of Muhammad Fadilah Ikhwan (MUFAI), an independent multidisciplinary creative, documentary filmmaker, and creative producer in Jakarta, Indonesia.',
      curatedEyebrow: 'Curated Portfolio',
      selectedWorksTitle: 'Selected Works',
      selectedWorksSubtitle:
        'A curated selection spanning documentary cinema, investigative stories, commercial production, brand decks, and community initiatives.',
      viewFullArchive: 'View Complete Archive',
      inspectProject: 'Inspect Project',
      additionalWorksTitle: 'Additional Selected Works Across Disciplines',
      viewAllPrefix: 'View all',
      viewAllSuffix: 'works',
      aboutTitle: 'About MUFAI',
      readFullBio: 'Read Full Profile',
      practiceScopeEyebrow: 'Practice Scope',
      expertiseTitle: 'Areas of Expertise',
      expertiseIntro:
        'Multidisciplinary execution connecting research, narrative craft, production, and digital strategy.',
      exploreExpertise: 'Explore Capabilities',
      professionalHistoryEyebrow: 'Professional History',
      experienceTitle: 'Selected Experience',
      experienceIntro:
        'Full-time, freelance, contract, and internship engagements across startups, media, NGOs, and production studios.',
      viewTimeline: 'View Full Timeline',
      currentBadge: 'Current',
      collabEyebrow: 'Collaborations & Inquiries',
      collabTitle: 'Open for strategic, film, and multidisciplinary collaborations.',
      collabBody:
        'Available for remote and hybrid roles, documentary collaborations, creative production assignments, and project-based creative strategy.',
      collabPrimary: 'Start a Conversation',
      collabSecondary: 'Download CV (PDF)',
    },
    work: {
      metaTitle: 'Work Archive — MUFAI | Film, Documentary & Creative Strategy',
      metaDescription:
        'Complete archive of 66 documented projects by MUFAI (Muhammad Fadilah Ikhwan) across documentary film, journalism, social impact, commercial production, and digital strategy.',
      catalogLabelPrefix: 'Complete Portfolio Catalog ·',
      catalogLabelSuffix: 'Documented Works',
      title: 'Project Archive',
      subtitle:
        'Complete documented archive of films, documentary content, journalism, advocacy, brand communication, and community documentation.',
      viewModeAria: 'Archive View Mode',
      gridView: 'Grid',
      indexView: 'Index',
      filterCategoryAria: 'Filter by category',
      allCategories: 'All Categories',
      allYears: 'All Years',
      undatedLabel: 'Undated',
      yearFilterAria: 'Filter by year',
      sortOrderAria: 'Sort projects',
      sortFeatured: 'Featured First',
      sortNewest: 'Newest First',
      sortOldest: 'Oldest First',
      featuredOnly: 'Featured Only',
      allProjects: 'All Documented Works',
      searchPlaceholder: 'Search by title, role, or organization...',
      searchAria: 'Search documented projects',
      resetShort: 'Reset',
      resetFilters: 'Reset Filters',
      emptyTitle: 'No documented projects match the selected filters.',
      emptyBody: 'Try clearing the category, year, or search filter to explore the complete archive.',
      showingCount: 'Documented Projects',
      leadFeatured: 'Lead Featured',
      featuredBadge: 'Featured',
      inspectShort: 'Inspect',
      inspectProject: 'Inspect Project',
      archiveFileTag: 'Archive File',
      youtubeFilmTag: 'YouTube Film',
      youtubeSeriesTag: 'YouTube Series',
    },
    detail: {
      notFoundMetaTitle: 'Project Not Found — MUFAI Portfolio Archive',
      notFoundMetaDesc: "The requested project entry could not be found in MUFAI's portfolio archive.",
      notFoundTitle: 'Project entry not found',
      notFoundBody: 'This project URL does not match a documented entry in the archive.',
      backToWork: 'Back to Archive',
      archiveEntryLabel: 'Archive Entry',
      personalContribution: 'Personal Contribution',
      productionContext: 'Production & Context',
      year: 'Year',
      category: 'Category',
      classification: 'Archive Classification',
      organization: 'Organization / Context',
      role: 'Verified Role',
      sourceRole: 'Source Credit',
      status: 'Project Status',
      featuredBadge: 'Featured',
      overview: 'Project Overview',
      background: 'Background & Context',
      approach: 'Creative Approach',
      process: 'Production Process',
      output: 'Final Output & Format',
      collaborators: 'Verified Collaborators & Context',
      externalLinks: 'Verified Project Links',
      relatedWorks: 'Related Documented Works',
      viewAllInPrefix: 'View all in',
      previousProject: 'Previous Project',
      nextProject: 'Next Project',
      returnToArchive: 'Return to Work Archive',
      browseFullArchive: 'Browse Full Archive',
      driveNotice:
        'This project is archived via Google Drive. Open the verified external link below to access the source file directly.',
      instagramNotice:
        'This project is documented on Instagram. Open the verified external link below to view the published post or reel.',
      inProgressNotice:
        'In Progress — Editing & Preview. This documentary is currently in post-production and has a published preview on Instagram.',
      inProgressDefaultLabel: 'In Progress — Editing & Preview',
      collabHeading: 'Interested in collaborating on a similar film, campaign, or strategic project?',
      collabBody:
        'Discuss documentary production, visual storytelling, creative strategy, or multidisciplinary collaboration directly with MUFAI.',
      collabCta: 'Discuss a Project or Role',
      embeddedYoutube: 'Embedded from verified YouTube source',
      openDirectlyYoutube: 'Open directly on YouTube',
      embeddedPlaylist: 'Embedded from verified YouTube playlist',
      viewPlaylistYoutube: 'View Full Playlist on YouTube',
      inspectFullscreen: 'Inspect Fullscreen',
      inspectArchivePrefix: 'Inspect Archive (',
      inspectArchiveSuffix: 'Frames)',
      aspectRatioPreserved: 'Original Aspect Ratio Preserved',
      originalAspectNote: 'Original aspect ratio preserved',
      openSourceFile: 'Open Source File',
      sourceShort: 'Source',
      archiveDocumentation: 'Archive Documentation',
      additionalFrames: 'Additional Documented Frames',
      documentedImageArchive: 'Documented Image Archive',
      unableToRenderPreview:
        'Unable to render preview image directly. Use the source link below to open the original file.',
      closeViewerAria: 'Close image viewer',
      prevImageAria: 'Previous image',
      nextImageAria: 'Next image',
      prevShort: 'Prev',
      nextShort: 'Next',
      viewerSuffix: 'image viewer',
    },
    about: {
      metaTitle: 'About MUFAI — Muhammad Fadilah Ikhwan | Creative Strategist & Filmmaker',
      metaDescription:
        'Learn about Muhammad Fadilah Ikhwan (MUFAI): 8+ years across filmmaking, documentary production, visual storytelling, creative strategy, and digital communication.',
      title: 'About MUFAI',
      subtitle:
        'I develop ideas, shape stories, and create meaningful visual experiences.',
      downloadCv: 'Download CV (2026)',
      exploreArchive: 'Explore Archive',
      careerJourneyTitle: 'Career Journey',
      philosophyTitle: 'Creative Philosophy',
      multidisciplinaryTitle: 'Multidisciplinary Practice',
      flexibleFrameworkEyebrow: 'Flexible Framework',
      workingApproachTitle: 'Working Approach',
      workingApproachSubtitle:
        'A flexible working framework connecting inquiry, story framing, visual execution, and audience reach—adapted to each project’s scope and context.',
      whoWorkWithEyebrow: 'Who I Work With',
      engagementFitTitle: 'Engagement & Collaboration Fit',
      engagementFitSubtitle:
        'Organizations, teams, and initiatives aligned with MUFAI’s documented multidisciplinary experience.',
      discussCollaboration: 'Discuss Collaboration or Role',
      milestonesTitle: 'Selected Milestones',
      milestonesSubtitle: 'Verified progression documented from 2017 through 2026',
      fullEmploymentTimeline: 'Full Employment Timeline',
    },
    expertise: {
      metaTitle: 'Expertise — MUFAI | Creative Strategy, Film & Digital Communication',
      metaDescription:
        'Six multidisciplinary expertise areas by MUFAI: Creative Strategy & Brand Development, Film & Documentary Production, Visual Storytelling, Creative Production, Digital Communication, and Education & Community.',
      title: 'Expertise & Capabilities',
      subtitle:
        'Six interconnected practice areas grounded in eight-plus years of production, storytelling, and strategic digital execution.',
      competenciesTitle: 'Core Competencies',
      coreCapabilities: 'Core Capabilities',
      skillsTitle: 'Technical Tools & Platforms',
      skillsSubtitle: 'Documented production, design, marketing, web, and productivity stack',
      seeAppliedProjects: 'See Applied Projects',
      groundedIn: 'Documented Across',
    },
    experience: {
      metaTitle: 'Experience & Recognition — MUFAI | Professional Timeline',
      metaDescription:
        'Complete professional timeline of Muhammad Fadilah Ikhwan (MUFAI), including full-time, freelance, contract, internship roles, Komunitas Film Merakinoia leadership, workshops, and awards.',
      title: 'Experience & Recognition',
      subtitle:
        'Full professional timeline, community leadership, workshops, judging experience, and formal training.',
      employmentTitle: 'Professional Experience',
      documentedCredits: 'Documented Project Credits',
      communityTitle: 'Leadership & Community Experience',
      programsDeveloped: 'Programs Developed',
      teachingTitle: 'Teaching, Training & Knowledge Sharing',
      documentation: 'Documentation',
      highlightsHeading: 'Awards, Judging, Education & Professional Development',
      awardsTitle: 'Awards & Recognition',
      judgingTitle: 'Judging Experience',
      educationTitle: 'Education',
      developmentTitle: 'Professional Development',
      certificate: 'Certificate',
      certificateFallbackNote: 'Source certificate available via Google Drive link below.',
      certificateAlt:
        'Certificate of Excellence for Full-Stack Digital Marketing Bootcamp awarded to Muhammad Fadilah Ikhwan by Belajarlagi',
      managedAccountsTitle: 'Documented Social Media Channels Managed',
    },
    contact: {
      metaTitle: 'Contact — MUFAI | Collaborations, Creative Strategy & Filmmaking',
      metaDescription:
        'Contact Muhammad Fadilah Ikhwan (MUFAI) in Jakarta, Indonesia for creative strategy, documentary filmmaking, visual storytelling, and multidisciplinary collaborations.',
      title: 'Contact & Collaboration',
      subtitle:
        'Available for creative strategy, documentary filmmaking, visual storytelling, and multidisciplinary production collaborations.',
      invitationTitle: 'Let’s build meaningful work together.',
      invitationBody:
        'Interested in remote and hybrid roles, freelance and contract assignments, documentary collaborations, and project-based creative strategy in Indonesia and internationally.',
      inquiryTracksTitle: 'Direct Inquiry Tracks',
      inquiryTracksSubtitle:
        'Select a conversation track below to open an email pre-addressed to mufaiisme@gmail.com with a structured subject line.',
      trackPrefix: 'Track',
      subjectPrefix: 'Subject:',
      whatToIncludeTitle: 'What to Include',
      directEmailLabel: 'Direct Email',
      phoneLabel: 'Phone / WhatsApp',
      directEmail: 'Send Email',
      copyEmail: 'Copy Email Address',
      copiedEmail: 'Email Copied',
      copiedAnnouncement: 'copied to clipboard.',
      locationLabel: 'Base Location',
      socialLabel: 'Verified Profiles',
      downloadCv: 'Download CV (PDF)',
    },
    portrait: {
      sourcePortraitFile: 'Source Portrait File',
      fallbackSub: 'Portrait Archive — Source Reference',
    },
    notFound: {
      metaTitle: 'Page Not Found — MUFAI Portfolio',
      metaDescription:
        "The requested page could not be found. Explore MUFAI's portfolio archive, background, and contact information.",
      codeLabel: '404 · Route Not Found',
      title: 'This page does not exist in the portfolio.',
      body: 'Return to the homepage or browse the complete documented archive of projects.',
      backHome: 'Back to Home',
      exploreWork: 'Explore Work Archive',
    },
    footer: {
      positioning:
        'Muhammad Fadilah Ikhwan a.k.a Mufai — Independent Multidisciplinary Creative working across creative strategy, filmmaking, visual storytelling, and digital communication.',
      location: 'Jakarta, Indonesia',
      navigationHeading: 'Navigation',
      connectHeading: 'Connect & Archive',
      languageLabel: 'Language:',
      languageGroupAria: 'Language Preference',
      rights: 'MUFAI · Documented Portfolio Archive',
    },
  },
  id: {
    nav: {
      home: 'Beranda',
      homeAria: 'MUFAI — Beranda',
      primaryNavAria: 'Navigasi Utama',
      mobileNavAria: 'Navigasi Seluler',
      openMenuAria: 'Buka menu navigasi',
      closeMenuAria: 'Tutup menu navigasi',
      work: 'Karya',
      about: 'Tentang',
      expertise: 'Keahlian',
      experience: 'Pengalaman',
      contact: 'Kontak',
    },
    hero: {
      eyebrow: 'Muhammad Fadilah Ikhwan · Jakarta, Indonesia · Pengalaman 8+ Tahun',
      headline: 'Stories have the power to make things matter.',
      supporting: 'Strategi Kreatif. Penceritaan Visual. Karya Bermakna.',
      intro:
        'Kreator multidisiplin independen yang menghubungkan riset, strategi kreatif, pembuatan film, dan komunikasi digital untuk mengubah gagasan kompleks serta kisah nyata menjadi film, kampanye, dan pengalaman merek yang bermakna.',
      primaryCta: 'Jelajahi Karya Pilihan',
      secondaryCta: 'Hubungi',
      heroFilmClassification: 'Film Dokumenter',
      heroFilmRole: 'Sutradara, Penulis Naskah, DoP',
      heroFilmAlt: 'Cuplikan film dokumenter Menanam Pohon Menanam Kehidupan oleh MUFAI',
      statYearsValue: '8+ Tahun',
      statYearsLabel: 'Praktik Multidisiplin',
      statArchiveLabel: 'Karya Arsip Terdokumentasi',
      statDisciplinesValue: '6 Disiplin',
      statDisciplinesLabel: 'Strategi, Film, Digital & Komunitas',
      statLocationValue: 'Jakarta, ID',
      statLocationLabel: 'Remote, Hybrid & Di Lokasi',
    },
    home: {
      metaTitle: 'MUFAI — Ahli Strategi Kreatif, Pembuat Film & Pencerita Visual',
      metaDescription:
        'Portofolio Muhammad Fadilah Ikhwan (MUFAI), kreator multidisiplin independen, pembuat film dokumenter, dan produser kreatif di Jakarta, Indonesia.',
      curatedEyebrow: 'Portofolio Terkurasi',
      selectedWorksTitle: 'Karya Pilihan',
      selectedWorksSubtitle:
        'Kurasi karya meliputi film dokumenter, liputan investigasi, produksi komersial, dek komunikasi merek, dan inisiatif komunitas.',
      viewFullArchive: 'Lihat Arsip Lengkap',
      inspectProject: 'Lihat Karya',
      additionalWorksTitle: 'Karya Pilihan Tambahan Lintas Disiplin',
      viewAllPrefix: 'Lihat semua',
      viewAllSuffix: 'karya',
      aboutTitle: 'Tentang MUFAI',
      readFullBio: 'Baca Profil Lengkap',
      practiceScopeEyebrow: 'Cakupan Praktik',
      expertiseTitle: 'Bidang Keahlian',
      expertiseIntro:
        'Eksekusi multidisiplin yang menghubungkan riset, penulisan cerita, produksi, dan strategi digital.',
      exploreExpertise: 'Jelajahi Kapabilitas',
      professionalHistoryEyebrow: 'Rekam Jejak Profesional',
      experienceTitle: 'Pengalaman Pilihan',
      experienceIntro:
        'Penugasan penuh waktu, lepas, kontrak, dan magang di perusahaan rintisan, media, LSM, serta studio produksi.',
      viewTimeline: 'Lihat Linimasa Lengkap',
      currentBadge: 'Saat Ini',
      collabEyebrow: 'Kolaborasi & Pertanyaan',
      collabTitle: 'Terbuka untuk kolaborasi strategis, film, dan proyek multidisiplin.',
      collabBody:
        'Tersedia untuk peran remote dan hybrid, kolaborasi dokumenter, penugasan produksi kreatif, serta strategi kreatif berbasis proyek.',
      collabPrimary: 'Mulai Percakapan',
      collabSecondary: 'Unduh CV (PDF)',
    },
    work: {
      metaTitle: 'Arsip Karya — MUFAI | Film, Dokumenter & Strategi Kreatif',
      metaDescription:
        'Arsip lengkap 66 karya terdokumentasi oleh MUFAI (Muhammad Fadilah Ikhwan) di bidang film dokumenter, jurnalisme, dampak sosial, produksi komersial, dan strategi digital.',
      catalogLabelPrefix: 'Katalog Portofolio Lengkap ·',
      catalogLabelSuffix: 'Karya Terdokumentasi',
      title: 'Arsip Karya',
      subtitle:
        'Arsip terdokumentasi meliputi film, konten dokumenter, jurnalisme, advokasi, komunikasi merek, dan dokumentasi komunitas.',
      viewModeAria: 'Mode Tampilan Arsip',
      gridView: 'Kisi',
      indexView: 'Indeks',
      filterCategoryAria: 'Saring berdasarkan kategori',
      allCategories: 'Semua Kategori',
      allYears: 'Semua Tahun',
      undatedLabel: 'Tanpa Tahun',
      yearFilterAria: 'Saring berdasarkan tahun',
      sortOrderAria: 'Urutkan karya',
      sortFeatured: 'Pilihan Utama',
      sortNewest: 'Terbaru',
      sortOldest: 'Terlama',
      featuredOnly: 'Karya Pilihan',
      allProjects: 'Semua Karya',
      searchPlaceholder: 'Cari judul, peran, atau organisasi...',
      searchAria: 'Cari karya terdokumentasi',
      resetShort: 'Atur Ulang',
      resetFilters: 'Atur Ulang Filter',
      emptyTitle: 'Tidak ada karya terdokumentasi yang sesuai dengan filter.',
      emptyBody: 'Coba hapus filter kategori, tahun, atau pencarian untuk melihat seluruh arsip.',
      showingCount: 'Karya Terdokumentasi',
      leadFeatured: 'Pilihan Utama',
      featuredBadge: 'Pilihan',
      inspectShort: 'Lihat',
      inspectProject: 'Lihat Karya',
      archiveFileTag: 'Berkas Arsip',
      youtubeFilmTag: 'Film YouTube',
      youtubeSeriesTag: 'Seri YouTube',
    },
    detail: {
      notFoundMetaTitle: 'Karya Tidak Ditemukan — Arsip Portofolio MUFAI',
      notFoundMetaDesc: 'Entri karya yang diminta tidak ditemukan dalam arsip portofolio MUFAI.',
      notFoundTitle: 'Entri karya tidak ditemukan',
      notFoundBody: 'URL karya ini tidak sesuai dengan entri terdokumentasi dalam arsip.',
      backToWork: 'Kembali ke Arsip',
      archiveEntryLabel: 'Entri Arsip',
      personalContribution: 'Kontribusi Pribadi',
      productionContext: 'Produksi & Konteks',
      year: 'Tahun',
      category: 'Kategori',
      classification: 'Klasifikasi Arsip',
      organization: 'Organisasi / Konteks',
      role: 'Peran Terverifikasi',
      sourceRole: 'Kredit Sumber',
      status: 'Status Proyek',
      featuredBadge: 'Pilihan',
      overview: 'Ringkasan Karya',
      background: 'Latar Belakang & Konteks',
      approach: 'Pendekatan Kreatif',
      process: 'Proses Produksi',
      output: 'Hasil Akhir & Format',
      collaborators: 'Kolaborator & Konteks Terverifikasi',
      externalLinks: 'Tautan Karya Terverifikasi',
      relatedWorks: 'Karya Terkait',
      viewAllInPrefix: 'Lihat semua di',
      previousProject: 'Karya Sebelumnya',
      nextProject: 'Karya Berikutnya',
      returnToArchive: 'Kembali ke Arsip Karya',
      browseFullArchive: 'Jelajahi Arsip Lengkap',
      driveNotice:
        'Karya ini diarsipkan melalui Google Drive. Buka tautan eksternal terverifikasi di bawah untuk mengakses berkas sumber.',
      instagramNotice:
        'Karya ini didokumentasikan di Instagram. Buka tautan eksternal terverifikasi di bawah untuk melihat unggahan atau reel.',
      inProgressNotice:
        'Dalam Proses — Penyuntingan & Pratinjau. Film dokumenter ini sedang dalam tahap pascaproduksi dan memiliki pratinjau di Instagram.',
      inProgressDefaultLabel: 'Dalam Proses — Penyuntingan & Pratinjau',
      collabHeading: 'Tertarik berkolaborasi dalam film, kampanye, atau proyek strategis serupa?',
      collabBody:
        'Diskusikan kebutuhan produksi dokumenter, penceritaan visual, strategi kreatif, atau kolaborasi multidisiplin secara langsung bersama MUFAI.',
      collabCta: 'Diskusikan Proyek atau Peran',
      embeddedYoutube: 'Disematkan dari sumber YouTube terverifikasi',
      openDirectlyYoutube: 'Buka langsung di YouTube',
      embeddedPlaylist: 'Disematkan dari playlist YouTube terverifikasi',
      viewPlaylistYoutube: 'Lihat Playlist Lengkap di YouTube',
      inspectFullscreen: 'Lihat Layar Penuh',
      inspectArchivePrefix: 'Lihat Arsip (',
      inspectArchiveSuffix: 'Bingkai)',
      aspectRatioPreserved: 'Rasio Aspek Asli Dipertahankan',
      originalAspectNote: 'Rasio aspek asli dipertahankan',
      openSourceFile: 'Buka Berkas Sumber',
      sourceShort: 'Sumber',
      archiveDocumentation: 'Dokumentasi Arsip',
      additionalFrames: 'Bingkai Dokumentasi Tambahan',
      documentedImageArchive: 'Arsip Gambar Terdokumentasi',
      unableToRenderPreview:
        'Pratinjau gambar tidak dapat ditampilkan langsung. Gunakan tautan sumber di bawah untuk membuka berkas asli.',
      closeViewerAria: 'Tutup penampil gambar',
      prevImageAria: 'Gambar sebelumnya',
      nextImageAria: 'Gambar berikutnya',
      prevShort: 'Sblm',
      nextShort: 'Brkt',
      viewerSuffix: 'penampil gambar',
    },
    about: {
      metaTitle: 'Tentang MUFAI — Muhammad Fadilah Ikhwan | Ahli Strategi Kreatif & Pembuat Film',
      metaDescription:
        'Profil Muhammad Fadilah Ikhwan (MUFAI): pengalaman lebih dari 8 tahun di bidang pembuatan film, produksi dokumenter, penceritaan visual, strategi kreatif, dan komunikasi digital.',
      title: 'Tentang MUFAI',
      subtitle:
        'Saya mengembangkan gagasan, membentuk cerita, dan menciptakan pengalaman visual yang bermakna.',
      downloadCv: 'Unduh CV (2026)',
      exploreArchive: 'Jelajahi Arsip',
      careerJourneyTitle: 'Perjalanan Karier',
      philosophyTitle: 'Filosofi Kreatif',
      multidisciplinaryTitle: 'Praktik Multidisiplin',
      flexibleFrameworkEyebrow: 'Kerangka Fleksibel',
      workingApproachTitle: 'Pendekatan Kerja',
      workingApproachSubtitle:
        'Kerangka kerja fleksibel yang menghubungkan riset, perumusan cerita, produksi visual, dan distribusi audiens—disesuaikan dengan konteks tiap proyek.',
      whoWorkWithEyebrow: 'Mitra Kolaborasi',
      engagementFitTitle: 'Kesesuaian Kolaborasi & Penugasan',
      engagementFitSubtitle:
        'Organisasi, tim, dan inisiatif yang selaras dengan pengalaman multidisiplin MUFAI yang terdokumentasi.',
      discussCollaboration: 'Diskusikan Kolaborasi atau Peran',
      milestonesTitle: 'Tonggak Pilihan',
      milestonesSubtitle: 'Perkembangan terverifikasi yang terdokumentasi dari 2017 hingga 2026',
      fullEmploymentTimeline: 'Linimasa Pekerjaan Lengkap',
    },
    expertise: {
      metaTitle: 'Keahlian — MUFAI | Strategi Kreatif, Film & Komunikasi Digital',
      metaDescription:
        'Enam bidang keahlian multidisiplin MUFAI: Strategi Kreatif & Pengembangan Merek, Produksi Film & Dokumenter, Penceritaan Visual, Produksi Kreatif, Komunikasi Digital, serta Edukasi & Komunitas.',
      title: 'Keahlian & Kapabilitas',
      subtitle:
        'Enam bidang praktik yang saling terhubung berdasarkan pengalaman lebih dari delapan tahun dalam produksi, penceritaan, dan eksekusi digital strategis.',
      competenciesTitle: 'Kompetensi Inti',
      coreCapabilities: 'Kapabilitas Inti',
      skillsTitle: 'Perangkat & Platform Teknis',
      skillsSubtitle: 'Rangkaian perangkat produksi, desain, pemasaran, web, dan produktivitas terdokumentasi',
      seeAppliedProjects: 'Lihat Karya Terkait',
      groundedIn: 'Terdokumentasi Di',
    },
    experience: {
      metaTitle: 'Pengalaman & Penghargaan — MUFAI | Linimasa Profesional',
      metaDescription:
        'Linimasa profesional lengkap Muhammad Fadilah Ikhwan (MUFAI), mencakup peran penuh waktu, lepas, kontrak, magang, kepemimpinan Komunitas Film Merakinoia, lokakarya, dan penghargaan.',
      title: 'Pengalaman & Penghargaan',
      subtitle:
        'Linimasa profesional lengkap, kepemimpinan komunitas, pelatihan, pengalaman juri, dan pendidikan formal.',
      employmentTitle: 'Pengalaman Profesional',
      documentedCredits: 'Kredit Karya Terdokumentasi',
      communityTitle: 'Kepemimpinan & Pengalaman Komunitas',
      programsDeveloped: 'Program yang Dikembangkan',
      teachingTitle: 'Pengajaran, Pelatihan & Berbagi Pengetahuan',
      documentation: 'Dokumentasi',
      highlightsHeading: 'Penghargaan, Penjurian, Pendidikan & Pengembangan Profesional',
      awardsTitle: 'Penghargaan & Pengakuan',
      judgingTitle: 'Pengalaman Menjadi Juri',
      educationTitle: 'Pendidikan',
      developmentTitle: 'Pengembangan Profesional',
      certificate: 'Sertifikat',
      certificateFallbackNote: 'Berkas sertifikat sumber tersedia melalui tautan Google Drive di bawah.',
      certificateAlt:
        'Sertifikat Kelulusan Terbaik Full-Stack Digital Marketing Bootcamp atas nama Muhammad Fadilah Ikhwan oleh Belajarlagi',
      managedAccountsTitle: 'Akun Media Sosial yang Dikelola',
    },
    contact: {
      metaTitle: 'Kontak — MUFAI | Kolaborasi, Strategi Kreatif & Pembuatan Film',
      metaDescription:
        'Hubungi Muhammad Fadilah Ikhwan (MUFAI) di Jakarta, Indonesia untuk strategi kreatif, pembuatan film dokumenter, penceritaan visual, dan kolaborasi multidisiplin.',
      title: 'Kontak & Kolaborasi',
      subtitle:
        'Terbuka untuk strategi kreatif, pembuatan film dokumenter, penceritaan visual, dan kolaborasi produksi multidisiplin.',
      invitationTitle: 'Mari membangun karya yang bermakna bersama.',
      invitationBody:
        'Terbuka untuk peran remote dan hybrid, penugasan freelance dan kontrak, kolaborasi dokumenter, serta strategi kreatif berbasis proyek di Indonesia maupun internasional.',
      inquiryTracksTitle: 'Jalur Pertanyaan Langsung',
      inquiryTracksSubtitle:
        'Pilih topik di bawah untuk membuka draf email langsung ke mufaiisme@gmail.com dengan subjek terstruktur.',
      trackPrefix: 'Jalur',
      subjectPrefix: 'Subjek:',
      whatToIncludeTitle: 'Informasi yang Sebaiknya Disertakan',
      directEmailLabel: 'Email Langsung',
      phoneLabel: 'Telepon / WhatsApp',
      directEmail: 'Kirim Email',
      copyEmail: 'Salin Alamat Email',
      copiedEmail: 'Email Disalin',
      copiedAnnouncement: 'disalin ke papan klip.',
      locationLabel: 'Lokasi Basis',
      socialLabel: 'Profil Terverifikasi',
      downloadCv: 'Unduh CV (PDF)',
    },
    portrait: {
      sourcePortraitFile: 'Berkas Sumber Potret',
      fallbackSub: 'Arsip Potret — Referensi Sumber',
    },
    notFound: {
      metaTitle: 'Halaman Tidak Ditemukan — Portofolio MUFAI',
      metaDescription:
        'Halaman yang diminta tidak ditemukan. Jelajahi arsip karya, profil, dan kontak MUFAI.',
      codeLabel: '404 · Rute Tidak Ditemukan',
      title: 'Halaman ini tidak tersedia di dalam portofolio.',
      body: 'Kembali ke beranda atau telusuri arsip lengkap karya terdokumentasi.',
      backHome: 'Kembali ke Beranda',
      exploreWork: 'Jelajahi Arsip Karya',
    },
    footer: {
      positioning:
        'Muhammad Fadilah Ikhwan a.k.a Mufai — Kreator Multidisiplin Independen di bidang strategi kreatif, pembuatan film, penceritaan visual, dan komunikasi digital.',
      location: 'Jakarta, Indonesia',
      navigationHeading: 'Navigasi',
      connectHeading: 'Terhubung & Arsip',
      languageLabel: 'Bahasa:',
      languageGroupAria: 'Preferensi Bahasa',
      rights: 'MUFAI · Arsip Portofolio Terdokumentasi',
    },
  },
};
