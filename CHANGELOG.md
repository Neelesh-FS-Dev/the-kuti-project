# Changelog

## Baseline (existing build, before this change)

Recorded from the repo as found.

- `npm ci`: installed from `package-lock.json`.
- `npm run lint`: passes, no errors.
- `npm run build`: passes. Bundles: `index` 241.62 kB (75.03 kB gzip), `motion` 132.91 kB (43.51 kB), `router` 40.66 kB (14.53 kB), CSS 41.21 kB (7.35 kB).
- Pages: Home, About, Menu, Reviews, Visit, NotFound. Palette and copy from the previous build.
- No test scripts, no end-to-end tests, no contrast check.

## Changes

### Structure and routes
- Routes now: `/`, `/menu`, `/events`, `/gallery`, `/reels`, `/about`, `/visit`, `/contact`, and a not-found page. Added Events, Gallery, Reels and Contact. Removed Reviews.
- Navigation per brief: Menu, Events, Gallery, Reels, About, Visit, plus a Contact button. Mobile menu is a Radix sheet.
- Skip-to-content link. Landmarks on the header, nav, main and footer.

### Content (brief §1, non-negotiables)
- Prices show as ₹ TBC. Menu descriptions and tags were removed because they were unconfirmed claims. Item names are kept. The old descriptions are in git history.
- Removed claims not supported by the café: "4.8★ loved by guests" hero stat, the testimonials section, and "Steeped 18 hours"-style copy.
- Brunch tab added as a placeholder.
- Address, phone and "pure vegetarian / pet friendly / work friendly / free WiFi / free parking" carried over from the existing build. Flagged for confirmation in the README.

### Home
- Hero rewritten to the brief copy ("Crafted coffee, thoughtful food." and "Unhurried moments."). Buttons "See the menu" and "This week's events". Open status in small text under the buttons.
- Intro line, scrubbed word rise (not opacity; see README).
- This week board (IST, integer minutes, "Next up", "Back at 10:00" state).
- Three chapters: pinned on desktop, stacked on mobile.
- Weekly calendar poster slot: placeholder, since no current poster was supplied.
- Marquee with a pause button.
- Reels strip with scroll-snap and prev/next buttons.
- Visit block with click-to-load map.

### Motion
- GSAP, ScrollTrigger and `@gsap/react` added (`src/animations/gsap.ts`).
- Lenis now driven from the GSAP ticker. Disabled under reduced motion and on touch devices (`src/components/MotionProvider.tsx`). Replaces the old `SmoothScroll` component.
- Reveal and stagger helpers (`src/components/motion/`).
- Framer Motion kept for entrance animations and the week board's today fade.
- Three.js hero scene built, measured at 245 kB gzip, and removed because it exceeds the 120 kB budget (see README).

### Forms
- Contact page uses react-hook-form with zod (`src/lib/contactSchema.ts`). Mocked submit. First invalid field gets focus. Success message: "Thanks, we'll reply soon."

### Accessibility
- Radix Dialog and Tabs restyled to the kuti tokens. Focus rings kept.
- Touch targets raised to 44px on nav, filters and buttons.
- Map embed loads on click.
- axe-core runs on all routes in the e2e suite. No serious or critical violations.

### Design tokens
- Palette kept from the existing brand (the favicon matches it).
- `--color-mocha` darkened from `#9a7456` to `#7b5a3f` to meet 4.5:1 contrast on eyebrow labels.

### Media
- 25 gallery photos and 8 reels copied into `public/media/` with clean names, plus poster frames. Only items showing no people (`docs/permissions.md`).
- Original archive left in `public/` for now. It is untracked and needs moving out before deploy.

### Tooling and tests
- Scripts: `build` (typecheck, contrast gate, permission gate, Vite build), `typecheck`, `test`, `test:e2e`, `screenshots`, `check:contrast`.
- Unit tests (`tests/unit/`, 23 tests): IST boundaries, week wrap, ordering, next-up, contact validation, prices, permission gate.
- End-to-end tests (`tests/e2e/`, 18 tests) and a 24-image screenshot matrix.
- `playwright.config.ts` serves the production build on port 4173.
- `scripts/check-contrast.mjs` writes `docs/contrast.md` and fails below 4.5:1.

### Dependencies added
- Runtime: `gsap`, `@gsap/react`, `react-hook-form`, `zod`, `@hookform/resolvers`, `@radix-ui/react-dialog`, `@radix-ui/react-tabs`.
- Dev: `vitest`, `jsdom`, `@testing-library/react`, `@testing-library/dom`, `@playwright/test`, `axe-core`.
- Tried and removed: `three`, `@react-three/fiber`, `@types/three`.

### Known gaps
- Lighthouse and performance traces not run.
- Five-second test not run with a first-time viewer.
- Real-device test not run.
- Past events gallery not built (no content).
- Reference visits partial (see `docs/references.md`).
- WebP and AVIF conversion not done.
- `yarn.lock` still present alongside `package-lock.json`.

## Home banner (latest change)

### Banner
- Banner is now 100vh (`h-screen`), with a new photo: a latte-art shot from the archive (`gallery-19`), replacing the courtyard.
- Renditions are banner-only files in `public/media/banner-hero-*` (AVIF 780 and 1440, JPEG fallbacks, a 24px blur placeholder). The gallery is not affected.
- Copy and image source live in `src/data/banner.ts`.
- Open status shows "Open now · until 23:00", "Opens at 10:00", or "Opens at 10:00 tomorrow", computed in the browser (`bannerStatus` in `src/lib/time.ts`). Boundaries are unit-tested.
- Short landscape phones (height 500px and under) hide the address and shrink the headline so the banner fits without scrolling.
- Motion (CSS only): photo settles from 1.03 to 1.00 over 1.2s; headline rises 16px over 0.8s; buttons and status fade in after 0.4s; the label fades in over 0.2s. Reduced motion turns all of it off.
- The banner focus ring is yellow on the dark band.

### Changes outside the banner (each needed for the banner)
- **Header (`src/components/layout/Navbar.tsx`):** the header is now a solid cream bar at all times. It used to be transparent until scroll, so its links were unreadable over the banner photo. This affects every page. The scroll listener that switched the header was removed.
- **`#week-heading` (`src/index.css`):** a `scroll-margin-top` rule, so the label's link lands below the fixed header.
- **`index.html`:** the preload points at the new banner AVIF.

### Not changed
Every other home section, every other route, the content files, the week board, forms, SEO and tests (other than the banner tests added here).

### Checks
- Unit tests: 27 pass (4 new banner status cases).
- Browser tests: 26 pass (new banner tests: one h1, both buttons navigate, the label scrolls to the week board, keyboard focus, reduced motion, no horizontal scroll at phone sizes).
- Contrast gate: 21 text pairs pass.
- Lighthouse mobile home: performance 83 → 88, LCP 4.6 s → 3.9 s, CLS 0, TBT 60 → 50 ms. LCP is still above the 2.5 s target.

### Navbar (home only, latest)
- Home: the navbar is a solid cream bar, so its links are readable over the banner photo. It hides on scroll down and returns on scroll up. It always shows near the top of the page, and it shows when keyboard focus enters it.
- Other pages: the previous navbar is restored. It is transparent at the top and switches to the glass style after scrolling.
- Reason: the solid bar and the hide-on-scroll behaviour were requested for the home banner, so they are limited to the home route (`src/components/layout/Navbar.tsx`).
