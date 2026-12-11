**BottomSheet** slides up from the bottom over a `scrim`. Use it for choices and short tasks related to the current screen.

**Provide** `children`, `title`, `onClose` and `open`. Optional: `footer`, `expandable`.

- `surface-raised`, `radius-xl` top corners, `elevation-2`, a drag handle, and a `title-m` heading with a close button.
- Content is usually `ListRow`s (an action list) or a short form. The sheet fits its content up to 88% of the screen height; beyond that, the body scrolls.
- **`footer`** holds one or two `Button`s that share the width (Reset · Show 24 tests). It stays fixed while the body scrolls.
- A thin line appears above the footer only when content scrolls under it. The footer respects the phone's bottom safe area.
- **Dragging the handle or title down closes the sheet** if it passes 30% of the sheet's height or is a quick flick; otherwise the sheet returns to place.
- With `expandable`, dragging up expands it to full height (minus 24px), and dragging down returns it to the first height.
- It also closes with the × button, a tap on the scrim, or Escape.
- It enters with `duration-medium` + `ease-enter`, and leaves faster (`duration-exit`, `ease-exit`), moving down 32px and fading.
- **Focus** moves into the sheet when it opens, Tab stays inside, and focus returns to the element that opened it. The page behind doesn't scroll.
- From 600px wide, the sheet is centred and at most `sheet-max-width` (640px).
- Choosing an action in an action list closes the sheet. A form sheet closes with its footer's confirm button.
