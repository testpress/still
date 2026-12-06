A sheet that rises from the bottom over a `scrim`, for choices and short tasks tied to the current screen.

**Provide** `children`, `title`, `onClose`, `open`; optionally `footer`, `expandable`.

- `surface-raised`, `radius-xl` top corners, `elevation-2`, a grab handle, `title-m` heading with a close button.
- Content is usually `ListRow`s (an action list) or a short form. It sizes to its content, up to 88% of the screen, then the body scrolls.
- **`footer`** holds one or two `Button`s that share the width (Reset · Show 24 tests). It stays pinned while the body scrolls; a hairline appears above it only when content runs underneath. It respects the phone's bottom safe area.
- **Drag the handle or title down to close.** Past 30% of the sheet's height, or a quick flick, it closes; otherwise it springs back. With `expandable`, dragging up takes the full height (minus 24px), and dragging down from there returns to the first height.
- Close also by the × button, a tap on the scrim, or Escape.
- Enters with `duration-medium` + `ease-enter`; leaves faster (`duration-exit`, `ease-exit`) — sinking 32px and fading.
- **Focus** moves into the sheet when it opens, Tab stays inside it, and focus returns to whatever opened it. The page behind doesn't scroll.
- From 600px wide the sheet is centred and at most `sheet-max-width` (640px).
- Choosing an action in an action list closes the sheet. A form sheet closes on its footer's confirm button.
