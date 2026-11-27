// Data source for Tasya Rismala Portfolio
// D3 Manajemen Informatika - Politeknik Negeri Lampung

export const profileData = {
  name: "Tasya Rismala",
  nickname: "Tasya",
  role: "Full-Stack Developer | Web Developer",
  institution: "Politeknik Negeri Lampung",
  major: "D3 Manajemen Informatika",
  semester: "Semester 5 (Angkatan 2024)",
  graduationEst: "Estimasi Lulus 2027",
  location: "Bandar Lampung, Indonesia",
  bio: "Saya adalah mahasiswa Manajemen Informatika yang memiliki ketertarikan pada web development dan software development. Saya senang mengeksplorasi ide, mengembangkan tampilan website, serta memperhatikan detail agar hasil yang dibuat tidak hanya berfungsi dengan baik, tetapi juga memiliki tampilan yang menarik. Saya memiliki pengalaman mengembangkan berbagai proyek berbasis web dan aplikasi, baik secara individu maupun dalam tim. Saya juga tertarik dengan perkembangan teknologi Artificial Intelligence (AI), khususnya penerapannya dalam pengembangan aplikasi dan integrasi AI ke dalam sistem.",
  status: "Open for Internship & Collaboration",
  socials: {
    github: "https://github.com/tasyarizz024-ai",
    linkedin: "https://www.linkedin.com/in/tasya-rismala-6414b920b/",
    email: "tasyarizz024@gmail.com"
  },
  stats: [
    {
      label: "Pendidikan",
      value: "Semester 5",
      subtext: "D3 MI Polinela (2024 - 2027)",
      badge: "Aktif",
      color: "pink"
    },
    {
      label: "Projek Portofolio",
      value: "4 Proyek",
      subtext: "Web, Mobile & Backend API",
      badge: "Team & Solo",
      color: "lavender"
    },
    {
      label: "Sertifikasi",
      value: "10 Sertifikat",
      subtext: "ICGSTM, IBM & Dicoding",
      badge: "Tervalidasi",
      color: "mint"
    },
    {
      label: "Fokus Bidang",
      value: "Full-Stack & AI",
      subtext: "Web & Software Development",
      badge: "Continuous Learning",
      color: "sky"
    }
  ]
};

export const projectsData = [
  {
    id: "s-lectura",
    title: "S-LECTURA",
    subtitle: "Smart Lecturer Availability System",
    fullTitle: "Smart Lecturer Availability System untuk Informasi Jadwal dan Ketersediaan Dosen di Politeknik Negeri Lampung",
    category: "Team Project",
    year: "2024",
    role: "Full-Stack Developer — mengerjakan seluruh bagian pengembangan sistem",
    image: "/projects/S-Lectura.mp4",
    tags: ["PHP Native", "Bootstrap", "MySQL"],
    description: "Sistem informasi berbasis web untuk membantu mahasiswa memperoleh informasi mengenai jadwal dan ketersediaan dosen, termasuk jadwal mengajar, konsultasi, dan bimbingan.",
    github: "https://github.com/tasyarizz024-ai/PM_S-LECTURA",
    demo: "https://lectura.biz.id"
  },
  {
    id: "mbiistudio",
    title: "MbiiStudio",
    subtitle: "Website Pemesanan Jasa Desain VTuber",
    fullTitle: "Website Pemesanan Jasa Desain VTuber",
    category: "Individual Project",
    year: "2024",
    role: "Full-Stack Developer",
    image: "/projects/MbiiStudio.mp4",
    tags: ["PHP Native", "Bootstrap", "MySQL"],
    description: "Website pemesanan jasa desain VTuber yang dikembangkan untuk menampilkan layanan dan membantu proses pemesanan pelanggan secara online.",
    github: "https://github.com/tasyarizz024-ai/mbiistudio",
    demo: "#"
  },
  {
    id: "fitness-tracker",
    title: "Personal Fitness Tracker",
    subtitle: "Aplikasi Mobile Pencatatan Kebugaran",
    fullTitle: "Aplikasi Mobile Pemantauan Aktivitas Kebugaran",
    category: "Team Project",
    year: "2024",
    role: "Frontend Developer",
    image: "/projects/FitTrack.png",
    tags: ["Flutter", "Dart"],
    description: "Aplikasi mobile untuk mendukung pencatatan dan pemantauan aktivitas kebugaran pengguna.",
    github: "https://github.com/tasyarizz024-ai/personal-fitness-tracker",
    demo: "#"
  },
  {
    id: "carimakan",
    title: "CariMakan",
    subtitle: "Aplikasi Web Layanan Pencarian Makanan",
    fullTitle: "Aplikasi Web Akses Layanan Pencarian Makanan",
    category: "Team Project",
    year: "2024",
    role: "Backend Developer",
    image: "/projects/CariMakan.mp4",
    tags: ["JavaScript", "Node.js", "Express.js", "Next.js"],
    description: "Aplikasi berbasis web yang dikembangkan untuk membantu pengguna dalam mengakses layanan pencarian makanan.",
    github: "https://github.com/tasyarizz024-ai/carimakan",
    demo: "#"
  }
];

export const certificatesData = [
  // International Conference
  {
    id: 1,
    title: "Certificate of Participation — ICGSTM 2026",
    issuer: "INTI International University",
    date: "2026",
    category: "International Conference",
    credentialId: "ICGSTM-2026-PARTICIPANT",
    pdfUrl: "/All Sertif/ICGSTM2026_Tasya Rismala.pdf",
    image: "/All Sertif/JPEG VERSION/ICGSTM2026_Tasya Rismala_page-0001.jpg",
    description: "5th International Conference on Green Sustainable Technology and Management, diselenggarakan oleh INTI International University.",
    badgeColor: "pink"
  },
  // IBM SkillsBuild & Hacktiv8 Indonesia
  {
    id: 2,
    title: "Getting Started with Data",
    issuer: "IBM SkillsBuild & Hacktiv8 Indonesia",
    date: "27 September 2026",
    category: "IBM SkillsBuild",
    credentialId: "IBM-HACKTIV8-DATA-2026",
    pdfUrl: "/All Sertif/SERTI IBM/Completion Certificate _ SkillsBuild (1).pdf",
    image: "/All Sertif/JPEG VERSION/Completion Certificate _ SkillsBuild (1)_page-0001.jpg",
    description: "Sertifikasi fondasi pemrosesan dan analisis data dari IBM SkillsBuild berkolaborasi dengan Hacktiv8 Indonesia.",
    badgeColor: "lavender"
  },
  {
    id: 3,
    title: "Certificate of Accomplishment — Data - AI Agent for Data Analysis",
    issuer: "IBM SkillsBuild & Hacktiv8 Indonesia",
    date: "2026",
    category: "IBM SkillsBuild",
    credentialId: "IBM-AI-AGENT-ANALYSIS",
    pdfUrl: "/All Sertif/SERTI IBM/Completion Certificate _ SkillsBuild (2).pdf",
    image: "/All Sertif/JPEG VERSION/Completion Certificate _ SkillsBuild (2)_page-0001.jpg",
    description: "Pencapaian kompetensi dalam implementasi AI Agent untuk analisis data.",
    badgeColor: "lavender"
  },
  {
    id: 4,
    title: "Completion Certificate — Getting Started with Data",
    issuer: "IBM SkillsBuild & Hacktiv8 Indonesia",
    date: "2026",
    category: "IBM SkillsBuild",
    credentialId: "IBM-DATA-COMPLETION",
    pdfUrl: "/All Sertif/SERTI IBM/Completion Certificate _ SkillsBuild (3).pdf",
    image: "/All Sertif/JPEG VERSION/Completion Certificate _ SkillsBuild (3)_page-0001.jpg",
    description: "Sertifikat kelulusan program pembelajaran Getting Started with Data.",
    badgeColor: "lavender"
  },
  {
    id: 5,
    title: "Classifying Data Using IBM Granite",
    issuer: "IBM SkillsBuild & Hacktiv8 Indonesia",
    date: "2026",
    category: "IBM SkillsBuild",
    credentialId: "IBM-GRANITE-CLASSIFY",
    pdfUrl: "/All Sertif/SERTI IBM/IBMDesign20260928-20-8f5s3h.pdf",
    image: "/All Sertif/JPEG VERSION/IBMDesign20260928-20-8f5s3h_page-0001.jpg",
    description: "Pelatihan klasifikasi data menggunakan model AI IBM Granite.",
    badgeColor: "lavender"
  },
  {
    id: 6,
    title: "Unleashing the Power of AI Agents",
    issuer: "IBM SkillsBuild & Hacktiv8 Indonesia",
    date: "2026",
    category: "IBM SkillsBuild",
    credentialId: "IBM-AI-AGENTS-POWER",
    pdfUrl: "/All Sertif/SERTI IBM/Completion Certificate _ SkillsBuild (1).pdf",
    image: "/All Sertif/JPEG VERSION/Completion Certificate _ SkillsBuild (1)_page-0001.jpg",
    description: "Pelatihan mendalam tentang eksplorasi dan kapabilitas arsitektur AI Agents.",
    badgeColor: "lavender"
  },
  // Dicoding Academy
  {
    id: 7,
    title: "Belajar Dasar AI",
    issuer: "Dicoding Academy",
    date: "27 Oktober 2025",
    category: "Dicoding Academy",
    credentialId: "98XWOJDE9ZM3",
    pdfUrl: "/All Sertif/Sertifikat Kompetensi - Dicoding Indonesia.pdf",
    image: "/All Sertif/JPEG VERSION/Sertifikat Kompetensi - Dicoding Indonesia_page-0001.jpg",
    credentialUrl: "https://www.dicoding.com/certificates/98XWOJDE9ZM3",
    description: "Pemahaman konsep dasar Artificial Intelligence, machine learning, dan implementasi teknologi cerdas.",
    badgeColor: "mint"
  },
  {
    id: 8,
    title: "Belajar Dasar Cloud dan Gen AI di AWS",
    issuer: "Dicoding Academy",
    date: "3 November 2025",
    category: "Dicoding Academy",
    credentialId: "1OP8JEQJLPQK",
    pdfUrl: "/All Sertif/Sertifikat Kompetensi - Dicoding Indonesia(1).pdf",
    image: "/All Sertif/JPEG VERSION/Sertifikat Kompetensi - Dicoding Indonesia(1)_page-0001.jpg",
    credentialUrl: "https://www.dicoding.com/certificates/1OP8JEQJLPQK",
    description: "Fondasi komputasi awan Amazon Web Services (AWS) serta eksplorasi Generative AI.",
    badgeColor: "mint"
  },
  {
    id: 9,
    title: "Belajar Dasar Pemrograman JavaScript",
    issuer: "Dicoding Academy",
    date: "24 November 2025",
    category: "Dicoding Academy",
    credentialId: "98XWOJDO9ZM3",
    pdfUrl: "/All Sertif/Sertifikat Kompetensi - Dicoding Indonesia(2).pdf",
    image: "/All Sertif/JPEG VERSION/Sertifikat Kompetensi - Dicoding Indonesia(2)_page-0001.jpg",
    credentialUrl: "https://www.dicoding.com/certificates/98XWOJDO9ZM3",
    description: "Fondasi sintaksis JavaScript modern, struktur data, asynchronous programming, dan error handling.",
    badgeColor: "mint"
  },
  {
    id: 10,
    title: "Belajar Back-End Pemula dengan JavaScript",
    issuer: "Dicoding Academy",
    date: "8 Desember 2025",
    category: "Dicoding Academy",
    credentialId: "ERZR2JR2QPYV",
    pdfUrl: "/All Sertif/Sertifikat Kompetensi - Dicoding Indonesia(3).pdf",
    image: "/All Sertif/JPEG VERSION/Sertifikat Kompetensi - Dicoding Indonesia(3)_page-0001.jpg",
    credentialUrl: "https://www.dicoding.com/certificates/ERZR2JR2QPYV",
    description: "Pembangunan web server dan RESTful API menggunakan JavaScript dan Node.js.",
    badgeColor: "mint"
  }
];

export const achievementsData = [
  {
    id: 1,
    title: "Certificate of Participation — ICGSTM 2026",
    event: "5th International Conference on Green Sustainable Technology and Management",
    year: "2026",
    organizer: "INTI International University",
    description: "Berpartisipasi aktif dalam konferensi internasional bergengsi ICGSTM 2026 yang diselenggarakan oleh INTI International University.",
    highlight: "International Conference Participant"
  },
  {
    id: 2,
    title: "S-LECTURA — Smart Lecturer Availability System",
    event: "Projek Unggulan Kampus Politeknik Negeri Lampung",
    year: "2024",
    organizer: "Politeknik Negeri Lampung",
    description: "Pengembangan sistem web S-LECTURA untuk memfasilitasi informasi jadwal dan ketersediaan dosen bagi mahasiswa Politeknik Negeri Lampung.",
    highlight: "Featured Campus System"
  },
  {
    id: 3,
    title: "Data & AI Agent Specialization Program",
    event: "IBM SkillsBuild x Hacktiv8 Indonesia",
    year: "2026",
    organizer: "IBM SkillsBuild & Hacktiv8 Indonesia",
    description: "Menyelesaikan serangkaian pelatihan data, klasifikasi model IBM Granite, dan implementasi AI Agents untuk analisis data.",
    highlight: "Specialization Graduate"
  }
];

export const techCategoriesData = [
  {
    category: "Programming Languages",
    items: ["HTML", "CSS", "JavaScript", "PHP", "Python", "Dart", "SQL"]
  },
  {
    category: "Frontend",
    items: ["HTML", "CSS", "JavaScript", "Bootstrap", "React", "Next.js", "Tailwind CSS (Currently Learning)"]
  },
  {
    category: "Backend & Database",
    items: ["PHP Native", "Node.js", "Express.js", "MySQL", "PostgreSQL (Currently Learning)"]
  },
  {
    category: "Mobile Development",
    items: ["Flutter", "Dart"]
  },
  {
    category: "Tools & Platforms",
    items: ["Git", "GitHub", "Visual Studio Code", "Android Studio", "Figma", "Google Stitch", "Vercel", "VPS"]
  },
  {
    category: "AI & Technology Exploration",
    items: ["AI-assisted Development", "AI API Integration", "AI Chatbot Development", "AI Agents Exploration", "IBM Granite Exploration", "Coding Assistants (Antigravity, GitHub Copilot, IBM Bob, OpenCode)"]
  }
];

export const initialGuestbook = [];

export const cuteAvatars = [
  { id: "cat", label: "Cat Avatar", bg: "bg-pink-100", border: "border-pink-300", icon: "cat" },
  { id: "code", label: "Developer", bg: "bg-purple-100", border: "border-purple-300", icon: "code" },
  { id: "sparkles", label: "Explorer", bg: "bg-amber-100", border: "border-amber-300", icon: "sparkles" },
  { id: "bot", label: "AI Robot", bg: "bg-cyan-100", border: "border-cyan-300", icon: "bot" },
  { id: "heart", label: "Supporter", bg: "bg-rose-100", border: "border-rose-300", icon: "heart" },
  { id: "terminal", label: "Coder", bg: "bg-emerald-100", border: "border-emerald-300", icon: "terminal" },
];
