/**
 * Konten statis untuk halaman Home, Profile, Gallery, dan Booking.
 *
 * Catatan: Folder `src/data/` sebelumnya terabaikan oleh `.gitignore` (`data/` tanpa `/`).
 * Data di bawah ini adalah placeholder yang menggunakan aset yang sudah direferensikan
 * di komponen lain agar build berjalan lancar. Silakan sesuaikan teks, harga, nama pengajar,
 * dan path gambar/ikon di folder `assets/` dengan data asli Anda.
 */

export const HOME_PROGRAMS = [
  {
    id: "tari-klasik-dasar",
    image: "/assets/profile-hero-banner.png",
    alt: "Kelas dasar tari klasik Nusantara",
    title: "Kelas Dasar Tari Klasik",
    description:
      "Pengenalan postur, wiraga, wirama, dan wirasa bagi pemula yang ingin mempelajari fondasi tari tradisional.",
    priceLabel: "Hubungi kami untuk biaya",
    ctaAriaLabel: "Daftar Kelas Dasar Tari Klasik"
  },
  {
    id: "tari-daerah-reog",
    image: "/assets/heritage-barongan.jpeg",
    alt: "Latihan seni pertunjukan tradisi dan barongan",
    title: "Pengembangan Tari Tradisi",
    description:
      "Pendalaman ragam gerak daerah, karakterisasi tokoh, serta penguasaan properti panggung secara terarah.",
    priceLabel: "Hubungi kami untuk biaya",
    ctaAriaLabel: "Daftar Pengembangan Tari Tradisi"
  },
  {
    id: "pementasan-dan-workshop",
    image: "/assets/booking-reog.png",
    alt: "Pementasan dan workshop seni tari Mustika Amarta",
    title: "Persiapan Pentas & Workshop",
    description:
      "Program intensif kolaborasi koreografi dan musik tradisi untuk pementasan budaya maupun acara khusus.",
    priceLabel: "Hubungi kami untuk jadwal",
    ctaAriaLabel: "Daftar Persiapan Pentas dan Workshop"
  }
];

export const CLASSIC_DANCES = [
  {
    id: "tari-klasik-keraton",
    image: "/assets/profile-hero-banner.png",
    alt: "Penari klasik dalam balutan busana adat",
    title: "Tari Klasik Keraton",
    description:
      "Gerak lembut penuh filosofi yang merepresentasikan keagungan tradisi, kesabaran, dan keselarasan jiwa.",
    actionHref: "/gallery",
    actionLabel: "Lihat Galeri"
  },
  {
    id: "reog-dan-barongan",
    image: "/assets/booking-reog.png",
    alt: "Pementasan Reog dan Barongan",
    title: "Reog & Barongan",
    description:
      "Seni pertunjukan penuh energi dan kharisma yang menonjolkan ketangkasan, keberanian, serta kekuatan visual.",
    actionHref: "/booking",
    actionLabel: "Pesan Pementasan"
  },
  {
    id: "tari-kreasi-tradisi",
    image: "/assets/profile-history.png",
    alt: "Dokumentasi pertunjukan tari tradisi",
    title: "Tari Kreasi Tradisi",
    description:
      "Perpaduan gerak klasik Nusantara dengan tata panggung modern untuk menjangkau generasi masa kini.",
    actionHref: "/gallery",
    actionLabel: "Lihat Galeri"
  }
];

export const TRADITIONAL_MUSIC = [
  {
    id: "gamelan-jawa",
    image: "/assets/profile-history.png",
    alt: "Iringan musik tradisional gamelan",
    title: "Gamelan Jawa",
    description:
      "Ansambel nada pentatonis yang menjadi penuntun tempo, suasana batin, dan dinamika setiap tarian klasik.",
    featuresAriaLabel: "Ciri khas gamelan Jawa",
    features: ["Laras Slendro & Pelog", "Pengiring tari klasik", "Harmoni ansambel tradisional"]
  },
  {
    id: "kendang-dan-perkusi",
    image: "/assets/heritage-barongan.jpeg",
    alt: "Instrumen perkusi pengiring tarian",
    title: "Kendang & Perkusi",
    description:
      "Pengatur irama utama yang memberi sinyal transisi gerak, aksen dramatik, serta energi di atas panggung.",
    featuresAriaLabel: "Peran kendang dan perkusi",
    features: ["Pengatur tempo & jeda", "Aksen gerak dinamis", "Interaksi langsung dengan penari"]
  },
  {
    id: "suling-dan-vokal",
    image: "/assets/hero-dancer.png",
    alt: "Suasana musikal dan vokal tradisi",
    title: "Tiup & Vokal Tradisi",
    description:
      "Melodi halus yang memperkaya nuansa emosional pertunjukan dan membawa penonton masuk ke dalam kisah tari.",
    featuresAriaLabel: "Elemen tiup dan vokal tradisi",
    features: ["Nuansa syahdu & magis", "Tembang pengiring cerita", "Pelengkap dramatik pentas"]
  }
];

export const INSTRUCTORS = [
  {
    id: "pengajar-1",
    image: "/assets/hero-dancer.png",
    name: "Pengajar Tari Klasik",
    role: "Kepala Pelatih"
  },
  {
    id: "pengajar-2",
    image: "/assets/profile-hero-banner.png",
    name: "Pengajar Koreografi",
    role: "Koreografer Tradisi"
  },
  {
    id: "pengajar-3",
    image: "/assets/profile-history.png",
    name: "Pengajar Tari Daerah",
    role: "Pelatih Utama"
  },
  {
    id: "pengajar-4",
    image: "/assets/booking-reog.png",
    name: "Pengajar Seni Pertunjukan",
    role: "Koordinator Pentas"
  }
];

export const GALLERY_ITEMS = [
  {
    id: "gallery-1",
    image: "/assets/hero-dancer.png",
    alt: "Penari tradisional mengenakan busana bermotif dan selendang merah",
    eyebrow: "Tari Klasik",
    title: "Keanggunan Selendang Merah"
  },
  {
    id: "gallery-2",
    image: "/assets/heritage-barongan.jpeg",
    alt: "Topeng Barongan dan hiasan pertunjukan Reog",
    eyebrow: "Warisan Tradisi",
    title: "Wibawa Barongan Nusantara"
  },
  {
    id: "gallery-3",
    image: "/assets/profile-hero-banner.png",
    alt: "Penari tradisional Mustika Amarta",
    eyebrow: "Dokumentasi",
    title: "Harmoni Gerak Panggung"
  },
  {
    id: "gallery-4",
    image: "/assets/profile-history.png",
    alt: "Dokumentasi pertunjukan tari klasik Mustika Amarta",
    eyebrow: "Arsip Sanggar",
    title: "Jejak Perjalanan Mustika Amarta"
  },
  {
    id: "gallery-5",
    image: "/assets/booking-reog.png",
    alt: "Pementasan Reog Ponorogo Mustika Amarta",
    eyebrow: "Pementasan",
    title: "Semarak Reog Ponorogo"
  },
  {
    id: "gallery-6",
    image: "/assets/hero-dancer.png",
    alt: "Detail ekspresi dan gerak tari tradisional",
    eyebrow: "Seni Gerak",
    title: "Disiplin & Ekspresi Rasa"
  }
];

export const BOOKING_EVENT_OPTIONS = [
  { value: "Pernikahan / Resepsi", label: "Pernikahan / Resepsi" },
  { value: "Acara Perusahaan / Instansi", label: "Acara Perusahaan / Instansi" },
  { value: "Festival & Pentas Budaya", label: "Festival & Pentas Budaya" },
  { value: "Penyambutan Tamu", label: "Penyambutan Tamu" },
  { value: "Workshop & Edukasi", label: "Workshop & Edukasi" },
  { value: "Lainnya", label: "Lainnya" }
];

export const EVENT_TYPES = [
  {
    id: "wedding",
    icon: "/assets/brand-logo.svg",
    title: "Pernikahan & Adat",
    description:
      "Hadirkan nuansa sakral dan elegan pada prosesi pernikahan atau rangkaian acara adat keluarga."
  },
  {
    id: "corporate",
    icon: "/assets/icon-globe.svg",
    title: "Acara Perusahaan & Instansi",
    description:
      "Penampilan penyambutan tamu, peresmian, maupun gala dinner dengan sentuhan budaya Nusantara."
  },
  {
    id: "festival",
    icon: "/assets/icon-social-1.svg",
    title: "Festival & Edukasi",
    description:
      "Kolaborasi pementasan budaya, festival seni daerah, hingga workshop pengenalan tari tradisional."
  }
];
