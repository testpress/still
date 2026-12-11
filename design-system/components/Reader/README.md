**Reader** — notes and PDFs, page by page.

**Provide** `title`, `pages` (images or nodes), `page` and `onPage`, `total`. Optional: `firstPage` (when `pages` is only the window being shown), `bookmarks` + `onBookmark`, `onContents` (open a sheet with `Reader.Contents`), `downloaded` + `onDownload`, `zoom` + `onZoom`, `onBack`, `state` (`ready` · `loading` · `offline`).

- **Pages stay white in dark mode.** They're the institute's documents, like images. Everything around them follows the theme.
- **A tap on the page hides the bars**, and another tap brings them back. Reading gets the whole screen.
- **Bookmark and Downloaded are toggles**, so the icon fills when on. A bookmarked page also shows a small bookmark at its top corner.
- **The page bar says "Page 12 of 32"** in words, with a thin progress line. Zoom goes from 100% to 300% in steps of 25%.
- **Contents** goes in a `BottomSheet`: chapters with their page numbers, the current chapter selected, then bookmarked pages.
- **Offline and not downloaded:** "Needs internet", with the reason. Downloaded notes always open.
- Remember the last page and open there next time.
- Pinch to zoom and double-tap to zoom are the platform's job. The buttons are for people who can't pinch.
