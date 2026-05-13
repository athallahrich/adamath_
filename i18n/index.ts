export default defineI18nConfig(() => ({
  legacy: false,
  locale: 'en',
  messages: {
    en: {
      nav: {
        home: 'Home',
        skills: 'Skills',
        projects: 'Projects',
        experience: 'Experience',
        contact: 'Contact',
      },
      hero: {
        greeting: "Hi, I'm",
        name: 'Moch. Adam Athallahrich',
        roles: ['Software Engineer', 'Front-End Developer', 'Web Developer'],
        description: 'A self-taught developer and graduate of SMK Telkom Malang. I specialize in building web and Android applications designed to solve real-world challenges. Passionate about clean code and modern web technologies.',
        cta: 'View My Work',
        contact: 'Contact Me',
      },
      skills: {
        title: 'Tech Stack',
        subtitle: 'Technologies and tools I work with',
        categories: {
          languages: 'Languages',
          frameworks: 'Frameworks & Libraries',
          styling: 'Styling & UI',
          tools: 'Tools & Backend',
        },
      },
      projects: {
        title: 'Featured Projects',
        subtitle: 'A collection of my recent work and side projects',
        items: [
          {
            title: 'Casier Coffee Shop',
            description: 'A web application for coffee shop ordering with an administrative dashboard for order management. Features real-time order tracking and inventory management.',
            tech: ['PHP', 'CodeIgniter 3', 'jQuery', 'HTML/CSS'],
            type: 'Web Application',
          },
          {
            title: 'Warehouse Sales',
            description: 'A comprehensive web application for order creation and warehouse storage management. Streamlines inventory tracking and sales operations.',
            tech: ['PHP', 'CodeIgniter 3', 'jQuery'],
            type: 'Enterprise Solution',
          },
          {
            title: 'POS App',
            description: 'An Android-based cashier application for menu ordering and real-time order/ingredient status tracking. Optimized for restaurant and retail environments.',
            tech: ['Java', 'Android Native', 'XML'],
            type: 'Mobile Application',
          },
        ],
      },
      experience: {
        title: 'Work Experience',
        subtitle: 'My professional journey and career highlights',
        items: [
          {
            company: 'PT. Sigma Cipta Caraka (TelkomSigma)',
            role: 'Software Engineer',
            period: 'August 2020 - Present',
            description: 'Developing enterprise-level applications for human capital management and performance assessment.',
            achievements: [
              'Developed "Performance Appraisal" - annual employee assessment application',
              'Built "MANGO" (Human Capital Management Online) for organizational structure and employee data management',
              'Collaborated with cross-functional teams to deliver high-quality solutions',
            ],
          },
          {
            company: 'PT. Visionet Data International',
            role: 'Intern / Support',
            period: 'July 2019 - June 2020',
            description: 'Focused on troubleshooting, bug fixing, and application support for enterprise clients.',
            achievements: [
              'Resolved critical bugs in production environments',
              'Provided technical support for enterprise applications',
              'Gained experience in professional software development practices',
            ],
          },
        ],
      },
      contact: {
        title: "Let's Connect",
        subtitle: "I'm always open to discussing new projects, creative ideas, or opportunities",
        email: 'Email',
        linkedin: 'LinkedIn',
        gitlab: 'GitLab',
        instagram: 'Instagram',
      },
      footer: {
        copyright: '© 2024 Moch. Adam A. All rights reserved.',
        madeWith: 'Made with',
      },
    },
    id: {
      nav: {
        home: 'Beranda',
        skills: 'Keahlian',
        projects: 'Proyek',
        experience: 'Pengalaman',
        contact: 'Kontak',
      },
      hero: {
        greeting: 'Hai, Saya',
        name: 'Moch. Adam Athallahrich',
        roles: ['Software Engineer', 'Front-End Developer', 'Web Developer'],
        description: 'Seorang developer otodidak dan lulusan SMK Telkom Malang. Saya mengkhususkan diri dalam membangun aplikasi web dan Android yang dirancang untuk menyelesaikan tantangan dunia nyata.',
        cta: 'Lihat Proyek Saya',
        contact: 'Hubungi Saya',
      },
      skills: {
        title: 'Tech Stack',
        subtitle: 'Teknologi dan tools yang saya gunakan',
        categories: {
          languages: 'Bahasa Pemrograman',
          frameworks: 'Framework & Library',
          styling: 'Styling & UI',
          tools: 'Tools & Backend',
        },
      },
      projects: {
        title: 'Proyek Unggulan',
        subtitle: 'Koleksi karya terbaru dan proyek sampingan saya',
        items: [
          {
            title: 'Casier Coffee Shop',
            description: 'Aplikasi web untuk pemesanan kedai kopi dengan dashboard administratif untuk manajemen pesanan. Memiliki fitur pelacakan pesanan real-time dan manajemen inventaris.',
            tech: ['PHP', 'CodeIgniter 3', 'jQuery', 'HTML/CSS'],
            type: 'Aplikasi Web',
          },
          {
            title: 'Warehouse Sales',
            description: 'Aplikasi web komprehensif untuk pembuatan pesanan dan manajemen penyimpanan gudang. Menyederhanakan pelacakan inventaris dan operasi penjualan.',
            tech: ['PHP', 'CodeIgniter 3', 'jQuery'],
            type: 'Solusi Enterprise',
          },
          {
            title: 'POS App',
            description: 'Aplikasi kasir berbasis Android untuk pemesanan menu dan pelacakan status pesanan secara real-time. Dioptimalkan untuk lingkungan restoran dan retail.',
            tech: ['Java', 'Android Native', 'XML'],
            type: 'Aplikasi Mobile',
          },
        ],
      },
      experience: {
        title: 'Pengalaman Kerja',
        subtitle: 'Perjalanan profesional dan pencapaian karir saya',
        items: [
          {
            company: 'PT. Sigma Cipta Caraka (TelkomSigma)',
            role: 'Software Engineer',
            period: 'Agustus 2020 - Sekarang',
            description: 'Mengembangkan aplikasi tingkat enterprise untuk manajemen sumber daya manusia dan penilaian kinerja.',
            achievements: [
              'Mengembangkan "Performance Appraisal" - aplikasi penilaian karyawan tahunan',
              'Membangun "MANGO" (Human Capital Management Online) untuk struktur organisasi dan manajemen data karyawan',
              'Berkolaborasi dengan tim lintas fungsi untuk memberikan solusi berkualitas tinggi',
            ],
          },
          {
            company: 'PT. Visionet Data International',
            role: 'Intern / Support',
            period: 'Juli 2019 - Juni 2020',
            description: 'Fokus pada troubleshooting, perbaikan bug, dan dukungan aplikasi untuk klien enterprise.',
            achievements: [
              'Menyelesaikan bug kritis di lingkungan produksi',
              'Memberikan dukungan teknis untuk aplikasi enterprise',
              'Mendapatkan pengalaman dalam praktik pengembangan perangkat lunak profesional',
            ],
          },
        ],
      },
      contact: {
        title: 'Mari Terhubung',
        subtitle: 'Saya selalu terbuka untuk mendiskusikan proyek baru, ide kreatif, atau peluang',
        email: 'Email',
        linkedin: 'LinkedIn',
        gitlab: 'GitLab',
        instagram: 'Instagram',
      },
      footer: {
        copyright: '© 2024 Moch. Adam A. Hak cipta dilindungi.',
        madeWith: 'Dibuat dengan',
      },
    },
  },
}))
