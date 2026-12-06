The answer choices of a question — the heart of every test.

**Provide** `options` (`{value, content, image?, lang?}`), `value`, `onChange`; `multiple` for "one or more correct"; `review: { correct }` after submitting; `onClear` for Clear response.

### Answering
- Each option is a **filled block** on `surface-secondary`, `radius-md`, 8px apart — no outlines. 56px minimum, 16px padding; long text wraps and the letter stays on the first line.
- The letter sits in a 28px key: a **circle for single answer, a rounded square for multiple** — the same shapes as Radio and Checkbox, so the difference is visible before reading the instructions.
- **Chosen:** the block turns `surface-accent-strong` and the key fills with `accent`. Tap again on a multiple-answer option to unchoose.
- Multiple answers add "Select all that apply" above the options.
- Content is `body-l`. Maths renders with KaTeX at `math-scale`; images sit under the text, up to 160px tall, never stretched.
- **Clear response** (a text link) appears under the options once something is chosen.
- Keyboard: real radio and checkbox inputs underneath — arrow keys move between single-answer options, Space chooses. Screen readers hear "Option B, 25 m".

### Review (after submitting)
Colour, an icon and words — always all three, but quiet: **no tinted slabs**.
- **Your answer, correct:** 1.5px `success` ring on `surface`, filled ✓ key, "Your answer · Correct".
- **Your answer, wrong:** 1.5px `danger` ring, filled × key, "Your answer".
- **The right answer you didn't pick:** `success` ring, filled ✓ key, "Correct answer".
- The note sits **on the same line, at the end**, in Regular weight — review options stay as tall as answering ones.
- Everything else stays neutral with text in `ink-secondary`.
- Nothing is tappable in review.
