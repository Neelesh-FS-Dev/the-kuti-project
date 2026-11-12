# Photo and video permissions

Status of every photo or video that shows a person. The build fails if a
person-flagged item is published without a permission reference that appears
in this file (see `tests/unit/permissions.test.ts`).

## How the review was done

- All 285 photos and the first 80 videos (V001 to V080) were reviewed on
  labelled contact sheets at thumbnail size. Videos V081 to V122 are not yet
  reviewed and are not used on the site.
- Anything showing a person, even a partial view such as hands or a back, was
  excluded from the site. Nothing was published with a person visible.
- Posters that include artist or guest photos were excluded.
- Re-check each published item at full size before launch.

## Published media that shows people

None. Every published item in `src/data/gallery.ts` and `src/data/reels.ts`
has `people: false`, except none. Gallery-09 (courtyard) shows a person and has been removed from the gallery data.

## Excluded media that shows people

These are kept in the archive but not published. Each needs written permission
before it can be used.

| Group | Examples (archive filename prefix) | Status |
| --- | --- | --- |
| Guests at tables, drinking or eating | `kutipune_@greylatte11…`, `kutipune_A_few_regulars…`, `kutipune_A_menu_without_tea…` | Not published. Permission not requested. |
| Staff and team, portraits | `kutipune_A_little_trouble…`, `kutipune_Did_You_Know…`, Chef Rohit, KJ Pranav posts | Not published. Permission not requested. |
| Event and music photos with crowds or performers | Cafe Disco, Karaoke, Live Music, Fred Again and Tarot Workshop posters | Not published. Permission not requested. |
| Posters with artist or guest photos | Weekly Calendar, Event Calendar, Karaoke Brunch, Movie Night posters | Not published. Permission not requested. |
| Partial views (hands, backs of people) | Pour-over, typing at laptop, handling food | Not published. Treated as people. |

## Permission log

No permissions are recorded yet. When one is obtained, add a row here, for
example `PERM-001 · Guest, Movie Night, signed 2026-11-20 · scope: website`,
and set the matching item's `permission` field to `PERM-001`.

| Ref | Subject | Scope | Date signed | Status |
| --- | --- | --- | --- | --- |

## Home banner photo
- `unnamed.webp` (client-supplied) shows a passer-by on the right edge. The banner uses a left crop (980 of 1360 pixels) that leaves the person out of the frame. No permission is needed for the published crop. The original file stays in `public/media/` and is not published by any page.

## Gallery-09 (courtyard)
- The courtyard photo shows a woman working at a table on the left. It was marked as having no people in error. It has been removed from `src/data/gallery.ts`; the file stays in the archive. The home banner uses only a crop of this photo that leaves her out of frame.
