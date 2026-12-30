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
    eyebrow: "// hai teman-teman — saya seorang software engineer",
    titlePrefix: "Saya membangun",
    words: ["aplikasi web,", "layanan publik,", "infrastruktur server."],
    intro:
      "Full-stack web developer. Saya mengerjakan aplikasi dari database sampai deployment — Next.js, Laravel, Go, Python — sekaligus mengelola server Linux dan infrastruktur layanan di lingkungan production.",
    primaryCta: "Lihat proyek",
    secondaryCta: "Hubungi saya",
    status: "terbuka untuk kerja",
    location: "Indonesia",
    orbitIcons: ["Code2", "Server", "Container"],
  },
  about: {
    eyebrow: "// tentang",
    title: "Dari database sampai server, dikerjakan tuntas.",
    body: "Saya Damar Kandi, full-stack web developer. Saya membangun aplikasi web dari database sampai deployment, termasuk infrastruktur server Linux di lingkungan production.",
    skills:
      "Next.js, Laravel, Go, Python, PHP, PostgreSQL, MySQL, Firebase, Supabase, Docker, Nginx, Traefik, dan administrasi server Linux.",
  },
  contact: {
    eyebrow: "// kontak",
    title: "Punya proyek web atau butuh bantuan infrastruktur?",
    body: "Kirim email atau WhatsApp — saya siap berdiskusi soal pengembangan web, deployment, maupun pengelolaan server.",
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
    experience: { eyebrow: "// pengalaman", title: "Pengalaman." },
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
      title: "Full-Stack Development",
      description: "Aplikasi web dengan Next.js, Laravel, Go, atau Python — dari desain database sampai antarmuka yang rapi.",
    },
    {
      icon: "Server",
      title: "Deployment",
      description: "Docker, Nginx, Traefik, dan CI/CD supaya aplikasi terkirim andal dan tetap stabil di production.",
    },
    {
      icon: "Database",
      title: "System Administration",
      description: "Setup, monitoring, keamanan, dan pemeliharaan server Linux untuk layanan bisnis dan organisasi.",
    },
  ],
  stats: [
    { value: 3, suffix: "", label: "proyek web dikerjakan" },
    { value: 3, suffix: "", label: "pengalaman kerja" },
    { value: 3, suffix: "", label: "bidang layanan" },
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
      period: "Mar 2025 — Sekarang",
      role: "Freelance Full-Stack Web Developer",
      company: "Freelance",
      points: [
        "Membangun aplikasi web untuk kebutuhan nyata klien, dari perancangan database hingga deployment.",
        "Mengembangkan Aplikasi LACAK untuk Pemerintah Kecamatan Bacukiki dan aplikasi bank sampah PESer.",
        "Menangani deployment, konfigurasi server Linux, dan pemeliharaan aplikasi di lingkungan production.",
      ],
    },
    {
      period: "Sep 2026 — Des 2026",
      role: "Asisten Laboratorium",
      company: "Laboratorium Komputer",
      points: [
        "Membimbing sesi praktikum untuk tiga topik lintas bidang: Pemrograman Berorientasi Objek (PBO), Big Data, serta Pemrograman Terintegrasi.",
        "Mendampingi peserta dalam implementasi kode dan troubleshooting teknis selama sesi laboratorium.",
        "Mengevaluasi capaian praktikum peserta.",
      ],
    },
    {
      period: "Sep 2026 — Des 2026",
      role: "Software Engineer & DevOps Intern",
      company: "Unit Teknologi Informasi",
      points: [
        "Mengembangkan perangkat lunak aplikasi untuk mendukung kebutuhan operasional dan layanan internal.",
        "Mengelola dan mengkonfigurasi infrastruktur server untuk mendukung ketersediaan layanan aplikasi.",
        "Menangani proses deployment serta memelihara stabilitas sistem di lingkungan production.",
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
  ],
  navLinks: ["about", "projects", "experience", "services", "gallery"],
};
