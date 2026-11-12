# The Kuti Project — café website (sample)

A sample website for **The Kuti Project**, a specialty vegetarian café in
Baner, Pune. It shows the weekly rhythm (coffee and brunch by day, movie
nights, live music and karaoke by evening) and uses the supplied photos and
videos. Details the café has not confirmed are marked `[PLACEHOLDER]`.

> Crafted coffee · Thoughtful food · Unhurried moments

## Run it

```bash
npm ci               # install (package-lock.json is the lockfile used)
npm run dev          # http://localhost:5173
npm run build        # typecheck, contrast gate, permission gate, production build
npm run preview      # serve dist/
npm run lint
npm test             # unit tests (Vitest)
npm run test:e2e     # builds, then Playwright + axe-core tests
npm run screenshots  # writes tests/screenshots/ (6 widths × 4 pages)
```

## Stack

| Area | Choice |
| --- | --- |
| UI | React 19, Vite 8, TypeScript (strict), Tailwind CSS 4 with tokens in `src/index.css` |
| Routing | react-router-dom 7, inner pages code-split |
| Motion | GSAP + ScrollTrigger + `@gsap/react` (scroll reveals, scrubbed text, pinned chapters); Lenis (smooth scroll, driven from the GSAP ticker); Framer Motion (entrance animations, the week board's today fade) |
| Components | Radix Dialog (dialogs, lightbox, reel player, mobile sheet) and Radix Tabs (menu), restyled to the kuti tokens |
| Forms | react-hook-form + zod, with a mocked submit |
| Tests | Vitest (unit), Playwright (end-to-end and screenshots), axe-core (accessibility) |

## Pages

| Route | Page | Notes |
| --- | --- | --- |
| `/` | Home | Hero, intro line (scrubbed), this week's board, three chapters, poster slot, marquee, reels strip, visit block |
| `/menu` | Menu | Radix tabs (Coffee, Drinks, Food, Brunch), synced to `?tab=`. Prices show as ₹ TBC |
| `/events` | Events | Seven-day board, weekly line-up with a filter (`?type=`), special events with an empty state |
| `/gallery` | Gallery | Filters (`?cat=`), masonry with staggered reveal, lightbox with arrow keys, swipe and buttons |
| `/reels` | Reels | 9:16 grid with filters, pinned reels first, dialog player that loads and plays only on click |
| `/about` | About | Story, three values and team, all placeholders |
| `/visit` | Visit | Address, hours, contact, directions, and a map that loads only when asked |
| `/contact` | Contact | react-hook-form and zod. Errors per field, focus moves to the first invalid field, privacy notice |
| `*` | Not found | "This page didn't make the calendar." |

`/reviews` was removed. Reviews are not shown until the café supplies real
ones.

## How the café rhythm works

- **Time is IST.** `src/lib/time.ts` reads the calendar and clock in
  `Asia/Kolkata` and uses integer minutes throughout.
- **Open status** comes from `site.hours` (10:00 to 23:00). It reads "Open
  now", "Opens at 10:00", or "Back at 10:00 tomorrow". It is computed in the
  browser, and the first render shows the static hours, so no stale state is
  prerendered.
- **Week board** is seven days from today, wrapping Sunday into Monday.
  Recurring events land on their weekday, and one-off events on their IST date.
  "Next up" is the first event strictly after now. Unit tests cover the
  boundaries (09:59, 10:00, 22:59, 23:00), the Saturday-to-Friday wrap,
  ordering and next-up.

## Motion decisions

- **Lenis** runs only when reduced motion is off and the device is not a touch
  device. It is driven from the GSAP ticker, and ScrollTrigger updates on
  Lenis scroll (`src/components/MotionProvider.tsx`).
- **Reveals** fade and rise 20px, once, at 85% in view (`Reveal`). Stagger is
  60ms on menu rows, gallery tiles and value cards.
- **Intro line** rises word by word, scrubbed to scroll. **Deviation:** the
  brief asked for a 0.2-to-1 opacity fade. axe flagged that as a colour
  contrast failure while the animation is mid-way, so the motion is a rise
  instead, and the text stays fully opaque.
- **Chapters** are pinned on desktop (1024px and up), scrubbed over 200% of the
  viewport, with a progress marker. The photos scale from 0.95 to 1.05 as they
  scroll, which is how this build reads "0.95x to 1.05x". Mobile stacks them
  and reveals each once.
- **Marquee** is a CSS loop that pauses on hover, and has a pause button for
  keyboard users. Reduced motion stops it.
- **Reel strip** uses CSS scroll-snap, which gives momentum natively, plus
  previous and next buttons. **Deviation:** the brief asked for drag momentum.
  Scroll-snap covers that on touch and trackpad, but there is no mouse-drag
  handler.
- **Reduced motion** removes GSAP pins and scrub, Lenis, the marquee and the
  dialog scale. Content renders in its final state.

## Three.js hero: removed

The brief asked for a lazy-loaded Three.js hero scene. I built it, then
measured the chunk: **245 kB gzipped, against a 120 kB budget** (`three`,
`@react-three/fiber` and the reconciler). The brief treats the budget as
non-negotiable, so the scene is removed. The hero shows a still photo of
the café's coffee instead. The gating rules, the lazy load and the disposal
logic were removed with it. To bring it back, a lighter renderer or a smaller
three.js build would need to fit under 120 kB gzipped.

## Design tokens

Tokens are in `src/index.css` under `@theme`. The palette is the **existing
kuti brand palette**, not the brief's yellow and pink. The favicon uses the
same espresso, cream and clay, so the brand palette was kept. The brief said
to confirm from the logo, and this is the logo's palette. Fonts stay Fraunces
and Inter, the existing pair, not Archivo and Work Sans.

One change to the tokens: **`--color-mocha` is darkened from `#9a7456` to
`#7b5a3f`**, so eyebrow labels pass 4.5:1 on cream and sand. The contrast
report is in `docs/contrast.md`, and `scripts/check-contrast.mjs` fails the
build below 4.5:1 for text.

## Media

- **Photos:** 25 selected from the supplied archive, copied into
  `public/media/gallery-NN.jpg`. Each has a full-sentence alt text.
- **Reels:** 8 selected 9:16 videos, copied into `public/media/reel-NN.mp4`,
  each with a poster frame at `reel-NN-poster.jpg`.
- **Selection rule:** only items with **no visible people** are published
  (`docs/permissions.md`). Review was at thumbnail size. Re-check each
  published item at full size before launch.
- **Not done:** WebP and AVIF conversions. The originals are JPEG and MP4.
  Clean names were used instead.
- **Archive still in `public/`:** the original 407 files (about 1.5 GB) are
  untracked and still sit in `public/`. Vite copies all of `public/` into
  `dist/`, so the build output carries the whole archive. Move the unused
  originals out of `public/` before deploying.

## Permissions

- `src/data/gallery.ts` and `src/data/reels.ts` flag each item with `people`
  and `permission`.
- `tests/unit/permissions.test.ts` runs in `npm run build`. It fails if any
  person-flagged item has no permission reference that also appears in
  `docs/permissions.md`.
- Every published item is `people: false`. No permissions have been
  requested yet.

## Placeholders and pending client details

| Item | State |
| --- | --- |
| Prices and descriptions | ₹ TBC. Menu descriptions and tags were removed because they were unconfirmed claims. Item names are kept |
| Brunch menu | `[PLACEHOLDER]` tab with no items |
| Chapter copy, story, values, team | `[PLACEHOLDER]` |
| This week's calendar poster | Placeholder card. No current poster supplied |
| Event dates and times | Movie Night Fri 19:00, Live Music Sat 19:00, Karaoke Sun 14:00, all `[CONFIRM]`, booking off |
| One-off events | None. The empty state is shown |
| Hours | 10:00 to 23:00, confirm per day |
| WhatsApp, access and parking notes | `[PLACEHOLDER]` |
| Contact form | Mocked submit. No endpoint yet |
| Privacy notice | `TODO` for the owner |
| Menu PDF, booking link | Not supplied. Download is hidden and the booking link is `#` |
| Past events gallery | Not built. The brief lists it, but there is no past-event content |
| Address and phone | Carried over from the existing build. Confirm |
| "Pure vegetarian · Pet friendly · Work friendly · Free WiFi · Free parking" | Carried over from the existing build. Confirm |

Feature flags for catering and careers are both off in `src/data/site.ts`.
No pages were built for them.

## Verification

| Check | Result |
| --- | --- |
| `npm run lint` | Pass |
| `tsc -b` (typecheck) | Pass |
| Unit tests (`npm test`) | 23 of 23 pass |
| Contrast gate (`check:contrast`) | Pass. Every text pair is 4.5:1 or higher. See `docs/contrast.md` |
| Permission gate | Pass |
| `npm run build` | Pass |
| Browser tests (`npm run test:e2e`) | 18 of 18 pass, covering all routes, zero console errors, no horizontal scroll, keyboard reach, week board, menu tabs, reel dialog (no autoplay, Escape closes), lightbox keys, contact errors and focus, reduced motion, pinned chapter and Lenis on desktop, and axe with no serious or critical violations on any route |
| Screenshot matrix | 24 PNGs in `tests/screenshots/`, at 360, 390, 768, 1024, 1280 and 1440px for home, menu, events and gallery. Captured with reduced motion. Lazy images below the fold can appear blank in full-page captures. A scroll check confirmed they load |

### Bundle sizes (gzipped, from the production build)

| Chunk | Baseline (before) | Now |
| --- | --- | --- |
| Entry (`index`) | 75.03 kB | 82.01 kB |
| Motion (Framer) | 43.51 kB | 42.03 kB |
| Router | 14.53 kB | 14.87 kB |
| GSAP + ScrollTrigger | — | 44.51 kB |
| Contact (react-hook-form, zod) | — | 37.60 kB, loaded on `/contact` only |
| Three.js scene | — | Removed (was 245 kB) |

On the home page, the initial JavaScript now comes to about 183 kB gzipped,
up from about 133 kB. GSAP is most of the increase.

### Not verified

- **Lighthouse and performance traces** were not run, so the LCP, CLS, INP and
  4× CPU scroll budgets in brief §12.4 are unmeasured.
- **The five-second test** (brief §12.5) needs a first-time viewer, and none
  was run. The home page does show the café's name, its hero line, the week
  board and the menu link in the first screen.
- **Real device testing** on a mid-range Android phone was not done.
- **Reference visits** are partly done. See `docs/references.md`.

## Deliverables in this repo

- `README.md` (this file) and `CHANGELOG.md`: baseline and changes
- `docs/references.md`: what was taken from each reference, and what was left out
- `docs/contrast.md`: generated contrast report
- `docs/permissions.md`: permission status and selection rule
- `CREDITS.md`: media, fonts and third-party components with licences
- `tests/screenshots/`: the screenshot matrix
- `tests/unit/`, `tests/e2e/`: test suites

`yarn.lock` is still in the repo from the existing build. `package-lock.json`
is the lockfile in use, so decide whether to remove `yarn.lock`.
