**IconButton** is a round, icon-only button for bars, rows and media controls.

**Provide** `icon` and `label` (required; it becomes the accessible name and tooltip). Optional: `variant`, `size`, `selected`, `selectedIcon`, `weight`, `badge`, `disabled`.

- `plain` in top bars and as trailing row actions. `tonal` (`surface-secondary`) for actions placed on content, such as bookmark or share. `accent` for a single key media control.
- The touch target is at least 40px. Use `lg` (48px) when it is the main control.
- Use at most two in a `TopBar`, and put the rest behind `dots-three-vertical`.

### Toggle

Pass `selected` to make it an on/off button: bookmark a question, save a lesson, mark for review.

- **Off:** the Regular icon in `ink`. **On:** the Fill version in `accent` (tonal: `surface-accent-strong` with `accent-ink`).
- The shape and colour change together, so the state never relies on colour alone.
- The icon scales from 80% to full size over `duration-short`, with a light haptic tap. No bounce or burst.
- Keep the same `label` in both states ("Bookmark"). `aria-pressed` tells assistive technology whether it is on.
- It acts immediately. If switching off loses something, show a `Snackbar` with Undo instead of asking first.

### Badges

- `badge` adds a small red mark to the icon: `true` for a dot (something new), or a number for a count ("3 new"). Above 99, it shows 99+.
- **Screen readers announce it with the label:** "Notifications, 3 new". The dot is never the only indication.
- **Use badges only for things waiting for the student**, such as unread notifications or an answered doubt. Never for promotions or new features.
- Clear the badge once the student has seen the item, not when they tap the icon.
- `BottomNav`, `NavRail` and `QuickAction` take `badge` in the same way.
