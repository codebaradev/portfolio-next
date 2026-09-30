import { Cloud, Code2, Container, Cpu, Database, Rocket, Server, Sparkles } from "lucide-react";

// ponytail: page data live here, page.tsx only composes sections
// ponytail: plain objects (no as const) so arrays stay assignable to component props
export const profile = {
  image: "/assets/profile.png",
  alt: "Profile photo",
  name: "Damar Kandi",
  tagline: "web · devops · ai",
  status: "available now",
};

export const hero = {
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
};

export const about = {
  eyebrow: "// about",
  title: "Ship calmly, measure everything.",
  body: "I like owning the whole path — UI, API, pipeline, and the model call in between. My default is small diffs, boring infra, and features with metrics attached. Currently deep into AI-assisted developer tooling and cost-sane cloud setups.",
};

export const contact = {
  eyebrow: "// contact",
  title: "Have something to build, automate, or augment?",
  body: "One email, fast reply. Share the problem — I'll bring the shortest path to done.",
  email: "hello@example.com",
  githubUrl: "https://github.com",
  linkedinUrl: "https://linkedin.com",
};

export const site = {
  brand: "codebara://",
  hireCta: "Hire me",
  footerLeft: "codebara:// — warm browns, light & dark",
  footerRight: "web · devops · ai",
};

export const sectionHeadings = {
  skills: { eyebrow: "// skills", title: "Three hats, one workflow." },
  projects: { eyebrow: "// projects", title: "Selected builds.", cta: "request full case studies" },
  experience: { eyebrow: "// experience", title: "Where I've shipped." },
  gallery: {
    eyebrow: "// gallery",
    title: "Moments, mockups & machines.",
    body: "Real shots in a staggered wall — hover to zoom, click any tile to open it.",
  },
};
export const stats = [
  { value: 5, suffix: "+", label: "years shipping" },
  { value: 40, suffix: "+", label: "projects delivered" },
  { value: 3, suffix: "", label: "domains — web · devops · ai" },
] as const;

export const tickerItems = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind",
  "Node.js",
  "PostgreSQL",
  "Docker",
  "Kubernetes",
  "AWS",
  "Terraform",
  "RAG",
  "Agents",
  "Python",
] as const;

export const skillGroups = [
  {
    icon: Code2,
    tag: "// frontend",
    title: "Frontend",
    body: "Interfaces users enjoy — fast, accessible, and polished down to the hover state.",
    bars: [
      { name: "React / Next.js", level: 90 },
      { name: "TypeScript", level: 88 },
      { name: "Tailwind / CSS", level: 92 },
    ],
    items: ["Next.js", "React", "TypeScript", "Tailwind", "Framer Motion", "Accessibility"],
  },
  {
    icon: Server,
    tag: "// backend",
    title: "Backend",
    body: "APIs and workers that hold up — auth, queues, and boring, observable services.",
    bars: [
      { name: "Node.js / APIs", level: 86 },
      { name: "Python / Workers", level: 82 },
      { name: "Auth / Caching", level: 84 },
    ],
    items: ["Node.js", "Python", "REST", "Auth", "Queues", "Background jobs"],
  },
  {
    icon: Database,
    tag: "// database",
    title: "Database",
    body: "Schemas that age well — modeled, indexed, migrated, and backed up.",
    bars: [
      { name: "PostgreSQL / Modeling", level: 86 },
      { name: "Migrations / Indexing", level: 84 },
      { name: "Redis / Caching", level: 80 },
    ],
    items: ["PostgreSQL", "Prisma", "Redis", "Migrations", "Indexing", "Backups"],
  },
  {
    icon: Container,
    tag: "// devops",
    title: "DevOps",
    body: "Boring deploys and observable systems — containers, CI/CD, and infra you don't babysit.",
    bars: [
      { name: "Docker / Kubernetes", level: 85 },
      { name: "CI/CD / GitHub Actions", level: 88 },
      { name: "AWS / Terraform", level: 80 },
    ],
    items: ["Docker", "Kubernetes", "CI/CD", "AWS", "Terraform", "Grafana"],
  },
  {
    icon: Sparkles,
    tag: "// ai",
    title: "AI",
    body: "LLM features that survive production — RAG, agents, and evals wired into real product flows.",
    bars: [
      { name: "LLM apps / RAG", level: 86 },
      { name: "Agents / Tool use", level: 82 },
      { name: "Evals / Python", level: 84 },
    ],
    items: ["LLM apps", "RAG", "Agents", "Python", "Evals", "Embeddings"],
  },
] as const;

export const projects = [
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
] as const;

export const experience = [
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
] as const;

export const galleryItems = [
  { id: "g2", img: "/assets/thum1.jpg", url: "#gallery", height: 480, label: "dashboard / dark" },
  { id: "g3", img: "/assets/pic2.jpg", url: "#gallery", height: 720, label: "terminal / deploys" },
  { id: "g4", img: "/assets/thum2.jpg", url: "#gallery", height: 560, label: "pipeline / green" },
  { id: "g5", img: "/assets/pic3.jpg", url: "#gallery", height: 600, label: "agent / graph" },
  { id: "g6", img: "/assets/thum3.jpg", url: "#gallery", height: 520, label: "shipped / launch" },
  { id: "g7", img: "/assets/thum4.jpg", url: "#gallery", height: 680, label: "realtime / board" },
] as const;

export const highlights = [
  "End-to-end ownership, design → deploy",
  "Accessible, fast-by-default frontends",
  "GitOps pipelines with fast feedback",
  "LLM features with evals + guardrails",
] as const;

export const navLinks = [
  "about",
  "skills",
  "projects",
  "experience",
  "gallery",
] as const;
