# DESIGN.md — Portfolio / Dark + Purple Light

Theme: deep violet night with a single purple light source. Quiet plum surfaces, one glow. No gradients everywhere, no second accent.

## Tokens

Palette (use only these):

- `--void`: `#0C0716` — app background, purple-tinted black
- `--surface`: `#160D2B` — cards, nav, popovers
- `--surface-2`: `#1E1238` — raised surfaces, thumbs, timeline dots
- `--line`: `rgba(196, 160, 255, 0.14)` — borders, dividers
- `--text`: `#EDE8FA` — headings / body
- `--muted`: `#A99CC7` — secondary text, captions
- `--beam`: `#A78BFA` — primary / links / active states
- Glow accent (sparingly): `#C084FC` — glows, focus rings, hero beam only

Tailwind v4 mapping (`app/globals.css`, `@theme inline` already exists):

```css
.dark {
  --background: #0C0716;
  --foreground: #EDE8FA;
  --card: #160D2B;
  --card-foreground: #EDE8FA;
  --popover: #160D2B;
  --popover-foreground: #EDE8FA;
  --primary: #A78BFA;
  --primary-foreground: #0C0716;
  --secondary: #1E1238;
  --secondary-foreground: #EDE8FA;
  --muted: #1E1238;
  --muted-foreground: #A99CC7;
  --border: rgba(196, 160, 255, 0.14);
  --input: rgba(196, 160, 255, 0.18);
  --ring: #C084FC;
}
```

Dark-only. `<html class="dark">` in `app/layout.tsx`. Light mode is out of scope.

## Type

Reuse what's installed (no new fonts):

- Display / headings: `Inter` tight — `tracking-tight font-semibold`, `text-4xl→6xl`
- Body: `Inter` regular, `text-base leading-7`, color `--text` / `--muted`
- Data / labels / code: `Geist_Mono`, uppercase `text-xs tracking-widest`, color `--muted`

Rule: one display size per page (hero only). Everything else `text-lg` and down.

## Layout

Single column, `max-w-4xl`, generous vertical rhythm (`py-20/24`). Sections separated by hairline `border-t`, each with a mono eyebrow label (`// about`, `// skills`, ...).

```
┌──────────────────────┐
│ nav (blur, hairline) │
│ HERO + beam + stats  │
├──────────────────────┤
│ // about   2-col     │
├──────────────────────┤
│ // skills  3 cards   │
├──────────────────────┤
│ // projects 2×2 grid │
├──────────────────────┤
│ // experience timeline│
├──────────────────────┤
│ // gallery  3-col grid│
├──────────────────────┤
│ // contact  glow card │
│ footer  mono small   │
└──────────────────────┘
```

Cards: `bg-card border border-border rounded-2xl`, hover: `border-primary/40 + shadow-[0_0_40px_-12px_#C084FC]`. No hover lift, just light.

## Signature: the Beam

One memorable element: a violet horizon glow behind the hero — a radial `C084FC @ 16% → transparent` wash over a faint grid. Nothing else glows except hover/focus states.

```css
.hero-beam {
  background:
    radial-gradient(60% 50% at 50% 0%, rgba(192, 132, 252, 0.16), transparent 70%),
    linear-gradient(rgba(196, 160, 255, 0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(196, 160, 255, 0.05) 1px, transparent 1px);
  background-size: auto, 32px 32px, 32px 32px;
}
```

Static beam, no animation. Respect `prefers-reduced-motion` everywhere.

## Gallery (no image assets)

No photo files in `public/` — gallery tiles are pure CSS: layered purple gradients + a lucide glyph + mono caption. Swapping in real screenshots later means replacing the thumb `div` with `next/image`, nothing else changes.

## Rules

1. Dark only. Don't design light variants.
2. Purple means interactive. If it's `#A78BFA`, it's clickable or focused.
3. One glow per viewport (hero). Cards glow only on hover/focus; contact card is the one allowed static glow.
4. Focus visible always: `outline 2px solid #C084FC, offset 2px`.
5. Muted `#A99CC7` on `#0C0716` stays legible — never put muted text on `--surface` without checking contrast.
