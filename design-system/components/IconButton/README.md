A round, icon-only button for bars, rows and media controls.

**Provide** `icon` and `label` (required — it becomes the accessible name and tooltip). Optional `variant`, `size`, `selected`, `selectedIcon`, `weight`, `disabled`.

- `plain` in top bars and trailing row actions. `tonal` (surface-secondary) for actions floating on content, such as bookmark or share. `accent` for a single key media control.
- Touch target is at least 40px; use `lg` (48px) when it's the main control.
- At most two in a `TopBar`; put the rest behind `dots-three-vertical`.

### Toggle

Pass `selected` to make it an on/off button — bookmark a question, save a lesson, mark for review.

- **Off:** Regular icon in `ink`. **On:** the Fill version in `accent` (tonal: `surface-accent-strong` with `accent-ink`). Shape and colour change together, so it never relies on colour alone.
- The icon settles from 80% to full size in `duration-short`, with a light haptic tap. No bounce, no burst.
- Keep the same `label` in both states ("Bookmark"); `aria-pressed` tells assistive tech whether it's on.
- It acts immediately. If switching off loses something, show a `Snackbar` with Undo rather than asking first.

**Badges**
- `badge` puts a small red mark on the icon: `true` for a dot ("something new"), a number for a count ("3 new"). Above 99 it shows 99+.
- **Screen readers hear it with the label:** "Notifications, 3 new". The dot is never the only signal.
- **Only for things waiting for the student:** unread notifications, an answered doubt. Never for promotions or "new features".
- Clear it once the student has seen the thing, not when they tap the icon.
- `BottomNav`, `NavRail` and `QuickAction` take `badge` the same way.
