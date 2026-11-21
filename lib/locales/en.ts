import { Cloud, Code2, Container, Cpu, Rocket, Sparkles } from "lucide-react";

// ponytail: English dictionary, mirrored by id.ts — add a key here, add it there
export const en = {
  profile: {
    image: "/assets/profile.png",
    alt: "Profile photo",
    name: "Damar Kandi",
    tagline: "web · devops · ai",
    status: "available now",
  },
  hero: {
    eyebrow: "// hello world — i'm a software engineer",
    titlePrefix: "I build",
    words: ["for the web,", "for the cloud,", "with AI."],
    intro:
      "Full-stack delivery end to end: polished interfaces, automated infrastructure, and LLM features that hold up in production — not just in demos.",
    primaryCta: "View projects",
    secondaryCta: "Get in touch",
    status: "open to work",
    location: "remote-first",
    orbitIcons: [Code2, Cloud, Sparkles],
  },
  about: {
    eyebrow: "// about",
    title: "Ship calmly, measure everything.",
    body: "I like owning the whole path — UI, API, pipeline, and the model call in between. My default is small diffs, boring infra, and features with metrics attached. Currently deep into AI-assisted developer tooling and cost-sane cloud setups.",
    skills:
      "Frontend, backend, database, DevOps, and AI — Next.js/React, TypeScript, Node.js, Python, PostgreSQL, Docker/Kubernetes, CI/CD, AWS, plus RAG and agents.",
  },
  contact: {
    eyebrow: "// contact",
    title: "Have something to build, automate, or augment?",
    body: "One email, fast reply. Share the problem — I'll bring the shortest path to done.",
    email: "hello@example.com",
    githubUrl: "https://github.com",
    linkedinUrl: "https://linkedin.com",
    whatsapp: "6282213151741",
    whatsappLabel: "Chat on WhatsApp",
  },
  site: {
    brand: "Codebara",
    hireCta: "Hire me",
    footerLeft: "codebara — warm browns, light & dark",
    footerRight: "web · devops · ai",
  },
  sectionHeadings: {
    projects: { eyebrow: "// projects", title: "Selected builds.", cta: "request full case studies" },
    experience: { eyebrow: "// experience", title: "Where I've shipped." },
    gallery: {
      eyebrow: "// gallery",
      title: "Moments, mockups & machines.",
      body: "Real shots in a staggered wall — hover to zoom, click any tile to open it.",
    },
  },
  stats: [
    { value: 5, suffix: "+", label: "years shipping" },
    { value: 40, suffix: "+", label: "projects delivered" },
    { value: 3, suffix: "", label: "domains — web · devops · ai" },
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
      body: "Multi-tenant Next.js starter with auth, billing, and Postgres. Deploys to the edge in minutes.",
      tags: ["Next.js", "Stripe", "Postgres"],
      thumb: "/assets/thum1.jpg",
      icon: Rocket,
    },
    {
      index: "02",
      title: "GitOps delivery platform",
      body: "Preview env per PR, zero-downtime rollouts, and cost dashboards across clusters.",
      tags: ["Kubernetes", "Actions", "AWS"],
      thumb: "/assets/thum2.jpg",
      icon: Container,
    },
    {
      index: "03",
      title: "Docs copilot",
      body: "RAG assistant over product docs with citations, feedback loop, and sub-2s latency.",
      tags: ["RAG", "Agents", "Evals"],
      thumb: "/assets/thum3.jpg",
      icon: Sparkles,
    },
    {
      index: "04",
      title: "Realtime analytics board",
      body: "Streaming dashboards with edge caching — 100k events/min without breaking a sweat.",
      tags: ["Node.js", "Redis", "Charts"],
      thumb: "/assets/thum4.jpg",
      icon: Cpu,
    },
  ],
  experience: [
    {
      period: "2023 — now",
      role: "Senior Software Engineer",
      company: "Remote · Product & Platform",
      points: [
        "Own Next.js apps plus the K8s platform behind them",
        "Shipped RAG support copilot, −35% ticket volume",
      ],
    },
    {
      period: "2021 — 2023",
      role: "Full-Stack Engineer",
      company: "SaaS Startup",
      points: [
        "Built billing, onboarding, and design system from zero",
        "Cut deploy time 25min → 4min with Docker + CI cache",
      ],
    },
    {
      period: "2019 — 2021",
      role: "Frontend Engineer",
      company: "Digital Agency",
      points: [
        "Delivered 15+ marketing and e-commerce sites",
        "Lighthouse 95+ as a house standard",
      ],
    },
    {
      period: "2018 — 2019",
      role: "DevOps Intern → Junior",
      company: "Cloud Consultancy",
      points: [
        "Learned infra the hard way: on-call rotations",
        "Automated env provisioning with Terraform",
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
    "End-to-end ownership, design → deploy",
    "Accessible, fast-by-default frontends",
    "GitOps pipelines with fast feedback",
    "LLM features with evals + guardrails",
  ],
  navLinks: ["about", "projects", "experience", "gallery"],
};

export type SiteContent = typeof en;
