**PatternSurface** — a surface with a quiet repeating pattern, coloured only by the institute's accent.

**Provide** `pattern` (one of 31 — `PatternSurface.names`; `.scenes`, `.ideas` and `.geometric` list each kind; `PatternSurface.info(name)` gives its label and meaning), `tone`, children. Optional `fade`, `scale` (0.75–2), `as`.

### How it works
Each pattern is a small black SVG tile used as a **mask**; the colour comes from tokens. Change the institute's accent and every pattern follows, in light and dark. There are no pattern colours to choose.

### Tones
- **soft** — `surface-accent` ground, pattern in `accent` at 16% (13% dark). Section bands, the drawer header, empty-state headers. The default.
- **plain** — white ground, pattern at 9%. Large areas where even a tint is too much.
- **bold** — `accent` ground, pattern in `on-accent` at 16%. Promo strips, course cover placeholders, certificates.

### Fades
`fade` names the side that stays **clean**: `left` · `right` · `top` · `bottom` · `center`. Put text on that side. Use a fade whenever text sits on a pattern for more than one line.

### Scenes — scattered line drawings of study things
- **study** — backpack, alarm clock, open and closed books, pencil, scissors, magnifier, ruler, notebook, eraser, paperclip, glasses, calculator, paper plane, bulb
- **science** — atom, flask and test tube with bubbles, magnifier, globe, DNA, molecule, magnet, beaker, planet, leaf, bulb
- **maths** — calculator, compass, set square, ruler, protractor, 1 2 3, π, Σ, √, %, ∞, pencil
- **campus** — graduation cap, globe on a stand, books, certificate, backpack, trophy, medal, alarm clock, paper plane, palette, A B, apple
- **exam** — stopwatch, tick, pencil, question mark, OMR bubbles (one shaded), flag, clipboard, eraser, alarm clock, calculator
- **doodles** — a denser mix of all of them

Dense, like a hand-drawn texture: drawings of study things placed close together, small rings, dots, crosses and squiggles between them, each drawing turned slightly. All original, round strokes at a constant 1.7px whatever the drawing's size. 400px tiles; one colour only (the accent), never multicolour. Scenes get a little more ink than geometric patterns so both read at the same weight. On short strips (under ~100px tall) use `scale={0.7}` so a few whole drawings show.

Match the scene to the place: **exam** on test-series promos, **science** or **maths** on subject pages, **study** or **campus** on profile and drawer headers.

### Ideas — patterns that carry a meaning
- **ripple** — rings spreading from several points like rain on still water, fading as they widen. *Focus, expanding knowledge and mastery.* Results, progress, "you've mastered this chapter".
- **blocks** — a faint isometric grid where a few clusters of cubes are built up. *Individual concepts coming together.* Course overviews, chapter intros, syllabus.
- **pixels** — a halftone of small squares that grow from nothing into dense islands. *Small achievements adding up.* Streak-free progress, weekly summary, certificates.
- **network** — a dense constellation: nodes sized by how connected they are, the busiest ringed. *Connections between ideas.* Doubts, community, "related lessons", AI study plan headers.

Use the meaning to pick the place; don't explain it to students.

### Geometric
dots · grid · graph · ruled · diagonal · crosshatch · plus · math · rings · waves · zigzag · chevron · triangles · hexagons · diamonds · bricks · checks · bubbles · confetti · contours · orbits

### Where
- **Yes:** navigation-drawer and profile headers, section bands on Home, promo strips, course cover placeholders, certificate backgrounds, the sign-in screen's top area.
- **No:** behind questions, answers, solutions, tests, forms, chat, video, or any list. Learning content sits on plain `surface`.
- **One pattern per screen.** Pick one per institute app and reuse it — that's what makes it feel like their brand.
- Never with illustrations, stickers or emoji on top. The pattern *is* the decoration.
- Ideas patterns are generated (periodic, so they tile seamlessly): `tools/patterns/concepts.py`. New scenes: add drawings to `tools/patterns/icons48.py`, list them in `tools/patterns/scenes.py`, run it, and paste the output into `src/patterns.jsx`.

### Native apps
The tiles are in `assets/Patterns/*.svg` (black). Tile them as a repeating image tinted with the accent at the tone's opacity, over the tone's ground colour.
