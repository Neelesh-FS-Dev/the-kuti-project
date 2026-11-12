# Home banner: before and after

## Chosen direction
Section 4.1 (full-width photo band with a poster label), at **100vh** (`h-screen`). The photo is a latte-art shot (`gallery-19`), replacing the courtyard. The headline sits in the bottom third on a dark gradient.

## Measurements
| Measure | Before | After |
| --- | --- | --- |
| Lighthouse mobile performance (home) | 83 | 88 |
| LCP | 4.6 s | 3.9 s |
| CLS | 0 | 0 |
| TBT | 60 ms | 50 ms |
| Banner image, largest mobile size (AVIF 780w) | 124 KB (1280w) | 24.5 KB |
| Banner image, 1440w AVIF | — | 57.7 KB |

LCP is still above the 2.5 s target. The remaining delay is mostly render time on the main thread, not the image.

## Layout checks (banner height and clearance under the header)
| Viewport | Banner height | Label clears header | Buttons inside viewport |
| --- | --- | --- | --- |
| 360×740 | 740 | yes | yes |
| 390×844 | 844 | yes | yes |
| 667×375 | 375 | yes (104 px) | yes |
| 844×390 | 390 | yes (119 px) | yes |
| 1280×720 | 720 | yes | yes |
| 1440×900 | 900 | yes | yes |

On landscape phones at 500px high or less, the address line is hidden and the headline is smaller, so the content fits.

## Contrast
Measured with `scripts/check-contrast.mjs` (build gate): cream on black, cream/80 and cream/90 on black, yellow label text on yellow, and the overlay. All pairs pass 4.5:1. The overlay is a gradient from 75% black at the bottom to transparent at 60% height.

## Three.js
Not in the banner. It was removed earlier because it measured 133.8 kB gzipped against the 120 kB budget.

## Five-second test
Not run with a first-time viewer. Desk assessment from the banner: the label, the headline "crafted coffee, thoughtful food.", the weekly line and the status line give café, coffee and food, and a weekly event. Needs a real viewer to confirm.

## Not done
- WebP. No WebP encoder is available here (sips and ffmpeg both fail), so the banner uses AVIF with a JPEG fallback.
- The JPEG fallback at 1440 is 387 KB. It is only used by browsers without AVIF.
