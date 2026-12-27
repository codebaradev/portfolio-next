<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Agent notes (verified 2026-09-18)

- Commands: `npm run dev` / `npm run build` / `npm run start`, `npm run lint` (`eslint`, no test or typecheck script — use `npx tsc --noEmit` for types). `package-lock.json` present, use npm.
- Stack: Next.js 16.3.5 App Router + React 19 + Tailwind v4 (CSS-first, no `tailwind.config`) + shadcn `base-vega` / `neutral` + `tw-animate-css`. Entrypoints: `app/layout.tsx` (fonts, metadata), `app/page.tsx`, `app/globals.css` (all theme tokens).
- Theming: Tailwind v4 `@theme inline` maps `--color-*` to shadcn vars in `app/globals.css`; dark mode via `@custom-variant dark (&:is(.dark *))`. Design source of truth is `DESIGN.md` (dark-only `#050A14`, beam `#60A5FA`/`#38BDF8`) — not yet applied to `globals.css`.
- Conventions: path alias `@/*` maps to repo root (`./*`); `lib/utils.ts` is just `export { cn } from "cn"` — import `cn` from `@/lib/utils`, don't add `clsx`/`tailwind-merge`. shadcn aliases: `@/components`, `@/ui`, `@/lib`, `@/hooks`; add components with shadcn CLI, don't hand-roll `components/ui/*`.
- No tests, CI, env files, or `opencode.json`. `next-env.d.ts` and `.next/**` are generated — never edit.
