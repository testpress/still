**Media** shows an image in a fixed proportion: `video` 16:9 (default), `cover` 3:4 or `square` 1:1.

- While loading, it shows a grey `surface-tertiary` block. The image fades in when it arrives; if loading fails or there is no image, the `ContentCover` for `cover` replaces it. Without `cover`, it shows `fallbackIcon` on the grey block.
- A 1px `media-edge` line inside the image keeps white images visible on white screens.
- Overlays (such as a `StatusPill`) are children that you position. See **Imagery** in the brand book.
