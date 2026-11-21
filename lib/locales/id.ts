import { Cloud, Code2, Container, Cpu, Rocket, Sparkles } from "lucide-react";
import type { SiteContent } from "./en";

// ponytail: default language — same shape as en, tech names/slugs stay untouched
export const id: SiteContent = {
  profile: {
    image: "/assets/profile.png",
    alt: "Foto profil",
    name: "Damar Kandi",
    tagline: "web · devops · ai",
    status: "tersedia sekarang",
  },
  hero: {
    eyebrow: "// halo dunia — saya seorang software engineer",
    titlePrefix: "Saya membangun",
    words: ["untuk web,", "untuk cloud,", "dengan AI."],
    intro:
      "Delivery full-stack dari ujung ke ujung: antarmuka yang rapi, infrastruktur otomatis, dan fitur LLM yang tetap andal di production — bukan cuma di demo.",
    primaryCta: "Lihat proyek",
    secondaryCta: "Hubungi saya",
    status: "terbuka untuk kerja",
    location: "remote",
    orbitIcons: [Code2, Cloud, Sparkles],
  },
  about: {
    eyebrow: "// tentang",
    title: "Rilis dengan tenang, ukur segalanya.",
    body: "Saya suka memegang alur penuh — UI, API, pipeline, dan panggilan model di antaranya. Prinsip saya: diff kecil, infra yang membosankan, dan fitur yang dilengkapi metrik. Sekarang mendalami perkakas developer berbasis AI dan setup cloud yang hemat biaya.",
    skills:
      "Frontend, backend, database, DevOps, dan AI — Next.js/React, TypeScript, Node.js, Python, PostgreSQL, Docker/Kubernetes, CI/CD, AWS, serta RAG dan agent.",
  },
  contact: {
    eyebrow: "// kontak",
    title: "Punya sesuatu untuk dibangun, diotomatisasi, atau ditambah AI?",
    body: "Satu email, respons cepat. Ceritakan masalahnya — saya bawakan jalan tersingkat.",
    email: "hello@example.com",
    githubUrl: "https://github.com",
    linkedinUrl: "https://linkedin.com",
    whatsapp: "6282213151741",
    whatsappLabel: "Chat WhatsApp",
  },
  site: {
    brand: "Codebara",
    hireCta: "Hubungi Saya",
    footerLeft: "codebara — cokelat hangat, terang & gelap",
    footerRight: "web · devops · ai",
  },
  sectionHeadings: {
    projects: { eyebrow: "// proyek", title: "Karya pilihan.", cta: "minta studi kasus lengkap" },
    experience: { eyebrow: "// pengalaman", title: "Tempat saya berkarya." },
    gallery: {
      eyebrow: "// galeri",
      title: "Momen, mockup & mesin.",
      body: "Foto asli dalam susunan bertingkat — arahkan untuk zoom, klik untuk membuka.",
    },
  },
  stats: [
    { value: 5, suffix: "+", label: "tahun berkarya" },
    { value: 40, suffix: "+", label: "proyek selesai" },
    { value: 3, suffix: "", label: "bidang — web · devops · ai" },
  ],
  tickerItems: [
    { name: "Next.js", slug: "nextdotjs" },
    { name: "React", slug: "react" },
    { name: "TypeScript", slug: "typescript" },
    { name: "Tailwind", slug: "tailwindcss" },
    { name: "Node.js", slug: "nodedotjs" },
    { name: "PostgreSQL", slug: "postgresql" },
    { name: "Docker", slug: "docker" },
    { name: "Kubernetes", slug: "kubernetes" },
    { name: "Terraform", slug: "terraform" },
    { name: "Python", slug: "python" },
    { name: "PHP", slug: "php" },
    { name: "Laravel", slug: "laravel" },
    { name: "Livewire", slug: "livewire" },
    { name: "Filament", slug: "filament" },
    { name: "MySQL", slug: "mysql" },
    { name: "Go", slug: "go" },
  ],
  projects: [
    {
      index: "01",
      title: "Edge SaaS starter",
      body: "Starter Next.js multi-tenant dengan auth, billing, dan Postgres. Deploy ke edge dalam hitungan menit.",
      tags: ["Next.js", "Stripe", "Postgres"],
      thumb: "/assets/thum1.jpg",
      icon: Rocket,
    },
    {
      index: "02",
      title: "Platform delivery GitOps",
      body: "Environment preview per PR, rollout tanpa downtime, dan dasbor biaya lintas cluster.",
      tags: ["Kubernetes", "Actions", "AWS"],
      thumb: "/assets/thum2.jpg",
      icon: Container,
    },
    {
      index: "03",
      title: "Docs copilot",
      body: "Asisten RAG untuk dokumentasi produk dengan sitasi, umpan balik, dan latensi di bawah 2 detik.",
      tags: ["RAG", "Agents", "Evals"],
      thumb: "/assets/thum3.jpg",
      icon: Sparkles,
    },
    {
      index: "04",
      title: "Dasbor analitik realtime",
      body: "Dasbor streaming dengan edge caching — 100rb event/menit tanpa keringat.",
      tags: ["Node.js", "Redis", "Charts"],
      thumb: "/assets/thum4.jpg",
      icon: Cpu,
    },
  ],
  experience: [
    {
      period: "2023 — sekarang",
      role: "Senior Software Engineer",
      company: "Remote · Produk & Platform",
      points: [
        "Memegang aplikasi Next.js plus platform K8s di belakangnya",
        "Merilis copilot support RAG, volume tiket −35%",
      ],
    },
    {
      period: "2021 — 2023",
      role: "Full-Stack Engineer",
      company: "Startup SaaS",
      points: [
        "Membangun billing, onboarding, dan design system dari nol",
        "Memangkas waktu deploy 25 mnt → 4 mnt dengan Docker + CI cache",
      ],
    },
    {
      period: "2019 — 2021",
      role: "Frontend Engineer",
      company: "Agensi Digital",
      points: [
        "Merilis 15+ situs marketing dan e-commerce",
        "Lighthouse 95+ sebagai standar",
      ],
    },
    {
      period: "2018 — 2019",
      role: "DevOps Intern → Junior",
      company: "Konsultan Cloud",
      points: [
        "Belajar infra dengan cara keras: jadwal on-call",
        "Mengotomatisasi provisioning environment dengan Terraform",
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
    "Kepemilikan ujung ke ujung, desain → deploy",
    "Frontend aksesibel yang cepat secara default",
    "Pipeline GitOps dengan umpan balik cepat",
    "Fitur LLM dengan eval + guardrail",
  ],
  navLinks: ["about", "projects", "experience", "gallery"],
};
