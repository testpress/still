# Working on still.

still. is a mobile design system for Testpress white-label LMS apps (Indian students: JEE, NEET, CUET, IBPS…). Owner: Bharath.
Read `design-system/README.md` (the brand book) before designing or building anything. It is the source of every rule below.

## The feel
- **Quiet design.** Spacing first, surfaces second, borders last. Typography carries hierarchy, not colour or weight.
- **No "AI look", no Google Pay look-alike.** No gradients, glows, sparkles, purple-for-AI, shimmer on text, emoji or illustration filler.
- **One tactile primary button per screen.** Everything else is tonal, secondary or text.
- **Fill means "on"** (selected nav, toggled icon) — except video play/pause. One meaning per icon.
- **Colour is never alone**: always with an icon, shape or words.
- Exam screens follow the real exam's conventions (NTA, IBPS, Bluebook, GRE/GMAT). Don't be clever there.

## Hard rules for code
- Only tokens: `var(--space-5)`, `var(--surface-secondary)`, `var(--radius-lg)`… A raw hex or px in a component is a bug.
- Type classes are exactly: `display headline title-l title-m title-s item body-l body body-s label-l label caption label-s`. There is **no** `body-m`.
- Per institute only the accent family changes (`Still.theme.apply(brand)` / `exports/brand/derive.mjs`). Surfaces, ink, status colours never change.
- Check every change in **light and dark**.
- Pressed fills bleed 8px with radius = inner radius + 8. Rows use the stretched `.st-row__hit` button — never nest buttons.
- Offline first: downloaded things keep working; others say "Needs internet". Never lose student work.
- AI: marked with `AiMark` (text "AI", no sparkle), shows sources, "Ask a teacher" handoff, never during a live test.

## Layout of the repo
- Component source: `design-system/components/src/*.jsx` (React 18, exported on `window.Still` in `src/index.jsx`). Styles: `design-system/components/bundle.css` (hand-written, not generated).
- Previews: `tools/previews/<Name>.jsx` (+ optional `<Name>.css`) → `tools/gen.py` writes `design-system/components/<Name>/preview.html`. The `spec` dict at the top of `gen.py` sets each card's group, height, width and subtitle. Templates share `previews/_tpl.css` (copy it to `Template<Name>.css`).
- Guidelines: `design-system/components/<Name>/README.md`.
- Tokens: edit `design-system/tokens.json`, then `npm run tokens` (writes `tokens.css` and `exports/*`).
- Icons: add Phosphor **Regular** SVGs (single path) to `src/icons-data.js` and `assets/Icons/`, append to `design-system.json → assetGroups.Icons.order`, and list in `tools/previews/Icon.jsx`.

## Adding a component (checklist)
1. Write it in the right `src/*.jsx`; add to the import and `window.Still = {…}` in `src/index.jsx`. Sub-parts go on the parent (`InfoTip.Line`) — every capitalised name on `window.Still` needs its own preview folder.
2. Styles in `bundle.css`, tokens only.
3. Preview `tools/previews/<Name>.jsx` showing every state; add to `spec` in `gen.py`.
4. Guideline `README.md`: what to provide, states, rules — plain words.
5. Types in `index.d.ts`; list it under Components in the brand book.
6. `cd tools && npm run build`, then screenshot light and dark and look at them.
7. Update `design-system.json → lastChange`.

## Working with Bharath
- He wants honest UX opinions, pros and cons — don't just agree.
- Explain where to see each change; show before/after images for subtle changes.
- Scannable answers: short paragraphs, headings, bullets.

## Publishing
The system also lives as a claude.ai Design System artifact ("still."). To republish, upload the `design-system/` folder contents as the artifact's `project/` files.
