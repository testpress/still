**EmptyState** is what a screen shows when there is no content: no downloads yet, no search results, offline, no doubts asked.

**Provide** `title`, usually with `icon`, `body` and one `action`.

- Layout: a 64px `surface-secondary` tile with a 28px icon in `ink-secondary`, the title in `title-m`, a short `body` in `ink-secondary` (max 300px wide), and one button.
- It is centred, with plenty of space above.
- **Say what happened, then what to do:** "No downloads yet" + "Download lessons and notes to watch without internet" + Browse courses.
- Use one action. Use `tonal` or `secondary`; an empty state doesn't use the tactile primary button.
- No illustrations, mascots or jokes. Use the same Phosphor icon the feature uses elsewhere.
- Offline: say what still works ("Your downloads still work") before asking the student to retry.
