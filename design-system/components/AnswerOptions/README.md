**AnswerOptions** shows the answer choices of a question. Every test question uses it.

**Provide** `options` (`{value, content, image?, lang?}`), `value` and `onChange`. Use `multiple` for "one or more correct", `review: { correct }` after submission, and `onClear` for Clear response.

### Answering

- Each option is a **filled block** on `surface-secondary`, `radius-md`, 8px apart, with no outlines. Minimum height 56px, 16px padding.
- Long text wraps, and the letter stays on the first line.
- The letter is in a 28px key: a **circle for single-answer questions and a rounded square for multiple-answer questions**.
- These are the same shapes as Radio and Checkbox, so the question type is visible before reading the instructions.
- **Chosen:** the block changes to `surface-accent-strong` and the key fills with `accent`. In multiple-answer questions, tapping a chosen option again deselects it.
- Multiple-answer questions show "Select all that apply" above the options.
- Content is `body-l`. Maths renders with KaTeX at `math-scale`. Images go under the text, up to 160px tall, never stretched.
- **Clear response** (a text link) appears under the options once an option is chosen.
- Keyboard: real radio and checkbox inputs are used underneath. Arrow keys move between single-answer options, and Space chooses.
- Screen readers announce "Option B, 25 m".

### Review (after submission)

Results use colour, an icon and words together. Options get a ring only; there are **no tinted fills**.

- **Student's answer, correct:** 1.5px `success` ring on `surface`, filled ✓ key, "Your answer · Correct".
- **Student's answer, wrong:** 1.5px `danger` ring, filled × key, "Your answer".
- **Correct answer the student didn't choose:** `success` ring, filled ✓ key, "Correct answer".
- The note is **at the end of the same line**, in Regular weight, so review options stay the same height as when answering.
- All other options stay neutral, with text in `ink-secondary`.
- Nothing is tappable in review.
