import type {
  ExperienceItem,
  ExpertiseArea,
  SkillGroup,
  TeachingItem,
} from '../types/portfolio';

export const PROFILE_META_ID = {
  positioning: 'Kreator Multidisiplin Independen',
  descriptor: 'Ahli Strategi Kreatif | Pembuat Film | Pencerita Visual | Produser Kreatif',
  mainStatement: 'Saya mengembangkan gagasan, membentuk cerita, dan menciptakan pengalaman visual yang bermakna.',
  professionalSummary:
    'Kreator multidisiplin independen dengan pengalaman lebih dari 8 tahun di bidang pembuatan film, produksi dokumenter, penceritaan visual, konten kreatif, pengembangan merek, dan pemasaran digital. Menggabungkan pengalaman produksi lapangan dengan kerja strategis di bidang pengembangan konten, kampanye kreatif, produk digital, situs web, dan funnel pemasaran. Pernah bekerja bersama organisasi media, LSM, tim kreatif, komunitas, dan inisiatif bisnis dalam riset, pengembangan cerita, penyutradaraan, sinematografi, penyuntingan, perencanaan kreatif, dan koordinasi proyek. Terbuka untuk peran remote dan hybrid, penugasan freelance dan kontrak, kolaborasi dokumenter, serta strategi kreatif berbasis proyek.',
  aboutIntro: [
    'Saya adalah kreator multidisiplin independen dengan pengalaman lebih dari delapan tahun di bidang pembuatan film, produksi dokumenter, penceritaan visual, konten kreatif, pengembangan merek, dan pemasaran digital.',
    'Praktik saya memadukan eksekusi kreatif dengan pemikiran strategis—mulai dari memahami konteks di balik sebuah gagasan hingga mengembangkan cerita, memproduksi konten visual, dan membentuk komunikasi digital.',
  ],
  philosophy: [
    'Proses kreatif selalu berawal dari memahami manusia, gagasan, dan konteks sebelum menerjemahkannya menjadi cerita, pengalaman visual, serta strategi komunikasi yang bermakna.',
    'Alih-alih memisahkan strategi dari produksi, saya bekerja sepanjang keseluruhan proses: riset lapangan, perumusan narasi, sinematografi, penyuntingan, perencanaan kreatif, hingga distribusi digital.',
  ],
};

export const CORE_COMPETENCIES_ID: string[] = [
  'Strategi Kreatif & Pengembangan Merek',
  'Produksi Film & Dokumenter',
  'Penceritaan Visual',
  'Pengarahan Kreatif',
  'Strategi Konten',
  'Pemasaran Digital',
  'Pengembangan Kampanye',
  'Manajemen Produksi',
  'Media Sosial',
  'Pengembangan Situs Web & Funnel',
  'Kolaborasi Tim',
  'Pengembangan Lokakarya & Kurikulum',
];

export const TEACHING_CURRICULUM_NOTE_ID =
  'Menyusun materi pembelajaran dan kurikulum lokakarya secara mandiri berdasarkan pengalaman praktis serta penguasaan bidang.';

export const EMPLOYMENT_TYPE_ID: Record<ExperienceItem['employmentType'], string> = {
  'Full Time': 'Penuh Waktu',
  Freelance: 'Lepas',
  Contract: 'Kontrak',
  Internship: 'Magang',
};

export const EXPERIENCES_ID: Record<
  string,
  {
    period: string;
    note?: string;
    responsibilities: string[];
    selectedCredits?: string[];
  }
> = {
  'self-healing-transformation': {
    period: 'Okt 2024 – Sekarang',
    responsibilities: [
      'Berkontribusi dalam pengembangan bisnis dan strategi, termasuk pemosisian merek, arah bisnis, dan penawaran program baru.',
      'Mengembangkan strategi kreatif dan konten di media sosial, kampanye, serta profil publik organisasi dan pakar utamanya.',
      'Merencanakan dan mendukung inisiatif pemasaran digital, termasuk periklanan Meta, pengembangan audiens, halaman arahan, dan funnel pemasaran.',
      'Mengembangkan produk digital beserta perjalanan pelanggan pendukungnya, termasuk pemosisian produk, struktur konten, dan strategi peluncuran pasar.',
      'Membangun dan mengelola infrastruktur digital, termasuk situs web dan halaman arahan, serta mengoordinasikan kebutuhan operasional dan kreatif.',
      'Berkontribusi pada pengarahan kreatif dan produksi konten dengan menerjemahkan topik keahlian serta kisah nyata menjadi komunikasi yang mudah dipahami.',
    ],
  },
  'pt-saint-technologies': {
    period: 'Okt 2024 – Sep 2025',
    responsibilities: [
      'Menjadi penghubung kreatif utama untuk produksi konten, dokumentasi kelas, dan inisiatif periklanan digital.',
      'Menyusun strategi pemasaran digital untuk menghasilkan prospek dan menarik peserta program berbayar.',
      'Memantau kinerja iklan melalui Meta Business Suite serta mengidentifikasi peluang peningkatan hasil kampanye.',
      'Berkolaborasi dengan para pembicara untuk menyusun materi kelas yang menarik dan interaktif.',
      'Meriset dan mengembangkan kisah nyata yang inspiratif menjadi konten bergaya dokumenter.',
      'Mengawasi produksi konten mulai dari konsep kreatif dan penulisan naskah hingga proses syuting dan koordinasi pascaproduksi.',
      'Mengelola alur produksi, koordinasi tim, dan anggaran untuk mendukung efisiensi pengiriman dan mutu konten.',
      'Mengembangkan konsep kampanye dan pendekatan distribusi konten guna mendukung kesadaran merek, keterlibatan audiens, serta tujuan konversi.',
      'Membimbing peserta magang dalam praktik produksi konten dan pemasaran digital.',
    ],
    selectedCredits: [
      '“TAK ADA YANG MENDUGA! Perjalanan MANTAN BERANDAL Menjadi Seorang HEALER!” — Sutradara, Penulis Naskah, Director of Photography, dan Editor',
      '“SIAPA SANGKA? Raup OMZET 40 JUTA/HARI dari Bisnis PARFUM yang Lagi Naik Daun!” — Sutradara, Penulis Naskah, Director of Photography, dan Editor',
    ],
  },
  'mufai-work': {
    period: 'Apr 2018 – Sekarang',
    responsibilities: [
      'Praktik profesional independen yang mencakup proyek lepas, personal, dan kolaboratif.',
      'Mengembangkan proyek kreatif independen, lepas, dan kolaboratif lintas film, dokumenter, fotografi, konten visual, dan komunikasi digital.',
      'Mengelola alur produksi film dan video mulai dari riset, pengembangan konsep, dan praproduksi hingga produksi dan pascaproduksi.',
      'Berkolaborasi dengan klien, tim kreatif, komunitas, dan organisasi mitra untuk membentuk cerita, konsep visual, serta keluaran konten.',
      'Menangani penugasan strategi kreatif, pengembangan konten, dan komunikasi digital sesuai kebutuhan proyek.',
      'Merancang dan membawakan lokakarya, sesi mentoring, dan materi pembelajaran di bidang pembuatan film, penceritaan visual, media digital, dan produksi video.',
    ],
  },
  'rakyat-digital': {
    period: 'Mar 2024 – Jul 2024',
    responsibilities: [
      'Membuat dan mengkurasi artikel, video, infografis, serta aset visual untuk kanal berita digital dan media sosial.',
      'Mengembangkan ide konten dan menjaga konsistensi dengan relevansi editorial, akurasi, kebutuhan audiens, dan gaya merek.',
      'Berkontribusi dalam perencanaan konten dan pengelolaan kalender publikasi, serta meninjau data performa yang tersedia untuk penyesuaian konten.',
      'Berkolaborasi dengan tim untuk memadukan penceritaan tertulis dan visual di berbagai format digital.',
    ],
    selectedCredits: ['Director of Photography dan Editor untuk TamiangTalks'],
  },
  'anatman-pictures': {
    period: 'Nov 2022 – Jan 2023',
    responsibilities: [
      'Menyiapkan kamera, pencahayaan, dan perlengkapan produksi untuk proyek dokumenter serta komersial.',
      'Merekam gambar dan mendukung eksekusi visual sesuai arahan kreatif sutradara dan tim produksi.',
      'Menyunting rekaman—termasuk pemotongan gambar, koreksi warna, dan efek visual—untuk mendukung narasi dan target produksi.',
      'Berkolaborasi dengan sutradara, produser, dan kru serta memberikan masukan terkait sinematografi dan penyuntingan.',
    ],
    selectedCredits: [
      '“Selayang Kisah Edisi Natal” — Penulis Naskah, Director of Photography, dan Editor',
    ],
  },
  'perempuan-aman': {
    period: 'Agu 2022 – Nov 2022',
    responsibilities: [
      'Memproduksi konten video yang mendokumentasikan aktivitas serta isu yang memengaruhi Perempuan Adat Nusantara.',
      'Mengembangkan dan menyunting konten dokumenter, wawancara, dan materi promosi untuk kampanye organisasi serta kesadaran publik.',
      'Bekerja bersama tim internal dan komunitas adat untuk mengumpulkan materi serta memahami perspektif masyarakat.',
      'Memastikan cerita dan konten mencerminkan nilai komunitas serta disampaikan secara penuh penghormatan.',
    ],
    selectedCredits: [
      'Penyuntingan “Capaian PEREMPUAN AMAN” serta sinematografi/penyuntingan untuk berbagai konten lainnya',
    ],
  },
  'international-animal-rescue': {
    period: 'Jan 2022 – Jul 2022',
    responsibilities: [
      'Memproduksi video, fotografi, infografis, dan tulisan untuk kampanye perlindungan satwa liar serta pelestarian habitat.',
      'Mengelola dan memperbarui situs web, media sosial, serta kanal digital lainnya dengan konten multimedia yang relevan.',
      'Meninjau analitik digital yang tersedia untuk memantau keterlibatan audiens dan memperbaiki strategi konten.',
      'Berkolaborasi dengan tim internal, pakar satwa liar, serta mitra eksternal dalam perencanaan dan produksi multimedia.',
      'Menjaga hubungan dengan komunitas dan pendukung untuk memperluas jangkauan komunikasi kampanye.',
    ],
  },
  'indonesia-nature-film-society': {
    period: 'Sep 2019 – Nov 2021',
    note: 'Tercatat dalam CV sebagai unit usaha Yayasan Rekam Nusantara.',
    responsibilities: [
      'Melakukan riset terhadap warisan alam dan budaya Indonesia serta mengembangkan konsep dokumenter berdasarkan temuan riset.',
      'Berkontribusi dalam produksi dokumenter mulai dari pengembangan cerita dan penulisan naskah hingga penyutradaraan, sinematografi, penyuntingan, dan pascaproduksi.',
      'Mengoordinasikan jadwal syuting, tim produksi, dan anggaran sesuai kebutuhan proyek.',
      'Bekerja bersama komunitas dan organisasi mitra selama tahap riset dan produksi.',
      'Mendukung distribusi dan promosi film melalui kolaborasi dengan platform media, festival, dan mitra hubungan masyarakat.',
    ],
    selectedCredits: [
      '“Masa Depan Kaloy” (Sutradara, Penulis Naskah, Director of Photography, Editor)',
      '“Ekowisata Citalahab” (Director of Photography, Editor)',
      '“Penjaga Asa Gunung Ciremai” (Director of Photography, Editor)',
      '“Menari Untuk Tubuh dan Bumi” (Director of Photography, Editor)',
      '“Menanam Pohon Menanam Kehidupan” (Sutradara, Penulis Naskah, Director of Photography)',
    ],
  },
  'studio-lapan-belas-id': {
    period: 'Sep 2018 – Des 2018',
    responsibilities: [
      'Memotret dan merekam prosesi pernikahan serta acara terkait untuk memenuhi kebutuhan klien.',
      'Bekerja sama dengan penyelenggara pernikahan dan klien untuk memahami preferensi dokumentasi dan kebutuhan produksi.',
      'Menyunting rekaman menjadi video highlight pernikahan serta mengolah foto untuk album akhir.',
      'Menerapkan masukan dan revisi klien sembari menjaga standar kualitas studio.',
    ],
  },
  'media-mandiri-advertising': {
    period: 'Jul 2018 – Sep 2018',
    responsibilities: [
      'Merancang materi cetak dan grafis berdasarkan kebutuhan klien serta identitas merek.',
      'Menyiapkan desain siap cetak, termasuk spanduk, papan reklame ukuran besar, kartu nama, dan materi promosi terkait.',
      'Berkoordinasi dengan klien, tim pemasaran, manajer proyek, dan tim produksi untuk menyempurnakan desain dan memenuhi spesifikasi teknis.',
      'Mengelola berbagai penugasan desain serta revisi sesuai tenggat waktu dan anggaran yang disepakati.',
    ],
  },
  'pt-lativi-mediakarya-tvone': {
    period: 'Okt 2017 – Jan 2018',
    responsibilities: [
      'Mengoperasikan kamera untuk liputan berita dan olahraga, mengatur pembingkaian, pencahayaan, dan sudut pengambilan gambar di lapangan serta siaran.',
      'Menyiapkan dan merawat peralatan untuk siaran langsung maupun produksi lapangan.',
      'Menyunting rekaman menggunakan Adobe Premiere Pro dan/atau Final Cut Pro dengan memadukan visual, grafis, suara, dan musik sesuai standar penyiaran.',
      'Berkolaborasi dengan jurnalis, produser, dan kru teknis serta mendukung pengelolaan dan pencadangan berkas media.',
    ],
  },
};

export const EXPERTISE_AREAS_ID: Array<Pick<ExpertiseArea, 'id' | 'title' | 'summary' | 'capabilities' | 'groundedRoles'>> = [
  {
    id: 'creative-strategy',
    title: 'Strategi Kreatif & Pengembangan Merek',
    summary:
      'Menerjemahkan visi organisasi, pemahaman audiens, dan realitas pasar menjadi pemosisian merek yang jernih, arsitektur kampanye, serta sistem konten yang terstruktur.',
    capabilities: [
      'Pemosisian merek & dukungan arah bisnis',
      'Perencanaan kreatif & pengembangan konsep kampanye',
      'Strategi konten & sistem kalender editorial',
      'Pemosisian produk digital & struktur go-to-market',
      'Strategi komunikasi publik bagi organisasi dan pakar',
    ],
    groundedRoles: [
      'Self Healing Transformation (Co-Founder, Strategic & Operations Lead)',
      'PT Saint Technologies Indonesia (Creative Content & Marketing)',
      'MUFAI Work (Strategi Kreatif Lepas)',
    ],
  },
  {
    id: 'film-documentary',
    title: 'Produksi Film & Dokumenter',
    summary:
      'Eksekusi film dokumenter dan naratif secara menyeluruh—mulai dari riset lapangan dan penulisan naskah hingga penyutradaraan, sinematografi, penyuntingan, koreksi warna, dan distribusi.',
    capabilities: [
      'Riset lapangan & pengembangan cerita dokumenter',
      'Penulisan naskah, perancangan sinopsis, & struktur narasi',
      'Penyutradaraan & Director of Photography (DoP)',
      'Penyuntingan offline/online, color grading, & tata suara',
      'Koordinasi distribusi festival & platform media',
    ],
    groundedRoles: [
      'Indonesia Nature Film Society (Documentary Filmmaker)',
      'Anatman Pictures (Cinematographer & Video Editor)',
      'MUFAI Work (Pembuat Film Independen)',
    ],
  },
  {
    id: 'visual-storytelling',
    title: 'Penceritaan Visual',
    summary:
      'Narasi visual yang berpusat pada manusia, berlandaskan keterlibatan komunitas yang beretika, jurnalisme observasional, wawancara, serta fotografi dokumenter.',
    capabilities: [
      'Penceritaan profil inspiratif & dokumenter',
      'Penceritaan berbasis komunitas & masyarakat adat',
      'Pembingkaian wawancara & perekaman kamera observasional',
      'Fotografi editorial, konservasi, & dokumentasi acara',
      'Peliputan visual lapangan dan berita berstandar penyiaran',
    ],
    groundedRoles: [
      'PEREMPUAN AMAN (Videographer, Digital Creator & Video Editor)',
      'International Animal Rescue (Digital Creator & Multimedia Specialist)',
      'PT Lativi Mediakarya / tvOne (Camera Person & Video Editor)',
    ],
  },
  {
    id: 'creative-production',
    title: 'Produksi Kreatif',
    summary:
      'Mengoordinasikan kru, peralatan, jadwal, dan anggaran mulai dari perencanaan praproduksi hingga eksekusi di lokasi syuting dan penyelesaian pascaproduksi.',
    capabilities: [
      'Pengarahan kreatif & penyelarasan eksekusi visual',
      'Perencanaan alur produksi & koordinasi syuting',
      'Koordinasi kru, pembicara, dan organisasi mitra',
      'Pengelolaan anggaran & kendali mutu multi-keluaran',
      'Penataan kamera, pencahayaan, dan produksi lapangan',
    ],
    groundedRoles: [
      'PT Saint Technologies Indonesia (Alur Produksi & Anggaran)',
      'Indonesia Nature Film Society (Syuting, Tim & Anggaran)',
      'Anatman Pictures (Set Komersial & Dokumenter)',
    ],
  },
  {
    id: 'digital-communication',
    title: 'Komunikasi & Pemasaran Digital',
    summary:
      'Menghubungkan penceritaan dengan perjalanan audiens yang terukur melalui kanal media sosial, iklan Meta & TikTok, situs web, halaman arahan, dan funnel pemasaran.',
    capabilities: [
      'Meta Ads Manager, Meta Business Suite, & TikTok Ads Manager',
      'Pemasangan pelacakan Meta Pixel & Conversions API (CAPI)',
      'Pengembangan situs web & halaman arahan (WordPress, Elementor)',
      'Funnel pemasaran & perjalanan pelanggan perolehan prospek',
      'Tinjauan performa lintas analitik & kanal konten',
    ],
    groundedRoles: [
      'Self Healing Transformation (Infrastruktur Digital & Funnel)',
      'PT Saint Technologies Indonesia (Perolehan Prospek & Iklan Meta)',
      'Rakyat Digital (Berita Digital & Media Sosial)',
    ],
  },
  {
    id: 'education-community',
    title: 'Edukasi & Komunitas',
    summary:
      'Membangun ruang belajar audiovisual kolaboratif, menyusun kurikulum praktis, membimbing peserta magang dan kreator muda, serta memfasilitasi pemutaran film publik.',
    capabilities: [
      'Pendirian komunitas, tata kelola, & arsitektur program',
      'Lokakarya pembuatan film, kamera, & penyuntingan video',
      'Pendampingan media digital bagi komunitas & peserta magang',
      'Inisiatif pemutaran film publik & format mini',
      'Penjurian kompetisi fotografi & evaluasi berbasis rubrik terstruktur',
    ],
    groundedRoles: [
      'Komunitas Film Merakinoia (Pendiri & Ketua)',
      'FLS2N Tingkat Kabupaten/Kota (Juri Fotografi)',
      'PEREMPUAN AMAN, UKMS Titik, Akademi Kreator Muda, Coffee Care',
    ],
  },
];

export const COMMUNITY_LEADERSHIP_ID = {
  role: 'Pendiri & Ketua',
  period: 'Sep 2022 – Sep 2024',
  summary:
    'Membangun visi, misi, dan struktur organisasi komunitas sebagai ruang kolaboratif pembelajaran serta produksi audiovisual dengan memimpin sekitar 12–15 anggota aktif.',
  highlights: [
    'Memimpin perencanaan strategis serta mengoordinasikan sumber daya, anggota, mitra, dan pemangku kepentingan.',
    'Menyelenggarakan lokakarya, diskusi film, pemutaran film, serta aktivitas kolaboratif untuk mendukung pembelajaran anggota dan partisipasi komunitas.',
    'Mendukung kolaborasi komunitas, termasuk produksi film pendek “Pekaba Warisan Atok”.',
  ],
  programs: [
    { name: 'BERTAMU', description: 'Sesi belajar bersama untuk pertukaran gagasan audiovisual dan kreatif.' },
    { name: 'MERAMU', description: 'Penguatan kedekatan internal dan pengembangan kolaborasi komunitas.' },
    { name: 'BIOSKOP RAKYAT', description: 'Pemutaran film publik bagi masyarakat luas.' },
    { name: 'BIOSKOP MINI', description: 'Inisiatif pemutaran dan diskusi film dalam format intim.' },
  ],
};

export const TEACHING_AND_TRAINING_ID: Record<
  string,
  Pick<TeachingItem, 'role' | 'title' | 'organizer' | 'date'>
> = {
  'ukms-titik': {
    role: 'Pemateri',
    title: 'Workshop Job Description, Sinopsis, dan Tata Kamera',
    organizer: 'UKMS Titik, Universitas Jember',
    date: '17 Agustus 2021',
  },
  'perempuan-aman-training': {
    role: 'Mentor',
    title: 'Pelatihan Media Digital untuk Perempuan Adat',
    organizer: 'PEREMPUAN AMAN',
    date: '22–23 dan 29 November 2021',
  },
  'akademi-kreator-muda': {
    role: 'Instruktur',
    title: 'Akademi Kreator Muda Tradisi Lisan (Sesi Pengambilan Gambar dan Editing Video)',
    organizer: 'Langsa',
    date: '4 Januari 2024',
  },
  'aneska-coffee': {
    role: 'Instruktur',
    title: 'Workshop Pengambilan Gambar & Penyuntingan Video',
    organizer: 'Aneska Coffee',
    date: '21 Januari 2024',
  },
  'coffee-care': {
    role: 'Pemateri',
    title: 'Mastering Cinematic Aesthetics for Compelling Visual Content in the Digital Era',
    organizer: 'Merakinoia x Coffee Care',
    date: '26 Juni 2024',
  },
};

export const AWARDS_AND_JUDGING_ID = {
  award: {
    title: 'Juara 1 — Film Pendek',
    event: 'Festival dan Lomba Seni Siswa Nasional (FLS2N), Tingkat Provinsi Aceh',
    date: 'Juli 2017',
  },
  judging: {
    role: 'Juri Fotografi',
    event: 'Festival dan Lomba Seni Siswa Nasional (FLS2N), Tingkat Kabupaten/Kota',
    date: 'Mei 2023',
    criteria:
      'Menilai karya Photo Story berdasarkan kejelasan narasi dan konteks (30%), estetika fotografi (30%), teknik fotografi (25%), serta orisinalitas (15%).',
  },
  education: {
    major: 'Multimedia',
  },
  professionalDevelopment: {
    title: 'Full-Stack Digital Marketing Bootcamp',
    date: 'Lulus 23 Mei 2026',
  },
};

export const TECHNICAL_SKILL_CATEGORIES_ID: Record<SkillGroup['category'], string> = {
  'Film & Post-Production': 'Film & Pascaproduksi',
  'Cinematography & Production': 'Sinematografi & Produksi',
  'Graphic Design & Photography': 'Desain Grafis & Fotografi',
  'Digital Marketing & Tracking': 'Pemasaran Digital & Pelacakan',
  'Web & Content Platforms': 'Web & Platform Konten',
  'Productivity & AI Tools': 'Produktivitas & Perangkat AI',
};

export const SELECTED_MILESTONES_ID = [
  {
    year: '2017',
    title: 'Juara 1 — Film Pendek, FLS2N Tingkat Provinsi Aceh',
    detail:
      'Meraih penghargaan tingkat provinsi pada Juli 2017 saat menempuh pendidikan Multimedia di SMK Negeri 1 Karang Baru; kemudian menjalani magang penyiaran lapangan di PT Lativi Mediakarya (tvOne) Medan pada akhir tahun yang sama.',
  },
  {
    year: '2018',
    title: 'Memulai Praktik Independen — MUFAI Work',
    detail:
      'Memulai praktik lepas dan kolaboratif independen lintas film, dokumenter, fotografi, konten visual, dan komunikasi digital di samping peran produksi di agensi dan studio di Aceh Tamiang.',
  },
  {
    year: '2019–2021',
    title: 'Documentary Filmmaker — Indonesia Nature Film Society',
    detail:
      'Menyutradarai, menulis naskah, merekam gambar, dan menyunting film dokumenter lingkungan serta warisan budaya termasuk Masa Depan Kaloy, Ekowisata Citalahab, Penjaga Asa Gunung Ciremai, Menari Untuk Tubuh dan Bumi, dan Menanam Pohon Menanam Kehidupan.',
  },
  {
    year: '2022–2024',
    title: 'Mendirikan & Memimpin Komunitas Film Merakinoia',
    detail:
      'Membangun komunitas pembelajaran dan produksi audiovisual di Aceh Tamiang (12–15 anggota aktif), meluncurkan BERTAMU, MERAMU, BIOSKOP RAKYAT, BIOSKOP MINI, serta mendukung produksi film pendek Pekaba Warisan Atok.',
  },
  {
    year: '2022–2023',
    title: 'Konservasi, Advokasi & Sinematografi Komersial',
    detail:
      'Bekerja bersama International Animal Rescue, PEREMPUAN AMAN, dan Anatman Pictures (termasuk Behind the Scenes: Anatman x Canon untuk Google Bangkit dan Axioo), serta bertugas sebagai Juri Fotografi FLS2N (Mei 2023).',
  },
  {
    year: '2024–2026',
    title: 'Strategi Kreatif, Produk Digital & Lini Dokumenter',
    detail:
      'Co-Founder, Strategic & Operations Lead di Self Healing Transformation (Okt 2024–Sekarang); Creative Content & Marketing di PT Saint Technologies Indonesia (Okt 2024–Sep 2025); tengah menyunting Regenerasi Balian (2026) serta menuntaskan Full-Stack Digital Marketing Bootcamp di Belajarlagi (Mei 2026).',
  },
];

export const WORKING_APPROACH_STAGES_ID = [
  {
    index: '01',
    title: 'Riset & Konteks',
    description:
      'Memahami manusia, realitas budaya, audiens, serta tujuan dari setiap proyek.',
  },
  {
    index: '02',
    title: 'Narasi & Strategi',
    description:
      'Merumuskan konsep, struktur cerita, pemosisian, dan pendekatan komunikasi.',
  },
  {
    index: '03',
    title: 'Produksi Visual',
    description:
      'Menerjemahkan gagasan menjadi film, fotografi, konten visual, dan karya kreatif lainnya.',
  },
  {
    index: '04',
    title: 'Distribusi & Komunitas',
    description:
      'Menghubungkan karya kreatif dengan audiens melalui platform digital, kampanye, pemutaran film, dan keterlibatan komunitas.',
  },
];

export const ENGAGEMENT_FIT_GROUPS_ID = [
  {
    title: 'Perusahaan & Organisasi',
    detail:
      'Peran penuh waktu, remote, atau hybrid di bidang konten kreatif, pengembangan merek, komunikasi digital, dan inisiatif pemasaran.',
  },
  {
    title: 'Merek & Agensi Kreatif',
    detail:
      'Strategi kampanye, dek pemosisian, penceritaan digital, produksi video komersial, dan eksekusi funnel.',
  },
  {
    title: 'Rumah Produksi & Pembuat Film',
    detail:
      'Penyutradaraan, sinematografi (DoP), produksi dokumenter lapangan, pengembangan naskah, dan penyuntingan pascaproduksi.',
  },
  {
    title: 'LSM & Organisasi Dampak Sosial',
    detail:
      'Penceritaan konservasi, budaya, masyarakat adat, dan advokasi berbasis riset lapangan serta dokumentasi yang etis.',
  },
  {
    title: 'Komunitas & Kolaborator Kreatif',
    detail:
      'Lokakarya, sesi pendampingan, kurasi program film komunitas, pemutaran film, serta proyek visual kolaboratif.',
  },
];

export const INQUIRY_TRACKS_ID = [
  {
    code: 'A',
    title: 'Peluang Penuh Waktu, Remote & Hybrid',
    description:
      'Peran pengarahan kreatif, strategi konten, produksi multimedia, dan pemasaran bersama perusahaan atau organisasi.',
    subject: 'Professional Opportunity Inquiry',
  },
  {
    code: 'B',
    title: 'Penugasan Film, Dokumenter & Produksi',
    description:
      'Kolaborasi penyutradaraan, sinematografi (DoP), produksi dokumenter lapangan, liputan balik layar, dan penyuntingan.',
    subject: 'Film & Production Inquiry',
  },
  {
    code: 'C',
    title: 'Strategi Kreatif, Merek & Kampanye Digital',
    description:
      'Pemosisian merek, perencanaan kampanye, dek pemasaran, eksekusi situs web/halaman arahan, serta penceritaan digital.',
    subject: 'Creative Strategy & Brand Inquiry',
  },
  {
    code: 'D',
    title: 'Lokakarya, Pembicara & Kolaborasi Komunitas',
    description:
      'Lokakarya pembuatan film, sesi penceritaan visual, pendampingan media digital, penjurian, dan pemutaran film komunitas.',
    subject: 'Workshop & Collaboration Inquiry',
  },
];

export const WHAT_TO_INCLUDE_ITEMS_ID = [
  'Konteks proyek, peran, atau bentuk kolaborasi.',
  'Perkiraan lini masa.',
  'Lokasi dan format kerja yang diharapkan.',
];
