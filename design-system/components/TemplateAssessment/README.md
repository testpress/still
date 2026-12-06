**Assessment** — taking a test, from instructions to result. Four phone screens and the tablet test screen.

### 1 · Instructions
- TopBar "Instructions". Kind and subject in `body-s`, test name in `title-l`.
- **Four facts** in a two-column grid — Questions, Time, Marks, Wrong answer — label in `body-s`/`ink-tertiary`, value in `label-l`, tabular. Negative marking always appears here.
- "Before you start" — four plain bullets at most: marking, moving between questions, auto-submit, don't leave the app.
- A `Checkbox` "I've read the instructions"; **Start test** in the `ActionBar` stays disabled until it's ticked.

### 2 · Question
- A test bar instead of a TopBar: **× Exit** (asks before leaving), the test name, the **`TestTimer`**, and **All questions** (`squares-four`) which opens the `QuestionPalette` in a sheet with **Submit test** pinned.
- `QuestionHeader` with Mark for review, the stem in `body-l`, `AnswerOptions` (or `NumericAnswer`), Clear response.
- `ActionBar`: **Previous** (secondary) · **Save and next** (tactile — the one action per question). On the last question it becomes **Review and submit**.
- No bottom nav, no other way out — the test is the whole screen.

### 3 · Submit
- A `Dialog`: "Submit test?" with the counts (answered, not answered, marked for review) as tabular figures, the time left, and the consequence in one sentence. **Keep going** (text, focused first) · **Submit**.

### 4 · Result
- Submitted date, then a **`ProgressRing` with the percentage** beside "56 / 80" and the rank. No green or red on the score.
- Accuracy, Attempted, Time, Percentile in the same fact grid.
- Correct / Wrong / Not answered as `ListRow`s with counts (each opens those questions).
- **View solutions** in the `ActionBar` — solutions use `AnswerOptions` in review mode.

### Tablet
- The test bar runs across the top; the question sits in the **reading column** (`reading-width`, centred); the **palette is a 360px side pane**, always visible, with its legend.
- A bottom bar: Previous on the left; **Submit test** (text) and **Save and next** on the right.

### Rules
- Follow the exam's own palette scheme (`nta`, `bluebook`, `review`) by default; `still` is the student's choice.
- The timer never blinks; auto-submit says so on the result screen.
- Leaving mid-test asks first and keeps answers; Resume returns to the same question.
