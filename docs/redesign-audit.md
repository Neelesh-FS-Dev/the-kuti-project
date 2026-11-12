# Redesign audit (before any visual change)

Captured from the current build. Screenshots: `tests/screenshots/before/`, 8 routes at 360, 390, 768, 1024, 1280 and 1440px portrait, plus phone landscape at 844×390 and 667×375 (64 images).

Baseline performance, Lighthouse mobile, simulated throttling, measured before the redesign:

| Page | Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | 63 | 100 | 100 | 100 | 4.2 s | 1,080 ms | 0.001 |
| `/menu` | 86 | 96 | 100 | 92 | 3.9 s | 130 ms | 0 |
| `/events` | 89 | 100 | 100 | 92 | 3.6 s | 50 ms | 0 |

Regression limit for the redesign: no worse than these numbers on LCP, CLS and TBT.

## 1. Questions

**Five-second test, home page.** The café's name is in the top bar, and the hero says "Crafted coffee, thoughtful food." Where it is comes from the small address line, not from the first screen. The weekly events are below the fold on phones, behind the intro line, so a first-time viewer cannot say "events every week" within five seconds. Result: **partly clear**.

**Is the weekly calendar easy to find and read on mobile?** No. The week board is a seven-row vertical list placed after the intro line, and each row says only "Coffee and brunch" or one event. The calendar has no visual weight, and no poster sits beside it.

**Does any section feel like a generic template?** Yes:
- The hero is a left text column beside a framed photo, with two pill buttons. This is the standard café template layout.
- The menu hero (eyebrow, large title, grey subtitle) repeats across every inner page.
- The events and about pages use three identical rounded cards with a title and a line of text.

**Does motion, 3D or layout hide content, or make it hard to read?** Not much at this point. Chapter pinning is gone, and the 3D scene is out. Two issues remain:
- The intro-line rise hides words until they scroll into place.
- Gallery and reel tiles are lazy-loaded, so full-page captures show blank tiles. Scrolling confirmed they load, so this is a capture artefact, not a bug.

**Text too small, too low-contrast or too long for a line?**
- Menu descriptions and placeholder hints are small, grey and sit under mid-grey labels.
- The footer's hours copy wraps to three short lines on phones.
- The menu's intro line reads "Prices are [PLACEHOLDER] until the café confirms them." That reads as unfinished copy in production.

**Unclear buttons or links?**
- "Reserve a Table" was replaced by "Contact", so there is no single booking action.
- "This week's events" and "See the menu" are clear.
- The map card's "Show map" is clear.

**Other visible problems:**
- Event cards show an empty "[PLACEHOLDER: poster]" box, which makes the events page look unfinished.
- Many descriptions and prices read "[PLACEHOLDER]" or "₹ TBC" in the production view.
- The palette (espresso, cream and clay) does not carry the posters' energy. The posters are black, yellow, hot pink and teal.

## 2. Keep

Routes, content files (`site`, `menu`, `recurring`, `events`, `chapters`, `gallery`, `reels`), week-board logic, open-now logic and its boundaries, forms and validation, mocked submission, SEO and JSON-LD, sitemap and robots, feature flags, the permissions check and privacy notice, unit tests (23), end-to-end tests (18), and the contrast gate.

## 3. Change

- **Visual system:** tokens and fonts move to the kuti palette (black, cream, paper, yellow, pink, teal) with Archivo and Work Sans.
- **Header and footer:** a conventional top bar with a Contact or Reserve button. A teal footer with address, hours, phone, WhatsApp, Instagram and a newsletter line.
- **Home:** a full-width photo hero with the headline in a dark band; a full-width week board with posters; a coffee and food two-column block; three stacked chapter bands; a full-width weekly calendar band; the reels strip; a visit band.
- **Events:** recurring events as poster bands (poster beside the title, day, time and description). Remove the empty poster boxes and use the poster images from the archive where they carry no people.
- **Menu:** a banner per tab, and items as a leader-dotted list instead of rows with pills.
- **Copy:** replace the production-visible placeholder text with neutral wording, and keep `[PLACEHOLDER]` only where a client detail is missing.
- **Motion:** remove the pinned chapter scroll; keep scroll reveals, the week board fade and the dialog motion.

## 4. Five-second test, redesigned home

To be run after the redesign and recorded here.

## 5. Performance baseline

See the table above. The redesign must not regress LCP, CLS or TBT.
