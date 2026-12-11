**Assessment template:** taking a test, from the instructions to the result. It shows four phone screens and the tablet test screen.

### 1 · Instructions

- TopBar "Instructions". Kind and subject in `body-s`, the test name in `title-l`.
- **Four facts** in a two-column grid: Questions, Time, Marks, Wrong answer.
  Labels in `body-s`/`ink-tertiary`, values in `label-l` with tabular figures. Negative marking always appears here.
- "Before you start": four short bullets at most, covering marking, moving between questions, auto-submit, and not leaving the app.
- A `Checkbox` "I've read the instructions". **Start test** in the `ActionBar` stays disabled until it is ticked.

### 2 · Question

- A test bar replaces the TopBar: **× Exit** (asks before leaving), the test name, the **`TestTimer`**, and **All questions** (`squares-four`).
- All questions opens the `QuestionPalette` in a sheet, with **Submit test** fixed at the bottom.
- `QuestionHeader` with Mark for review, the question in `body-l`, `AnswerOptions` (or `NumericAnswer`) and Clear response.
- `ActionBar`: **Previous** (secondary) · **Save and next** (tactile; the one action per question). On the last question, it changes to **Review and submit**.
- No bottom navigation or other exits; the test fills the screen.

### 3 · Submit

- A `Dialog`: "Submit test?", with the counts (answered, not answered, marked for review) in tabular figures, the time left, and the consequence in one sentence.
- Actions: **Keep going** (text, focused first) · **Submit**.

### 4 · Result

- The submission date, then a **`ProgressRing` with the percentage** beside "56 / 80" and the rank. The score is not coloured green or red.
- Accuracy, Attempted, Time and Percentile in the same fact grid.
- Correct / Wrong / Not answered as `ListRow`s with counts. Each opens those questions.
- **View solutions** in the `ActionBar`. Solutions use `AnswerOptions` in review mode.

### Tablet

- The test bar runs across the top. The question is in the **reading column** (`reading-width`, centred).
- The **palette is a 360px side pane**, always visible, with its legend.
- A bottom bar: Previous on the left; **Submit test** (text) and **Save and next** on the right.

### Rules

- Use the exam's own palette scheme (`nta`, `bluebook`, `review`) by default. `still` is the student's choice.
- The timer never blinks. If the test was submitted automatically, the result screen says so.
- Leaving during a test asks for confirmation first and keeps the answers. Resume returns to the same question.
