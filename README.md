# Родопски Празници · Rodopi Festivals

A bilingual (BG/EN) static site cataloguing Bulgarian folklore festivals in the **Rodopi Mountains**. Built with [Astro 6](https://astro.build) — outputs zero JavaScript, pure HTML and CSS.

**[Live Demo](https://username.github.io/rodopi-festivals/)** *(update after deployment)*

## 📸 Screenshot

![Screenshots placeholder]

## ✨ Features

- **26 festivals** across 12 months with bilingual descriptions
- **Timeline view** — upcoming and past festivals grouped by month
- **Category filtering** — music, folklore, food, religious, sports, other
- **Fully bilingual** — Bulgarian (`/bg/`) and English (`/en/`)
- **Zero JavaScript** — static HTML output, instant page loads
- **Responsive** — works on mobile, tablet, and desktop
- **Seasonal design** — terracotta, cream, and gold palette inspired by Bulgarian folklore
- **Content-driven** — festivals are plain Markdown files, easy to edit

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | **Astro 6.4** (SSG, `output: 'static'`) |
| Styling | CSS with CSS custom properties |
| Fonts | Google Fonts — Playfair Display |
| Content | Astro Content Collections (Markdown) |
| Validation | Zod schema |
| i18n | Route-based (`[lang]` param) |
| Deployment | GitHub Pages |

## 📁 Project Structure

```
rodopi-festivals/
├── src/
│   ├── content.config.ts                  # Zod schema for festivals
│   ├── types/
│   │   └── festival.ts                    # TypeScript interfaces
│   ├── content/
│   │   └── festivals/
│   │       ├── 2026-01-kukeri-shirkovo.md # One .md file per festival
│   │       ├── 2026-05-ilinden-rozhen.md
│   │       └── ...                        # 26 festival files total
│   ├── components/
│   │   ├── FestivalCard.astro             # Festival card (thumbnails)
│   │   ├── ImageGallery.astro             # Image grid on detail page
│   │   ├── Nav.astro                      # Navbar + language switcher
│   │   └── TimelineMonth.astro            # Month group on home page
│   ├── layouts/
│   │   └── BaseLayout.astro               # Root HTML shell
│   ├── pages/
│   │   ├── index.astro                    # Redirect / → /bg/
│   │   └── [lang]/
│   │       ├── index.astro                # Home — timeline
│   │       ├── festivals/
│   │       │   ├── index.astro            # All festivals + filter
│   │       │   └── [slug].astro           # Single festival detail
│   │       └── za-rodopite.astro          # About page
│   ├── i18n/
│   │   ├── bg.ts                          # Bulgarian UI strings
│   │   └── en.ts                          # English UI strings
│   └── styles/
│       └── global.css                     # Global styles + theme tokens
├── public/
│   ├── ornaments/                         # SVG favicon, dividers, corners
│   └── images/
│       └── festivals/                     # Local festival images (optional)
├── astro.config.mjs                       # Astro configuration
├── package.json
└── tsconfig.json
```

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The dev server runs at **http://localhost:4321/**.

## 🖼️ Adding Images

Festivals use an `images` array in the markdown frontmatter:

```yaml
images:
  - src: "https://example.com/photo.jpg"
    alt:
      bg: "Описание на български"
      en: "Description in English"
    isHero: true
```

Each festival file includes a `# Image keywords:` comment with theme-relevant search terms (e.g., `potato-harvest, potatoes` for the potato festival). Use these to find themed stock photos from sources like Unsplash, Flickr, or LoremFlickr.

The components handle missing images gracefully:
- **FestivalCard** shows the ornament favicon as fallback
- **ImageGallery** renders nothing when images are empty

## 🌐 Internationalization (i18n)

- Routes use `[lang]` param: `/bg/` (default) and `/en/`
- Language switcher in the navbar
- UI strings in `src/i18n/bg.ts` and `src/i18n/en.ts`
- Festival content is bilingual via the `name` and `description` fields

## 📝 Content Format

Each festival is a Markdown file in `src/content/festivals/`. File naming: `YYYY-MM-slug.md`.

```yaml
---
name:
  bg: "Име на празника"
  en: "Festival Name"
date:
  start: 2026-06-20      # Required
  end: 2026-06-22         # Optional — omit for single-day events
  isTentative: false       # Optional
location:
  name:
    bg: "Град Смолян"
    en: "Smolyan Town"
  village: "Смолян"
  municipality: "Община Смолян"
  region: "Централни Родопи"
  coordinates: { lat: 41.5772, lng: 24.7011 }
description:
  bg: >
    Описание на празника на български...
category: music            # music | folklore | food | religious | sports | other
images: []
website: "https://example.com"  # Optional
year: 2026
---
```

### Valid regions

- `Западни Родопи` (Western Rodopi)
- `Централни Родопи` (Central Rodopi)
- `Източни Родопи` (Eastern Rodopi)

## 🚢 Deployment

This project deploys to **GitHub Pages** via GitHub Actions.

1. Update `astro.config.mjs`:
```js
export default defineConfig({
  output: 'static',
  site: 'https://YOUR_USERNAME.github.io',
  base: '/rodopi-festivals',  // For project site
});
```

2. Push to `main` — GitHub Actions builds and deploys automatically.

> **Note:** For a user site (username.github.io), set `base: ''`.

## 🎨 Design System

| Token | Value | Usage |
|---|---|---|
| `--color-terracotta` | `#C4734C` | Accents, badges, links |
| `--color-cream` | `#FEFAF5` | Backgrounds |
| `--color-brown` | `#4A3222` | Text, footer |
| `--color-gold` | `#C4A35A` | Highlights |
| `--color-accent-light` | `#F5EDE3` | Card backgrounds |
| `--font-heading` | Playfair Display | Headlines, nav |

## 📄 License

MIT
