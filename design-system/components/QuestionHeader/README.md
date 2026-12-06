The line above a question: where you are, what it's worth, and the Mark for review flag.

**Provide** `number`, `total`; optionally `kind` ("Single correct", "One or more correct", "Numerical"), `marks`, `negative`, `flagged`, `onFlag`.

- "Question 7 **of 30**" in `label` (the "of 30" in `ink-tertiary`), then "Single correct · +4 / −1" in `body-s`, tabular.
- **Mark for review** is a `flag` toggle at the end. It follows the palette's scheme: by default (NTA) the Fill flag turns `review` purple; with `scheme="still"` it becomes the `highlight` badge — the same yellow flag as the still palette.
- Always show negative marking when there is any — people decide whether to guess based on it.
