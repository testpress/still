**LivePoll** — a quick question from the teacher during class.

**Provide** `question`, `options`, `onVote`; `voted` (index) once voted; `results` (counts); optional `correct` (index, when the teacher reveals), `secondsLeft`.

- **Open:** lettered options, the time left. One tap votes — no confirm.
- **Voted:** bars fill behind each option with percentages; yours is accent-tinted and says "Your answer".
- **Revealed:** the correct option gets a `success` ring and a ✓ key. Wrong votes aren't marked red — it's a class, not a test.
- Appears above the chat on `surface-raised` and leaves when the teacher closes it.
