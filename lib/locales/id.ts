import { Code2, Container, Globe, Layers, Rocket, Server } from "lucide-react";
import type { SiteContent } from "./en";

// ponytail: default language — same shape as en, tech names/slugs stay untouched
export const id: SiteContent = {
  profile: {
    image: "/assets/profile.png",
    alt: "Foto profil Damar Kandi",
    name: "Damar Kandi",
    tagline: "full-stack · devops · linux",
    status: "tersedia sekarang",
  },
  hero: {
    eyebrow: "// halo dunia — saya seorang software engineer",
    titlePrefix: "Saya membangun",
    words: ["aplikasi web,", "layanan kampus,", "infrastruktur server."],
    intro:
      "Full-stack web developer dan asisten laboratorium di Institut Teknologi Bacharuddin Jusuf Habibie, Parepare. Saya mengerjakan aplikasi dari database sampai deployment — Next.js, Laravel, Go, Python — sekaligus mengelola server Linux dan infrastruktur layanan kampus.",
    primaryCta: "Lihat proyek",
    secondaryCta: "Hubungi saya",
    status: "terbuka untuk kerja",
    location: "Parepare, Sulawesi Selatan",
    orbitIcons: ["Code2", "Server", "Container"],
  },
  about: {
    eyebrow: "// tentang",
    title: "Dari database sampai server, dikerjakan tuntas.",
    body: "Saya Damar Kandi, full-stack web developer asal Parepare. Saya terbiasa membangun aplikasi web untuk kebutuhan nyata — mulai dari layanan publik kecamatan dan situs resmi kampus hingga manajemen bank sampah — serta menangani deployment dan infrastruktur server Linux di lingkungan production. Saya lulusan SMAN 1 Parepare jurusan MIPA dengan nilai rata-rata ijazah 92,93/100.",
    skills:
      "Next.js, Laravel, Go, Python, PHP, PostgreSQL, MySQL, Firebase, Supabase, Git, Docker, Nginx, Traefik, dan administrasi server Linux. Bahasa: Indonesia (penutur asli), Inggris (tingkat menengah).",
  },
  contact: {
    eyebrow: "// kontak",
    title: "Punya proyek web atau butuh bantuan infrastruktur?",
    body: "Kirim email atau WhatsApp — saya siap berdiskusi soal pengembangan web, deployment, maupun pengelolaan server. Berdomisili di Jl. Balaikota No.1, Bumi Harapan, Kec. Bacukiki Bar., Kota Parepare, Sulawesi Selatan 91122.",
    email: "damarkandi12@gmail.com",
    githubUrl: "https://github.com",
    linkedinUrl: "https://linkedin.com",
    whatsapp: "6282213151741",
    whatsappLabel: "Chat WhatsApp",
  },
  site: {
    brand: "Codebara",
    hireCta: "Hubungi Saya",
    footerLeft: "codebara — cokelat hangat, terang & gelap",
    footerRight: "full-stack · devops · linux",
  },
  sectionHeadings: {
    projects: { eyebrow: "// proyek", title: "Proyek yang saya bangun.", cta: "minta detail lengkap" },
    experience: { eyebrow: "// pengalaman", title: "Pengalaman & pendidikan." },
    gallery: {
      eyebrow: "// galeri",
      title: "Momen, mockup & mesin.",
      body: "Foto asli dalam susunan bertingkat — arahkan untuk zoom, klik untuk membuka.",
    },
    services: {
      eyebrow: "// layanan",
      title: "Yang bisa saya bantu.",
      body: "Dari database sampai server, saya bisa mengerjakan proyek dari ide sampai production.",
    },
  },
  services: [
    {
      icon: "Code2",
      title: "Pengembangan web full-stack",
      description: "Aplikasi web dengan Next.js, Laravel, Go, atau Python — dari desain database sampai antarmuka yang rapi.",
    },
    {
      icon: "Server",
      title: "DevOps & deployment",
      description: "Docker, Nginx, Traefik, dan CI/CD supaya aplikasi terkirim andal dan tetap stabil di production.",
    },
    {
      icon: "Database",
      title: "Server Linux & infrastruktur",
      description: "Setup, monitoring, dan pemeliharaan server untuk layanan kampus dan bisnis.",
    },
  ],
  stats: [
    { value: 3, suffix: "", label: "proyek web dikerjakan" },
    { value: 2, suffix: "", label: "peran kerja kampus" },
    { value: 92.93, suffix: "/100", label: "rata-rata ijazah MIPA" },
  ],
  tickerItems: [
    { name: "Next.js", slug: "nextdotjs" },
    { name: "Laravel", slug: "laravel" },
    { name: "Go", slug: "go" },
    { name: "Python", slug: "python" },
    { name: "PHP", slug: "php" },
    { name: "PostgreSQL", slug: "postgresql" },
    { name: "MySQL", slug: "mysql" },
    { name: "Firebase", slug: "firebase" },
    { name: "Supabase", slug: "supabase" },
    { name: "Prisma", slug: "prisma" },
    { name: "Git", slug: "git" },
    { name: "Docker", slug: "docker" },
    { name: "Nginx", slug: "nginx" },
    { name: "Traefik", slug: "traefikproxy" },
    { name: "Linux", slug: "linux" },
  ],
  projects: [
    {
      index: "01",
      title: "Aplikasi LACAK — Pemerintah Kecamatan Bacukiki",
      body: "Sistem pendataan dan pengecekan Keluarga Penerima Manfaat (KPM) bantuan sosial untuk mempercepat verifikasi data di tingkat kecamatan dan kelurahan. Full-Stack Web Developer, Mar 2025 — Des 2026.",
      tags: ["Full-Stack", "Bansos", "Layanan Publik"],
      thumb: "/assets/thum1.jpg",
      href: "https://bansos.bacukikikeren.id",
      icon: "Rocket",
    },
    {
      index: "02",
      title: "Situs Resmi Institut Teknologi Bacharuddin Jusuf Habibie",
      body: "Pengembangan dan pemeliharaan layanan digital serta situs resmi kampus ith.ac.id untuk mendukung kebutuhan akademik dan administratif lintas unit. Full-Stack Web Developer, Mei 2026 — Jul 2026.",
      tags: ["Full-Stack", "Situs Institusi", "ith.ac.id"],
      thumb: "/assets/thum2.jpg",
      href: "https://ith.ac.id",
      icon: "Globe",
    },
    {
      index: "03",
      title: "Aplikasi PESer — Bank Sampah Kecamatan Bacukiki Barat",
      body: "Aplikasi manajemen bank sampah digital (Pare Eco Service / PESer) untuk mencatat transaksi setoran sampah dan saldo nasabah. Full-Stack Web Developer, Jul 2026 — Sep 2026.",
      tags: ["Next.js", "Prisma", "PostgreSQL"],
      thumb: "/assets/thum3.jpg",
      href: "https://pe-ser.vercel.app",
      icon: "Layers",
    },
  ],
  experience: [
    {
      period: "Sep 2026 — Des 2026",
      role: "Asisten Laboratorium",
      company: "Institut Teknologi Bacharuddin Jusuf Habibie",
      points: [
        "Membimbing sesi praktikum untuk tiga mata kuliah lintas program studi: Pemrograman Berorientasi Objek (PBO) dan Big Data di Ilmu Komputer, serta Pemrograman Terintegrasi di Robotika dan Kecerdasan Buatan.",
        "Mendampingi mahasiswa dalam implementasi kode dan troubleshooting teknis selama sesi laboratorium.",
        "Mengevaluasi capaian praktikum mahasiswa.",
      ],
    },
    {
      period: "Sep 2026 — Des 2026",
      role: "Software Engineer & DevOps Intern",
      company: "Institut Teknologi Bacharuddin Jusuf Habibie (UPT TIK)",
      points: [
        "Mengembangkan perangkat lunak aplikasi untuk mendukung kebutuhan operasional dan layanan di lingkungan kampus.",
        "Mengelola dan mengkonfigurasi infrastruktur server untuk mendukung ketersediaan layanan aplikasi kampus.",
        "Menangani proses deployment serta memelihara stabilitas sistem di lingkungan production.",
      ],
    },
    {
      period: "10 Mei 2023",
      role: "Pendidikan — MIPA",
      company: "SMAN 1 Parepare",
      points: [
        "Jurusan Matematika dan Ilmu Pengetahuan Alam (MIPA).",
        "Nilai rata-rata ijazah 92,93/100.",
      ],
    },
  ],
  galleryItems: [
    { id: "g2", img: "/assets/thum1.jpg", url: "#gallery", height: 480, label: "dashboard / dark" },
    { id: "g3", img: "/assets/pic2.jpg", url: "#gallery", height: 720, label: "terminal / deploys" },
    { id: "g4", img: "/assets/thum2.jpg", url: "#gallery", height: 560, label: "pipeline / green" },
    { id: "g5", img: "/assets/pic3.jpg", url: "#gallery", height: 600, label: "agent / graph" },
    { id: "g6", img: "/assets/thum3.jpg", url: "#gallery", height: 520, label: "shipped / launch" },
    { id: "g7", img: "/assets/thum4.jpg", url: "#gallery", height: 680, label: "realtime / board" },
  ],
  highlights: [
    "Full-stack web: Next.js, Laravel, Go, Python",
    "Infrastruktur: Docker, Nginx, Traefik, server Linux",
    "Database: PostgreSQL, MySQL, Firebase, Supabase",
    "Pendidikan: SMAN 1 Parepare, MIPA — 92,93/100",
  ],
  navLinks: ["about", "projects", "experience", "gallery"],
};
