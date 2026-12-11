**Reader** displays notes and PDFs page by page.

**Provide** `title`, `pages` (images or nodes), `page` and `onPage`, and `total`.

Optional: `firstPage` (when `pages` is only the range being shown), `bookmarks` + `onBookmark`, `onContents` (opens a sheet with `Reader.Contents`).

Also optional: `downloaded` + `onDownload`, `zoom` + `onZoom`, `onBack`, `state` (`ready` · `loading` · `offline`).

- **Pages stay white in dark mode**, because they are the institute's documents, like images. Everything around them follows the theme.
- **Tapping the page hides the bars**, and tapping again shows them, so the page can use the full screen.
- **Bookmark and Downloaded are toggles**, so their icons fill when on. A bookmarked page also shows a small bookmark at its top corner.
- **The page bar shows "Page 12 of 32"**, with a thin progress line. Zoom goes from 100% to 300% in steps of 25%.
- **Contents** opens in a `BottomSheet`: chapters with page numbers, the current chapter selected, then bookmarked pages.
- **Offline and not downloaded:** "Needs internet", with the reason. Downloaded notes always open.
- Remember the last page and open on it next time.
- Pinch-to-zoom and double-tap zoom are handled by the platform. The zoom buttons are for students who can't pinch.
