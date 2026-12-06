The labelled action control. **Primary is tactile**: a 3px ledge in `accent-pressed` sits inside the button, and the face sinks into it when pressed. Every other variant is flat.

**Provide** `children` (the label), and optionally `variant`, `tone`, `size`, `icon`, `iconEnd`, `fullWidth`, `disabled`, `loading`, `haptics`, `onClick`.

### When to use which

- `primary` (tactile) is for **commitment actions**: Start test, Resume lesson, Continue learning, Submit answer, Join live class, Pay.
- **One tactile button in view at a time.** Buttons repeated in lists or across several cards use `tonal`, even when the action is the same.
- `tonal` is for strong secondary actions (Download, Remind me): `surface-accent-strong` fill with `accent-ink` label, so it stays visible on dark backgrounds. `secondary` (outlined) is for neutral alternatives. It has **no fill** — just a 1px `border-button` outline (`border-default` in light, the brighter `border-control` in dark) over whatever surface it sits on (screen, sheet, dialog), so it never shows up as a darker block in dark mode. Pressed adds a thin 8% `ink` wash. Its label uses `ink-button`: `ink` in light, `accent` in dark — on a dark screen an unfilled button with a white label reads as text, not an action. `text` is for low emphasis and dialog dismissals.
- Filters, navigation, settings and admin actions are never tactile.

### Destructive actions

`tone="danger"` keeps each variant's shape and swaps in danger colours. Use it for actions that remove something or can't be taken back: delete, leave batch, cancel a paid plan.

- **Ask or offer undo — never both, never neither.** Can be undone (remove a download, clear an answer) → act straight away and show a `Snackbar` with Undo. Can't be undone (delete account, leave a paid batch) → confirm in a `Dialog`.
- **In the confirmation, the destructive action is the primary**: tactile, `danger` fill, with a ledge in `danger-pressed`. Its label repeats the verb ("Delete", not "OK"). Cancel is a `text` button to its left.
- On a screen, a destructive action is `tonal` (delete one download) or `secondary`/`text` (leave batch, at the bottom of settings). It is never the screen's tactile primary.
- Pair delete with the `trash` icon only where icons are already used nearby.

### Spec

| Property | Value |
| --- | --- |
| Height | `button-height` 48px for every large variant, ledge included (`button-height-md` 40px inside cards, sheets, dialogs); grows with system text size |
| Minimum width | `button-min-width` 96px large, `button-min-width-md` 80px medium; label centred. Text buttons have none |
| Corners | `radius-md` 12px — shared with text fields |
| Ledge | `ledge` 3px, inside the height, `accent-pressed` |
| Press | face drops 3px, `duration-instant` 100ms, `ease-standard` |
| Release | `duration-release` 160ms, no bounce |
| Haptic | light tap on press, primary only; native apps respect the system haptics setting (web uses `navigator.vibrate` where available; turn off with `haptics={false}`) |
| Label | Satoshi Medium 500, 16/24, sentence case, verb first |
| Gradients, drop shadows | none |
| Destructive | `danger` / `on-danger`, ledge `danger-pressed`; tonal `danger-subtle` → `danger-subtle-pressed` |
| Disabled | flat, no ledge, `surface-secondary` with `ink-disabled`; secondary stays unfilled with a `border-subtle` outline |
| Loading | face held down with a spinner; taps ignored |

- Paired buttons share the same height; only one of them is tactile.
- Full width only for the bottom action of a flow (Pay, Submit), with `margin-screen` either side.
- Labels are verbs: "Start test", not "OK". Leading icons only where they add meaning.
