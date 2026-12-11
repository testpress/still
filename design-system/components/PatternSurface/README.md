**PatternSurface** is a surface with a repeating pattern, coloured only by the institute's accent.

**Provide** `pattern`, `tone` and children. Optional: `fade`, `scale` (0.75–2), `as`.

`pattern` is one of 31 names: `PatternSurface.names`. `.scenes`, `.ideas` and `.geometric` list each kind, and `PatternSurface.info(name)` returns its label and meaning.

### How it works

- Each pattern is a small black SVG tile used as a **mask**; the colour comes from tokens.
- When the institute's accent changes, every pattern follows, in light and dark. There are no pattern colours to choose.

### Tones

- **soft:** `surface-accent` background, pattern in `accent` at 16% (13% in dark). For section bands, the drawer header and empty-state headers. The default.
- **plain:** white background, pattern at 9%. For large areas where a tint would be too strong.
- **bold:** `accent` background, pattern in `on-accent` at 16%. For promo strips, course cover placeholders and certificates.

### Fades

- `fade` names the side that stays **free of pattern**: `left` · `right` · `top` · `bottom` · `center`. Put text on that side.
- Use a fade whenever more than one line of text sits on a pattern.

### Scenes: scattered line drawings of study objects

- **study:** backpack, alarm clock, open and closed books, pencil, scissors, magnifier, ruler, notebook, eraser, paperclip, glasses, calculator, paper plane, bulb
- **science:** atom, flask and test tube with bubbles, magnifier, globe, DNA, molecule, magnet, beaker, planet, leaf, bulb
- **maths:** calculator, compass, set square, ruler, protractor, 1 2 3, π, Σ, √, %, ∞, pencil
- **campus:** graduation cap, globe on a stand, books, certificate, backpack, trophy, medal, alarm clock, paper plane, palette, A B, apple
- **exam:** stopwatch, tick, pencil, question mark, OMR bubbles (one shaded), flag, clipboard, eraser, alarm clock, calculator
- **doodles:** a denser mix of all of them

- The drawings are placed close together, with small rings, dots, crosses and squiggles between them, and each drawing is rotated slightly.
- All drawings are original, with round strokes at a constant 1.7px at any size. Tiles are 400px, in one colour only (the accent).
- Scenes have slightly higher opacity than geometric patterns, so both appear at the same visual weight.
- On short strips (under about 100px tall), use `scale={0.7}` so a few complete drawings are visible.

Match the scene to the screen: **exam** on test-series promos, **science** or **maths** on subject pages, **study** or **campus** on profile and drawer headers.

### Ideas: patterns with a meaning

- **ripple:** rings spreading from several points, fading as they widen. Meaning: focus, expanding knowledge and mastery. Use on results, progress, "you've mastered this chapter".
- **blocks:** a faint isometric grid with a few clusters of cubes built up. Meaning: individual concepts coming together. Use on course overviews, chapter introductions, syllabus.
- **pixels:** a halftone of small squares growing from nothing into dense areas. Meaning: small achievements adding up. Use on progress without streaks, weekly summaries, certificates.
- **network:** nodes sized by how many connections they have, with the most connected ringed. Meaning: connections between ideas.
- Use **network** on doubts, community, "related lessons" and AI study-plan headers.

Use the meaning to choose where a pattern goes; don't explain the meaning to students.

### Geometric

- Lines and grids: dots · grid · graph · ruled · diagonal · crosshatch · plus · math
- Shapes and repeats: rings · waves · zigzag · chevron · triangles · hexagons · diamonds · bricks · checks
- Scattered: bubbles · confetti · contours · orbits

### Where to use it

- **Use on:** navigation-drawer and profile headers, section bands on Home, promo strips, course cover placeholders, certificate backgrounds, and the top of the sign-in screen.
- **Don't use behind:** questions, answers, solutions, tests, forms, chat, video or any list. Learning content stays on plain `surface`.
- **One pattern per screen.** Choose one pattern for each institute's app and reuse it, so it becomes part of the institute's brand.
- Don't place illustrations, stickers or emoji on a pattern; the pattern is the only decoration.

### Generating patterns

- Ideas patterns are generated and periodic, so they tile without seams: `tools/patterns/concepts.py`.
- To add scenes: add drawings to `tools/patterns/icons48.py`, list them in `tools/patterns/scenes.py`, run it, and paste the output into `src/patterns.jsx`.

### Native apps

The tiles are in `assets/Patterns/*.svg` (black). Repeat them as a tiled image tinted with the accent at the tone's opacity, over the tone's background colour.
