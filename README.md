<div align="center">

<img src="assets/title.gif" width="760" alt="Motion Hub — free 4K live wallpapers, direct download">

<br><br>

### Discover. Customize. Experience.

A minimal, dark, distraction-free home for **2,963 free live wallpapers**.
Hover a tile to watch it move, save what you love, download it in **4K** — one click, no sign-up.

<br>

<img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white" alt="React 19">
<img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 5.9">
<img src="https://img.shields.io/badge/Vite-7-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite 7">
<img src="https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4">

<br>

<img src="https://img.shields.io/badge/wallpapers-2%2C963-d7ff3a?style=flat-square" alt="2,963 wallpapers">
<img src="https://img.shields.io/badge/in%204K-2%2C605-61DAFB?style=flat-square" alt="2,605 in 4K">
<img src="https://img.shields.io/badge/categories-15-ededeb?style=flat-square" alt="15 categories">
<img src="https://img.shields.io/badge/sign%20up-none%20required-0a0a0a?style=flat-square" alt="No sign-up required">

<br>

<a href="#-quick-start">
  <img src="https://img.shields.io/badge/%F0%9F%9A%80%20Quick%20start-d7ff3a?style=for-the-badge" alt="Quick start">
</a>
<a href="#-see-it-in-action">
  <img src="https://img.shields.io/badge/%F0%9F%8E%AC%20See%20it%20move-0a0a0a?style=for-the-badge" alt="See it move">
</a>
<a href="https://github.com/NamithRN/MotionHUB">
  <img src="https://img.shields.io/badge/%E2%AD%90%20Star%20the%20repo-0a0a0a?style=for-the-badge" alt="Star the repo">
</a>

<br>

<sub><b>On this page:</b>
<a href="#-features">Features</a> ·
<a href="#-see-it-in-action">See it in action</a> ·
<a href="#-tech-stack">Tech stack</a> ·
<a href="#-quick-start">Quick start</a> ·
<a href="#%EF%B8%8F-keyboard-shortcuts">Shortcuts</a> ·
<a href="#-make-it-yours">Customize</a> ·
<a href="#-faq">FAQ</a>
</sub>

</div>

<br>

<img src="assets/hero.gif" width="1080" alt="Hero — Wallpapers that move: live video slideshow, search bar and now-playing panel">

<br>

<img src="assets/marquee.gif" width="1080" alt="Scrolling ticker of categories: anime, cyberpunk, nature, space, cars, fantasy, games, sunset, rain, superhero, japan, dark">

## ✨ Features

<div align="center">

| | |
|:---:|:---:|
| **🎬 Hover-to-play previews**<br><sub>Every tile streams its live video the moment your cursor lands.</sub> | **🔍 Typo-proof search**<br><sub>Fuzzy matching finds “Cyberpnk” — and scores results by relevance.</sub> |
| **⌨️ Keyboard-first**<br><sub><code>/</code> search · <code>←</code> <code>→</code> browse · <code>Space</code> pause · <code>Esc</code> close.</sub> | **❤️ Your saved list**<br><sub>Heart any wallpaper — kept locally in your browser, no account needed.</sub> |
| **📥 One-click 4K downloads**<br><sub>Straight 3840×2160 (or 1080p) MP4 — no sign-up, no redirect maze.</sub> | **🏷️ Smart filters & sorting**<br><sub>15 categories with live counts, a 4K-only toggle, New / A–Z / Shuffle.</sub> |
| **♾️ Infinite scroll**<br><sub>24 cards at a time as you scroll, plus a “Load more” escape hatch.</sub> | **🔗 Shareable links**<br><sub>Every wallpaper has a <code>#w=slug</code> URL you can copy and send.</sub> |
| **📱 Beautiful everywhere**<br><sub>One column on phones, four on ultrawide — sticky blurred filter bar.</sub> | **🎞️ Cinematic live hero**<br><sub>Full-screen featured slideshow that auto-advances with progress bars.</sub> |

</div>

## 🎬 See it in action

<div align="center">

<img src="assets/library.gif" width="1080" alt="The library: category chips, 4K toggle, sort controls, and a tile playing its live preview on hover">

</div>

> **💡 Applying a wallpaper** — downloads are plain MP4 files. On Windows, drop them into
> [Lively Wallpaper](https://rocksdanister.github.io/lively/); on macOS try
> [Wallper](https://wallper.app/) or any video-wallpaper app. (The app links these too, right inside the player.)

## 🧰 Tech stack

| Layer | Tool | Why it's here |
|:--|:--|:--|
| UI | **React 19** | component-driven, fast re-renders |
| Language | **TypeScript 5.9** | catches typos before the browser does |
| Build | **Vite 7** | dev server ready in ~300 ms, one-command builds |
| Styling | **Tailwind CSS 4** | design tokens live in one `@theme` block |
| Helpers | `clsx` + `tailwind-merge` | the tiny `cn()` class-name utility |
| Output | `vite-plugin-singlefile` | the whole app compiles into **one** `dist/index.html` |
| Fonts | Instrument Serif · Inter Tight · JetBrains Mono | loaded from Google Fonts in `index.html` |

## 🚀 Quick start

**Prerequisites** — [Node.js](https://nodejs.org/) **18 or newer** (LTS recommended; it installs `npm` for you) and an internet connection for streaming wallpapers. Check yours with:

```bash
node -v    # e.g. v22.22.3
```

**Three commands and you're in:**

```bash
# 1 · clone the repo
git clone https://github.com/NamithRN/MotionHUB.git
cd MotionHUB

# 2 · install dependencies (about a minute)
npm install

# 3 · start the dev server
npm run dev
```

You'll see:

```
  VITE v7.3.7  ready in <1 s

  ➜  Local:   http://localhost:5173/
```

Open **http://localhost:5173** — the hero slideshow, search and the full library are live.
Edits hot-reload instantly; no refresh needed.

<details>
<summary><b>Production build in one line</b></summary>

<br>

```bash
npm run build
```

Thanks to `vite-plugin-singlefile` the entire app becomes a **single self-contained
`dist/index.html`** (≈ 600 KB) — no assets folder, no server required. Double-click it and
the UI runs from `file://` (previews and downloads still stream from the internet).

</details>

## ⌨️ Keyboard shortcuts

| Keys | Where | What happens |
|:--|:--|:--|
| <kbd>/</kbd> | anywhere | scroll up & jump straight into search |
| <kbd>←</kbd> <kbd>→</kbd> | player open | previous / next wallpaper in the current list |
| <kbd>Space</kbd> | player open | pause / resume the preview |
| <kbd>Esc</kbd> | player open | close the player and carry on browsing |
| *hover* | any library tile | streams the live preview; leaves to stop |

## 📂 Project structure

```text
MotionHUB/
├── index.html               # fonts, meta tags, favicon
├── vite.config.ts           # react + tailwind + single-file plugins
├── src/
│   ├── main.tsx             # React entry point
│   ├── App.tsx              # all app state: search, filters, favourites, player, infinite scroll
│   ├── index.css            # 🎨 design tokens (@theme), grain, marquee & reveal animations
│   ├── data/
│   │   └── wallpapers.json  # 📚 the library — 2,963 wallpapers
│   ├── lib/
│   │   └── wallpapers.ts    # URL builders, categories, fuzzy search
│   ├── components/
│   │   ├── Header.tsx       # fixed nav + saved counter
│   │   ├── Hero.tsx         # live video slideshow + big search
│   │   ├── Marquee.tsx      # scrolling category ticker
│   │   ├── FilterBar.tsx    # sticky search / chips / 4K toggle / sort
│   │   ├── Card.tsx         # wallpaper tile: hover preview + favourite heart
│   │   ├── Modal.tsx        # player, downloads, keyboard controls
│   │   ├── Footer.tsx       # credits
│   │   └── Icons.tsx        # inline SVG icon set
│   └── utils/cn.ts          # conditional class-name helper
└── dist/
    └── index.html           # ← production build (one file, everything inlined)
```

## 🎨 Make it yours

**Colours** — every token lives in the `@theme` block at the top of `src/index.css`:

| Token | Value | Swatch |
|:--|:--:|:--|
| `--color-ink` (background) | `#0a0a0a` | <img src="https://img.shields.io/badge/ink-0a0a0a-0a0a0a?style=flat-square" alt="#0a0a0a"> |
| `--color-paper` (text) | `#ededeb` | <img src="https://img.shields.io/badge/paper-ededeb-ededeb?style=flat-square" alt="#ededeb"> |
| `--color-acid` (accent) | `#d7ff3a` | <img src="https://img.shields.io/badge/acid-d7ff3a-d7ff3a?style=flat-square" alt="#d7ff3a"> |
| `--color-mute` (secondary) | `#8b8b87` | <img src="https://img.shields.io/badge/mute-8b8b87-8b8b87?style=flat-square" alt="#8b8b87"> |

Change `--color-acid` to any hex and the whole personality of the site shifts — buttons, rings, badges and all.

**Fonts** — swap the Google Fonts `<link>` in `index.html`, then update `--font-display`, `--font-sans` and `--font-mono` in `src/index.css`.

**Wallpapers** — append entries to `src/data/wallpapers.json`:

```jsonc
{ "i": 1234, "s": "my-wallpaper", "t": "My Wallpaper", "h": 1, "g": ["nature", "dark"] }
//  i = unique id     s = url slug        t = display title
//  h = 1 has 4K (0 = HD only)            g = category tags
```

**Hero picks** — edit the `featured` tag list at the top of `src/App.tsx` (e.g. `["nature", "cyberpunk", "space"]`).

## 📜 Scripts

| Command | What it does |
|:--|:--|
| `npm run dev` | dev server with hot reload → http://localhost:5173 |
| `npm run build` | production build → single `dist/index.html` |
| `npm run preview` | serves the production build locally |

## 🌍 Deploy

The build is one static file, so any static host works. One click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new?clone-url=https%3A%2F%2Fgithub.com%2FNamithRN%2FMotionHUB)
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/NamithRN/MotionHUB)

…or run `npm run build` and publish the `dist/` folder anywhere — GitHub Pages, Cloudflare Pages, an S3 bucket, or a USB stick.

## ❓ FAQ

<details>
<summary><b>Is it really free?</b></summary>

<br>

Yes — browsing, previews and downloads cost nothing, and there are no accounts or payments.
Wallpapers are fan-made works hosted by and credited to
[MotionBGs](https://motionbgs.com); Motion Hub is an independent browser, not affiliated
with them, and the wallpapers are for personal use.

</details>

<details>
<summary><b>Why does it need an internet connection?</b></summary>

<br>

Previews and downloads stream straight from MotionBGs' servers. The app itself is tiny —
after <code>npm run build</code> the entire interface is a single ~600 KB HTML file.

</details>

<details>
<summary><b>Where are my favourites stored?</b></summary>

<br>

In your own browser, under the <code>motionhub:favs</code> key in <code>localStorage</code>.
Nothing is uploaded anywhere — which also means clearing site data (or switching
browser/device) starts your saved list fresh.

</details>

<details>
<summary><b>The dev server says port 5173 is already in use</b></summary>

<br>

```bash
npm run dev -- --port 5174
```

</details>

<details>
<summary><b><code>npm: command not found</code></b></summary>

<br>

Node.js isn't installed (or your terminal predates it). Install the LTS build from
[nodejs.org](https://nodejs.org/), then reopen your terminal and try again.

</details>

## 🙌 Credits

- **Wallpapers** — curated from and streamed via [MotionBGs](https://motionbgs.com). All wallpaper art belongs to its original creators; previews and downloads load directly from their servers.
- **Design & code** — [Namith RN](https://github.com/NamithRN).

<div align="center">

<img src="https://avatars.githubusercontent.com/u/310193434?v=4" width="72" height="72" alt="Namith RN">

<br><br>

**Namith RN** · <a href="https://github.com/NamithRN">@NamithRN</a> · <a href="https://namithrn.vercel.app">Portfolio</a> · <a href="https://instagram.com/namith_rn">Instagram</a>

<sub>No formal license yet — want to reuse the code? Just reach out. Always learning. Always creating.</sub>

<br><br>

<a href="#">↑ Back to top</a>

</div>
