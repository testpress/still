**SelectField** is a field that opens a bottom sheet of options. Use it for more than six options, or when students need to search (state, college, batch).

**Provide** `label`, `options`, `value` and `onChange`. Optional: `placeholder`, `sheetTitle`, `helper`, `error`, `disabled`.

- Closed, it looks like `TextField`: 48px, `radius-md`, 1px `border-control`, with a `caret-down` at the end. The placeholder is `ink-tertiary`.
- Tapping opens a `BottomSheet` titled with the label (or `sheetTitle`).
- Options are 56px rows in `item`, with an optional `body-s` description. The selected option has an `accent` check.
- **Search appears automatically above 8 options**, at the top of the sheet. When nothing matches, it shows a short line of text instead of an empty sheet.
- Choosing an option closes the sheet immediately. There is no Done button.
- The sheet is at most 88% of the screen height and scrolls inside.
- **For 2–6 options that fit on screen, use `RadioGroup` instead**, so all options are visible without an extra tap.
- Pass `lang` on options in Indian scripts.
