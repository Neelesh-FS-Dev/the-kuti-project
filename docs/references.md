# References

Each reference: what was taken, what was deliberately left out, and what was
actually read. Nothing was copied: no code, layouts, copy or assets.

## Awwwards: Fosbury & Sons (pacing and type)

- **Read:** the Awwwards element page for this restaurant (`awwwards.com/inspiration/restaurant-fosbury-sons-amsterdam`). The page itself is a listing with a screenshot. The live site was not read, so there is no evidence about its pacing.
- **Taken:** the principle of showing food at scale and using large, restrained type. The home hero and the chapter images follow it.
- **Left out:** experimental navigation and full-page transitions that hide content. The Gourou Indian Food page was not read.

## Webflow: Le Bistrot (section order and footer)

- **Read:** the Le Bistrot template page (`webflow.com/templates/html/lebistrot-restaurant-website-template`). It lists pages (Home, Menus, Booking, Contact) and features, and says the template is a single-use licence.
- **Taken:** the section rhythm of home, then menu, then visit and contact, and the idea of a menu as a clean list with a text-to-image proportion.
- **Left out:** any layout, copy, imagery or template code. The licence is single-use, so the template was not used. The Eclipse template was not read.

## 21st.dev: restaurant menu block

- **Attempted:** `21st.dev/@7ovr/components/menu-1.md`. The page returned 404, so it could not be read.
- **Result:** not used. The menu tabs and list rows are built directly on Radix Tabs, with the spacing and markup defined in `src/pages/Menu.tsx`.

## 21st.dev: image-group hero

- **Read:** the component's page at `21st.dev/@tommyjepsen/components/hero-with-group-of-images-text-and-two-buttons.md`. It lists the author, the MIT licence, the `lucide-react` dependency, and an install command that needs a 21st API key. The component source was not read, because it sits behind that key.
- **Taken:** the idea of a text column with two buttons and one image column. The hero follows it.
- **Left out:** the component source, default colours and fonts, and copy. The hero is built from the kuti tokens with a café photo. Nothing was installed.

## Re-styling rule

Every component was written for kuti, using the tokens in `src/index.css`. Radix Dialog and Tabs are used as headless primitives. They are styled to the kuti tokens, and no default shadcn colours or shadows remain.
