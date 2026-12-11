**TestTimer** shows the time left in a test. It changes appearance only near the end.

**Provide** `seconds`. Optional: `running`, `warnAt` (default 300, five minutes), `onEnd`.

- **Before the warning:** plain `ink` figures with a `timer` icon, no fill.
- **Last five minutes:** a `warning-subtle` pill with `warning` figures.
- **Last minute:** `danger-subtle` with `danger` figures.
- **It never blinks or pulses, and it is never red from the start**, because that adds stress that costs marks.
- Each change happens once, with a light haptic tap. Screen readers announce "5 minutes left" and "1 minute left", not every second.
- `label-l`, tabular figures, `m:ss` (or `h:mm:ss` over an hour). It sits at the end of the test's top bar.
- `onEnd` fires at zero. The test then submits itself and tells the student.
