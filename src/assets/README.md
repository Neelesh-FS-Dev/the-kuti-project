# Image Assets

Drop real café photography here, then import it where gradient placeholders
currently sit. Suggested files:

```text
src/assets/
├─ hero.jpg                # Full-bleed hero visual (portrait 4:5 works well)
├─ about-story.jpg         # About page story image
├─ about-interior.jpg      # About preview / interior shot
└─ menu/
   ├─ matcha-latte.jpg
   ├─ truffle-parm-fries.jpg
   ├─ gyoza.jpg
   ├─ margarita-pizza.jpg
   └─ tiramisu.jpg
```

Example usage:

```tsx
import hero from '../../assets/hero.jpg'

<img src={hero} alt="Crafted coffee at The Kuti Project" className="..." />
```

Optimise images (WebP/AVIF, ~1600px max) before committing to keep the
Lighthouse performance score above 90.
