# RusseLi Stage 12 — Active Together page refresh

## What changed
- Rebuilt `src/pages/pages/active-together.astro` to follow the approved Active Together visual reference.
- Added a wide generations photo to the hero.
- Added the RusseLi coffee mug and youth-community photos to the two feature cards.
- Added the four activity-example images: bowling, shared outings, idea workshop, and community events.
- Added responsive page-specific styles in `src/styles/site.css`.
- Kept the shared header, footer, navigation, global layout, and all other pages unchanged.

## Image mapping
- `active-hero-generations.webp` — approved generations group image.
- `active-mug-coffee.webp` — latest RusseLi mug image.
- `active-youth-community.webp` — youth group image.
- `active-example-bowling.webp` — bowling lane.
- `active-example-outing.webp` — forest walk / shared outing.
- `active-example-ideas.webp` — planning notes / ideas.
- `active-example-events.webp` — multi-generation community gathering.

## Validation
- Checked that all seven referenced image assets exist in `public/assets/images/`.
- Checked the page source and stylesheet references.
- Astro build was not run: dependencies are not installed in this environment and an offline npm install could not find Astro in the local cache.
- Run `npm install` and `npm run build` locally before deployment, then inspect the page at desktop and mobile widths.

## Important
This is a working project update, not a production deployment. The live website and GitHub repository have not been changed.
