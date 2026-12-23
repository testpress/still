**ExamCard** is a test in a list. It shows what the test is, when it is, and what the student can do now.

**Provide** `status` and `title`, usually with `kind`, `subject`, `questions`, `minutes` and `marks`. Add the fields for the status (below) and its handler.

### Anatomy

- A `surface-raised` card with `elevation-1`, `radius-lg`, 20px padding, because a test is one object.
- Top line: "Mock test · Physics" in `body-s`/`ink-secondary`, with a `StatusPill` at the end.
- Title in `title-s`, two lines at most.
- Facts: "30 questions · 90 min · 120 marks", tabular figures.
- Negative marking is shown on the instructions screen and in `QuestionHeader`, not on the list card.
- Footer: **when** on the left (with an icon), and **one action** on the right.

### States

| `status` | Pill | When | Action |
| --- | --- | --- | --- |
| `upcoming` | Upcoming (neutral) | Opens Mon 8 Dec, 6 PM | Remind me → Reminder set |
| `open` | Open (accent) | Closes in 2 days | **Start test** |
| `inprogress` | In progress (warning) | 32 min left, plus "18 of 30 answered" bar | **Resume** |
| `pending` | Submitted | Results on 10 Dec | — |
| `result` | — | — | View solutions; the score comes first |
| `missed` | Missed | Closed on 2 Dec | Practise anyway (if allowed) |

- **Start and Resume are tonal in a list.** Pass `featured` on the single most urgent test on a screen to make it the tactile primary, one per screen.
- **Results** start with the score in `title-l` ("86 / 120", the total in `ink-tertiary`), then Rank, Accuracy and Time as small label/value pairs.
- Scores are not coloured green or red, because a number alone isn't good or bad.
- Missed tests show their title in `ink-secondary`, with nothing in red. Missing a test isn't an error.
