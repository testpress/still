**PatternSurface** — a surface with a quiet repeating pattern, coloured only by the institute's accent.

**Provide** `pattern` (one of 27 — `PatternSurface.names`; `.scenes` and `.geometric` list each kind), `tone`, children. Optional `fade`, `scale` (0.75–2), `as`.

### How it works
Each pattern is a small black SVG tile used as a **mask**; the colour comes from tokens. Change the institute's accent and every pattern follows, in light and dark. There are no pattern colours to choose.

### Tones
- **soft** — `surface-accent` ground, pattern in `accent` at 16% (13% dark). Section bands, the drawer header, empty-state headers. The default.
- **plain** — white ground, pattern at 9%. Large areas where even a tint is too much.
- **bold** — `accent` ground, pattern in `on-accent` at 16%. Promo strips, course cover placeholders, certificates.

### Fades
`fade` names the side that stays **clean**: `left` · `right` · `top` · `bottom` · `center`. Put text on that side. Use a fade whenever text sits on a pattern for more than one line.

### Scenes — scattered line drawings of study things
- **study** — books, pencil, ruler, notebook, bulb, paperclip, calculator, apple, clock, backpack
- **science** — atom, flask, DNA, magnet, test tube, molecule, leaf, planet, beaker
- **maths** — π, Σ, √, ∞, protractor, compass, set square, %, ÷, x²
- **campus** — graduation cap, globe, books, certificate, backpack, trophy, medal
- **exam** — stopwatch, tick, pencil, question mark, answer bubbles, flag, clipboard
- **doodles** — a denser mix of all of them

All drawn for still. on a 32px grid with round strokes, in the same line style as the icons. 240px tiles. Scenes get a little more ink than geometric patterns so both read at the same weight. On short strips (under ~100px tall) use `scale={0.7}` so a few whole drawings show.

Match the scene to the place: **exam** on test-series promos, **science** or **maths** on subject pages, **study** or **campus** on profile and drawer headers.

### Geometric
dots · grid · graph · ruled · diagonal · crosshatch · plus · math · rings · waves · zigzag · chevron · triangles · hexagons · diamonds · bricks · checks · bubbles · confetti · contours · orbits

### Where
- **Yes:** navigation-drawer and profile headers, section bands on Home, promo strips, course cover placeholders, certificate backgrounds, the sign-in screen's top area.
- **No:** behind questions, answers, solutions, tests, forms, chat, video, or any list. Learning content sits on plain `surface`.
- **One pattern per screen.** Pick one per institute app and reuse it — that's what makes it feel like their brand.
- Never with illustrations, stickers or emoji on top. The pattern *is* the decoration.
- New scenes: add drawings to `tools/patterns/icons.py`, list them in `tools/patterns/scenes.py`, run it, and paste the output into `src/patterns.jsx`.

### Native apps
The tiles are in `assets/Patterns/*.svg` (black). Tile them as a repeating image tinted with the accent at the tone's opacity, over the tone's ground colour.
