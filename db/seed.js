const fs = require("node:fs");
const path = require("node:path");
const { hashPassword } = require("./password");

const SCHEMA_PATH = path.join(__dirname, "schema.sql");

const DEFAULT_SECTIONS = [
  {
    key: "home_hero",
    eyebrow: "Pelestari Budaya Nusantara",
    title: "Keanggunan Gerak,\nKedalaman Makna.",
    subtitle: null,
    body: "Mustika Amarta hadir sebagai wadah dedikasi untuk menjaga kemurnian seni tari tradisional Indonesia melalui pendidikan yang akademis namun tetap merangkul jiwa zaman.",
    quote: null,
    image_url: "/assets/hero-dancer.png",
    image_alt: "Penari tradisional mengenakan busana bermotif dan selendang merah",
    cta_primary_label: "Jelajahi Kelas",
    cta_primary_href: "#gallery",
    cta_secondary_label: "Tentang Kami",
    cta_secondary_href: "#profile",
    meta: {}
  },
  {
    key: "home_heritage",
    eyebrow: "Warisan Luhur",
    title: "Harmoni Tradisi dalam Gerak Modernitas",
    subtitle: null,
    body: "Berdiri sejak satu dekade lalu, Mustika Amarta bukan sekadar sanggar tari. Kami adalah kurator sejarah yang menarasikan kembali kejayaan kerajaan-kerajaan Nusantara melalui disiplin gerak yang presisi.",
    quote: "“Menari bukan tentang melenturkan tubuh, melainkan tentang menyatukan rasa, cipta, dan karsa dengan semesta.”",
    image_url: "/assets/heritage-barongan.jpeg",
    image_alt: "Topeng Barongan dan hiasan pertunjukan Reog",
    cta_primary_label: "Lihat Filosofi Kami",
    cta_primary_href: "/profile",
    cta_secondary_label: null,
    cta_secondary_href: null,
    meta: {}
  },
  {
    key: "home_booking_cta",
    eyebrow: "Mulai Perjalanan Anda",
    title: "Jadilah Bagian dari Jejak Budaya Kami.",
    subtitle: null,
    body: "Pendaftaran untuk angkatan baru telah dibuka. Mari bersama melestarikan keindahan yang tak lekang oleh waktu.",
    quote: null,
    image_url: null,
    image_alt: null,
    cta_primary_label: "Daftar Sekarang",
    cta_primary_href: "/api/registrations",
    cta_secondary_label: null,
    cta_secondary_href: null,
    meta: {}
  },
  {
    key: "profile_hero",
    eyebrow: "WARISAN BUDAYA NUSANTARA",
    title: "Menjaga Marwah Melalui Gerak",
    subtitle: null,
    body: null,
    quote: "“Seni bukan hanya tentang keindahan, melainkan tentang bagaimana kita merawat akar sejarah dalam setiap jentikan jari.”",
    image_url: "/assets/profile-hero-banner.png",
    image_alt: "Penari tradisional Mustika Amarta",
    cta_primary_label: null,
    cta_primary_href: null,
    cta_secondary_label: null,
    cta_secondary_href: null,
    meta: {}
  },
  {
    key: "profile_history",
    eyebrow: "SEJARAH SANGGAR",
    title: "Perjalanan Mustika Amarta Sejak 1982",
    subtitle: null,
    body: "Didirikan di jantung Yogyakarta, Mustika Amarta bermula dari visi seorang empu tari yang ingin memastikan keaslian gerak tradisi tidak tergerus zaman. Selama empat dekade, kami telah menjadi kawah candradimuka bagi ribuan penari dari berbagai penjuru dunia.",
    quote: null,
    image_url: "/assets/profile-history.png",
    image_alt: "Dokumentasi pertunjukan tari klasik Mustika Amarta",
    cta_primary_label: "BACA SELENGKAPNYA",
    cta_primary_href: "#koleksi-tari",
    cta_secondary_label: null,
    cta_secondary_href: null,
    meta: {
      secondParagraph:
        "Filosofi kami adalah ‘Nguri-uri Kabudayan’, sebuah komitmen tanpa henti untuk melestarikan, mengembangkan, dan mempresentasikan keagungan tari klasik dengan standar artistik tertinggi."
    }
  },
  {
    key: "gallery_hero",
    eyebrow: "ARCHIVE OF GRACE",
    title: "Gallery of Amarta",
    subtitle: null,
    body: "A visual journey through the rhythmic soul of Nusantara, documenting the discipline and poise of traditional dance preserved for the modern stage.",
    quote: null,
    image_url: null,
    image_alt: null,
    cta_primary_label: null,
    cta_primary_href: null,
    cta_secondary_label: null,
    cta_secondary_href: null,
    meta: {}
  },
  {
    key: "gallery_cta",
    eyebrow: null,
    title: "Experience the Motion",
    subtitle: null,
    body: "Join our seasonal performances or enroll in our heritage masterclasses.",
    quote: null,
    image_url: null,
    image_alt: null,
    cta_primary_label: "BOOK A PERFORMANCE",
    cta_primary_href: "/booking",
    cta_secondary_label: "INQUIRE CLASSES",
    cta_secondary_href: "/#booking",
    meta: {}
  },
  {
    key: "booking_hero",
    eyebrow: "PELAYANAN BUDAYA",
    title: "Pendaftaran Anggota Baru",
    subtitle: null,
    body: "Bergabunglah bersama sanggar untuk melestarikan budaya, dan mengembangkan bakat seni tradisional dalam lingkungan yang inspiratif.",
    quote: null,
    image_url: "/assets/booking-reog.png",
    image_alt: "Pementasan Reog Ponorogo Mustika Amarta",
    cta_primary_label: null,
    cta_primary_href: null,
    cta_secondary_label: null,
    cta_secondary_href: null,
    meta: {}
  }
];

const DEFAULT_PROGRAMS = [
  {
    slug: "tari-barongan",
    title: "Tari Barongan",
    description:
      "Tokoh utama dalam kisah Barongan Blora, Gembong Amijoyo, hadir dalam pertunjukan yang penuh energi dan makna.",
    image_url: "/assets/program-barongan.jpeg",
    image_alt: "Penari Barongan tampil di atas panggung",
    price_label: "Mulai Rp 350K",
    cta_href: "/#booking",
    cta_aria_label: "Daftar kelas Tari Barongan",
    sort_order: 1
  },
  {
    slug: "bujang-ganing",
    title: "Bujang Ganing",
    description:
      "Pelajari peran patih utusan Pangeran Panji Asmoro Bangun dalam kisah yang mengantarkan pesan kepada Dewi Sekartaji.",
    image_url: "/assets/program-bujang-ganing.jpeg",
    image_alt: "Penari dengan kostum Bujang Ganing",
    price_label: null,
    cta_href: null,
    cta_aria_label: null,
    sort_order: 2
  },
  {
    slug: "tari-jaranan",
    title: "Tari Jaranan",
    description:
      "Tarian tradisional Jawa yang menggambarkan keberanian prajurit dengan kuda kepang dan iringan musik gamelan.",
    image_url: "/assets/program-jaranan.jpeg",
    image_alt: "Pertunjukan tari Jaranan dengan properti kuda kepang",
    price_label: null,
    cta_href: null,
    cta_aria_label: null,
    sort_order: 3
  }
];

const DEFAULT_CLASSIC_DANCES = [
  {
    slug: "jathilan",
    title: "Tari Jathilan / Jaranan",
    description:
      "Tarian sakral yang melambangkan keanggunan, kesabaran, dan pengendalian diri melalui gerakan yang sangat halus dan lambat.",
    image_url: "/assets/dance-jathilan.png",
    image_alt: "Pementasan Tari Jathilan / Jaranan",
    action_label: "PELAJARI FILOSOFI",
    action_href: "/#booking",
    sort_order: 1
  },
  {
    slug: "legong",
    title: "Tari Legong",
    description:
      "Eksplorasi gerak mata (seledet) dan kelenturan tubuh yang dinamis, menceritakan kisah-kisah kerajaan kuno di Pulau Dewata.",
    image_url: "/assets/dance-legong.png",
    image_alt: "Pementasan Tari Legong",
    action_label: "EKSPLORASI TEKNIK",
    action_href: "/#booking",
    sort_order: 2
  },
  {
    slug: "joko-lodro",
    title: "Tari Joko Lodro",
    description:
      "Drama tari yang menghidupkan epos Ramayana dan Mahabharata, memadukan dialog puitis dengan koreografi kolosal.",
    image_url: "/assets/dance-joko-lodro.png",
    image_alt: "Pementasan Tari Joko Lodro",
    action_label: "LIHAT JADWAL PENTAS",
    action_href: "/#booking",
    sort_order: 3
  }
];

const DEFAULT_INSTRUMENTS = [
  {
    slug: "gamelan-jawa",
    title: "Gamelan Jawa",
    description:
      "Ensembel musik perkusi yang menghasilkan harmoni meditasi, sering digunakan untuk mengiringi tari klasik Keraton.",
    image_url: "/assets/music-gamelan-jawa.png",
    image_alt: "Instrumen Gamelan Jawa",
    features_aria_label: "Instrumen utama Gamelan Jawa",
    features: ["Bonang & Saron", "Kendang Ageng"],
    sort_order: 1
  },
  {
    slug: "gamelan-bali",
    title: "Gamelan Bali",
    description:
      "Memiliki ritme yang dinamis, cepat, dan meledak-ledak, memberikan energi yang kuat pada tarian-tarian Bali.",
    image_url: "/assets/music-gamelan-bali.png",
    image_alt: "Instrumen Gamelan Bali",
    features_aria_label: "Instrumen utama Gamelan Bali",
    features: ["Gong Kebyar", "Ceng-ceng"],
    sort_order: 2
  },
  {
    slug: "angklung",
    title: "Angklung",
    description:
      "Instrumen bambu khas Sunda yang dimainkan dengan cara digoyangkan, menciptakan suara multitonal yang unik.",
    image_url: "/assets/music-angklung.png",
    image_alt: "Instrumen Angklung Sunda",
    features_aria_label: "Karakteristik Angklung",
    features: ["Harmonisasi Kolektif", "Warisan UNESCO"],
    sort_order: 3
  }
];

const DEFAULT_INSTRUCTORS = [
  {
    slug: "sekar",
    name: "Dr. Sekar Amarta",
    role: "DIREKTUR ARTISTIK",
    image_url: "/assets/instructor-sekar.png",
    sort_order: 1
  },
  {
    slug: "gatot",
    name: "Gatot Subagio",
    role: "PELATIH WAYANG WONG",
    image_url: "/assets/instructor-gatot.png",
    sort_order: 2
  },
  {
    slug: "kirti",
    name: "Ni Wayan Kirti",
    role: "INSTRUKTUR TARI BALI",
    image_url: "/assets/instructor-kirti.png",
    sort_order: 3
  },
  {
    slug: "bayu",
    name: "Ki Bayu Waseso",
    role: "MAESTRO KARAWITAN",
    image_url: "/assets/instructor-bayu.png",
    sort_order: 4
  }
];

const DEFAULT_GALLERY_ITEMS = [
  {
    slug: "serimpi-sangupati",
    eyebrow: "TRADITIONAL • 2023",
    title: "Serimpi Sangupati",
    image_url: "/assets/gallery-serimpi.png",
    image_alt: "Pementasan Tari Tradisional Serimpi Sangupati",
    sort_order: 1
  },
  {
    slug: "legong-keraton",
    eyebrow: "PERFORMANCE • 2024",
    title: "Legong Keraton",
    image_url: "/assets/gallery-legong.png",
    image_alt: "Pementasan Tari Bali Legong Keraton",
    sort_order: 2
  },
  {
    slug: "garis-waktu",
    eyebrow: "CONTEMPORARY • 2024",
    title: "Garis Waktu",
    image_url: "/assets/gallery-kontemporer.png",
    image_alt: "Eksplorasi Tari Kontemporer Garis Waktu",
    sort_order: 3
  },
  {
    slug: "morning-practice",
    eyebrow: "BEHIND THE SCENES • 2023",
    title: "Morning Practice",
    image_url: "/assets/gallery-practice.png",
    image_alt: "Dokumentasi Latihan Tari Pagi di Sanggar",
    sort_order: 4
  },
  {
    slug: "kidung-nusantara",
    eyebrow: "FESTIVAL • 2023",
    title: "Kidung Nusantara",
    image_url: "/assets/gallery-kidung.png",
    image_alt: "Pertunjukan Festival Kidung Nusantara di Panggung Terbuka",
    sort_order: 5
  },
  {
    slug: "the-golden-thread",
    eyebrow: "CRAFTSMANSHIP • 2024",
    title: "The Golden Thread",
    image_url: "/assets/gallery-costume.png",
    image_alt: "Detail Mahkota dan Busana Tradisional The Golden Thread",
    sort_order: 6
  }
];

const DEFAULT_EVENT_TYPES = [
  {
    slug: "festival-budaya",
    title: "Festival Budaya",
    option_label: "Festival Budaya",
    description:
      "Menampilkan kesenian tradisional dalam festival budaya daerah dengan standar tinggi.",
    icon_url: "/assets/icon-event-festival.svg",
    show_card: true,
    sort_order: 1
  },
  {
    slug: "pernikahan",
    title: "Pernikahan",
    option_label: "Pernikahan",
    description:
      "Memeriahkan acara pernikahan dengan tampilan spesial yang sakral dan menghibur.",
    icon_url: "/assets/icon-event-wedding.svg",
    show_card: true,
    sort_order: 2
  },
  {
    slug: "acara-instansi",
    title: "Acara Instansi",
    option_label: "Acara Instansi / Perusahaan",
    description:
      "Penampilan untuk acara resmi instansi atau perusahaan dengan kemegahan budaya.",
    icon_url: "/assets/icon-event-instansi.svg",
    show_card: true,
    sort_order: 3
  },
  {
    slug: "perayaan-daerah",
    title: "Perayaan Daerah",
    option_label: "Perayaan Daerah / Karnaval",
    description:
      "Mengisi acara perayaan hari besar daerah, karnaval, dan pesta rakyat.",
    icon_url: "/assets/icon-event-perayaan.svg",
    show_card: true,
    sort_order: 4
  },
  {
    slug: "acara-sekolah",
    title: "Acara Sekolah",
    option_label: "Acara Sekolah / Kampus",
    description:
      "Tampilan seni edukatif untuk acara sekolah, perpisahan, atau pentas seni siswa.",
    icon_url: "/assets/icon-event-sekolah.svg",
    show_card: true,
    sort_order: 5
  },
  {
    slug: "lainnya",
    title: "Lainnya",
    option_label: "Lainnya",
    description: "Kebutuhan acara budaya khusus sesuai permintaan penyelenggara.",
    icon_url: "/assets/icon-event-festival.svg",
    show_card: false,
    sort_order: 6
  }
];

async function ensureSchema(pool) {
  const schemaSql = fs.readFileSync(SCHEMA_PATH, "utf8");
  await pool.query(schemaSql);
}

async function seedDatabase(pool) {
  const adminName = (process.env.ADMIN_NAME || "Admin Mustika").trim();
  const adminEmail = (process.env.ADMIN_EMAIL || "admin@mustikaamarta.com").trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || "AdminMustika123!";

  await pool.query(
    `INSERT INTO users (name, email, password_hash, role)
     VALUES ($1, $2, $3, 'admin')
     ON CONFLICT (email) DO NOTHING`,
    [adminName, adminEmail, hashPassword(adminPassword)]
  );

  for (const section of DEFAULT_SECTIONS) {
    await pool.query(
      `INSERT INTO site_sections (
        key, eyebrow, title, subtitle, body, quote, image_url, image_alt,
        cta_primary_label, cta_primary_href, cta_secondary_label, cta_secondary_href, meta
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13::jsonb)
      ON CONFLICT (key) DO NOTHING`,
      [
        section.key,
        section.eyebrow,
        section.title,
        section.subtitle,
        section.body,
        section.quote,
        section.image_url,
        section.image_alt,
        section.cta_primary_label,
        section.cta_primary_href,
        section.cta_secondary_label,
        section.cta_secondary_href,
        JSON.stringify(section.meta || {})
      ]
    );
  }

  for (const program of DEFAULT_PROGRAMS) {
    await pool.query(
      `INSERT INTO programs (slug, title, description, image_url, image_alt, price_label, cta_href, cta_aria_label, sort_order)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       ON CONFLICT (slug) DO NOTHING`,
      [
        program.slug,
        program.title,
        program.description,
        program.image_url,
        program.image_alt,
        program.price_label,
        program.cta_href,
        program.cta_aria_label,
        program.sort_order
      ]
    );
  }

  for (const dance of DEFAULT_CLASSIC_DANCES) {
    await pool.query(
      `INSERT INTO classic_dances (slug, title, description, image_url, image_alt, action_label, action_href, sort_order)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       ON CONFLICT (slug) DO NOTHING`,
      [
        dance.slug,
        dance.title,
        dance.description,
        dance.image_url,
        dance.image_alt,
        dance.action_label,
        dance.action_href,
        dance.sort_order
      ]
    );
  }

  for (const instrument of DEFAULT_INSTRUMENTS) {
    await pool.query(
      `INSERT INTO traditional_instruments (slug, title, description, image_url, image_alt, features_aria_label, features, sort_order)
       VALUES ($1, $2, $3, $4, $5, $6, $7::jsonb, $8)
       ON CONFLICT (slug) DO NOTHING`,
      [
        instrument.slug,
        instrument.title,
        instrument.description,
        instrument.image_url,
        instrument.image_alt,
        instrument.features_aria_label,
        JSON.stringify(instrument.features),
        instrument.sort_order
      ]
    );
  }

  for (const instructor of DEFAULT_INSTRUCTORS) {
    await pool.query(
      `INSERT INTO instructors (slug, name, role, image_url, sort_order)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (slug) DO NOTHING`,
      [instructor.slug, instructor.name, instructor.role, instructor.image_url, instructor.sort_order]
    );
  }

  for (const item of DEFAULT_GALLERY_ITEMS) {
    await pool.query(
      `INSERT INTO gallery_items (slug, eyebrow, title, image_url, image_alt, sort_order)
       VALUES ($1, $2, $3, $4, $5, $6)
       ON CONFLICT (slug) DO NOTHING`,
      [item.slug, item.eyebrow, item.title, item.image_url, item.image_alt, item.sort_order]
    );
  }

  for (const eventType of DEFAULT_EVENT_TYPES) {
    await pool.query(
      `INSERT INTO event_types (slug, title, option_label, description, icon_url, show_card, sort_order)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       ON CONFLICT (slug) DO NOTHING`,
      [
        eventType.slug,
        eventType.title,
        eventType.option_label,
        eventType.description,
        eventType.icon_url,
        eventType.show_card,
        eventType.sort_order
      ]
    );
  }
}

module.exports = {
  DEFAULT_SECTIONS,
  DEFAULT_PROGRAMS,
  DEFAULT_CLASSIC_DANCES,
  DEFAULT_INSTRUMENTS,
  DEFAULT_INSTRUCTORS,
  DEFAULT_GALLERY_ITEMS,
  DEFAULT_EVENT_TYPES,
  ensureSchema,
  seedDatabase
};
