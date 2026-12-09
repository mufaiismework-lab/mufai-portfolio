import type {
  ExperienceItem,
  ExpertiseArea,
  ManagedAccount,
  SkillGroup,
  TeachingItem,
} from '../types/portfolio';

export const PROFILE_META = {
  brand: 'MUFAI',
  fullName: 'Muhammad Fadilah Ikhwan',
  positioning: 'Independent Multidisciplinary Creative',
  descriptor: 'Creative Strategist | Filmmaker | Visual Storyteller | Creative Producer',
  location: 'Jakarta, Indonesia',
  experienceSpan: '8+ years',
  phone: '+62 813-6744-2868',
  email: 'mufaiisme@gmail.com',
  website: 'https://mufaiisme-works.netlify.app/',
  linkedin: 'https://www.linkedin.com/in/mufai',
  instagram: 'https://www.instagram.com/mufaiisme/',
  cvPdfPath: '/assets/MUFAI-CV-2026.pdf',
  mainStatement: 'I develop ideas, shape stories, and create meaningful visual experiences.',
  headline: 'Stories have the power to make things matter.',
  supporting: 'Creative Strategy. Visual Storytelling. Meaningful Work.',
  professionalSummary:
    'Independent multidisciplinary creative with 8+ years of experience across filmmaking, documentary production, visual storytelling, creative content, brand development, and digital marketing. Combines hands-on production experience with strategic work in content development, creative campaigns, digital products, websites, and marketing funnels. Has worked with media organizations, NGOs, creative teams, communities, and business initiatives across research, story development, directing, cinematography, editing, creative planning, and project coordination. Interested in remote and hybrid roles, freelance and contract assignments, documentary collaborations, and project-based creative strategy.',
  aboutIntro: [
    'I am an independent multidisciplinary creative with more than eight years of experience across filmmaking, documentary production, visual storytelling, creative content, brand development, and digital marketing.',
    'My practice combines creative execution with strategic thinking, from understanding the context behind an idea to developing stories, producing visual content, and shaping digital communication.',
  ],
  philosophy: [
    'The creative process begins with understanding people, ideas, and context before translating them into meaningful stories, visual experiences, and communication strategies.',
    'Rather than separating strategy from production, I work across the entire arc: field research, narrative framing, cinematography, editing, creative planning, and digital distribution.',
  ],
  portraitDriveIds: [
    '16RdSDeyTvWlJnKiiVgEYJTQfyYBBoHeR',
    '1JQrCOkuYnacRsD8EU769qlFCieJVLnBR',
    '1e-L71WWJPvAJN-iWljh7dovJPKAnlgci',
    '1laF4_DI1pL5NWzQ2IHTQCGLcTCfJEQHk',
  ],
};

export const CORE_COMPETENCIES: string[] = [
  'Creative Strategy & Brand Development',
  'Documentary & Film Production',
  'Visual Storytelling',
  'Creative Direction',
  'Content Strategy',
  'Digital Marketing',
  'Campaign Development',
  'Production Management',
  'Social Media',
  'Website & Funnel Development',
  'Team Collaboration',
  'Workshop & Curriculum Development',
];

export const TEACHING_CURRICULUM_NOTE =
  'Developed learning materials and workshop curricula independently based on practical experience and subject knowledge.';

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'self-healing-transformation',
    organization: 'Self Healing Transformation',
    role: 'Co-Founder, Strategic & Operations Lead',
    employmentType: 'Full Time',
    location: 'Jakarta Pusat, Indonesia',
    period: 'Oct 2024 – Present',
    responsibilities: [
      'Contribute to business and strategic development, including brand positioning, business direction, and new offerings.',
      'Develop creative and content strategies across social media, campaigns, and the public-facing profile of the organization and its lead expert.',
      'Plan and support digital marketing initiatives, including Meta advertising, audience development, landing pages, and marketing funnels.',
      'Develop digital products and supporting customer journeys, including product positioning, content structure, and go-to-market considerations.',
      'Build and maintain digital infrastructure, including websites and landing pages, and coordinate operational and creative requirements.',
      'Contribute to creative direction and content production, translating subject matter and real-life stories into accessible communication.',
    ],
  },
  {
    id: 'pt-saint-technologies',
    organization: 'PT Saint Technologies Indonesia',
    role: 'Creative Content & Marketing',
    employmentType: 'Full Time',
    location: 'Jakarta Utara, Indonesia',
    period: 'Oct 2024 – Sep 2025',
    responsibilities: [
      'Served as the creative point of contact for content production, class documentation, and digital advertising initiatives.',
      'Developed digital marketing strategies to generate leads and attract paid program participants.',
      'Monitored advertising performance through Meta Business Suite and identified opportunities to improve campaign outcomes.',
      'Collaborated with speakers to develop engaging and interactive class materials.',
      'Researched and developed real-life inspirational stories into documentary-style content.',
      'Oversaw content production from creative concept and scriptwriting through filming and post-production coordination.',
      'Managed production workflows, team coordination, and budgets to support efficient delivery and content quality.',
      'Developed campaign concepts and content distribution approaches to support brand awareness, audience engagement, and conversion objectives.',
      'Mentored interns in content production and digital marketing practices.',
    ],
    selectedCredits: [
      '“TAK ADA YANG MENDUGA! Perjalanan MANTAN BERANDAL Menjadi Seorang HEALER!” — Director, Writer, Director of Photography, and Editor',
      '“SIAPA SANGKA? Raup OMZET 40 JUTA/HARI dari Bisnis PARFUM yang Lagi Naik Daun!” — Director, Writer, Director of Photography, and Editor',
    ],
  },
  {
    id: 'mufai-work',
    organization: 'MUFAI Work',
    role: 'Independent Filmmaker & Multidisciplinary Creative',
    employmentType: 'Freelance',
    location: 'Indonesia',
    period: 'Apr 2018 – Present',
    responsibilities: [
      'Independent professional practice encompassing freelance, personal, and collaborative projects.',
      'Develop independent, freelance, and collaborative creative projects across film, documentary, photography, visual content, and digital communication.',
      'Manage film and video workflows from research, concept development, and pre-production through production and post-production.',
      'Collaborate with clients, creative teams, communities, and partner organizations to shape stories, visual concepts, and content outputs.',
      'Undertake creative strategy, content development, and digital communication assignments based on project needs.',
      'Design and deliver workshops, mentoring sessions, and learning materials in filmmaking, visual storytelling, digital media, and video production.',
    ],
  },
  {
    id: 'rakyat-digital',
    organization: 'Rakyat Digital',
    role: 'Digital Creator',
    employmentType: 'Freelance',
    location: 'Aceh Tamiang, Aceh',
    period: 'Mar 2024 – Jul 2024',
    responsibilities: [
      'Created and curated articles, videos, infographics, and visual assets for digital news and social media channels.',
      'Developed content ideas and maintained consistency with editorial relevance, accuracy, audience needs, and brand style.',
      'Contributed to content planning and calendar management, and reviewed available performance data to inform content adjustments.',
      'Collaborated with the team to integrate written and visual storytelling across digital formats.',
    ],
    selectedCredits: ['Director of Photography and Editor for TamiangTalks'],
  },
  {
    id: 'anatman-pictures',
    organization: 'Anatman Pictures',
    role: 'Cinematographer & Video Editor',
    employmentType: 'Internship',
    location: 'Jakarta Selatan, Indonesia',
    period: 'Nov 2022 – Jan 2023',
    responsibilities: [
      'Prepared cameras, lighting, and production equipment for documentary and commercial projects.',
      'Captured footage and supported visual execution in line with the director’s and production team’s creative direction.',
      'Edited footage, including cutting, color grading, and visual effects, to support narrative and production objectives.',
      'Collaborated with directors, producers, and crew members and contributed cinematography and editing suggestions.',
    ],
    selectedCredits: [
      '“Selayang Kisah Edisi Natal” — Writer, Director of Photography, and Editor',
    ],
  },
  {
    id: 'perempuan-aman',
    organization: 'PEREMPUAN AMAN',
    role: 'Videographer, Digital Creator & Video Editor',
    employmentType: 'Freelance',
    location: 'Kota Bogor, Jawa Barat',
    period: 'Aug 2022 – Nov 2022',
    responsibilities: [
      'Produced video content documenting activities and issues affecting Indigenous Women of Nusantara.',
      'Developed and edited documentary, interview, and promotional content for organizational campaigns and public awareness.',
      'Worked with internal teams and Indigenous communities to gather material and understand community perspectives.',
      'Helped ensure that stories and content reflected community values and were communicated respectfully.',
    ],
    selectedCredits: [
      'Editing “Capaian PEREMPUAN AMAN” and cinematography/editing for various other content',
    ],
  },
  {
    id: 'international-animal-rescue',
    organization: 'International Animal Rescue',
    role: 'Digital Creator & Multimedia Specialist',
    employmentType: 'Contract',
    location: 'Kota Bogor, Jawa Barat',
    period: 'Jan 2022 – Jul 2022',
    responsibilities: [
      'Produced video, photography, infographics, and written content for wildlife protection and habitat conservation campaigns.',
      'Managed and updated website, social media, and other digital channels with relevant multimedia content.',
      'Reviewed available digital analytics to monitor audience engagement and inform content improvements.',
      'Collaborated with internal teams, wildlife experts, and external partners on multimedia planning and production.',
      'Supported relationships with communities and supporters to extend campaign communication and reach.',
    ],
  },
  {
    id: 'indonesia-nature-film-society',
    organization: 'Indonesia Nature Film Society',
    role: 'Documentary Filmmaker',
    employmentType: 'Full Time',
    location: 'Kota Bogor, Jawa Barat',
    period: 'Sep 2019 – Nov 2021',
    note: 'Identified in CV as a business unit of Rekam Nusantara Foundation.',
    responsibilities: [
      'Conducted research into Indonesia’s natural and cultural heritage and developed documentary concepts from research findings.',
      'Contributed to documentary production from story development and scriptwriting through directing, cinematography, editing, and post-production.',
      'Coordinated shoots, production teams, and budgets in line with project requirements.',
      'Worked with communities and partner organizations during research and production.',
      'Supported film distribution and promotion through collaboration with media platforms, festivals, and public-relations partners.',
    ],
    selectedCredits: [
      '“Masa Depan Kaloy” (Director, Writer, Director of Photography, Editor)',
      '“Ekowisata Citalahab” (Director of Photography, Editor)',
      '“Penjaga Asa Gunung Ciremai” (Director of Photography, Editor)',
      '“Menari Untuk Tubuh dan Bumi” (Director of Photography, Editor)',
      '“Menanam Pohon Menanam Kehidupan” (Director, Writer, Director of Photography)',
    ],
  },
  {
    id: 'studio-lapan-belas-id',
    organization: 'Studio Lapan Belas ID',
    role: 'Videographer, Photographer & Editor',
    employmentType: 'Full Time',
    location: 'Aceh Tamiang, Aceh',
    period: 'Sep 2018 – Dec 2018',
    responsibilities: [
      'Photographed and filmed wedding ceremonies and related events, capturing key moments for client deliverables.',
      'Worked with wedding organizers and clients to understand documentation preferences and production requirements.',
      'Edited footage into wedding highlight videos and processed photographs for final albums.',
      'Incorporated client feedback and revisions while maintaining studio quality standards.',
    ],
  },
  {
    id: 'media-mandiri-advertising',
    organization: 'Media Mandiri Advertising',
    role: 'Graphic Designer',
    employmentType: 'Full Time',
    location: 'Aceh Tamiang, Aceh',
    period: 'Jul 2018 – Sep 2018',
    responsibilities: [
      'Designed print and graphic materials based on client requirements and brand identity.',
      'Prepared artwork for print production, including banners, large-format signage, business cards, and related collateral.',
      'Coordinated with clients, marketing personnel, project managers, and production teams to refine designs and meet technical specifications.',
      'Managed multiple design assignments and revisions against agreed timelines and budgets.',
    ],
  },
  {
    id: 'pt-lativi-mediakarya-tvone',
    organization: 'PT Lativi Mediakarya (tvOne)',
    role: 'Camera Person & Video Editor',
    employmentType: 'Internship',
    location: 'Kota Medan, Sumatera Utara',
    period: 'Oct 2017 – Jan 2018',
    responsibilities: [
      'Operated cameras for news and sports coverage, managing framing, lighting, and camera angles in field and broadcast settings.',
      'Prepared and maintained equipment for live broadcasts and field production.',
      'Edited footage using Adobe Premiere Pro and/or Final Cut Pro, integrating visuals, graphics, sound, and music in line with broadcast standards.',
      'Collaborated with journalists, producers, and technical crews and supported media file management and backups.',
    ],
  },
];

export const EXPERTISE_AREAS: ExpertiseArea[] = [
  {
    id: 'creative-strategy',
    index: '01',
    title: 'Creative Strategy & Brand Development',
    summary:
      'Translating organizational vision, audience insights, and market realities into clear brand positioning, campaign architecture, and structured content systems.',
    capabilities: [
      'Brand positioning & business direction support',
      'Creative planning & campaign concept development',
      'Content strategy & editorial calendar systems',
      'Digital product positioning & go-to-market structure',
      'Public-facing communication strategy for organizations and experts',
    ],
    groundedRoles: [
      'Self Healing Transformation (Co-Founder, Strategic & Operations Lead)',
      'PT Saint Technologies Indonesia (Creative Content & Marketing)',
      'MUFAI Work (Freelance Creative Strategy)',
    ],
  },
  {
    id: 'film-documentary',
    index: '02',
    title: 'Film & Documentary Production',
    summary:
      'End-to-end documentary and narrative film execution—from field research and scriptwriting to directing, cinematography, editing, color grading, and distribution.',
    capabilities: [
      'Field research & documentary story development',
      'Scriptwriting, synopsis design, & narrative structure',
      'Directing & Director of Photography (DoP)',
      'Offline/online editing, color grading, & audio mixing',
      'Festival & media platform distribution coordination',
    ],
    groundedRoles: [
      'Indonesia Nature Film Society (Documentary Filmmaker)',
      'Anatman Pictures (Cinematographer & Video Editor)',
      'MUFAI Work (Independent Filmmaker)',
    ],
  },
  {
    id: 'visual-storytelling',
    index: '03',
    title: 'Visual Storytelling',
    summary:
      'Human-centered visual narratives grounded in respectful community engagement, observational journalism, interviews, and documentary photography.',
    capabilities: [
      'Documentary & inspirational profile storytelling',
      'Community-centered & Indigenous storytelling',
      'Interview framing & observational camera work',
      'Editorial, conservation, & event photography',
      'Broadcast-standard news and field visual reporting',
    ],
    groundedRoles: [
      'PEREMPUAN AMAN (Videographer, Digital Creator & Video Editor)',
      'International Animal Rescue (Digital Creator & Multimedia Specialist)',
      'PT Lativi Mediakarya / tvOne (Camera Person & Video Editor)',
    ],
  },
  {
    id: 'creative-production',
    index: '04',
    title: 'Creative Production',
    summary:
      'Coordinating crews, equipment, schedules, and budgets from pre-production planning through on-set execution and post-production delivery.',
    capabilities: [
      'Creative direction & visual execution alignment',
      'Production workflow planning & shoot coordination',
      'Crew, speaker, and partner organization coordination',
      'Budget tracking & multi-deliverable quality control',
      'Camera, lighting, and field production setup',
    ],
    groundedRoles: [
      'PT Saint Technologies Indonesia (Production Workflows & Budgets)',
      'Indonesia Nature Film Society (Shoots, Teams & Budgets)',
      'Anatman Pictures (Commercial & Documentary Sets)',
    ],
  },
  {
    id: 'digital-communication',
    index: '05',
    title: 'Digital Communication & Marketing',
    summary:
      'Connecting storytelling with measurable audience journeys across social media channels, Meta & TikTok advertising, websites, landing pages, and marketing funnels.',
    capabilities: [
      'Meta Ads Manager, Meta Business Suite, & TikTok Ads Manager',
      'Meta Pixel & Conversions API (CAPI) tracking setup',
      'Website & landing page development (WordPress, Elementor)',
      'Marketing funnels & lead-generation customer journeys',
      'Performance review across analytics & content channels',
    ],
    groundedRoles: [
      'Self Healing Transformation (Digital Infrastructure & Funnels)',
      'PT Saint Technologies Indonesia (Lead Generation & Meta Ads)',
      'Rakyat Digital (Digital News & Social Media)',
    ],
  },
  {
    id: 'education-community',
    index: '06',
    title: 'Education & Community',
    summary:
      'Building collaborative audiovisual spaces, designing practical curricula, mentoring interns and emerging creators, and facilitating public film screenings.',
    capabilities: [
      'Community founding, governance, & program architecture',
      'Filmmaking, camera, & video editing workshops',
      'Digital media mentoring for communities & interns',
      'Public & small-format film screening initiatives',
      'Photography competition judging & structured rubric evaluation',
    ],
    groundedRoles: [
      'Komunitas Film Merakinoia (Founder & Leader)',
      'FLS2N District/City Level (Photography Judge)',
      'PEREMPUAN AMAN, UKMS Titik, Akademi Kreator Muda, Coffee Care',
    ],
  },
];

export const COMMUNITY_LEADERSHIP = {
  organization: 'Komunitas Film Merakinoia',
  role: 'Founder & Leader',
  location: 'Aceh Tamiang, Aceh',
  period: 'Sep 2022 – Sep 2024',
  summary:
    'Established the community’s vision, mission, and organizational structure as a collaborative space for audiovisual learning and production, leading approximately 12–15 active members.',
  highlights: [
    'Led strategic planning and coordinated resources, members, partners, and stakeholders.',
    'Organized workshops, film discussions, screenings, and collaborative activities to support member learning and community participation.',
    'Supported community collaborations, including the short film “Pekaba Warisan Atok”.',
  ],
  programs: [
    { name: 'BERTAMU', description: 'Learning sessions for audiovisual and creative exchange.' },
    { name: 'MERAMU', description: 'Internal bonding and collaborative community development.' },
    { name: 'BIOSKOP RAKYAT', description: 'Public film screenings for wider community audiences.' },
    { name: 'BIOSKOP MINI', description: 'Small-format screening and discussion initiative.' },
  ],
};

export const TEACHING_AND_TRAINING: TeachingItem[] = [
  {
    id: 'ukms-titik',
    role: 'Speaker',
    title: 'Workshop on Job Descriptions, Synopses, and Camera Techniques',
    organizer: 'UKMS Titik, University of Jember',
    date: '17 August 2021',
    documentationUrl: 'https://drive.google.com/file/d/1GLdR3BrYUdsufy7dRDfGgd4eTvPzSLnE/view?usp=sharing',
  },
  {
    id: 'perempuan-aman-training',
    role: 'Mentor',
    title: 'Digital Media Training for Indigenous Women',
    organizer: 'PEREMPUAN AMAN',
    date: '22–23 and 29 November 2021',
    documentationUrl: 'https://drive.google.com/file/d/1YN7uhUvo9LbjoU0rw11pKWLvjqQYyUdX/view?usp=sharing',
  },
  {
    id: 'akademi-kreator-muda',
    role: 'Instructor',
    title: 'Akademi Kreator Muda Tradisi Lisan (Video Making and Editing Session)',
    organizer: 'Langsa',
    date: '4 January 2024',
  },
  {
    id: 'aneska-coffee',
    role: 'Instructor',
    title: 'Video Shooting & Editing Workshop',
    organizer: 'Aneska Coffee',
    date: '21 January 2024',
  },
  {
    id: 'coffee-care',
    role: 'Speaker',
    title: 'Mastering Cinematic Aesthetics for Compelling Visual Content in the Digital Era',
    organizer: 'Merakinoia x Coffee Care',
    date: '26 June 2024',
    documentationUrl: 'https://www.instagram.com/p/C8sDG8JSKls/',
  },
];

export const AWARDS_AND_JUDGING = {
  award: {
    title: '1st Place — Short Film',
    event: 'Festival dan Lomba Seni Siswa Nasional (FLS2N), Aceh Provincial Level',
    date: 'July 2017',
  },
  judging: {
    role: 'Photography Judge',
    event: 'Festival dan Lomba Seni Siswa Nasional (FLS2N), District/City Level',
    date: 'May 2023',
    criteria:
      'Evaluated Photo Story submissions across narrative clarity and context (30%), photographic aesthetics (30%), technical photography (25%), and originality (15%).',
    documentationUrl: 'https://drive.google.com/file/d/14I5Esmxfcvdm2RJ1sH54lJfDce72r_Qd/view?usp=sharing',
  },
  education: {
    school: 'SMK Negeri 1 Karang Baru',
    major: 'Multimedia',
    period: '2015 – 2018',
    location: 'Aceh Tamiang, Aceh',
  },
  professionalDevelopment: {
    title: 'Full-Stack Digital Marketing Bootcamp',
    organizer: 'Belajarlagi',
    date: 'Completed 23 May 2026',
    certificateUrl: 'https://drive.google.com/file/d/1XPGZ5QGuYin7gd7B_tHprQrF6wYA7FMQ/view?usp=sharing',
  },
};

export const TECHNICAL_SKILLS: SkillGroup[] = [
  {
    category: 'Film & Post-Production',
    items: [
      'Adobe Premiere Pro',
      'Final Cut Pro',
      'DaVinci Resolve',
      'Adobe After Effects',
      'Adobe Audition',
      'CapCut',
      'Video Compositing',
      'Motion Graphics',
      'Color Grading',
      'Audio Recording',
    ],
  },
  {
    category: 'Cinematography & Production',
    items: [
      'Camera Operation & Settings',
      'Lighting Setup',
      'Cinematography',
      'Photography',
      'Production Workflows',
    ],
  },
  {
    category: 'Graphic Design & Photography',
    items: [
      'Adobe Photoshop',
      'Adobe Illustrator',
      'Adobe Lightroom',
      'Adobe InDesign',
      'Canva',
      'CorelDRAW',
    ],
  },
  {
    category: 'Digital Marketing & Tracking',
    items: [
      'Meta Ads Manager',
      'Meta Business Suite',
      'TikTok Ads Manager',
      'Meta Pixel',
      'Conversions API (CAPI)',
    ],
  },
  {
    category: 'Web & Content Platforms',
    items: [
      'WordPress',
      'Elementor',
      'cPanel / Hosting Management',
      'Instagram Professional Dashboard',
      'TikTok Analytics',
      'YouTube Studio',
      'Facebook Page Management',
      'WhatsApp Business',
    ],
  },
  {
    category: 'Productivity & AI Tools',
    items: [
      'Google Workspace',
      'Microsoft Office',
      'Trello',
      'Google Sheets',
      'Google Slides',
      'ChatGPT',
      'Google AI Studio',
      'Google Gemini',
    ],
  },
];

export const MANAGED_ACCOUNTS: ManagedAccount[] = [
  {
    name: 'Self Healing Transformation',
    platform: 'Instagram',
    handle: '@selfhealingtransformation',
    url: 'https://www.instagram.com/selfhealingtransformation/',
  },
  {
    name: 'Opa Jose Sualang',
    platform: 'Instagram',
    handle: '@opa.josesualang',
    url: 'https://www.instagram.com/opa.josesualang/',
  },
  {
    name: 'Opa Jose Sualang',
    platform: 'TikTok',
    handle: '@opa.josesualang',
    url: 'https://www.tiktok.com/@opa.josesualang',
  },
  {
    name: 'RM Ayu Kramat Kwitang',
    platform: 'Instagram',
    handle: '@rmayu.kramatkwitang',
    url: 'https://www.instagram.com/rmayu.kramatkwitang/',
  },
  {
    name: 'RM Ayu Kramat Kwitang',
    platform: 'TikTok',
    handle: '@rmayu.kramatkwitang',
    url: 'https://www.tiktok.com/@rmayu.kramatkwitang',
  },
];
