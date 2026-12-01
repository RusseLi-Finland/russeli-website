# RusseLi Website — December 2026 build

Static multi-page website prepared for Cloudflare Pages.

## Pages
- `/` — Etusivu
- `/pages/meista.html` — Meistä
- `/pages/sport.html` — RusseLi Sport
- `/pages/active-together.html` — Active Together
- `/pages/hankkeet.html` — Hankkeet
- `/pages/yhteistyo.html` — Yhteistyö
- `/pages/yhteystiedot.html` — Yhteystiedot
- `/pages/tuki.html` — Tue toimintaamme

## Deploy
Upload the contents of this folder to the connected GitHub repository's root (not the enclosing folder). Cloudflare Pages can deploy the static files directly; no build command is required and the output directory is `/` (repository root).

## Important pre-launch checks
1. Create and test the official mailbox `info@russeli.fi` before publishing it as an active contact method. The contact page currently labels it as pending activation.
2. Confirm the association's official postal address before publishing a street address. The site currently shows the operating area only.
3. Confirm the public phone number and whether it should remain visible.
4. Review all Finnish and English copy and the status labels of projects before launch.
5. Set the canonical custom domain `russeli.fi` in Cloudflare Pages after testing the deployment preview.
6. Add a real contact form provider only if desired; the current site uses a phone link and an email link, not a server-side form.

## Design rules
- Navy, warm cream and orange palette.
- Main RusseLi logo in the shared header on every page.
- Compact RL logo in the footer.
- Do not redraw or regenerate the supplied brand logos.
- Do not present potential cooperation as a signed partnership.
- Project status labels distinguish active, in preparation and future possibilities.

## Technical notes
- Responsive layout, mobile navigation, FI/EN toggle using local storage.
- No framework, no build step, no external JavaScript dependencies.
- Google Fonts are loaded remotely; system fallbacks are included.
