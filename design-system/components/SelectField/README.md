A field that opens a bottom sheet of options. Use it when there are more than six options, or when people need to search (state, college, batch).

**Provide** `label`, `options`, `value`, `onChange`; optionally `placeholder`, `sheetTitle`, `helper`, `error`, `disabled`.

- At rest it looks like `TextField`: 48px, `radius-md`, 1px `border-control`, with a `caret-down` at the end. The placeholder is `ink-tertiary`.
- Tapping opens a `BottomSheet` titled with the label (or `sheetTitle`). Options are 56px rows in `item`, with an optional `body-s` description. The chosen one carries an `accent` check.
- **Search appears automatically above 8 options**, at the top of the sheet. No match shows a quiet line, not an empty sheet.
- Choosing closes the sheet straight away. There's no "Done" button.
- The sheet stops at 88% of the screen height and scrolls inside.
- **2–6 options that fit on screen → use `RadioGroup` instead.** Seeing every option beats an extra tap.
- Pass `lang` on options in Indian scripts.
