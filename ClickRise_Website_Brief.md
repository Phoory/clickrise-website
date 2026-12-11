# ClickRise Productions — Complete Website Design & Engineering Brief

> **How to use this brief:** Hand this entire document to Antigravity inside the `ClickRise Website` workspace and instruct it to build the website for **ClickRise Productions** following every specification below. Every layout ratio, CSS variable, typography rule, micro-interaction, component state, and subpage pattern has been audited from `https://www.scrollupproductions.com/` and adapted to **ClickRise Productions** using the local logo assets and cursor color palette.

---

## 1. Brand Identity & Logo Assets (Local Workspace)

### Brand Name
- **Full Name:** ClickRise Productions
- **Wordmark:** `ClickRise` (bold geometric sans-serif with stylized `R` and an orange-red cursor icon replacing the dot over the `i` in `Rise`, accompanied by small click-burst rays) + tracked-out uppercase sub-label `PRODUCTIONS`.

### Logo Files in `/Users/phoory/ClickRise Website/`
Antigravity must copy/optimize these exact files into the project's `public/logo/` directory (trimming excess outer whitespace where needed for crisp header/preloader sizing, and preserving aspect ratios):

| Variant | Workspace File Path | Dimensions & Alpha | Where to Use |
| :--- | :--- | :--- | :--- |
| **Light-Mode Gradient Logo** | `Logo/Click Rise .png` | `1942 × 809`, opaque off-white (`#FEFEFC`) | Light-mode hero/about brand showcases or trimmed icon/wordmark on light surfaces |
| **Light-Mode Transparent Logo (Flat Accent)** | `logo 2/ChatGPT Image Sep 28, 2026, 03_10_15 PM.png` | `2060 × 763`, transparent PNG (`RGBA`), black wordmark + `#FD4709` cursor | **Primary Light-Mode Header / Footer / Preloader logo** (no background box artifact) |
| **Dark-Mode Logo** | `logo 2/white logo.png` | `1547 × 1017`, black (`#000000`) background, white wordmark + `#FE4C13` cursor | **Dark-Mode Header / Footer / Preloader / Dark Badge** (remove or blend `#000000` bg when placed on `#111113` or `#141417`) |

### Logo Placement Rules
1. **Header Brand Mark:** Instead of squeezing a wide wordmark into a square `56×56px` box, render the clean horizontal wordmark (`h-10 sm:h-11 w-auto`) OR a dedicated cropped cursor-icon mark inside `.site-nav-brand-mark` (`rounded-2xl bg-[#111113]`) paired with `ClickRise` text—or use a theme-aware `<BrandLogo />` that swaps `logo 2/ChatGPT Image Sep 28, 2026, 03_10_15 PM.png` (Light mode) and transparent-cropped `logo 2/white logo.png` (Dark mode).
2. **Preloader Logo:** Centered `w-44 sm:w-52 h-auto` (or `w-24 h-24` if cropped to the cursor+R monogram) with `animate-pulse`.
3. **Favicon / App Icon:** Extract the orange-red cursor icon (`#FD4709`) with its burst rays onto a `#111113` rounded-square background for `favicon.ico` and `apple-touch-icon.png`.

---

## 2. Color Palette (Derived from the ClickRise Cursor Icon)

The reference site pairs warm editorial neutrals (Light) and deep obsidian neutrals (Dark) with one vibrant primary accent. For **ClickRise Productions**, replace the reference site's red/blue accents with the exact **Cursor Orange-Red / Vermilion** palette sampled from the ClickRise logos (`#FD4709`, `#FE4C13`, `#FC872D`):

### Brand Accent Tokens (From ClickRise Cursor)
| Token | Light Mode Value | Dark Mode Value | Source / Role |
| :--- | :--- | :--- | :--- |
| `--accent` | `#FD4709` | `#FE4C13` | Exact flat cursor color (`logo 2`); primary CTAs, highlighted headline words, eyebrow dots, hover borders, step numbers |
| `--accent-strong` | `#D93800` | `#FF6B35` | Hover/active state of primary buttons and links |
| `--accent-amber` | `#FC872D` | `#FC872D` | Top highlight of the gradient cursor (`Logo/Click Rise .png`); used in scroll-progress ring gradient, hero glow warmth, and preloader dot #1 |
| `--accent-soft` | `rgba(253, 71, 9, 0.09)` (`#FD470917`) | `rgba(254, 76, 19, 0.14)` (`#FE4C1324`) | Pill/icon container fills, eyebrow halo (`0 0 0 4px var(--accent-soft)`), secondary button hover fill |

### Neutral Surface & Typography Tokens (Exact Reference Editorial System)
| Token | Light Mode (`:root`) | Dark Mode (`:root[data-theme="dark"]`) | Role |
| :--- | :--- | :--- | :--- |
| `--background` | `#F5F3EE` (warm editorial stone) | `#0B0B0D` (deep obsidian) | Page background & `html`/`body` base |
| `--foreground` | `#191918` | `#F4F2EF` | Primary headings, body emphasis, dark inverse section bg |
| `--foreground-soft` | `#464541` | `#C3C0BA` | Paragraphs, nav links, lead copy |
| `--surface` | `#FFFFFF` | `#141417` | Cards, header dropdowns, alternating sections, footer |
| `--surface-soft` | `#ECE9E2` | `#1C1C20` | Marquee section bg, blog card placeholder media area, dropdown header strip |
| `--surface-raised` | `#FAF9F6` | `#202024` | Cookie modal "Always active" pill, diagram inner cards |
| `--muted` | `#77736C` | `#96939B` | Captions, dates, tag pills, metadata labels |
| `--border` | `#DEDAD2` | `#2B2A30` | Hairline 1px borders, section dividers (`border-y`) |
| `--border-strong` | `#C9C3B8` | `#44414A` | Secondary button borders, scrollbar thumb, proof dividers |
| `--inverse` | `#FFFFFF` | `#111113` | Inverse helper |
| `--shadow` | `0 28px 80px rgba(27, 25, 22, 0.10)` | `0 28px 80px rgba(0, 0, 0, 0.34)` | Card hover elevation |

### Special Component Colors
- **Selection highlight:** `::selection { background: var(--accent); color: #ffffff; }`
- **Focus ring:** `:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }`
- **Primary button glow shadow:** `0 10px 30px rgba(253, 71, 9, 0.22)` resting → `0 14px 36px rgba(253, 71, 9, 0.32)` on hover
- **Google rating stars:** `#E5A62B`
- **WhatsApp floating button:** `#25D366` (hover `#20BA5A`)
- **Logo marquee cards (always dark for high logo contrast):** `bg-[#141417] border-[#303037]` (note: swap to light or dark depending on client logo colors, or enforce monochrome white/transparent client logos on `#141417`)
- **Scroll-to-top progress ring gradient:** `#FC872D` → `#FD4709` (replaces reference `#ff1a1a` → `#0066ff`)
- **Preloader 3 bouncing dots:** Dot 1 `#FC872D`, Dot 2 `#FD4709`, Dot 3 `var(--foreground)` (replaces reference red/blue/foreground)

---

## 3. Recommended Tech Stack & Architecture

Match the reference site's performance and architecture:
- **Framework:** Next.js (App Router) + React + TypeScript
- **Styling:** Tailwind CSS v4 (CSS custom properties in `globals.css` with `[data-theme="dark"]`)
- **Icons:** `lucide-react` (`ArrowUpRight`, `ArrowRight`, `ChevronDown`, `CodeXml`, `Megaphone`, `Camera`, `TrendingUp`, `Layers`, `ShoppingBag`, `Moon`, `Sun`, `Menu`, `X`, `Play`, `Pause`, `Volume2`, `VolumeX`, `MapPin`, `Phone`, `Mail`, `Instagram`, `Facebook`, `Linkedin`, `Cookie`, `Settings`) + `react-icons` (`FaWhatsapp`)
- **Font:** `Inter` via `next/font/google` (variable weights `100–900`, `font-display: swap`), attached to `<body>` with `antialiased`

---

## 4. Global Design System, Typography & Layout Rules

### Container & Grid
- **Container (`.site-container`):** `width: min(100% - 3rem, 1280px); margin-inline: auto;` (switches to `min(100% - 2rem, 1280px)` below `640px`).
- **Section Rhythm:** Alternates surface backgrounds (`bg-background` ↔ `bg-surface` / `bg-surface-soft`) separated by crisp `1px` `border-y border-border` rules. Standard section vertical padding: `py-24 lg:py-32` (major sections) and `py-20 lg:py-24` (trust/marquee/blog bands).

### Typography Scale
- **Hero Display (`.site-display`):**
  - `font-size: clamp(3.2rem, 7.4vw, 7.15rem)` (mobile `<=640px`: `clamp(3rem, 15vw, 5rem)`)
  - `font-weight: 800`, `line-height: 0.94`, `letter-spacing: -0.085em`, `text-wrap: balance`
- **Section Heading (`.site-heading`):**
  - `font-size: clamp(2.2rem, 4.3vw, 4.2rem)`
  - `font-weight: 750` (`700`/`800`), `line-height: 0.98`, `letter-spacing: -0.065em`, `text-wrap: balance`
  - **Signature Pattern:** One key word or final phrase in every H1/H2 is highlighted in `text-accent` (e.g., `Make your brand <span class="text-accent">impossible</span> to ignore.`).
- **Lead Paragraph (`.site-lead`):**
  - `font-size: clamp(1rem, 1.2vw, 1.16rem)`, `line-height: 1.8`, `max-width: 42rem`, `color: var(--foreground-soft)`
- **Eyebrow Badge (`.site-eyebrow`):**
  - `font-size: 0.68rem`, `font-weight: 800`, `text-transform: uppercase`, `letter-spacing: 0.18em`, `color: var(--accent)`, `display: inline-flex; align-items: center; gap: 0.65rem`
  - **Minor Detail (`::before`):** A `7px × 7px` rounded-full dot in `currentColor` with a glowing soft halo `box-shadow: 0 0 0 4px var(--accent-soft)`.
- **Outline / Watermark Card Numbers (`.site-outline-number`):**
  - `font-variant-numeric: tabular-nums`, `text-7xl font-black tracking-[-0.09em]`, `color: color-mix(in srgb, var(--foreground) 10%, transparent)`, positioned `absolute right-7 top-3`.

### Interactive Controls
- **Primary Button (`.site-button-primary`):**
  - Pill shape (`rounded-full`), `min-h-[3.25rem]`, `px-[1.35rem] py-[0.85rem]`, `text-[0.86rem] font-bold`, `gap-[0.7rem]`
  - `border: 1px solid var(--accent)`, `background: var(--accent)`, `color: #fff`
  - Hover: `background: var(--accent-strong); transform: translateY(-2px);` + deeper orange-red glow shadow.
  - Note: Header uses compact override `!min-h-0 !px-5 !py-3 text-sm`.
- **Secondary Button (`.site-button-secondary`):**
  - Pill shape (`rounded-full`), `min-h-[3.25rem]`, `border: 1px solid var(--border-strong)`, transparent background, `color: var(--foreground)`
  - Hover: `border-color: var(--accent); background: var(--accent-soft); transform: translateY(-2px);`
- **Interactive Card (`.site-card`):**
  - `border: 1px solid var(--border)`, `background: var(--surface)`, `border-radius: 1.25rem` (`20px`)
  - Hover: `transform: translateY(-4px)`, `border-color: color-mix(in srgb, var(--accent) 42%, var(--border))`, `box-shadow: var(--shadow)`.
- **Custom Scrollbar:** `width: 10px`, track `var(--background)`, thumb `var(--border-strong)`.

---

## 5. Global Chrome, Overlays & Micro-Interactions (Every Minor Detail)

Do not skip any of these global UI layers—these are what give the reference site its polished agency feel:

### A. Preloader (`z-100`)
- Full-screen overlay (`fixed inset-0 z-100 flex items-center justify-center bg-background text-foreground`).
- Centered container with `animate-fadeInUp` (`0.8s ease-out`):
  - ClickRise logo (`animate-pulse`)
  - 3 bouncing dots (`w-3 h-3 rounded-full animate-bounce`) in `#FC872D` (`0ms`), `#FD4709` (`150ms`), and `bg-foreground` (`300ms`).
- **Timing:** Dismisses after `500ms` on initial mount; flashes for `800ms` on client-side route transitions (`usePathname()`). Respect `prefers-reduced-motion` (auto-skip or instant fade).

### B. Sticky Glassmorphic Navigation Header (`<header class="site-nav">`)
- Fixed top bar: `fixed inset-x-0 top-0 z-50 h-[76px]`
- Glassmorphism: `background: color-mix(in srgb, var(--background) 86%, transparent)`, `backdrop-filter: blur(18px)`, `border-bottom: 1px solid color-mix(in srgb, var(--border) 74%, transparent)`.
- **Left:** ClickRise logo link (`href="/"`).
- **Desktop Right (`hidden lg:flex items-center gap-8`):**
  1. **Services Dropdown (`group relative`):** Button `"Services"` + `ChevronDown` (`h-4 w-4 transition-transform group-hover:rotate-180`). Dropdown appears on hover & `focus-within` (`w-[340px]`, centered `-translate-x-1/2 top-full pt-4`, `duration-200`, `rounded-2xl border border-border bg-surface p-3 shadow-2xl`):
     - Top highlighted strip: `"Explore all services ↗"` (`bg-surface-soft rounded-xl px-4 py-3 text-sm font-bold`)
     - 2-column grid (`grid-cols-2 gap-1`) of 6 service links with `h-4 w-4` icons (`Website development`, `Social media management`, `Photo & video production`, `Digital marketing`, `WordPress development`, `Shopify development`), hover `bg-accent-soft text-accent`.
  2. **Links (`text-sm font-semibold`):** `Studio` (`/about`), `Work` (`/work`), `Insights` (`/blog`), `Contact` (`/contact`) — active link uses `text-accent`, others `text-foreground-soft hover:text-accent`.
  3. **Theme Toggle Button:** `40×40px` circular button (`rounded-full border border-border bg-surface`), `Moon` / `Sun` icon (`h-4 w-4`). Reads/writes `localStorage.getItem("clickrise-theme")`, sets `document.documentElement.dataset.theme` (`"light"` | `"dark"`) and `style.colorScheme`. Defaults to `"light"` (or user preference if desired).
  4. **Primary CTA Pill:** `"Start a project ↗"` (`href="/free-consultation"`).
- **Mobile (`lg:hidden`):** Theme toggle (`40×40px`) + Hamburger menu button (`40×40px`).
- **Mobile Navigation Drawer (`z-[1000]` Portal):**
  - Backdrop `bg-black/60 backdrop-blur-sm`.
  - Right-docked drawer (`w-[min(88vw,420px)] h-[100dvh]`, safe-area bottom padding, `border-l border-border bg-background p-6 shadow-2xl`).
  - **Accessibility details:** Locks `html` and `body` `overflow: hidden`, traps `Tab` / `Shift+Tab` focus inside the drawer, closes on `Escape` or backdrop click, restores focus to the trigger button on close.

### C. Custom 9:16 Video Reel Player (`<PortfolioReel />`)
Used in Hero, Studio Intro, and `/work` page:
- Aspect ratio `aspect-[9/16] rounded-2xl border border-border bg-[#111113] shadow-[0_16px_44px_rgba(0,0,0,0.12)] overflow-hidden`.
- **IntersectionObserver Autoplay:** Automatically calls `video.play()` when `>= 50%` visible (`threshold: [0, 0.5, 1]`) and `video.pause()` when scrolled out of view. Disabled automatically if `prefers-reduced-motion: reduce` (shows centered `56×56px` play overlay button instead).
- **Video attributes:** `muted`, `playsInline`, `loop`, `preload="none"`.
- **Tap-to-unmute:** Clicking directly on the `<video>` toggles mute/unmute (and starts playback if paused).
- **Bottom Scrim Bar:** `bg-black/55 px-3 py-3 flex items-end justify-between`:
  - Left status text (`text-[0.68rem] font-semibold text-white/90`): dynamically switches between `"Tap video for sound"` and `"Sound on"`.
  - Right controls (`gap-2`): two `40×40px` (`h-10 w-10`) glassmorphic circular buttons (`border border-white/25 bg-black/55 text-white backdrop-blur-sm hover:bg-black/80`) — Play/Pause (`Play` / `Pause`) and Mute/Unmute (`VolumeX` / `Volume2` with `aria-pressed`).
- **Error Fallback:** Friendly `"This reel could not be loaded."` card with direct link `"Open video directly"`.

### D. Floating Contact Hub (`fixed bottom-6 left-6 z-50`)
- Appears `2000ms` after page load.
- Main trigger: `56×56px` (`w-14 h-14`) circular button in `bg-accent hover:bg-accent-strong hover:scale-110` (rotates `90deg` and turns `bg-surface-raised` with `X` icon when open).
- **Live Business Hours Status Dot:** Checks `Asia/Kolkata` (or agency's local timezone) every 60s — shows a pulsing green dot (`w-4 h-4 bg-green-500 border-2 border-background rounded-full animate-pulse`) at `-top-1 -right-1` during working hours (Mon–Fri 9AM–6PM, Sat 10AM–4PM).
- **Hover Tooltip:** `"Need help? Contact us!"` (`bg-foreground text-background text-sm px-4 py-2 rounded-lg`, with rotated `w-2 h-2 rotate-45` speech pointer) visible on hover when closed.
- **Expanded Menu (`animate-fadeInUp`):** Clicking opens a subtle backdrop + 2 stacked pill buttons above the hub:
  1. **WhatsApp** (`bg-[#25D366] hover:bg-[#20BA5A]`): `"WhatsApp"` / `"Message our team"` → opens pre-filled `wa.me` link.
  2. **Call Us** (`bg-accent hover:bg-accent-strong`): `"Call Us"` / dynamically shows `"Available now"` or `"Call during business hours"`.

### E. Circular Scroll-to-Top Progress Ring (`fixed bottom-6 right-6 z-40`)
- Appears when `window.scrollY > 300`.
- `56×56px` SVG progress ring (`r=25`, `strokeWidth=2`, rotated `-90deg`) with linear gradient `#FC872D` → `#FD4709` (`strokeDasharray` / `strokeDashoffset` live-updated on scroll) + a `r=3` glowing progress dot riding the tip of the arc!
- Inner `46×46px` dark circle (`bg-[#0d0d1a]` or `bg-foreground`) with centered `16×16px` upward arrow SVG that triggers `animate-arrowBounce` (`0.5s`) on hover and smooth-scrolls to top on click.

### F. Exit-Intent Strategy Session Modal (`z-100`)
- Arms `document.addEventListener("mouseleave", ...)` `5000ms` after mount; triggers at most once per session via `sessionStorage`.
- Dark backdrop (`bg-black/80 backdrop-blur-sm`) + gradient card (`rounded-2xl max-w-lg w-full p-8 border border-accent/30`) featuring:
  - Pulsing accent icon
  - `"Wait! Before You Go..."`
  - `"Get a FREE Strategy Session for your business!"` (highlight span in `text-accent`)
  - Primary CTA button (`bg-accent hover:bg-accent-strong`) → `/free-consultation` or `/contact`
  - Secondary `"Maybe Later"` button
  - Social proof footer line.

### G. Cookie Consent Banner & Preferences Modal
- Checks `localStorage.getItem("cookie-consent")`; if unset, slides/shows bottom consent banner after `700ms`.
- Footer includes a `"Cookie settings"` button that dispatches a custom window event (`clickrise:open-cookie-settings`) to reopen the accessible `role="dialog"` Cookie Preferences modal with:
  - Necessary storage & security (`Always active` badge)
  - Analytics toggle switch (styled `peer sr-only` pill switch checked in `bg-accent`)
  - Marketing toggle switch.

---

## 5B. Complete Transitions, Animations & Motion Choreography (Audited from Reference Screen Recordings)

These exact motion behaviors and timings were verified frame-by-frame against both screen recordings in `Reference/` (`10.17.00 PM.mov` & `10.21.19 PM.mov`) and the site's stylesheet. Implement **every** one of these (and honor `@media (prefers-reduced-motion: reduce)` by collapsing transitions/animations to `0.01ms` and disabling marquee/autoplay):

### 1. Exact CSS `@keyframes` & Utility Animations
```css
@keyframes fadeInUp {
  0%   { opacity: 0; transform: translateY(30px); }
  100% { opacity: 1; transform: translateY(0); }
}
@keyframes slideIn {
  0%   { transform: scaleX(0); }
  100% { transform: scaleX(1); }
}
@keyframes slideInRight {
  0%   { opacity: 0; transform: translateX(100%); }
  100% { opacity: 1; transform: translateX(0); }
}
@keyframes arrowBounce {
  0%   { transform: translateY(0); }
  30%  { transform: translateY(-4px); }
  60%  { transform: translateY(1px); }
  100% { transform: translateY(0); }
}
@keyframes client-logo-marquee {
  0%   { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
@keyframes gradient {
  0%, 100% { background-position: 0%; }
  50%      { background-position: 100%; }
}
```
- **Utility durations:** `.animate-fadeInUp` (`0.8s ease-out forwards`), `.animate-slideIn` (`0.3s ease-out forwards`, `transform-origin: 0`), `.animate-slideInRight` (`0.3s ease-out forwards`), `.animate-arrowBounce` (`0.5s ease-in-out`), `.animate-gradient` (`background-size: 200% 200%; animation: 15s infinite gradient`).
- **Theme switch transition (`body`):** Smooth `transition: background-color 0.22s, color 0.22s;` so toggling Light ↔ Dark mode cross-fades all editorial stone and obsidian surfaces cleanly.

### 2. Page Load & Route-Change Preloader Choreography
- **Initial Load (`0–500ms`):** Screen starts covered in `bg-background` (`#F5F3EE` / `#0B0B0D`) with the centered ClickRise logo (`animate-pulse`) and 3 staggered bouncing dots (`animate-bounce` at `0ms`, `150ms`, `300ms` delays in `#FC872D`, `#FD4709`, and `var(--foreground)`), entering via `animate-fadeInUp`.
- **Every Route Transition (`800ms`):** Clicking any link in the navbar, dropdown, cards, or footer (`/services`, `/about`, `/work`, `/blog`, `/contact`, `/free-consultation`) immediately mounts the full-screen branded preloader veil for `800ms` before revealing the new route—turning Next.js page navigation into a smooth branded cut rather than an abrupt snap.

### 3. Header & Dropdown Transitions
- **Glassmorphic Fixed Bar:** Stays locked at `top: 0` (`z-50`, `backdrop-filter: blur(18px)`), letting hero typography, videos, and cards glide visibly blurred underneath as you scroll.
- **Services Dropdown (`duration-200`):** Hovering or focusing `"Services"` smoothly rotates the `ChevronDown` `180deg` (`group-hover:rotate-180`) and fades/lifts in the centered `340px` dropdown panel (`opacity-0 invisible translate-y-1` → `group-hover:opacity-100 group-hover:visible group-hover:translate-y-0`).
- **Mobile Drawer:** Slides in from the right (`w-[min(88vw,420px)]`) over a `bg-black/60 backdrop-blur-sm` backdrop.

### 4. Scroll-Driven Behaviors & Sticky Pinning
- **Hero & Studio Auto-Playing Video Reels:** `IntersectionObserver` (`threshold: [0, 0.5, 1]`) automatically plays videos when `>= 50%` in viewport and pauses when scrolled away (visible across Hero, Studio Intro, and the 4-column `/work` grid where multiple visible reels play simultaneously).
- **Sticky Left / Scrolling Right Process (`How we work` & `/about` `Good work starts with good questions`):** On desktop (`lg:`), the left column (`lg:sticky lg:top-32 lg:self-start`) stays pinned neatly below the `76px` header while the numbered rows (`01`–`04`) scroll smoothly up the right column, then unpins once the final row clears.
- **Sticky Scroll-Spy Jump Bar (`/services` only):** Positioned directly below the fixed header (`sticky top-[80px] z-40 border-b border-border bg-background`), featuring horizontal scrollable pills (`Web Dev`, `Social Media`, `Digital Marketing`, `Photo & Video`, `More Services`). Clicking any pill smooth-scrolls to the section (`scroll-margin-top: ~140px`), and scrolling down the page dynamically shifts the active `bg-accent text-white` pill (`transition-all duration-200`).
- **Circular Scroll-to-Top Ring (`window.scrollY > 300`):** Appears in `bottom-6 right-6`; as the user scrolls toward the footer, the SVG stroke arc (`stroke-dasharray` / `stroke-dashoffset`, `transition-all duration-150`) fills clockwise from `0%` to `100%` with a gradient (`#FC872D` → `#FD4709`) and a `r=3` glowing tip dot orbiting the ring perimeter. Hovering scales the button (`hover:scale-105`, `duration-200`) and replays `animate-arrowBounce` on the centered upward arrow.
- **Client Logo Infinite Marquee:** Smooth `34s linear infinite` horizontal stream with CSS linear-gradient edge fade (`transparent → #000 7% 93% → transparent`). Hovering anywhere over the marquee smoothly pauses (`animation-play-state: paused`).

### 5. Card, Button, Accordion & Form Micro-Interactions
- **Primary & Secondary Pills (`.site-button-primary` / `.site-button-secondary`):** `transition: transform 0.18s, background-color 0.18s, border-color 0.18s, box-shadow 0.18s` — lifts `-2px` (`translateY(-2px)`) with intensified accent shadow on hover.
- **Homepage Services Bento Cards (`.site-card`):** `transition: transform 0.22s, border-color 0.22s, box-shadow 0.22s` — lifts `-4px` on hover, tints border (`color-mix(in srgb, var(--accent) 42%, var(--border))`), adds soft shadow, AND fills the bottom-right circular arrow button (`group-hover:bg-accent group-hover:border-accent group-hover:text-white`).
- **Insights / Blog Cards:** Hover lifts `-4px` (`hover:-translate-y-1 duration-300`), accents border (`hover:border-accent/50`), and switches the card headline `<h3>` color to `--accent` (`group-hover:text-accent`).
- **About Page Discipline Rows & Links:** Interactive hover states shift arrows right (`group-hover:translate-x-1`), icons up-right (`group-hover:-translate-y-1`), and widen button icon gaps (`group-hover:gap-2`).
- **Services Page `"View Details"` Accordions:** Smooth height/opacity expansion using `overflow-hidden transition-all duration-500 ease-in-out`.
- **Contact Form Floating Labels:** Inputs use `transition-all duration-300`; focusing or typing smoothly floats the `<label>` from `top-4 text-base text-muted` up to `top-2 text-xs text-accent`.
- **Floating Contact Hub & Exit-Intent Overlay:** Hub enters after `2000ms`, expands vertically via `animate-fadeInUp` while rotating the trigger icon `90deg` (`X`); Exit-Intent modal arms after `5000ms` and animates in on `mouseleave` (`backdrop-blur-sm`, fade + scale entrance).

---

## 6. Homepage Anatomy (Exact Section-by-Section Specification)

Follow this exact 9-section vertical cadence inside `<main id="main-content" class="overflow-hidden bg-background text-foreground">`:

### Section 1: Hero (Above the Fold)
- **Container & Padding:** `relative isolate overflow-hidden pb-16 pt-32 sm:pt-36 lg:pb-24 lg:pt-44` + subtle `.site-hero-glow` radial ambient glow (`radial-gradient(ellipse at 78% 18%, color-mix(in srgb, var(--accent) 11%, transparent), transparent 31rem)`).
- **Grid:** `grid items-center gap-14 lg:grid-cols-[1.02fr_.98fr] lg:gap-12`
- **Left Column (`max-w-3xl`):**
  - Eyebrow (`mb-7`): `Creative + Digital Growth Partner · [Your City / Global]`
  - H1 (`.site-display max-w-[850px]`): e.g., `Turn every click into <span class="text-accent">unstoppable</span> growth.` (or `Make your brand <span class="text-accent">impossible</span> to ignore.`)
  - Lead (`.site-lead mt-8 max-w-[620px]`): Short 2-line pitch combining strategy, content production, performance marketing, and digital experiences.
  - CTAs (`mt-9 flex flex-col gap-3 sm:flex-row`): Primary `"Start a project ↗"` (`/free-consultation`) + Secondary `"Explore what we do →"` (`/services`).
  - **Bottom Capability Strip (`mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-border pt-6`):**
    - Label (`text-[0.64rem] font-bold uppercase tracking-[0.16em] text-muted`): `A connected team for`
    - Items separated by `h-1 w-1 rounded-full bg-accent` dots: `Strategy` • `Creative` • `Digital` (or `Growth`).
- **Right Column (`relative mx-auto w-full max-w-[360px] lg:ml-auto`):**
  - 9:16 `<PortfolioReel />` showreel card.
  - **Caption bar below reel (`mt-5 flex items-center justify-between gap-4 border-b border-border pb-4`):**
    - Overline (`text-[0.62rem] font-extrabold uppercase tracking-[0.2em] text-muted`): `ClickRise showreel`
    - Title (`mt-1 text-xl font-bold tracking-tight text-foreground`): `Ideas brought to life.`
    - Right circular arrow pill (`h-10 w-10 rounded-full bg-accent-soft text-accent`).

### Section 2: Regional / Market Strip
- **Wrapper:** `border-y border-border bg-surface py-7`
- **Layout:** `flex flex-col gap-5 md:flex-row md:items-center md:justify-between`
- **Left label (`text-[0.65rem] font-extrabold uppercase tracking-[0.18em] text-muted`):** `Working with ambitious businesses across`
- **Right slash-separated list (`text-sm font-semibold text-foreground-soft`, slashes in `text-accent`):** e.g., `[City 1] / [City 2] / [City 3] / [City 4]` (or target markets).

### Section 3: Services Bento Grid ("What we do")
- **Wrapper:** `site-container py-24 lg:py-32`
- **Header Row (`mb-12 grid gap-7 lg:grid-cols-[1fr_.72fr] lg:items-end`):**
  - Left: Eyebrow `"What we do"` + H2 `"Every touchpoint should feel like <span class="text-accent">your brand.</span>"`
  - Right (`lg:justify-self-end max-w-xl text-sm lg:text-base leading-7 text-foreground-soft`): 2-sentence overview.
- **2×2 Card Grid (`grid gap-4 md:grid-cols-2`):**
  Each card is a clickable `<Link class="site-card group relative flex min-h-[290px] flex-col overflow-hidden p-7 sm:p-9">` containing **7 exact sub-elements**:
  1. **Watermark Number:** `01`–`04` (`.site-outline-number absolute right-7 top-3 text-7xl font-black tracking-[-0.09em]`)
  2. **Icon Badge:** `mb-12 flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-soft text-accent`
  3. **Service Overline:** `mb-3 text-[0.64rem] font-extrabold uppercase tracking-[0.15em] text-accent`
  4. **Card Title:** `text-2xl sm:text-3xl font-extrabold tracking-[-0.05em] text-foreground` (`Digital experiences`, `Brand presence`, `Visual production`, `Growth campaigns`)
  5. **Short Description:** `mt-3 max-w-[480px] text-sm leading-7 text-foreground-soft`
  6. **Circular Arrow CTA (aligned bottom-right beside title/copy):** `h-10 w-10 rounded-full border border-border text-foreground transition-all group-hover:border-accent group-hover:bg-accent group-hover:text-white`
  7. **3 Skill Tags (`mt-6 flex flex-wrap gap-2`):** `rounded-full border border-border px-3 py-1 text-[0.62rem] font-semibold text-muted` (e.g., `Strategy`, `Design`, `Development`).

### Section 4: About the Studio (+ Intro Reel)
- **Wrapper:** `border-y border-border bg-surface py-24 lg:py-28`
- **Grid:** `site-container grid items-center gap-12 lg:grid-cols-[1fr_.72fr] lg:gap-20`
- **Left (`max-w-2xl`):** Eyebrow `"About the studio"`, H2 `"About ClickRise <span class="text-accent">Productions.</span>"`, 2 body paragraphs (`text-base leading-8` + `text-sm leading-7 text-muted`), inline link `"Get to know the studio ↗"` (`/about`).
- **Right (`mx-auto w-full max-w-[340px] lg:justify-self-end`):** 9:16 `<PortfolioReel />` + centered uppercase caption (`mt-4 text-center text-xs font-semibold uppercase tracking-[0.14em] text-muted`).

### Section 5: Selected Clients Logo Marquee
- **Wrapper:** `border-y border-border bg-surface-soft py-20`
- **Header Row (`mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between`):**
  - Left: Eyebrow `"Good work is collaborative"` + H2 `"Made alongside <span class="text-accent">good people.</span>"`
  - Right: 1-line description + `"Explore selected work ↗"` (`/work`).
- **Infinite Marquee (`.client-logo-marquee`):**
  - Edge fade mask: `-webkit-mask-image: linear-gradient(90deg, transparent, #000 7% 93%, transparent)`
  - Duplicated `.client-logo-marquee-group` (`aria-hidden="false"` and `aria-hidden="true"`) animating smoothly over `34s linear infinite` (`translate(0)` → `translate(-50%)`).
  - **Hover interaction:** Pauses cleanly on hover (`animation-play-state: paused`).
  - **Reduced-motion fallback:** Hides duplicate group and wraps cards into a centered static flex grid.
  - **Cards (`.site-logo-card`):** `width: clamp(200px, 22vw, 260px); height: 8rem; border-radius: 1rem; padding: 1rem 1.1rem; background: #141417; border: 1px solid #303037;`.

### Section 6: Google Reviews / Social Proof Card
- **Wrapper:** `border-y border-border bg-surface py-20 lg:py-24`
- **Grid:** `site-container grid items-center gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-16`
- **Left:** Eyebrow `"Client feedback · Google"`, H2 `"Good work is better <span class="text-accent">when it’s shared.</span>"`, explanatory paragraph.
- **Right (Rating Card):** `rounded-3xl border border-border bg-background p-7 sm:p-9 shadow-[0_18px_56px_rgba(0,0,0,0.06)]`:
  - Top row: Overline `"ClickRise Productions on Google"`, giant rating `5.0` (`text-6xl font-extrabold leading-none tracking-[-0.075em]`) + `/ 5`, review count, right-aligned `★★★★★` (`text-3xl tracking-[0.12em] text-[#e5a62b]`) + `"Google customer rating"`.
  - Bottom row (`mt-7 border-t border-border pt-6`): Helper text + pill CTA `"Read reviews on Google ↗"` (`bg-accent hover:bg-accent-strong text-white rounded-full`).

### Section 7: Sticky Process Section ("How we work")
- **Wrapper:** `site-container py-24 lg:py-32`
- **Grid:** `grid gap-14 lg:grid-cols-[.82fr_1.18fr] lg:gap-24`
- **Left (Sticky on Desktop):** `lg:sticky lg:top-32 lg:self-start` — Eyebrow `"How we work"`, H2 `"Clear thinking.<br/><span class="text-accent">Considered making.</span>"`, short paragraph, link `"Get to know the studio ↗"`.
- **Right (4 Numbered Rows):** `border-t border-border` with 4 rows separated by `border-b border-border py-7 sm:py-9`:
  - Each row uses `grid gap-4 sm:grid-cols-[76px_1fr] sm:gap-6`:
    - Column 1: Step number `01`–`04` (`text-sm font-black tracking-tight text-accent`)
    - Column 2 (`grid gap-3 sm:grid-cols-[.7fr_1fr] sm:items-start`): Step Title (`text-2xl font-bold tracking-[-0.045em]`) + Step Description (`max-w-md text-sm leading-7 text-foreground-soft`).
  - Steps: `01 Understand` → `02 Shape the plan` → `03 Create & launch` → `04 Learn & improve`.

### Section 8: Insights / Blog Preview Grid
- **Wrapper:** `border-y border-border bg-surface py-24 lg:py-28`
- **Header:** Eyebrow `"Ideas worth sharing"`, H2 `"Useful thinking for <span class="text-accent">what's next.</span>"`, right link `"Explore all insights ↗"` (`/blog`).
- **3-Column Grid (`grid gap-5 md:grid-cols-3`):**
  - Card: `group overflow-hidden rounded-2xl border border-border bg-background transition-all duration-300 hover:-translate-y-1 hover:border-accent/50`
  - **Top Visual Banner (`aspect-[1.55] bg-surface-soft`):** Editorial typographic cover showing large `01`–`03` (`text-5xl font-black tracking-[-0.08em] text-accent/30`) on bottom-left and `"ClickRise insight"` (`text-[0.58rem] font-bold uppercase tracking-[0.16em] text-accent/70`) on bottom-right.
  - **Bottom Content (`p-6`):** Category (`text-accent`) + Date row (`text-[0.64rem] font-bold uppercase tracking-[0.13em]`), H3 (`line-clamp-2 text-xl font-bold tracking-[-0.04em] group-hover:text-accent`), excerpt (`line-clamp-3 text-sm leading-6 text-foreground-soft`), `"Read article ↗"` (`text-xs font-extrabold uppercase tracking-[0.12em]`).

### Section 9: High-Contrast Inverse CTA Banner
- **Wrapper:** `site-container py-24 lg:py-32`
- **Inner Card:** `.site-surface-inverse` (`background: var(--foreground); color: var(--background); rounded-[2rem] px-7 py-14 sm:px-12 sm:py-20 lg:px-16`) — flips to dark `#191918` in Light mode and light `#F4F2EF` in Dark mode!
- **Content (`max-w-3xl`):** Eyebrow `"Have something in mind?"` (`text-accent`), Display H2 `"Let's make the next move <span class="text-accent">count.</span>"`, muted inverse lead paragraph, Primary CTA `"Talk to our team ↗"` + Secondary inverse pill `"Contact details →"` (`border border-background/25 hover:border-accent hover:text-accent`).

### Global Footer (`<footer class="border-t border-border bg-surface">`)
- **Top 3-Column Grid (`py-16 lg:py-20`, `grid gap-14 lg:grid-cols-[1.3fr_.7fr_.9fr]`):**
  1. **Brand Column (`max-w-md`):** ClickRise logo, 1-sentence agency bio, `MapPin` icon + City label, `<address>`, and circular `40×40px` social icon buttons (Instagram, Facebook, LinkedIn — `border-border hover:border-accent hover:text-accent`).
  2. **Explore Column:** Eyebrow `"Explore"` + vertical links (`Studio`, `Selected work`, `Insights`, `Careers`, `Contact`, `Privacy policy`, `Cookie settings` button).
  3. **Services Column:** Eyebrow `"Services"` + 6 service links.
- **Bottom Legal & Quick-Contact Bar (`mt-16 border-t border-border pt-7 flex-col sm:flex-row justify-between`):**
  - Left: `© 2026 ClickRise Productions. All rights reserved.`
  - Right: Phone (`tel:`), Email (`mailto:`), and `"Start a conversation ↗"` (`text-accent`).

---

## 7. Subpages to Build (Matching Reference Architecture & Screen Recordings)

1. **`/services`:**
   - Hero (`What we do`) + 4-tag capability strip (`Strategy`, `Creative production`, `Development`, `Marketing`).
   - **Sticky Scroll-Spy Sub-Nav (`sticky top-[80px] z-40 border-b border-border bg-background`):** Horizontal scrollable pill bar (`Web Dev`, `Social Media`, `Digital Marketing`, `Photo & Video`, `More Services`). Active section highlights dynamically as `bg-accent text-white` (`transition-all duration-200`), and clicking jumps smoothly (`scroll-margin-top: ~140px`).
   - 4 large `[1fr_220px]` service showcase cards (`Web Design & Development`, `Social Media Management`, `Digital Marketing`, `Photo & Video Production`), each with bullet checklist, right-hand summary box + `"What's included"` pill tags, `"Get a Quote →"` CTA, and a **`"View Details"` expandable accordion** (`duration-500 ease-in-out`) revealing a 3-column breakdown (`grid sm:grid-cols-2 lg:grid-cols-3 gap-3`).
   - `"Additional Services"` 3-card row (e.g., `WordPress`, `Shopify`, `Podcast & Content`).
   - `"Local Expertise"` city-by-service link matrix + inverse dark CTA section.
2. **`/work` (Portfolio):**
   - Header (`Selected work · ClickRise Productions`) + 4-column responsive vertical reel grid (`grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`) powered by `<PortfolioReel />` (auto-plays visible reels simultaneously via `IntersectionObserver`) + inverse dark CTA.
3. **`/about` (Studio):**
   - Hero (`A creative and digital team for brands moving forward.`) → 4-pillar horizontal strip (`Strategy / Creative / Development / Growth`) → `"Different disciplines. One direction."` 4 numbered rows (`01`–`04`, each linking directly to its service page with `group-hover:translate-x-1`) → Sticky left `"Good work starts with good questions."` + 3 right rows (`01`–`03`) → `"Thoughtful from the first brief."` 4-column process (`01 Listen`, `02 Plan`, `03 Make`, `04 Improve`) → Inverse dark CTA.
4. **`/contact`:**
   - Header (`CONTACT · CLICKRISE PRODUCTIONS`, `"Let's make the next move count."`) with quick `mailto:` and `tel:` links.
   - Split `"Let's Work Together"` section: Left 2×2 contact info cards (`Email Us`, `Call Us`, `WhatsApp`, `Business Hours`) + `Follow Us` social icons; Right elevated `"Send Us a Message"` card with **Floating-Label Contact Form** (`pt-6 pb-2` inputs, `placeholder=" "`, smooth `duration-300` label float from `top-4 text-base` to `top-2 text-xs`), hidden honeypot (`name="website"`), full-width accent `"Send Message"` button, and bottom `"Schedule a Call"` + `"Chat with Us"` action buttons.
5. **`/free-consultation`:**
   - Centered Hero (`Free strategy session · No obligation` pill, `"Get a FREE Strategy Session"`, 3 inline checkmarks: `100% Free`, `No Obligation`, `Quick Follow-up`).
   - `"What You'll Get on the Call"` 4-column card grid (with centered circular `bg-accent-soft` icon badges: `Free Audit`, `Custom Strategy`, `Competitor Insights`, `Honest Advice`).
   - Split booking section: Left `"Book Your Free Session"` form card (Name, Phone, Email, Business Name, Service dropdown, Message + full-width `"Book My Free Strategy Session →"` CTA) + Right `"Is This For You?"` checklist + `"Prefer to reach us directly?"` (`Book via WhatsApp` dark pill with accent icon/border + `Call` outline pill).
   - `"What Happens Next"` 3-column horizontal step row with numbered solid `--accent` circles (`1`, `2`, `3`).
   - `"Common Questions"` stacked FAQ cards → Centered accent-tinted `"Ready to Grow Your Business?"` banner → `"Explore our services"` pill strip above footer.
6. **Dedicated Service / City Landing Pages (`/services/[slug]` or `/[city]/[service]`):**
   - Split hero (`[1.04fr_0.96fr]`) featuring **custom CSS/HTML UI visual diagrams** (`.service-visual` — interactive-looking sitemap tree, channel funnel list, weekly content calendar grid, storyboard frame grid, mini CMS preview, or checkout flow) rather than generic stock imagery!
   - Followed by: Why Choose Us grid → 3-Tier Transparent Pricing Packages (`Starter`, `Featured`, `Custom/Growth`) → Tech/Tool Stack pills → FAQ accordion → Cross-links to other services → Related Blog Insights.
7. **`/blog` & `/blog/[slug]`, `/careers`, `/privacy`:**
   - **`/blog` Layout (Observed in Screen Recordings):** Centered hero (`EXPERT INSIGHTS & TIPS` eyebrow, `Our Blog & Insights`, 3 icon stat pills like `22+ Articles`, `6 Categories`, `Updated Weekly`) → 2-column content + right sidebar:
     - Left main column: Search input + `Sort By` / `Category` / `Tag` filter card → Full-width `Featured` article card (`Read Full Article →`) → 3-column grid of post cards (`New` badge, category pill, title, excerpt, date, read time, `Read More →`) → Pagination (`< Previous 1 2 3 Next >`).
     - Right sidebar: `Categories` card (with item counts), `Latest Posts` list card, `"Have a Project in Mind?"` mini CTA card (`bg-surface-soft`), `Popular Tags` pill cloud, `Follow Us` 4-button social grid.
     - Bottom `"Ready to Grow Your Business?"` conversion band with 2 giant split cards (`Get Free Quote →` solid accent card + `Call Us Now` surface card) plus `WhatsApp Chat` (`#25D366`) & `Email Us` pills.
   - Styled `/blog/[slug]` reader (`.blog-article-content` with styled code blocks, tables, and rules), Careers page, and Privacy Policy.

---

## 8. Content & Details Needed from You (Placeholders to Confirm Before Launch)

To replace ScrollUp Productions' business details with ClickRise Productions' real details, fill in or confirm these items when asking Antigravity to build:
1. **Location / Service Cities:** Primary city/office address & list of 3–4 target cities (or `"Remote / Worldwide"`).
2. **Contact Info:** Official ClickRise email, phone number, WhatsApp number, and business hours.
3. **Social Links & Google Reviews:** Instagram, LinkedIn, Facebook URLs + Google Maps review link & star count (or remove/adapt Section 6 if Google reviews aren't set up yet).
4. **Media Assets:** Any 9:16 showreel / intro videos (`.mp4`) and client logos (`public/clientlogos/`) to populate the hero, studio section, `/work`, and client marquee (otherwise Antigravity can build polished placeholders/showreels ready for swap-in).
5. **Pricing Tiers (optional):** Whether you want starting prices shown on service detail pages (like ₹25,000+) or `"Custom Quote"` only.
