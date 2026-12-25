# still.

**Clarity through restraint.** The mobile design system for Testpress white-label learning apps.

Each institution provides a brand colour, and the accent colours are derived from it. Layout, type, spacing and components are the same in every app.

Hierarchy comes from typography and spacing. The governing principle is **spacing first, surfaces second, borders last**.

## What's here

```
design-system/          ← the system itself (source of truth)
  README.md             brand book — principles, colour, type, spacing, motion, AI, offline, every rule and its reason
  DESIGN.md             the system in Google's DESIGN.md format, for AI design and coding tools
  tokens.json           all design tokens (light + dark)
  tokens.css            generated CSS custom properties
  components/
    src/*.jsx           React source for every component
    bundle.js / .css    built components (window.Still)
    index.d.ts          prop types
    <Name>/preview.html live preview of each component, template and foundation page
    <Name>/README.md    guideline for each component
  assets/Icons/         curated Phosphor icons (SVG)
  assets/Covers/        default covers by content type (SVG), written by tools/covers.mjs
  fonts/                Satoshi goes here — download it, see fonts/README.md
  exports/              native tokens: Flutter, Jetpack Compose, SwiftUI + brand-colour CLI
  design-system.json    index for the design-system viewer
tools/                  build scripts and preview sources
CLAUDE.md               working notes for Claude (and humans) building with or on still.
```

## Start here

- **Designers / PMs:** read `design-system/README.md`, then browse `design-system/components/Template*/` for whole screens.
- **Developers:** open `design-system/components/GettingStarted/preview.html` (or read `design-system/exports/README.md`).
- **Accessibility:** `design-system/components/Accessibility/`.
- **AI design and coding tools** (Stitch, Claude, Cursor and others): give them `design-system/DESIGN.md`.

## Build

First put the Satoshi files in `design-system/fonts/` (see the README there).

```sh
cd tools
pnpm install
pnpm build        # tokens.css + native exports, bundle.js, every preview.html
pnpm shot TemplateHome AnswerOptions          # screenshots (needs Playwright) → screenshots/
THEME=dark pnpm shot TemplateHome             # dark theme
```

Python 3.9+ and Node 18+.

## See it online

Every preview, guideline and the brand book are published to GitHub Pages at **https://testpress.github.io/still/** on each push to `main` (`.github/workflows/pages.yml`).

Use the controls at the top of any page to choose an institute colour and a light or dark theme.

To build the same site locally:

```sh
pip install markdown
python3 tools/site.py   # → site/ ; open site/index.html
```

The site loads Satoshi from Fontshare's CSS API, so no font files are published.

## Theme an institute

```sh
node design-system/exports/brand/derive.mjs "#1d6b5f" > brand.json
```

## Credits and licences

- Icons: [Phosphor Icons](https://phosphoricons.com) (MIT).
- Typeface: Satoshi by Indian Type Foundry, via [Fontshare](https://www.fontshare.com), under the ITF Free Font License.
- The font files aren't in this repo. Download them into `design-system/fonts/` (see the README there), and ship the licence with apps.
- Indian scripts: Noto Sans (OFL).
