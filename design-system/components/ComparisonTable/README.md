**ComparisonTable** compares what is included, side by side: the institute against other ways to prepare, or plans against each other.

**Provide** `columns` (`{ label, highlight }`) and `rows` (`{ label, note, values }`). Optional: `caption`.

- Each value is `true` (a tick, read as "Yes"), `false` (a dash, read as "No") or a short text value such as "1 year".
- Highlight one column at most: the institute's own, or the recommended plan. It gets a `surface-accent` band.
- Three option columns fit a phone. With more, the table scrolls sideways and the feature column stays in place.
- **Name categories, not competitors**: "Local tuition", "Other apps". Every claim must be true for every student.
- It is a real `<table>` with row and column headers, so screen readers read each value with its feature and option.
- Use it on course details and checkout screens, after the price and before the FAQs.
