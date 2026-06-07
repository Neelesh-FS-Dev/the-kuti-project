# The Kuti Project — Café Website

A premium, modern, responsive website for **The Kuti Project**, a specialty
vegetarian café in Baner, Pune.

> _Crafted Coffee • Thoughtful Food • Unhurried Moments_

## Tech Stack

- **React 19** + **Vite 8**
- **TypeScript**
- **Tailwind CSS v4** (CSS-first theme tokens)
- **Framer Motion** — scroll & entrance animations
- **React Router v7** — multi-page routing with lazy-loaded routes
- **lucide-react** — icon set
- Mobile-first, responsive, SEO-friendly (React 19 native document metadata + JSON-LD)

## Getting Started

```bash
npm install      # install dependencies
npm run dev      # start dev server  → http://localhost:5173
npm run build    # type-check + production build → /dist
npm run preview  # preview the production build
```

## Pages

| Route       | Page      | Highlights                                                        |
| ----------- | --------- | ----------------------------------------------------------------- |
| `/`         | Home      | Full-screen hero, featured menu, about preview, features, reviews |
| `/about`    | About     | Story, philosophy pillars, café features grid                     |
| `/menu`     | Menu      | All categories with sticky category nav                           |
| `/reviews`  | Reviews   | Rating summary + guest review cards                               |
| `/visit`    | Visit Us  | Address, Google Maps embed, hours, contact, parking               |
| `*`         | NotFound  | Branded 404                                                       |

## Project Structure

```text
the-kuti-project/
├─ index.html                 # SEO meta tags, fonts, LocalBusiness JSON-LD
├─ vite.config.ts             # Vite + Tailwind plugin + manual chunks
├─ public/
│  ├─ favicon.svg             # Brand coffee-cup favicon
│  ├─ og-image.svg            # Social share card
│  ├─ robots.txt
│  └─ sitemap.xml
└─ src/
   ├─ main.tsx                # App entry
   ├─ App.tsx                 # Router + lazy-loaded routes
   ├─ index.css               # Tailwind v4 @theme tokens + base/components
   ├─ types/index.ts          # Shared TypeScript interfaces
   ├─ lib/motion.ts           # Framer Motion variants & easing
   ├─ data/                   # Reusable content data
   │  ├─ site.ts              # Café info + nav links
   │  ├─ menu.ts              # Full menu (categories / sub-groups)
   │  ├─ featured.ts          # Home featured highlights
   │  ├─ features.ts          # Amenity feature lists
   │  └─ reviews.ts           # Guest reviews
   ├─ components/
   │  ├─ Seo.tsx              # Per-page metadata
   │  ├─ ScrollToTop.tsx
   │  ├─ layout/              # Navbar, Footer, Layout
   │  ├─ sections/            # Home page sections (Hero, etc.)
   │  └─ ui/                  # Reusable UI (Button, cards, headings, icons)
   └─ pages/                  # Home, About, Menu, Reviews, Visit, NotFound
```

## Design System

Palette and typography live as Tailwind v4 tokens in [`src/index.css`](src/index.css):

| Token       | Hex       | Use                       |
| ----------- | --------- | ------------------------- |
| `cream`     | `#FBF6EE` | Page background           |
| `sand`      | `#F3EAD9` | Alt section background    |
| `beige`     | `#E7D8C2` | Borders, chips            |
| `clay`      | `#C9A98A` | Accents, dividers         |
| `mocha`     | `#9A7456` | Secondary text / accents  |
| `coffee`    | `#5A4332` | Body text                 |
| `espresso`  | `#36281D` | Headings, dark surfaces   |
| `matcha`    | `#7E8E5B` | Fresh accent              |

- **Display font:** Fraunces · **Body font:** Inter (loaded in `index.html`)
- Glassmorphism via the `.glass` utility, rounded cards, soft shadow tokens,
  subtle hover lifts, and `prefers-reduced-motion` support.

## Adding Real Imagery

Image areas currently use styled gradient placeholders. To use real photos,
drop files into `src/assets/` (e.g. `src/assets/hero.jpg`), import them, and
replace the gradient `div`s in:

- `src/components/sections/Hero.tsx`
- `src/components/ui/FeaturedCard.tsx`
- `src/components/sections/AboutPreview.tsx`
- `src/pages/About.tsx`

## Café Details

- **Address:** Survey 128/3, Plot 147, RK Villa, Ram Indu Park Colony, Baner, Pune
- **Phone:** +91 86689 95947
- **Hours:** 10:00 AM – 11:00 PM, every day
- **Instagram:** [@kutipune](https://www.instagram.com/kutipune)
- Pure vegetarian · Pet friendly · Work friendly · Free WiFi · Free parking
