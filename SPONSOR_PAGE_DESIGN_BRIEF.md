# WGA Website — Design System & Sponsor Page Brief

This document is a design + content brief for generating a new **Sponsor page**
that matches the existing UW Gaming Association (WGA) website. Upload this
whole file as context.

Site: React 18 + Vite SPA, `HashRouter`, deployed to GitHub Pages
(`https://www.uw-wga.org`). Existing routes: `/`, `/huskyexpo`, `/news`,
`/events`, `/team`, `/gallery`, `/join`, `/labs`.

---

## 1. Brand identity

WGA is a University of Washington student org running gaming tournaments,
streams, panels, and **HuskyX** — an annual gaming/anime convention. The
visual style is **neo-brutalist / zine-poster**: thick black outlines, hard
offset drop-shadows (no blur), slight rotation on photo frames, halftone dot
textures, and loud outlined display type. It reads as energetic, DIY,
student-run — not corporate.

Voice: short, punchy, second-person, lightly informal. Headlines are
all-caps display type broken across 2–3 short lines. Body copy is plain and
concrete (uses real numbers, not vague marketing language).

---

## 2. Color palette

CSS custom properties defined in `src/styles/index.css`:

| Token | Hex | Role |
|---|---|---|
| `--bg` | `#FFF6E8` | Page background (warm cream) |
| `--bg-2` | `#FFEFD2` | Secondary/card background (deeper cream) |
| `--ink` | `#111118` | Primary text, borders, dark sections |
| `--ink-2` | `#2A2A36` | Secondary text |
| `--muted` | `#6B6B7A` | Muted/tertiary text |
| `--accent` | `#7E22CE` | Primary accent (purple) |
| `--accent-2` | `#2E5BFF` | Secondary accent (blue) |
| `--accent-3` | `#FFD23F` | Tertiary accent (yellow) — also used for halftone dots and stamps |
| `--mint` | `#00C896` | Quaternary accent (mint green) |
| `--nav-bg` | `#1A1A2E` | Navbar background |

Dark sections (hero, "now hiring" band, footer) invert to `--ink` background
with `--bg` text and a subtle yellow radial-dot halftone overlay at low
opacity. Accent colors rotate across repeating cards (see roster grid
pattern below) via a `--card-c` CSS variable set inline per item.

---

## 3. Typography

```css
--display: "Anton SC", "Bowlby One", "Archivo Black", system-ui, sans-serif;
--mono: "JetBrains Mono", ui-monospace, monospace;
--body: "Plus Jakarta Sans", "Inter", system-ui, sans-serif;
```

- **Display** — condensed/heavy, uppercase, tight letter-spacing (`.04em`),
  line-height `.96`–`1.0`. Used for all H1/H2s. Big hero titles use
  `clamp(64px, 10vw, 160px)`; section titles use `clamp(40px, 6vw, 88px)`.
- **Mono** — used for eyebrows (small kicker labels above headings), button
  labels, badges/stickers, stat labels. Always uppercase, letter-spacing
  `.08–.14em`, small size (10–13px).
- **Body** — everything else. Base 16px, line-height 1.55.

**Eyebrow pattern** (small label above every section heading):
```html
<div class="eyebrow">Behind the bracket</div>
```
Renders as uppercase mono text with a 22×2px dash before it.

**Outlined "stroke" text** — white fill with a hard black 4px outline
(8-direction text-shadow trick), used sparingly for a single emphasized word
inside a display headline (`.stroke` class in `src/styles/index.css`).

---

## 4. Layout primitives

- `.wrap` — max-width `1320px`, centered, `32px` horizontal padding. Every
  section's content sits inside a `.wrap`.
- `.section` — `80px` vertical padding, alternating `--bg` / `--bg-2`
  background between adjacent sections for rhythm.
- `.section-head` — flex row, title on the left, a small mono meta label or
  CTA button on the right, wraps on mobile.
- Grids are plain CSS Grid, typically `repeat(4, 1fr)` on desktop collapsing
  to 3 → 2 → 1 columns at `1000px` / `700px` / `480px` breakpoints.
- Standard breakpoints used throughout: `1200px`, `1000px`, `900px`,
  `700px`, `600px`, `540px`, `480px`.

---

## 5. Core components

**Buttons** (`.btn`) — pill-shaped, mono uppercase label, 2px black border,
hard 4px offset shadow that grows on hover and flattens on click (tactile
"pressable" feel):
```css
.btn { background: var(--ink); color: var(--bg); border-radius: 999px;
  box-shadow: 4px 4px 0 var(--ink); }
.btn:hover { transform: translate(-2px,-2px); box-shadow: 6px 6px 0 var(--ink); }
.btn:active { transform: translate(2px,2px); box-shadow: 0 0 0 var(--ink); }
.btn.alt   { background: var(--accent); color: #fff; }   /* filled accent */
.btn.ghost { background: transparent; color: var(--ink); } /* outline only */
```

**Cards** (`.panel` / member/value cards) — cream `--bg-2` fill, 2.5px black
border, `var(--r)` (14px) radius, hard offset shadow (`5–6px`), lift on
hover. Cards commonly get a decorative oversized translucent circle in one
corner using `::before`, colored via a per-card `--card-c` variable that
cycles through the 4 accents.

**Stickers/badges** (`.sticker`) — pill, 2px border, bold mono label,
variants `.pink` / `.blue` / `.ink` / `.mint`. Used for perk callouts (e.g.
"FREE", "SKILL", "CONN", "FUND" in the Join section).

**Stat bar** — dark full-width band with large display-font numbers over a
small mono label underneath (see HuskyExpo page: "3 Tournament brackets",
"1.2k Expected attendance", etc.). Good pattern to reuse for sponsor metrics.

**Photo frames** — rotated slightly (`rotate(-2deg)` typical), thick
semi-transparent white border on dark backgrounds, hard white/black offset
shadow, `overflow: hidden`, image `object-fit: cover`. **Match the frame's
`aspect-ratio` to the source image's real ratio** rather than a fixed
pixel height, so photos aren't cropped awkwardly — e.g. the Team hero photo
uses `aspect-ratio: 3/2` to match its 6000×4000 source.

A small rotated "stamp" badge (like a wax seal) is often pinned to the
corner of a hero photo — dark-on-yellow, black border, rotated ~6deg,
absolutely positioned overlapping the frame edge.

**Marquee** — full-width dark ticker strip with looping horizontal
auto-scroll text, phrases separated by a `◆` dot in the accent color. Used
right below hero sections as a transition device.

**FadeIn** — `src/components/FadeIn.jsx`, a wrapper component (`as="div"` /
`"article"`) that fades + slides content up into view on scroll via
IntersectionObserver. Every section/card on every page is wrapped in it —
new content should be too.

**Halftone texture** — dark sections use a repeating radial-gradient dot
pattern (`background-image: radial-gradient(rgba(255,210,63,.10) 1.5px,
transparent 2px); background-size: 22px 22px;`) as a full-bleed `::before`
overlay for print/zine texture.

---

## 6. Reference pages worth pointing the design tool at

- `src/pages/Team.jsx` + `.css` — hero w/ rotated photo + stamp, marquee,
  4-col roster card grid, 4-col value-prop card grid, dark split CTA/"hiring"
  section with perk stickers + light-panel application card.
- `src/pages/Home.jsx` — sponsor logo grid pattern (`home-sponsors__grid`,
  `home-sponsor-tile`) and the existing "Backed by / Our Sponsors" section
  with a centered CTA panel underneath — the closest existing precedent for
  a sponsor-facing layout.
- `src/pages/HuskyExpo.jsx` — dark stat bar pattern, photo gallery sections
  organized by category (Artist Alley, Cosplay Contest, Gaming Tournaments,
  Guest Panels, Prizes).
- `src/pages/Join.jsx` — existing "Sponsor" tier card, perk list copy style.

---

## 7. Content brief for the new Sponsor page

Goal: a standalone page (new route, e.g. `/sponsors`) pitching WGA to
prospective/current sponsors. Should feel like a continuation of Team/Home,
not a separate brand.

**Suggested sections, in order:**

1. **Hero** — dark `--ink` section, display headline ("PARTNER WITH
   WGA." style, one word in `--accent`), short supporting paragraph, two
   CTAs (`mailto:wgauw@uw.edu` primary, "See past events ↓" ghost scroll
   button). Rotated photo frame from `public/WGA/HuskyExpo/About/` or
   `Pictures-2026/` on the right, matching its real aspect ratio.
2. **Marquee** — ticker: sponsor-relevant phrases (e.g. "HuskyX 2026 ◆ 1.2k
   Attendees ◆ 400+ Members ◆ Reach the PNW Games Industry ◆").
3. **Metrics stat bar** — reuse real numbers already established on the
   site rather than inventing new ones:
   - `1.2k` — Expected HuskyX attendance
   - `400+` — Active student gamers/members reached
   - `40+` — Artist alley booths
   - `3` — Tournament brackets run
   - `4` — Raffle drawings
   (Ask the club for current-year social follower counts / past sponsor
   count if those should be added — don't fabricate figures.)
4. **Photo highlights** — a grid pulling real images from
   `public/WGA/HuskyExpo/{Artist Alley, Cosplay Contest, GamingTournaments,
   Guest Panels, Prizes, Pictures-2026}/` — use the roster-grid or gallery
   card treatment (bordered, hard shadow, `aspect-ratio` matched, no
   stretching).
5. **Sponsorship tiers / benefits** — style like the Join page's perk-sticker
   list: what a sponsor gets (logo placement, booth space, social shoutouts,
   HuskyX branding, resume/talent access, etc.). Use `.sticker` badges +
   short copy lines, matching the "FREE / SKILL / CONN / FUND" pattern from
   Team's Join section.
6. **Testimonials** — quote cards from past sponsors/partners (ASUW, Lanfest,
   The Hub, Pepsi, Sony, Emerald City Card Show, etc. — logos already exist
   at `public/WGA/HX_Homepage/sponsors-2026/`). Style as bordered cards with
   a large quotation mark accent, name + org in mono caps below the quote.
   **Placeholder quotes only until real testimonials are supplied** — do not
   invent attributed quotes from real named companies.
7. **Past & current sponsors logo strip** — reuse the `home-sponsors__grid`
   tile pattern from Home.jsx.
8. **Closing CTA** — light panel on dark background (mirrors Team page's
   "Join the team" application card), pointing to `mailto:wgauw@uw.edu`.

**Contact / links to use:** `wgauw@uw.edu` · Discord invite
`discord.gg/jkfpCJXW4V` · Instagram `instagram.com/wgauw`.

**Constraint:** don't fabricate attendance/revenue numbers, named-sponsor
quotes, or logos beyond what's listed above — flag them as placeholders for
the club to fill in with real data.
