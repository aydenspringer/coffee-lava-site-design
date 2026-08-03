# Coffee Lava — demo site

A new marketing site for Coffee Lava: single-farm volcanic-ash coffee from Berlín,
El Salvador, traded on Bitcoin rails.

## Stack

- **SvelteKit 2 / Svelte 5** (runes), prerendered to static HTML via `adapter-static`
- **Tailwind CSS v4** — brand tokens live in `src/app.css` under `@theme`
- **GSAP + ScrollTrigger** — hero timeline, parallax, scroll reveals

## Commands

```bash
npm install
npm run dev       # dev server
npm run check     # svelte-check
npm run build     # static build → ./build
npm run preview   # serve the build
```

## Structure

```
src/
  app.css                  design system: colours, type scale, buttons, patterns
  lib/
    content.ts             all site copy in one place
    motion.ts              GSAP setup, scroll reveals, parallax, word splitting
    components/            Hero, Lineup, Nav, Footer, ClosedLoop, Faq, Bean, …
  routes/
    +page.svelte           Home
    about/                 About
    products/              Products
    values/                Values
static/img/                product cutouts + origin photography
static/brand/              wordmark and tagline SVGs
```

## Brand kit

Taken from `references/coffee-lava-brand-volcanic.png`.

| Token | Hex | Use |
| --- | --- | --- |
| Volcanic Black | `#0E0E0E` | Base surface |
| Lava Orange | `#FF5A1F` | Primary accent, CTAs |
| Ash Gray | `#7A736B` | Secondary text |
| Earth Brown | `#4A3526` | Body text on ivory |
| Sage Green | `#6B7D5A` | Success / confirmation |
| Ivory Cream | `#F2EFE6` | Light surface, display text |

**Type.** The board specifies Monument Extended (display), Inter (secondary) and
Neue Montreal (accent). Inter is used directly. Monument Extended and Neue
Montreal are commercial, so Archivo Variable stands in for both via its width
axis — `.font-wider` / `.font-wide` at wdth 118–125 for display, `.font-condensed`
at wdth 78 for the accent voice. Swapping in the licensed faces means changing
`--font-display` in `src/app.css` and dropping the `font-variation-settings`
overrides.

## Photography

Origin imagery is the real Berlín material from the parent directory, re-encoded
for web. Several sources carried EXIF orientation flags — the pipeline applies
`ImageOps.exif_transpose` before resizing, so re-derive assets that way if you
regenerate them.

The portrait crops (`lineup-tall.jpg`, `berlin-street.jpg`) come from the
full-resolution `.HEIC` originals rather than the smaller `.jpeg` exports beside
them; convert with `sips -s format jpeg` first. Coffee beans in the hero and on
the product cards are drawn (`Bean.svelte`), not photographed — there is no
roasted-bean cutout in the source library.
