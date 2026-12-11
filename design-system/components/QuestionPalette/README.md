**QuestionPalette** is the grid of question numbers in a test. Tapping a number goes to that question.

It uses the visual language of NTA (JEE, NEET, CUET) and IBPS / SBI exam screens, so students who have practised on the official mocks can read it immediately.

**Provide** `states` (one per question, in order), `current`, `onJump`, and `scheme` for the exam family. Use `legend={false}` when space is limited.

### Choose the scheme for the students' exam

| `scheme` | Exams | Language |
| --- | --- | --- |
| `still` | Any; offered to students as a choice in settings | still.'s own: circles, a flag badge and a proportion bar (below) |
| `nta` (default) | NTA (JEE Main, NEET, CUET), JEE Advanced, IBPS, SBI, GATE, CAT: the TCS iON family | Five shapes and colours (below) |
| `bluebook` | SAT, PSAT (College Board's Bluebook app) | Dashed box = unanswered, filled = answered, red bookmark = for review, pin above = current |
| `review` | GRE, GMAT Focus | A list: question number, status in words (Answered / Not answered / Not seen), bookmark when marked |

- Each scheme uses still.'s colours (tinted fills, not solid blocks), but **the meanings and marks follow the real exam**, so practice transfers to the exam.
- Use one scheme per test; never mix them.
- **The legend is always shown in the sheet**, above the grid, because students check it, especially under time pressure.

### `nta` in detail

| State | Shape | Colour |
| --- | --- | --- |
| Not visited | Rounded square | `surface-secondary` fill, `border-default` outline, `ink-secondary` number |
| Not answered | Shield pointing down | `danger-subtle` fill, `danger` outline and number |
| Answered | House pointing up | `success-subtle` fill, `success` outline and number |
| Marked for review | Circle | `review-subtle` fill, `review` outline and number |
| Answered & marked for review | Circle **with a green tick badge** | as marked, plus a solid `success` tick |

- **Tinted, not solid.** Each cell has a tinted fill, a 1.5px outline, and the number in the state's colour. The only solid mark is the small green tick.
- This keeps the official shapes and colours without a grid of saturated blocks.
- **Both shape and colour show the state**, as on the official screens, so it works for colour-blind students.
- The shapes use still.'s colours and softened corners, but the meanings come from the exam. Don't add or reorder states.
- **Current question:** a 2px `accent` ring around the cell.
- **Legend:** all five states, always in the official order, each with its count, as students check it before submitting.
- Cells are 48 × 44, five per row on phones (more from 600px). Numbers in white (`surface`), tabular figures.
- It appears in a `BottomSheet` ("All questions"; Bluebook names it by section and module), with the legend at the top and **Submit test** fixed in the footer.
- Sections go in `Tabs` above the grid.
- Screen readers announce "Question 5, Marked for review".

### `still` in detail

An alternative for students who prefer a simpler look than the official one. Offer it in **Settings → Test appearance**, next to the exam's own scheme, which stays the default.

| State | Look |
| --- | --- |
| Answered | `surface-accent-strong` circle, `accent-ink` number |
| Not answered | Empty circle with a 1.5px `border-control` ring |
| Not visited | Faint `surface-secondary` circle, `ink-tertiary` number |
| Marked for review | Not-answered ring **plus a flag badge in `highlight`** |
| Answered & marked | Answered circle **plus the same flag badge** |
| Current | Solid `accent` with a `surface-accent` halo |

- **Summary at the top:** "**10** of 20 answered", a 6px bar showing answered (accent) and seen but unanswered (grey) as parts of the total, then a two-column key with counts.
- **Fill = answered, flag = marked.** The two combine, so "answered & marked" needs no extra state.
- The flag badge uses `highlight`: macaw yellow for most brands, or a deep shade of the brand when the brand is yellow-orange (see Institutional theming).
- The flag icon is always shown; never use a yellow dot on its own.
- Pair it with `QuestionHeader scheme="still"`, whose Mark for review toggle uses the same yellow badge.

### After grading

**`still`, graded:** the same circles, used in solutions review.

- Correct: a green circle. Wrong: a red circle **with a red ring** (shape as well as colour). Not answered: an empty ring. Marked questions keep the flag badge.
- The current question looks the same as during the exam (solid `accent` with a halo, no result colour). The result is shown on the question itself.
- The summary reads "**14** of 20 correct" above a green/red bar.
- `filter` (`all` · `correct` · `wrong` · `skipped` · `marked`) **dims** other questions to 32% instead of hiding them.
  The grid layout doesn't change, so the positions of wrong answers are easy to see.

**`review` list:** in solutions review, pass `correct`, `wrong` (or their `-marked` variants) instead of `answered`.

The `review` scheme then shows "14 correct · 4 wrong · 2 not answered", with Correct in `success`, Wrong in `danger` and Not answered in `ink-secondary`, each labelled in words.
