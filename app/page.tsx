import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Code2,
  Container,
  Cpu,
  LayoutGrid,
  Mail,
  MapPin,
  Rocket,
  Sparkles,
  Terminal,
  User,
} from "lucide-react";

const stats = [
  { value: "5+", label: "years shipping" },
  { value: "40+", label: "projects delivered" },
  { value: "3", label: "domains — web · devops · ai" },
];

const skillGroups = [
  {
    icon: Code2,
    tag: "// web development",
    title: "Web Development",
    body: "Polished, accessible apps with Next.js, React, and TypeScript — landing pages to full-stack platforms.",
    bars: [
      { name: "Next.js / React", level: 90 },
      { name: "TypeScript", level: 88 },
      { name: "Tailwind / CSS", level: 92 },
    ],
    items: ["Next.js", "React", "TypeScript", "Tailwind", "Node.js", "PostgreSQL"],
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
];

const projects = [
  {
    index: "01",
    title: "Edge SaaS starter",
    body: "Multi-tenant Next.js starter with auth, billing, and Postgres. Deploys to the edge in minutes.",
    tags: ["Next.js", "Stripe", "Postgres"],
    thumb: "from-violet-600 via-purple-600 to-fuchsia-500",
    icon: Rocket,
  },
  {
    index: "02",
    title: "GitOps delivery platform",
    body: "Preview env per PR, zero-downtime rollouts, and cost dashboards across clusters.",
    tags: ["Kubernetes", "Actions", "AWS"],
    thumb: "from-indigo-600 via-violet-600 to-purple-500",
    icon: Container,
  },
  {
    index: "03",
    title: "Docs copilot",
    body: "RAG assistant over product docs with citations, feedback loop, and sub-2s latency.",
    tags: ["RAG", "Agents", "Evals"],
    thumb: "from-purple-600 via-fuchsia-600 to-pink-500",
    icon: Sparkles,
  },
  {
    index: "04",
    title: "Realtime analytics board",
    body: "Streaming dashboards with edge caching — 100k events/min without breaking a sweat.",
    tags: ["Node.js", "Redis", "Charts"],
    thumb: "from-violet-700 via-purple-700 to-indigo-500",
    icon: Cpu,
  },
];

const experience = [
  {
    period: "2023 — now",
    role: "Senior Software Engineer",
    company: "Remote · Product & Platform",
    points: ["Own Next.js apps plus the K8s platform behind them", "Shipped RAG support copilot, −35% ticket volume"],
  },
  {
    period: "2021 — 2023",
    role: "Full-Stack Engineer",
    company: "SaaS Startup",
    points: ["Built billing, onboarding, and design system from zero", "Cut deploy time 25min → 4min with Docker + CI cache"],
  },
  {
    period: "2019 — 2021",
    role: "Frontend Engineer",
    company: "Digital Agency",
    points: ["Delivered 15+ marketing and e-commerce sites", "Lighthouse 95+ as a house standard"],
  },
  {
    period: "2018 — 2019",
    role: "DevOps Intern → Junior",
    company: "Cloud Consultancy",
    points: ["Learned infra the hard way: on-call rotations", "Automated env provisioning with Terraform"],
  },
];

const gallery = [
  { title: "dashboard / dark", icon: LayoutGrid, thumb: "from-violet-600 via-purple-700 to-[#0C0716]" },
  { title: "terminal / deploys", icon: Terminal, thumb: "from-purple-700 via-[#2a1652] to-[#0C0716]" },
  { title: "pipeline / green", icon: Container, thumb: "from-fuchsia-600 via-purple-700 to-[#0C0716]" },
  { title: "agent / graph", icon: Sparkles, thumb: "from-indigo-600 via-violet-700 to-[#0C0716]" },
  { title: "profile / portrait", icon: User, thumb: "from-purple-500 via-fuchsia-600 to-[#0C0716]" },
  { title: "shipped / launch", icon: Rocket, thumb: "from-violet-500 via-purple-600 to-indigo-800" },
];

function Eyebrow({ children }: { children: string }) {
  return (
    <p className="font-mono text-xs tracking-widest text-muted-foreground">{children}</p>
  );
}

export default function Home() {
  return (
    <div className="flex min-h-full flex-col bg-background font-sans text-foreground">
      {/* nav */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <nav className="mx-auto flex h-14 w-full max-w-4xl items-center justify-between px-6">
          <a href="#top" className="font-mono text-xs tracking-widest text-primary">
            se://
          </a>
          <div className="hidden items-center gap-5 font-mono text-xs tracking-widest text-muted-foreground lg:flex">
            <a href="#about" className="transition-colors hover:text-foreground">about</a>
            <a href="#skills" className="transition-colors hover:text-foreground">skills</a>
            <a href="#projects" className="transition-colors hover:text-foreground">projects</a>
            <a href="#experience" className="transition-colors hover:text-foreground">experience</a>
            <a href="#gallery" className="transition-colors hover:text-foreground">gallery</a>
          </div>
          <a
            href="#contact"
            className="rounded-full bg-primary px-4 py-1.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/80"
          >
            Hire me
          </a>
        </nav>
      </header>

      <main id="top" className="mx-auto w-full max-w-4xl flex-1 px-6">
        {/* HERO */}
        <section className="hero-beam relative -mx-6 px-6 pt-24 pb-14 sm:pt-32">
          <Eyebrow>{"// hello world — i'm a software engineer"}</Eyebrow>
          <h1 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
            I build for the web, ship to the cloud, and work with AI.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground">
            Full-stack delivery end to end: polished interfaces, automated infrastructure, and
            LLM features that hold up in production — not just in demos.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#projects"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/80"
            >
              View projects <ArrowRight className="size-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex h-11 items-center justify-center rounded-full border border-border px-6 text-sm font-medium transition-colors hover:border-primary/40 hover:bg-secondary"
            >
              Get in touch
            </a>
          </div>
          <dl className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl border border-border bg-card p-4">
                <dt className="order-2 mt-1 font-mono text-[11px] tracking-widest text-muted-foreground">
                  {s.label}
                </dt>
                <dd className="order-1 text-3xl font-semibold tracking-tight text-primary">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs tracking-widest text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-primary shadow-[0_0_12px_2px_#C084FC]" />
              open to work
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-3.5" /> remote-first
            </span>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="scroll-mt-20 border-t border-border py-16 sm:py-20">
          <Eyebrow>{"// about"}</Eyebrow>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            Ship calmly, measure everything.
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-[240px_1fr]">
            <div className="rounded-2xl border border-border bg-card p-6 text-center">
              <div className="mx-auto flex size-20 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 via-purple-600 to-fuchsia-600 font-mono text-xl font-bold text-white shadow-[0_0_40px_-10px_#C084FC]">
                SE
              </div>
              <p className="mt-4 font-semibold">Software Engineer</p>
              <p className="mt-1 font-mono text-[11px] tracking-widest text-muted-foreground">
                web · devops · ai
              </p>
              <div className="mt-4 flex items-center justify-center gap-2 font-mono text-[11px] tracking-widest text-muted-foreground">
                <span className="size-1.5 rounded-full bg-primary shadow-[0_0_12px_2px_#C084FC]" />
                available now
              </div>
            </div>
            <div>
              <p className="max-w-xl text-base leading-7 text-muted-foreground">
                I like owning the whole path — UI, API, pipeline, and the model call in between.
                My default is small diffs, boring infra, and features with metrics attached.
                Currently deep into AI-assisted developer tooling and cost-sane cloud setups.
              </p>
              <ul className="mt-6 grid gap-2 text-sm sm:grid-cols-2">
                {[
                  "End-to-end ownership, design → deploy",
                  "Accessible, fast-by-default frontends",
                  "GitOps pipelines with fast feedback",
                  "LLM features with evals + guardrails",
                ].map((h) => (
                  <li
                    key={h}
                    className="rounded-xl border border-border bg-card px-4 py-3 text-muted-foreground"
                  >
                    <span className="mr-2 text-primary">✦</span>
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="scroll-mt-20 border-t border-border py-16 sm:py-20">
          <Eyebrow>{"// skills"}</Eyebrow>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            Three hats, one workflow.
          </h2>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {skillGroups.map((s) => (
              <article
                key={s.title}
                className="rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/40 hover:shadow-[0_0_40px_-12px_#C084FC]"
              >
                <s.icon className="size-5 text-primary" />
                <p className="mt-4 font-mono text-[11px] tracking-widest text-muted-foreground">
                  {s.tag}
                </p>
                <h3 className="mt-1 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{s.body}</p>
                <div className="mt-4 flex flex-col gap-3">
                  {s.bars.map((b) => (
                    <div key={b.name}>
                      <div className="flex items-center justify-between font-mono text-[11px] tracking-widest text-muted-foreground">
                        <span>{b.name}</span>
                        <span className="text-primary">{b.level}%</span>
                      </div>
                      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-secondary">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-400"
                          style={{ width: `${b.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {s.items.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-border bg-secondary px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="scroll-mt-20 border-t border-border py-16 sm:py-20">
          <Eyebrow>{"// projects"}</Eyebrow>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Selected builds.</h2>
            <a
              href="#contact"
              className="inline-flex items-center gap-1 font-mono text-xs tracking-widest text-primary hover:underline"
            >
              request full case studies <ArrowUpRight className="size-3.5" />
            </a>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {projects.map((p) => (
              <a
                key={p.index}
                href="#contact"
                className="group overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-primary/40 hover:shadow-[0_0_40px_-12px_#C084FC]"
              >
                <div className={`relative h-36 bg-gradient-to-br ${p.thumb}`}>
                  <div className="hero-beam absolute inset-0 opacity-60" />
                  <p.icon className="absolute bottom-4 left-4 size-6 text-white/90" />
                  <span className="absolute top-4 left-4 rounded-full border border-white/20 bg-black/30 px-2.5 py-0.5 font-mono text-[11px] tracking-widest text-white">
                    {p.index}
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-lg font-semibold tracking-tight">{p.title}</h3>
                    <ArrowUpRight className="size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
                  </div>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{p.body}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {p.tags.map((t) => (
                      <li
                        key={t}
                        className="rounded-full border border-border bg-secondary px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="scroll-mt-20 border-t border-border py-16 sm:py-20">
          <Eyebrow>{"// experience"}</Eyebrow>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            Where I&apos;ve shipped.
          </h2>
          <ol className="mt-8 flex flex-col gap-0">
            {experience.map((e, i) => (
              <li key={e.role} className="relative flex gap-4 pb-8 last:pb-0">
                {i < experience.length - 1 && (
                  <span className="absolute top-8 left-[7px] h-[calc(100%-24px)] w-px bg-border" />
                )}
                <span className="mt-1.5 size-[15px] shrink-0 rounded-full border-2 border-primary bg-background shadow-[0_0_12px_1px_#C084FC]" />
                <div className="flex-1 rounded-2xl border border-border bg-card p-5">
                  <p className="font-mono text-[11px] tracking-widest text-primary">{e.period}</p>
                  <h3 className="mt-1 font-semibold">
                    {e.role} <span className="font-normal text-muted-foreground">· {e.company}</span>
                  </h3>
                  <ul className="mt-3 flex flex-col gap-1.5 text-sm leading-6 text-muted-foreground">
                    {e.points.map((pt) => (
                      <li key={pt} className="flex gap-2">
                        <Briefcase className="mt-1 size-3.5 shrink-0 text-primary/70" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* GALLERY */}
        <section id="gallery" className="scroll-mt-20 border-t border-border py-16 sm:py-20">
          <Eyebrow>{"// gallery"}</Eyebrow>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            Moments, mockups & machines.
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">
            A CSS-only stand-in gallery — swap any tile&apos;s thumb div for{" "}
            <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-[0.9em] text-primary">
              next/image
            </code>{" "}
            when real shots are ready.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {gallery.map((g) => (
              <figure
                key={g.title}
                className="group overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-primary/40 hover:shadow-[0_0_40px_-12px_#C084FC]"
              >
                <div className={`relative aspect-square bg-gradient-to-br ${g.thumb}`}>
                  <div className="hero-beam absolute inset-0 opacity-50" />
                  <g.icon className="absolute top-1/2 left-1/2 size-7 -translate-x-1/2 -translate-y-1/2 text-white/80 transition-transform group-hover:scale-110" />
                </div>
                <figcaption className="px-3 py-2.5 font-mono text-[11px] tracking-widest text-muted-foreground">
                  {g.title}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="scroll-mt-20 border-t border-border py-16 sm:py-20">
          <div className="relative overflow-hidden rounded-2xl border border-primary/30 bg-card p-8 text-center shadow-[0_0_60px_-20px_#C084FC] sm:p-12">
            <div className="hero-beam absolute inset-0" />
            <div className="relative">
              <Eyebrow>{"// contact"}</Eyebrow>
              <h2 className="mx-auto mt-3 max-w-md text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
                Have something to build, automate, or augment?
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted-foreground">
                One email, fast reply. Share the problem — I&apos;ll bring the shortest path to
                done.
              </p>
              <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href="mailto:hello@example.com"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/80"
                >
                  <Mail className="size-4" /> hello@example.com
                </a>
                <div className="flex gap-2 font-mono text-xs tracking-widest">
                  <a
                    href="https://github.com"
                    className="inline-flex h-11 items-center justify-center rounded-full border border-border px-5 text-muted-foreground transition-colors hover:border-primary/40 hover:bg-secondary hover:text-foreground"
                  >
                    github
                  </a>
                  <a
                    href="https://linkedin.com"
                    className="inline-flex h-11 items-center justify-center rounded-full border border-border px-5 text-muted-foreground transition-colors hover:border-primary/40 hover:bg-secondary hover:text-foreground"
                  >
                    linkedin
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex w-full max-w-4xl flex-col gap-2 px-6 py-6 font-mono text-xs tracking-widest text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>se:// — designed in the dark, lit in purple</span>
          <span>web · devops · ai</span>
        </div>
      </footer>
    </div>
  );
}
