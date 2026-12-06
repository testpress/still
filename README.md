# still.

**Clarity through restraint.** The mobile design system for Testpress white-label learning apps.

Calm, typography-led, spacing first. One brand colour per institute; everything else stays the same, so every app feels quiet and familiar.

## What's here

```
design-system/          ← the system itself (source of truth)
  README.md             brand book — principles, colour, type, spacing, motion, AI, offline, every rule and why
  tokens.json           all design tokens (light + dark)
  tokens.css            generated CSS custom properties
  components/
    src/*.jsx           React source for every component
    bundle.js / .css    built components (window.Still)
    index.d.ts          prop types
    <Name>/preview.html live preview of each component, template and foundation page
    <Name>/README.md    guideline for each component
  assets/Icons/         curated Phosphor icons (SVG)
  fonts/                Satoshi (web)
  exports/              native tokens: Flutter, Jetpack Compose, SwiftUI + brand-colour CLI
  design-system.json    index for the design-system viewer
tools/                  build scripts and preview sources
CLAUDE.md               working notes for Claude (and humans) building with or on still.
```

## Start here

- **Designers / PMs:** read `design-system/README.md`, then browse `design-system/components/Template*/` for whole screens.
- **Developers:** open `design-system/components/GettingStarted/preview.html` (or read `design-system/exports/README.md`).
- **Accessibility:** `design-system/components/Accessibility/`.

## Build

```sh
cd tools
npm install
npm run build        # tokens.css + native exports, bundle.js, every preview.html
npm run shot -- TemplateHome AnswerOptions          # screenshots (needs Playwright) → screenshots/
THEME=dark npm run shot -- TemplateHome             # dark theme
```

Python 3.9+ and Node 18+.

## Theme an institute

```sh
node design-system/exports/brand/derive.mjs "#1d6b5f" > brand.json
```

## Credits and licences

- Icons: [Phosphor Icons](https://phosphoricons.com) (MIT).
- Typeface: Satoshi by Indian Type Foundry, via [Fontshare](https://www.fontshare.com) — ITF Free Font License. Keep this repository private or remove `design-system/fonts/` before making it public, and ship the licence with apps.
- Indian scripts: Noto Sans (OFL).
