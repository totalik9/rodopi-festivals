# Родопски Празници · Rodopi Festivals

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)

A bilingual (BG/EN), zero-JavaScript static site cataloguing **26 folklore festivals and cultural events** in the **Rodopi Mountains** of Bulgaria for 2026. Built with [Astro 6](https://astro.build).

## ✨ Features

- **26 festivals** across January–October, each with Bulgarian descriptions and bilingual names/locations/UI
- **Timeline homepage** — upcoming and past festivals grouped by month, with year toggle
- **Category filtering** — music, folklore, food, religious, sports, ancient history, nature, and other
- **Bilingual shell** — Bulgarian (`/bg/`) and English (`/en/`) routes, navigation, labels, names, and locations
- **Zero JavaScript** — pure HTML + CSS output, instant page loads
- **Responsive design** — works on mobile, tablet, and desktop
- **Bulgarian folklore theme** — terracotta, cream, and gold palette with шевица ornament dividers
- **Content-driven** — festivals are plain Markdown files with full image attribution metadata
- **Graceful image fallbacks** — ornamental favicon shown when images are unavailable

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | **Astro 6.4** (SSG, `output: 'static'`) |
| Language | **TypeScript 5.9** (strict mode) |
| Content | Astro Content Collections (Markdown + `glob` loader) |
| Validation | Zod schema |
| Styling | CSS custom properties, no preprocessor |
| Fonts | Google Fonts — Playfair Display |
| i18n | Route-based `[lang]` parameter |
| Deployment | GitHub Pages via GitHub Actions |

## 🚀 Getting Started

**Prerequisites:** Node.js ≥ 22.12.0

```bash
git clone <repo-url>
cd rodopi-festivals
npm install
npm run dev          # → http://localhost:4321/
```

## 📖 Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start Astro dev server (port 4321) |
| `npm run build` | Build static site to `dist/` |
| `npm run check` | Run Astro type-checking |
| `npm run validate` | Type-check + build (used in CI) |
| `npm run preview` | Preview production build locally |

## 📁 Project Structure

```
rodopi-festivals/
├── .github/workflows/
│   └── deploy.yml                          # GitHub Pages deployment
├── public/
│   ├── ornaments/                          # SVG favicon, dividers, corner ornaments
│   └── images/festivals/                   # Festival images (generated + commons)
├── src/
│   ├── content.config.ts                   # Zod schema + collections definition
│   ├── types/
│   │   └── festival.ts                     # TypeScript interfaces & constants
│   ├── content/
│   │   ├── _template.md                    # YAML template for new festivals
│   │   └── festivals/                      # 26 Markdown festival files
│   ├── components/
│   │   ├── FestivalCard.astro              # Festival thumbnail card
│   │   ├── ImageGallery.astro              # Image grid on detail page
│   │   ├── Nav.astro                       # Navbar + language switcher
│   │   └── TimelineMonth.astro             # Month group on homepage
│   ├── layouts/
│   │   ├── BaseLayout.astro                # Root HTML shell
│   │   └── FestivalLayout.astro            # Festival detail shell (unused)
│   ├── pages/
│   │   ├── index.astro                     # Redirect `/` → `/bg/`
│   │   └── [lang]/
│   │       ├── index.astro                 # Homepage — timeline
│   │       ├── za-rodopite.astro           # About page
│   │       └── festivals/
│   │           ├── index.astro             # All festivals grid + filter
│   │           └── [slug].astro            # Single festival detail
│   ├── i18n/
│   │   ├── bg.ts                           # Bulgarian UI strings
│   │   └── en.ts                           # English UI strings
│   └── styles/
│       └── global.css                      # Design system + component styles
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## 🎭 The 26 Festivals

| Month | Festival | Category | Region |
|---|---|---|---|
| Jan | Kukeri — Shirkovo | Folklore | Central |
| Jan | Winter Festival — Pamporovo | Sports | Central |
| Feb | Two-Voice Singing — Nedelino | Music | Central |
| Mar | Bagpipe Festival — Gela | Music | Central |
| Mar | Kukeri — Shiroka Laka | Folklore | Central |
| Apr | Bagpipe Competition — Stoilovo | Music | Eastern |
| May | Culture Days — Ardino | Folklore | Eastern |
| May | Batak Commemoration | Religious | Western |
| May | Ilinden Gathering — Rozhen | Folklore | Central |
| Jun | Orpheus Celebrations — Smolyan | Music | Central |
| Jun | Perperikon Festival | Ancient History | Eastern |
| Jul | International Folklore — Smolyan | Folklore | Central |
| Jul | Potato Fest — Smilyan | Food | Central |
| Jul | Raspberry Fest — Laki | Food | Central |
| Jul | Water Festival — Devin | Nature | Central |
| Aug | Assumption of the Virgin — Bachkovo | Religious | Central |
| Aug | Cheverme Fest — Zlatograd | Food | Eastern |
| Aug | Fish Fest — Dospat | Food | Western |
| Aug | Karakachan Days — Smolyan | Folklore | Central |
| Aug | Miner's Day — Madan | Other | Central |
| Aug | Trigrad Cave Festival | Nature | Central |
| Aug | Water Celebration — Velingrad | Nature | Western |
| Aug | Yoghurt Fest — Momchilovtsi | Food | Central |
| Sep | Krastova Gora Gathering | Religious | Central |
| Sep | Oregano Fest — Chepelare | Food | Central |
| Oct | Bean Fest — Stoikite | Food | Central |

### Regions

- **Западни Родопи** (Western Rodopi)
- **Централни Родопи** (Central Rodopi)
- **Източни Родопи** (Eastern Rodopi)

## 📝 Content Format

Each festival is a Markdown file in `src/content/festivals/`, named `YYYY-MM-slug.md`.

```yaml
---
name:
  bg: "Илинденски събор Рожен"
  en: "Ilinden Gathering Rozhen"
date:
  start: 2026-05-02
  end: 2026-05-03         # Optional — omit for single-day events
  isTentative: false       # Optional
location:
  name:
    bg: "Роженски поляни"
    en: "Rozhen Meadows"
  village: "Рожен"
  municipality: "Община Смолян"
  region: "Централни Родопи"
  coordinates: { lat: 41.6658, lng: 24.7436 }
description:
  bg: >
    Описание на празника на български...
category: folklore
images:
  - src: "/images/festivals/generated-rozhen-gathering.png"
    alt:
      bg: "Снимка от празника"
      en: "Festival photo"
    isHero: true
    isGenerated: true
    source: "AI-generated fallback asset"
    credit: "OpenAI image generation"
    license: "Generated image"
year: 2026
---
```

To add a new festival, copy `src/content/_template.md` and fill in all required fields. The dev server picks up changes automatically.

### Categories

`music` · `folklore` · `food` · `religious` · `sports` · `ancient-history` · `nature` · `other`

### Valid Regions

`Западни Родопи` · `Централни Родопи` · `Източни Родопи`

## 🖼️ Images

Festivals use an `images` array in frontmatter. The current entries use AI-generated fallback images — real festival photographs are welcome contributions.

```yaml
images:
  - src: "https://upload.wikimedia.org/wikipedia/commons/thumb/..."
    alt:
      bg: "Описание на български"
      en: "Description in English"
    isHero: true
    source: "https://commons.wikimedia.org/wiki/File:Photo.jpg"
    credit: "Photographer Name"
    license: "CC BY-SA 4.0"
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
```

Components handle missing images gracefully:
- **FestivalCard** falls back to the ornamental favicon
- **ImageGallery** renders nothing when images are empty

## 🌐 Internationalization

- Route-based i18n via `[lang]` parameter: `/bg/` (default) and `/en/`
- UI strings in `src/i18n/bg.ts` and `src/i18n/en.ts`
- Festival names and locations are bilingual; descriptions are **Bulgarian-only** by design

## 🚢 Deployment

Deployment is configured for **GitHub Pages** via GitHub Actions. Push to `main` and the workflow runs `npm run validate`, builds the static site, and deploys.

### Environment Variables

| Variable | Purpose | Default |
|---|---|---|
| `PUBLIC_SITE_URL` | Full origin URL | `http://localhost:4321` |
| `PUBLIC_BASE_PATH` | URL path prefix | `/` |
| `PUBLIC_REPOSITORY_URL` | GitHub repo link (footer/about) | `https://github.com` |

The CI workflow auto-derives these from the repository context:

```
PUBLIC_SITE_URL=https://<owner>.github.io
PUBLIC_BASE_PATH=/<repo-name>
PUBLIC_REPOSITORY_URL=https://github.com/<owner>/<repo>
```

For deploying to another host, set these variables manually during build:

```bash
PUBLIC_SITE_URL=https://example.com PUBLIC_BASE_PATH=/festivals npm run build
```

## 🎨 Design System

| Token | Value | Usage |
|---|---|---|
| `--color-terracotta` | `#C44B2B` | Accents, badges, links, dividers |
| `--color-cream` | `#F5E6D3` | Secondary backgrounds |
| `--color-green` | `#2D5A27` | Upcoming labels, music badges |
| `--color-gold` | `#D4A843` | Highlights, hover states |
| `--color-brown` | `#3B2314` | Headings, footer text |
| `--color-bg` | `#FEFAF5` | Page background |
| `--color-surface` | `#FFFFFF` | Card backgrounds |
| `--color-accent-light` | `#FDF0E5` | Folklore badge background |
| `--font-heading` | Playfair Display | Headlines, navigation |

Cards feature a 3px gradient bottom border (terracotta → gold → green → terracotta) with hover lift animation. Category badges are color-coded across 8 categories with matching backgrounds and text.

## 📄 License

MIT
