import type { Project } from '../types/portfolio';

export interface ProjectTranslation {
  title?: string;
  sourceClassification: string;
  role: string;
  statusLabel?: string;
  shortDescription: string;
  backgroundContext?: string;
  creativeApproach?: string;
  productionProcess?: string;
  finalOutput?: string;
  mediaLinkLabels?: string[];
}

export const PROJECTS_ID: Record<string, ProjectTranslation> = {
  'masa-depan-kaloy': {
    sourceClassification: 'Film Dokumenter',
    role: 'Sutradara, Penulis Naskah, Director of Photography, Editor',
    shortDescription:
      'Film dokumenter yang disutradarai, ditulis, direkam, dan disunting sebagai bagian dari lini karya warisan alam dan budaya Indonesia Nature Film Society.',
    backgroundContext:
      'Diproduksi selama masa kerja penuh waktu MUFAI sebagai Documentary Filmmaker di Indonesia Nature Film Society (Sep 2019 – Nov 2021), unit usaha Yayasan Rekam Nusantara yang berfokus pada warisan alam dan budaya Indonesia.',
    creativeApproach:
      'Menghubungkan riset lapangan mengenai warisan alam dan budaya dengan penceritaan dokumenter yang berfokus pada karakter.',
    productionProcess:
      'MUFAI memimpin alur kerja dokumenter secara menyeluruh—mulai dari riset dan penulisan naskah hingga penyutradaraan, sinematografi (DoP), dan penyuntingan pascaproduksi dalam lini produksi Indonesia Nature Film Society.',
    finalOutput: 'Film dokumenter utuh yang dipublikasikan di YouTube.',
    mediaLinkLabels: ['Tonton Dokumenter di YouTube'],
  },
  'ekowisata-citalahab': {
    sourceClassification: 'Film Dokumenter',
    role: 'Director of Photography, Editor',
    shortDescription:
      'Film dokumenter yang mengeksplorasi ekowisata di Citalahab, direkam dan disunting selama MUFAI bekerja bersama Indonesia Nature Film Society.',
    backgroundContext:
      'Terdokumentasi sebagai karya pilihan di Indonesia Nature Film Society (Yayasan Rekam Nusantara) yang mengangkat warisan alam dan budaya Indonesia.',
    finalOutput: 'Film dokumenter yang dipublikasikan di YouTube.',
    mediaLinkLabels: ['Tonton Dokumenter di YouTube'],
  },
  'penjaga-asa-gunung-ciremai': {
    sourceClassification: 'Film Dokumenter',
    role: 'Director of Photography, Editor',
    shortDescription:
      'Film dokumenter mengenai konservasi Gunung Ciremai dan peran komunitas penjaga kawasan, dengan sinematografi dan penyuntingan oleh MUFAI.',
    backgroundContext:
      'Karya pilihan produksi Indonesia Nature Film Society yang menyoroti upaya pelestarian lingkungan setempat.',
    finalOutput: 'Film dokumenter yang dipublikasikan di YouTube.',
    mediaLinkLabels: ['Tonton Dokumenter di YouTube'],
  },
  'klanceng-dan-kalipoh': {
    sourceClassification: 'Film Dokumenter',
    role: 'Director of Photography, Editor',
    shortDescription:
      'Film dokumenter dengan MUFAI bertugas sebagai Director of Photography dan Editor.',
    finalOutput: 'Film dokumenter yang dipublikasikan di YouTube.',
    mediaLinkLabels: ['Tonton Dokumenter di YouTube'],
  },
  'negeri-nua-nea': {
    sourceClassification: 'Film Dokumenter',
    role: 'Editor',
    shortDescription:
      'Film dokumenter yang disunting oleh MUFAI dan tersimpan dalam arsip koleksi karya portofolio.',
    finalOutput: 'Film dokumenter yang diarsipkan di Google Drive.',
    mediaLinkLabels: ['Buka Berkas Film di Google Drive'],
  },
  'menari-untuk-tubuh-dan-bumi': {
    sourceClassification: 'Film Dokumenter',
    role: 'Director of Photography, Editor',
    shortDescription:
      'Film dokumenter yang menelusuri gerak tubuh, ekspresi manusia, dan alam, direkam serta disunting oleh MUFAI.',
    backgroundContext:
      'Karya pilihan yang diproduksi selama masa tugas MUFAI sebagai pembuat film dokumenter di Indonesia Nature Film Society.',
    finalOutput: 'Film dokumenter yang dipublikasikan di YouTube.',
    mediaLinkLabels: ['Tonton Dokumenter di YouTube'],
  },
  'pecinta-alam-dan-konservasi': {
    sourceClassification: 'Film Dokumenter',
    role: 'Director of Photography, Editor',
    shortDescription:
      'Film dokumenter yang menyoroti penggiat alam dan praktik konservasi, direkam serta disunting oleh MUFAI.',
    finalOutput: 'Film dokumenter yang dipublikasikan di YouTube.',
    mediaLinkLabels: ['Tonton Dokumenter di YouTube'],
  },
  'menanam-pohon-menanam-kehidupan': {
    sourceClassification: 'Film Dokumenter',
    role: 'Sutradara, Penulis Naskah, Director of Photography',
    shortDescription:
      'Film dokumenter yang disutradarai, ditulis, dan direkam oleh MUFAI sebagai bagian dari lini karya konservasi Indonesia Nature Film Society.',
    backgroundContext:
      'Dikembangkan selama masa kerja MUFAI di Indonesia Nature Film Society, memadukan riset lapangan, pengembangan cerita, dan sinematografi.',
    finalOutput: 'Film dokumenter yang dipublikasikan di YouTube.',
    mediaLinkLabels: ['Tonton Dokumenter di YouTube'],
  },
  'hutan-hujan-tropis-di-dasar-laut': {
    sourceClassification: 'Film Dokumenter',
    role: 'Editor',
    shortDescription:
      'Film dokumenter yang berfokus pada ekosistem laut, disunting oleh MUFAI.',
    finalOutput: 'Film dokumenter yang dipublikasikan di YouTube.',
    mediaLinkLabels: ['Tonton Dokumenter di YouTube'],
  },
  'melihat-dengan-hati-melestarikan-satwa-dilindungi': {
    sourceClassification: 'Film Dokumenter',
    role: 'Sutradara, Penulis Naskah, Director of Photography, Editor',
    shortDescription:
      'Film dokumenter konservasi satwa liar yang disutradarai, ditulis, direkam, dan disunting oleh MUFAI.',
    finalOutput: 'Film dokumenter yang dipublikasikan di YouTube.',
    mediaLinkLabels: ['Tonton Dokumenter di YouTube'],
  },
  'longgok-cemas-mengeruk-emas-menimbun-cemas': {
    sourceClassification: 'Dokumenter Investigasi & Berbasis Isu',
    role: 'Director of Photography (Sinematografer)',
    shortDescription:
      'Film dokumenter investigasi dan berbasis isu di mana MUFAI bertugas sebagai Director of Photography / Sinematografer.',
    backgroundContext:
      'Tercantum dalam CV MUFAI di bagian Selected Film & Creative Projects sebagai dokumenter investigasi dan berbasis isu yang dirilis pada tahun 2022.',
    creativeApproach:
      'Membangun narasi investigasi isu lingkungan dan sosial melalui sinematografi observasional yang terukur sesuai kebutuhan liputan dokumenter lapangan.',
    productionProcess:
      'MUFAI berkontribusi secara khusus sebagai Director of Photography (DoP), menangani komposisi kamera dan perekaman visual lapangan untuk tim produksi dokumenter.',
    finalOutput: 'Film dokumenter investigasi yang dipublikasikan di YouTube.',
    mediaLinkLabels: ['Tonton Dokumenter di YouTube'],
  },
  'regenerasi-balian': {
    sourceClassification: 'Film Dokumenter',
    role: 'Sutradara, Penulis Naskah, Director of Photography, Editor',
    statusLabel: 'Dalam Proses — Penyuntingan & Pratinjau',
    shortDescription:
      'Film dokumenter yang sedang dalam tahap penyuntingan dengan pratinjau terpublikasi di Instagram.',
    backgroundContext:
      'Tercatat dalam Daftar Karya (2026) sebagai dokumenter berjalan yang sedang dalam tahap pascaproduksi ("Film is being edited & preview").',
    creativeApproach:
      'Menelusuri regenerasi tradisi budaya melalui lensa dokumenter observasional yang dibentuk langsung lewat pengembangan cerita, sinematografi lapangan, dan penyuntingan personal.',
    productionProcess:
      'MUFAI bekerja lintas penyutradaraan, penulisan naskah, sinematografi (DoP), dan penyuntingan; materi gambar utama telah direkam dan pascaproduksi tengah berlangsung bersamaan dengan rilis pratinjau di Instagram.',
    finalOutput: 'Sedang Berjalan — Reel pratinjau hasil suntingan yang dipublikasikan di Instagram.',
    mediaLinkLabels: ['Lihat Pratinjau di Instagram'],
  },
  'sang-pejuang': {
    sourceClassification: 'Film Fiksi & Pendek',
    role: 'Sutradara, Penulis Naskah, Pemeran, Director of Photography, Editor',
    shortDescription:
      'Film fiksi pendek independen awal yang ditulis, disutradarai, diperankan, direkam, dan disunting oleh MUFAI.',
    finalOutput: 'Film pendek yang dipublikasikan di YouTube.',
    mediaLinkLabels: ['Tonton Film Pendek di YouTube'],
  },
  'tanah-harapan': {
    sourceClassification: 'Film Fiksi & Pendek',
    role: 'Sutradara, Penulis Naskah, Pemeran, Editor',
    shortDescription:
      'Film fiksi pendek yang disutradarai, ditulis, diperankan, dan disunting oleh MUFAI pada tahun 2017.',
    finalOutput: 'Film pendek yang dipublikasikan di YouTube.',
    mediaLinkLabels: ['Tonton Film Pendek di YouTube'],
  },
  'diam-dalam-rasa': {
    sourceClassification: 'Film Fiksi & Pendek',
    role: 'Sutradara, Penulis Naskah, Pemeran, Editor',
    shortDescription:
      'Film fiksi pendek yang disutradarai, ditulis, diperankan, dan disunting oleh MUFAI pada tahun 2018.',
    finalOutput: 'Film pendek yang dipublikasikan di YouTube.',
    mediaLinkLabels: ['Tonton Film Pendek di YouTube'],
  },
  'cerita-tentang-hal-baik': {
    sourceClassification: 'Film Fiksi & Pendek',
    role: 'Sutradara, Penulis Naskah, Pemeran, Director of Photography, Editor',
    shortDescription:
      'Film fiksi pendek yang disutradarai, ditulis, diperankan, direkam, dan disunting oleh MUFAI.',
    finalOutput: 'Film pendek yang dipublikasikan di YouTube.',
    mediaLinkLabels: ['Tonton Film Pendek di YouTube'],
  },
  'kontemplasi': {
    sourceClassification: 'Film Fiksi & Pendek',
    role: 'Sutradara, Penulis Naskah, Director of Photography, Editor',
    shortDescription:
      'Film naratif pendek garapan MUFAI lintas penyutradaraan, penulisan skenario, sinematografi, dan penyuntingan.',
    finalOutput: 'Film pendek yang dipublikasikan di YouTube.',
    mediaLinkLabels: ['Tonton Film Pendek di YouTube'],
  },
  'namaku-puan': {
    sourceClassification: 'Film Fiksi & Pendek',
    role: 'Sutradara, Penulis Naskah, Director of Photography, Editor',
    shortDescription:
      'Film fiksi pendek yang disutradarai, ditulis, direkam, dan disunting oleh MUFAI.',
    finalOutput: 'Film pendek yang dipublikasikan di YouTube.',
    mediaLinkLabels: ['Tonton Film Pendek di YouTube'],
  },
  'melangkah': {
    sourceClassification: 'Film Fiksi & Pendek',
    role: 'Sutradara, Penulis Naskah, Pemeran, Director of Photography, Editor',
    shortDescription:
      'Film fiksi pendek yang ditulis, disutradarai, diperankan, direkam, dan disunting oleh MUFAI.',
    finalOutput: 'Film pendek yang dipublikasikan di YouTube.',
    mediaLinkLabels: ['Tonton Film Pendek di YouTube'],
  },
  'pekaba-warisan-atok': {
    sourceClassification: 'Film Fiksi & Pendek',
    role: 'Produser Eksekutif, Sutradara, Penulis Naskah, Director of Photography, Editor',
    shortDescription:
      'Film pendek yang diproduksi bersama Komunitas Film Merakinoia, dengan MUFAI sebagai Produser Eksekutif, Sutradara, Penulis Naskah, DoP, dan Editor.',
    backgroundContext:
      'Diproduksi sebagai kolaborasi film pendek komunitas bersama Komunitas Film Merakinoia di Aceh Tamiang selama masa kepemimpinan MUFAI sebagai Pendiri & Ketua (Sep 2022 – Sep 2024), serta tercatat dalam CV pada bagian Selected Film & Creative Projects.',
    creativeApproach:
      'Memadukan penulisan naratif dan pengarahan visual dalam model produksi komunitas kolaboratif yang berakar pada ekosistem belajar audiovisual bersama Merakinoia.',
    productionProcess:
      'MUFAI memegang kepemimpinan kreatif dan produksi lintas peran—mulai dari Produser Eksekutif, Sutradara, Penulis Skenario, Penata Kamera (DoP), hingga Penyunting Gambar bersama Komunitas Film Merakinoia.',
    finalOutput: 'Film pendek utuh yang diarsipkan di Google Drive.',
    mediaLinkLabels: ['Buka Film Pendek di Google Drive'],
  },
  'semangat-dalam-keterbatasan': {
    sourceClassification: 'Konten Dokumenter',
    role: 'Sutradara, Penulis Naskah, Director of Photography, Editor',
    shortDescription:
      'Profil dokumenter human-interest yang disutradarai, ditulis, direkam, dan disunting oleh MUFAI.',
    finalOutput: 'Konten dokumenter yang dipublikasikan di YouTube.',
    mediaLinkLabels: ['Tonton di YouTube'],
  },
  'capaian-perempuan-aman': {
    sourceClassification: 'Konten Dokumenter',
    role: 'Videografer, Editor',
    shortDescription:
      'Ringkasan dokumenter yang merekam capaian serta inisiatif PEREMPUAN AMAN, direkam dan disunting oleh MUFAI.',
    backgroundContext:
      'Dibuat dalam kerja sama dengan PEREMPUAN AMAN untuk mendokumentasikan kegiatan serta isu yang memengaruhi Perempuan Adat Nusantara.',
    finalOutput: 'Konten dokumenter yang dipublikasikan di YouTube.',
    mediaLinkLabels: ['Tonton di YouTube'],
  },
  'mengembalikan-kehidupan-tnghs': {
    sourceClassification: 'Konten Dokumenter',
    role: 'Editor',
    shortDescription:
      'Konten dokumenter mengenai Taman Nasional Gunung Halimun Salak (TNGHS), disunting oleh MUFAI.',
    finalOutput: 'Konten dokumenter yang diarsipkan di Google Drive.',
    mediaLinkLabels: ['Buka Konten Dokumenter di Google Drive'],
  },
  'meniti-jalan-melestarikan-hutan-kerinci-seblat': {
    sourceClassification: 'Konten Dokumenter',
    role: 'Editor',
    shortDescription:
      'Karya dokumenter konservasi yang membahas pelestarian hutan Kerinci Seblat, disunting oleh MUFAI.',
    finalOutput: 'Konten dokumenter yang diarsipkan di Google Drive.',
    mediaLinkLabels: ['Buka Konten Dokumenter di Google Drive'],
  },
  'ikan-lestari-nelayan-berseri': {
    sourceClassification: 'Konten Dokumenter',
    role: 'Editor',
    shortDescription:
      'Konten dokumenter yang membahas perikanan berkelanjutan dan penghidupan masyarakat pesisir, disunting oleh MUFAI.',
    finalOutput: 'Konten dokumenter yang diarsipkan di Google Drive.',
    mediaLinkLabels: ['Buka Konten Dokumenter di Google Drive'],
  },
  'custodians-of-the-sea': {
    sourceClassification: 'Konten Dokumenter',
    role: 'Editor',
    shortDescription:
      'Sajian dokumenter konservasi laut yang disunting oleh MUFAI.',
    finalOutput: 'Konten dokumenter yang diarsipkan di Google Drive.',
    mediaLinkLabels: ['Buka Konten Dokumenter di Google Drive'],
  },
  'selayang-kisah-edisi-natal': {
    sourceClassification: 'Konten Dokumenter',
    role: 'Penulis Naskah, Director of Photography, Editor',
    shortDescription:
      'Narasi dokumenter yang diproduksi selama magang sinematografi dan penyuntingan MUFAI di Anatman Pictures.',
    backgroundContext:
      'Karya pilihan yang dikreditkan dalam CV di bawah Anatman Pictures (Nov 2022 – Jan 2023).',
    finalOutput: 'Konten dokumenter yang dipublikasikan di YouTube.',
    mediaLinkLabels: ['Tonton di YouTube'],
  },
  'mantan-berandal-menjadi-seorang-healer': {
    sourceClassification: 'Konten Dokumenter',
    role: 'Sutradara, Penulis Naskah, Director of Photography, Editor',
    shortDescription:
      'Profil dokumenter kisah nyata inspiratif yang dikembangkan sejak konsep dan penulisan naskah hingga perekaman dan penyuntingan selama MUFAI bertugas di PT Saint Technologies Indonesia.',
    backgroundContext:
      'Tercantum dalam CV MUFAI di bawah PT Saint Technologies Indonesia (Okt 2024 – Sep 2025), di mana tanggung jawabnya mencakup meriset kisah nyata inspiratif dan mengolahnya menjadi konten digital bergaya dokumenter.',
    creativeApproach:
      'Membentuk kisah transformasi hidup nyata menjadi narasi dokumenter yang mudah dicerna bagi audiens digital serta mendorong keterlibatan organik.',
    productionProcess:
      'MUFAI menangani pengembangan konsep, penulisan naskah, penyutradaraan, sinematografi (DoP), dan penyuntingan dalam alur produksi konten PT Saint Technologies Indonesia.',
    finalOutput: 'Profil dokumenter berdurasi panjang yang dipublikasikan di YouTube.',
    mediaLinkLabels: ['Tonton di YouTube'],
  },
  'raup-omzet-bisnis-parfum': {
    sourceClassification: 'Konten Dokumenter',
    role: 'Sutradara, Penulis Naskah, Director of Photography, Editor',
    shortDescription:
      'Profil bisnis dokumenter yang disutradarai, ditulis, direkam, dan disunting oleh MUFAI di PT Saint Technologies Indonesia.',
    backgroundContext:
      'Karya pilihan yang tercantum dalam CV di bawah PT Saint Technologies Indonesia.',
    finalOutput: 'Konten dokumenter yang dipublikasikan di YouTube.',
    mediaLinkLabels: ['Tonton di YouTube'],
  },
  'steward-leo-firstwave-coffee': {
    sourceClassification: 'Konten Dokumenter',
    role: 'Sutradara, Penulis Naskah, Director of Photography, Editor',
    shortDescription:
      'Kisah dokumenter kewirausahaan yang menampilkan Steward Leo dan Firstwave Coffee, disutradarai, ditulis, direkam, dan disunting oleh MUFAI.',
    finalOutput: 'Konten dokumenter yang dipublikasikan di YouTube.',
    mediaLinkLabels: ['Tonton di YouTube'],
  },
  'calvin-hadi-riders-and-rules': {
    sourceClassification: 'Konten Dokumenter',
    role: 'Sutradara, Penulis Naskah, Director of Photography',
    shortDescription:
      'Profil dokumenter pengusaha helm kustom Calvin Hadi (Riders & Rules), disutradarai, ditulis, dan direkam oleh MUFAI.',
    finalOutput: 'Konten dokumenter yang dipublikasikan di YouTube.',
    mediaLinkLabels: ['Tonton di YouTube'],
  },
  'patrick-effendy-cjr-ke-mli': {
    sourceClassification: 'Konten Dokumenter',
    role: 'Sutradara, Penulis Naskah, Director of Photography',
    shortDescription:
      'Wawancara dokumenter industri kreatif bersama Patrick Effendy, disutradarai, ditulis, dan direkam oleh MUFAI.',
    finalOutput: 'Konten dokumenter yang dipublikasikan di YouTube.',
    mediaLinkLabels: ['Tonton di YouTube'],
  },
  'haze-free-sustainable-land-management': {
    sourceClassification: 'Konten Jurnalisme & Editorial',
    role: 'Editor',
    shortDescription:
      'Liputan dokumenter editorial mengenai pengelolaan lahan berkelanjutan bebas kabut asap di Asia Tenggara, disunting oleh MUFAI.',
    finalOutput: 'Video editorial yang dipublikasikan di YouTube.',
    mediaLinkLabels: ['Tonton di YouTube'],
  },
  'indonesian-community-opposes-coal-power-plant': {
    sourceClassification: 'Konten Jurnalisme & Editorial',
    role: 'Editor',
    shortDescription:
      'Laporan video jurnalistik yang mengulas penolakan warga terhadap ekspansi pembangkit listrik tenaga batu bara, disunting oleh MUFAI.',
    finalOutput: 'Laporan editorial yang dipublikasikan di YouTube.',
    mediaLinkLabels: ['Tonton di YouTube'],
  },
  'plastic-smart-city': {
    sourceClassification: 'Konten Jurnalisme & Editorial',
    role: 'Editor',
    shortDescription:
      'Liputan video editorial mengenai inisiatif pengelolaan sampah plastik perkotaan, disunting oleh MUFAI.',
    finalOutput: 'Video editorial yang diarsipkan di Google Drive.',
    mediaLinkLabels: ['Buka Berkas Video di Google Drive'],
  },
  'penangkapan-monyet-kritik-pedas': {
    sourceClassification: 'Konten Jurnalisme & Editorial',
    role: 'Editor',
    shortDescription:
      'Liputan jurnalisme satwa liar mengenai kritik publik terhadap penangkapan primata untuk ekspor, disunting oleh MUFAI.',
    finalOutput: 'Video editorial yang dipublikasikan di YouTube.',
    mediaLinkLabels: ['Tonton di YouTube'],
  },
  'sampah-momok-keanekaragaman-hayati': {
    sourceClassification: 'Konten Jurnalisme & Editorial',
    role: 'Editor',
    shortDescription:
      'Segmen jurnalisme lingkungan yang mengulas ancaman sampah terhadap keanekaragaman hayati, disunting oleh MUFAI.',
    finalOutput: 'Video editorial yang dipublikasikan di YouTube.',
    mediaLinkLabels: ['Tonton di YouTube'],
  },
  'geger-ratusan-burung-mati-mendadak': {
    sourceClassification: 'Konten Jurnalisme & Editorial',
    role: 'Editor',
    shortDescription:
      'Berita editorial satwa liar mengenai kematian massal ratusan burung secara mendadak, disunting oleh MUFAI.',
    finalOutput: 'Video editorial yang dipublikasikan di YouTube.',
    mediaLinkLabels: ['Tonton di YouTube'],
  },
  'permisi-gajah-mau-lewat': {
    sourceClassification: 'Konten Jurnalisme & Editorial',
    role: 'Editor',
    shortDescription:
      'Sajian editorial satwa liar mengenai koridor gajah dan koeksistensi manusia dengan satwa liar, disunting oleh MUFAI.',
    finalOutput: 'Video editorial yang dipublikasikan di YouTube.',
    mediaLinkLabels: ['Tonton di YouTube'],
  },
  'keluarga-owa-primata-jago-akrobat': {
    sourceClassification: 'Konten Jurnalisme & Editorial',
    role: 'Editor',
    shortDescription:
      'Kisah editorial satwa liar yang menyoroti konservasi owa, disunting oleh MUFAI.',
    finalOutput: 'Video editorial yang dipublikasikan di YouTube.',
    mediaLinkLabels: ['Tonton di YouTube'],
  },
  'pengepul-landak-jawa-diringkus': {
    sourceClassification: 'Konten Jurnalisme & Editorial',
    role: 'Videografer, Editor',
    shortDescription:
      'Liputan berita lapangan mengenai penegakan hukum satwa liar di Yogyakarta, direkam dan disunting oleh MUFAI.',
    finalOutput: 'Laporan editorial yang dipublikasikan di YouTube.',
    mediaLinkLabels: ['Tonton di YouTube'],
  },
  'malapetaka-gajah-sumatera': {
    sourceClassification: 'Konten Jurnalisme & Editorial',
    role: 'Penulis Naskah, Director of Photography, Editor',
    shortDescription:
      'Sajian editorial mendalam mengenai ancaman yang dihadapi gajah Sumatera, ditulis, direkam, dan disunting oleh MUFAI.',
    backgroundContext:
      'Terdokumentasi di antara karya jurnalisme lingkungan dan satwa liar MUFAI tahun 2022 yang menyoroti tantangan konservasi gajah Sumatera.',
    creativeApproach:
      'Memadukan penulisan naskah jurnalistik dengan perekaman visual lapangan serta ritme penyuntingan untuk menyampaikan isu konservasi secara jelas.',
    productionProcess:
      'MUFAI berperan dalam penulisan naskah, sinematografi (DoP), dan penyuntingan video, mengolah materi lapangan menjadi laporan editorial yang utuh.',
    finalOutput: 'Video dokumenter editorial mendalam yang dipublikasikan di YouTube.',
    mediaLinkLabels: ['Tonton di YouTube'],
  },
  'podcast-tamiang-talks': {
    sourceClassification: 'Konten Jurnalisme & Editorial',
    role: 'Director of Photography, Editor',
    shortDescription:
      'Seri siniar editorial yang diproduksi untuk Rakyat Digital, dengan MUFAI sebagai Director of Photography dan Editor.',
    backgroundContext:
      'Tercatat dalam CV di bawah Rakyat Digital (Mar 2024 – Jul 2024) sebagai Director of Photography dan Editor untuk TamiangTalks.',
    finalOutput: 'Playlist video siniar di YouTube.',
    mediaLinkLabels: ['Buka Playlist Podcast di YouTube'],
  },
  'talkshow-empower-me': {
    sourceClassification: 'Konten Jurnalisme & Editorial',
    role: 'Director of Photography, Editor',
    shortDescription:
      'Seri talkshow editorial multi-episode yang direkam dan disunting oleh MUFAI.',
    finalOutput: 'Playlist talkshow di YouTube.',
    mediaLinkLabels: ['Buka Playlist Talkshow di YouTube'],
  },
  'hentikankekerasan-terhadap-perempuan': {
    sourceClassification: 'Konten Dampak Sosial & Kampanye',
    role: 'Director of Photography, Editor',
    shortDescription:
      'Film advokasi dampak sosial mengenai penghentian kekerasan terhadap perempuan, direkam dan disunting oleh MUFAI.',
    backgroundContext:
      'Dibuat pada tahun 2021 sebagai film kampanye advokasi untuk meningkatkan kesadaran publik terhadap kekerasan pada perempuan.',
    creativeApproach:
      'Mengutamakan pembingkaian visual yang penuh penghormatan serta ritme penyuntingan yang selaras dengan komunikasi advokasi publik dan komunitas.',
    productionProcess:
      'MUFAI berkontribusi sebagai Director of Photography dan Editor, menangani perekaman visual serta penyusunan pascaproduksi.',
    finalOutput: 'Film kampanye advokasi yang dipublikasikan di YouTube.',
    mediaLinkLabels: ['Tonton Video Advokasi di YouTube'],
  },
  'intimidasi': {
    sourceClassification: 'Konten Dampak Sosial & Kampanye',
    role: 'Editor',
    shortDescription:
      'Video dampak sosial dan kampanye yang disunting oleh MUFAI.',
    finalOutput: 'Video kampanye yang diarsipkan di Google Drive.',
    mediaLinkLabels: ['Buka Video Kampanye di Google Drive'],
  },
  'suara-perempuan': {
    sourceClassification: 'Konten Dampak Sosial & Kampanye',
    role: 'Editor',
    shortDescription:
      'Karya kampanye dampak sosial yang menempatkan suara perempuan sebagai pusat cerita, disunting oleh MUFAI.',
    finalOutput: 'Video kampanye yang diarsipkan di Google Drive.',
    mediaLinkLabels: ['Buka Video Kampanye di Google Drive'],
  },
  'today-for-our-tomorrow-the-rain': {
    sourceClassification: 'Konten Dampak Sosial & Kampanye',
    role: 'Editor',
    shortDescription:
      'Film kampanye dampak sosial yang disunting oleh MUFAI.',
    finalOutput: 'Video kampanye yang diarsipkan di Google Drive.',
    mediaLinkLabels: ['Buka Video Kampanye di Google Drive'],
  },
  'anatman-canon-google-bangkit': {
    sourceClassification: 'Produksi Kreatif & Komersial',
    role: 'Director of Photography',
    shortDescription:
      'Produksi balik layar komersial yang mendokumentasikan kolaborasi Anatman Pictures dan Canon untuk Google Bangkit, direkam oleh MUFAI sebagai DoP.',
    backgroundContext:
      'Direkam selama masa kerja sinematografi dan penyuntingan MUFAI di Anatman Pictures, Jakarta Selatan (Nov 2022 – Jan 2023) untuk proyek Anatman Pictures dan Canon bagi Google Bangkit.',
    creativeApproach:
      'Mendokumentasikan alur kerja set komersial serta kolaborasi kru secara jernih, memadukan kesegaran dokumenter dengan komposisi komersial yang rapi.',
    productionProcess:
      'MUFAI bertugas secara khusus sebagai Director of Photography (DoP), mendukung penataan kamera serta pencahayaan dan merekam cuplikan balik layar sesuai arahan produksi Anatman Pictures.',
    finalOutput: 'Video BTS komersial yang dipublikasikan dalam seri YouTube Anatman Pictures.',
    mediaLinkLabels: ['Tonton BTS di YouTube'],
  },
  'anatman-canon-google-manufacture-axioo': {
    sourceClassification: 'Produksi Kreatif & Komersial',
    role: 'Director of Photography',
    shortDescription:
      'Sinematografi balik layar komersial untuk kolaborasi Anatman x Canon pada proyek Google Manufacture Axioo.',
    finalOutput: 'Video BTS komersial yang dipublikasikan di YouTube.',
    mediaLinkLabels: ['Tonton BTS di YouTube'],
  },
  'sampoerna-kayoe': {
    sourceClassification: 'Komunikasi Merek & Digital',
    role: 'Editor',
    shortDescription:
      'Proyek video komunikasi merek dan korporasi untuk SAMPOERNA KAYOE, disunting oleh MUFAI.',
    finalOutput: 'Film merek yang diarsipkan di Google Drive.',
    mediaLinkLabels: ['Buka Film Merek di Google Drive'],
  },
  'sarana-multi-infrastruktur': {
    sourceClassification: 'Komunikasi Merek & Digital',
    role: 'Penulis Naskah, Director of Photography, Editor',
    shortDescription:
      'Video komunikasi institusional untuk Sarana Multi Infrastruktur, ditulis, direkam, dan disunting oleh MUFAI.',
    finalOutput: 'Film komunikasi korporasi yang diarsipkan di Google Drive.',
    mediaLinkLabels: ['Buka Film di Google Drive'],
  },
  'wear-arume-digital-marketing-deck': {
    title: 'WEAR-ARUME — Dek Pemasaran Digital',
    sourceClassification: 'Dek Pemasaran Digital',
    role: 'Ahli Strategi Merek & Pemasaran Digital (Penulis Dek)',
    shortDescription:
      'Dek strategi pemulihan bisnis dan pertumbuhan digital untuk WEAR-ARUME yang mencakup audit merek, strategi pertumbuhan, dan optimalisasi marketplace.',
    backgroundContext:
      'Terdokumentasi di arsip pada kategori Komunikasi Merek & Digital sebagai dek presentasi strategi yang disusun di bawah Mufaiisme. Ruang lingkup pekerjaan formal di CV dan hasil pasca-penyampaian tidak dicantumkan secara terpisah.',
    finalOutput: 'Dek strategi pemasaran digital yang diarsipkan di Google Drive.',
    mediaLinkLabels: ['Buka Dek Pemasaran Digital di Google Drive'],
  },
  'lior-digital-marketing-deck': {
    title: 'LIOR — Dek Pemasaran Digital',
    sourceClassification: 'Dek Pemasaran Digital',
    role: 'Ahli Strategi Pemasaran (Penulis Dek)',
    shortDescription:
      'Kanvas pemasaran strategis dan cetak biru eksekutif untuk LIOR yang berfokus pada keselarasan pemasaran strategis.',
    backgroundContext:
      'Terdokumentasi di arsip pada kategori Komunikasi Merek & Digital sebagai dek presentasi kanvas pemasaran strategis. Ruang lingkup pekerjaan formal di CV dan capaian kampanye tidak dicantumkan secara terpisah.',
    finalOutput: 'Dek strategi pemasaran digital yang diarsipkan di Google Drive.',
    mediaLinkLabels: ['Buka Dek Pemasaran Digital di Google Drive'],
  },
  'self-healing-transformation-deck': {
    title: 'Self Healing Transformation — Dek Pemasaran Digital',
    sourceClassification: 'Dek Pemasaran Digital',
    role: 'Co-Founder, Strategic & Operations Lead',
    shortDescription:
      'Dek pemasaran digital dan pemosisian strategis untuk mendukung Self Healing Transformation, selaras dengan peran terdokumentasi MUFAI sebagai Co-Founder, Strategic & Operations Lead (Okt 2024 – Sekarang).',
    backgroundContext:
      'Dikembangkan selaras dengan peran penuh waktu MUFAI sebagai Co-Founder, Strategic & Operations Lead di Self Healing Transformation (Okt 2024 – Sekarang)—meliputi pemosisian merek, arah bisnis, strategi konten, produk digital, situs web, dan funnel pemasaran—serta dipresentasikan secara individu sebagai Tugas Akhir Belajarlagi Full-Stack Digital Marketing (FSDM-Cohort 23).',
    creativeApproach:
      'Memosisikan Self Healing Transformation melalui tesis “Reframing Healing as a System, Not a Feeling”, menyelaraskan penceritaan berbasis pakar dengan komunikasi merek yang jelas dan struktur perjalanan audiens.',
    productionProcess:
      'Disusun secara individual sebagai dek strategi menyeluruh yang merangkum pemosisian organisasi, sistem konten, perencanaan iklan Meta, dan pertimbangan funnel halaman arahan.',
    finalOutput: 'Dek presentasi pemasaran digital strategis yang diarsipkan di Google Drive.',
    mediaLinkLabels: ['Buka Dek Pemasaran Digital di Google Drive'],
  },
  'liputan-tvone': {
    title: 'Liputan Siaran — PT Lativi Mediakarya (tvOne)',
    sourceClassification: 'Dokumentasi Kegiatan & Acara',
    role: 'Camera Person & Video Editor (Magang)',
    shortDescription:
      'Dokumentasi liputan kamera berita dan olahraga di lapangan selama menjalani magang di tvOne Medan.',
    backgroundContext:
      'Terdokumentasi selama program magang MUFAI pada Okt 2017 – Jan 2018 di PT Lativi Mediakarya (tvOne), Kota Medan, Sumatera Utara.',
    finalOutput: 'Dokumentasi kegiatan yang diarsipkan di Instagram.',
    mediaLinkLabels: ['Unggahan Dokumentasi 1 (Instagram)', 'Unggahan Dokumentasi 2 (Instagram)'],
  },
  'pembimbing-intern-saint-technologies': {
    title: 'Pembimbingan Magang — Produksi Konten & Pemasaran Digital',
    sourceClassification: 'Dokumentasi Kegiatan & Acara',
    role: 'Pembimbing / Creative Content & Marketing',
    shortDescription:
      'Dokumentasi pembimbingan peserta magang dalam praktik produksi konten dan pemasaran digital di PT Saint Technologies Indonesia.',
    finalOutput: 'Dokumentasi Reel Instagram.',
    mediaLinkLabels: ['Tonton Reel di Instagram'],
  },
  'pelatihan-bintang-sekorong': {
    sourceClassification: 'Dokumentasi Kegiatan & Acara',
    role: 'Dokumentasi Pelatihan',
    shortDescription:
      'Dokumentasi kegiatan dan pelatihan pada program Pelatihan Bintang Sekorong.',
    finalOutput: 'Dokumentasi pelatihan di Instagram.',
    mediaLinkLabels: ['Lihat Pelatihan di Instagram'],
  },
  'pelatihan-ukm-titik': {
    title: 'Pelatihan UKM Titik — Universitas Jember',
    sourceClassification: 'Dokumentasi Kegiatan & Acara',
    role: 'Pemateri',
    shortDescription:
      'Dokumentasi lokakarya saat menjadi pemateri sesi Job Description, Sinopsis, dan Tata Kamera pada 17 Agustus 2021.',
    finalOutput: 'Dokumentasi kegiatan yang diarsipkan di Google Drive.',
    mediaLinkLabels: ['Buka Dokumentasi Acara di Google Drive'],
  },
  'pelatihan-perempuan-aman': {
    title: 'Pelatihan PEREMPUAN AMAN — Pelatihan Media Digital untuk Perempuan Adat',
    sourceClassification: 'Dokumentasi Kegiatan & Acara',
    role: 'Mentor',
    shortDescription:
      'Dokumentasi pendampingan peserta perempuan adat dalam produksi media digital (22–23 & 29 November 2021).',
    finalOutput: 'Dokumentasi pelatihan yang diarsipkan di Google Drive.',
    mediaLinkLabels: ['Buka Dokumentasi Pelatihan di Google Drive'],
  },
  'pelatihan-by-bumoe': {
    sourceClassification: 'Dokumentasi Kegiatan & Acara',
    role: 'Dokumentasi Pelatihan',
    shortDescription:
      'Dokumentasi visual kegiatan pelatihan Pelatihan By Bumoe.',
    finalOutput: 'Dokumentasi yang diarsipkan di Google Drive dan Instagram.',
    mediaLinkLabels: ['Buka Dokumentasi di Google Drive', 'Lihat Unggahan Pelatihan di Instagram'],
  },
  'pelatihan-coffee-care': {
    title: 'Pelatihan Coffee Care — Mastering Cinematic Aesthetics',
    sourceClassification: 'Dokumentasi Kegiatan & Acara',
    role: 'Pemateri',
    shortDescription:
      'Dokumentasi lokakarya Merakinoia x Coffee Care bertema “Mastering Cinematic Aesthetics for Compelling Visual Content in the Digital Era” (26 Juni 2024).',
    finalOutput: 'Dokumentasi lokakarya di Instagram.',
    mediaLinkLabels: ['Lihat Unggahan di Instagram'],
  },
  'juri-fotografi-fls2n': {
    title: 'Juri Fotografi — FLS2N Tingkat Kabupaten/Kota',
    sourceClassification: 'Dokumentasi Kegiatan & Acara',
    role: 'Juri Fotografi',
    shortDescription:
      'Dokumentasi resmi penjurian karya Photo Story berdasarkan kejelasan narasi, estetika fotografi, teknik fotografi, dan orisinalitas (Mei 2023).',
    backgroundContext:
      'Rubrik penilaian yang tercatat dalam CV: kejelasan narasi & konteks (30%), estetika fotografi (30%), teknik fotografi (25%), dan orisinalitas (15%).',
    finalOutput: 'Dokumentasi penjurian yang diarsipkan di Google Drive.',
    mediaLinkLabels: ['Buka Dokumentasi Penjurian di Google Drive'],
  },
  'merakinoia-kanjuruhan': {
    sourceClassification: 'Dokumentasi Komunitas & Acara',
    role: 'Pendiri & Ketua',
    shortDescription:
      'Dokumentasi kegiatan komunitas di bawah Komunitas Film Merakinoia di Aceh Tamiang.',
    finalOutput: 'Dokumentasi komunitas yang diarsipkan di Google Drive.',
    mediaLinkLabels: ['Buka Dokumentasi di Google Drive'],
  },
  'merakinoia-grind-society-fest': {
    sourceClassification: 'Dokumentasi Komunitas & Acara',
    role: 'Pendiri & Ketua',
    shortDescription:
      'Dokumentasi acara komunitas multi-bagian yang dipimpin oleh Komunitas Film Merakinoia selama masa tugas MUFAI sebagai Pendiri & Ketua (Sep 2022 – Sep 2024).',
    backgroundContext:
      'Terdokumentasi selama masa MUFAI sebagai Pendiri & Ketua Komunitas Film Merakinoia di Aceh Tamiang (Sep 2022 – Sep 2024), beriringan dengan program pemutaran dan kolaborasi komunitas termasuk BERTAMU, MERAMU, BIOSKOP RAKYAT, dan BIOSKOP MINI.',
    creativeApproach:
      'Memosisikan kegiatan komunitas film akar rumput sebagai ruang budaya partisipatif yang memadukan pemutaran film publik, dokumentasi visual, dan pertukaran kreatif.',
    productionProcess:
      'Dikembangkan melalui koordinasi komunitas Merakinoia bersama anggota, mitra, dan pendokumentasian acara lintas sesi.',
    finalOutput: 'Arsip dokumentasi acara komunitas tiga bagian di Google Drive.',
    mediaLinkLabels: [
      'Aset Arsip 1 (Google Drive)',
      'Aset Arsip 2 (Google Drive)',
      'Aset Arsip 3 (Google Drive)',
    ],
  },
  'merakinoia-rentak-melayu': {
    sourceClassification: 'Dokumentasi Komunitas & Acara',
    role: 'Pendiri & Ketua',
    shortDescription:
      'Dokumentasi kegiatan komunitas oleh Komunitas Film Merakinoia selama masa MUFAI sebagai Pendiri & Ketua (Sep 2022 – Sep 2024).',
    finalOutput: 'Arsip dokumentasi dua bagian di Google Drive.',
    mediaLinkLabels: ['Aset Arsip 1 (Google Drive)', 'Aset Arsip 2 (Google Drive)'],
  },
};

export function localizeProject(
  project: Project,
  translations?: Record<string, ProjectTranslation>
): Project {
  const tr = translations?.[project.id];
  if (!tr) return project;

  return {
    ...project,
    title: tr.title ?? project.title,
    yearLabel: project.yearLabel === 'Undated' ? 'Tanpa Tahun' : project.yearLabel.replace('Present', 'Sekarang'),
    sourceClassification: tr.sourceClassification,
    role: tr.role,
    statusLabel: tr.statusLabel ?? project.statusLabel,
    shortDescription: tr.shortDescription,
    backgroundContext: tr.backgroundContext ?? project.backgroundContext,
    creativeApproach: tr.creativeApproach ?? project.creativeApproach,
    productionProcess: tr.productionProcess ?? project.productionProcess,
    finalOutput: tr.finalOutput ?? project.finalOutput,
    mediaLinks: project.mediaLinks.map((link, idx) => ({
      ...link,
      label: tr.mediaLinkLabels?.[idx] ?? link.label,
    })),
  };
}
