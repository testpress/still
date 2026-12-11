**PhotoUpload** — photos of handwritten answer sheets, or a photo of a question for a doubt.

**Provide** `photos` (`{ id, src, state, progress }`), `onAdd(source)` (`'camera'` or `'gallery'`), `onRetry`, `onRemove`, `onOpen`. Optional: `label`, `helper`, `max`.

- **Never lose a photo.** Save it on the phone first, then upload it. If the network drops, the photo waits ("Waiting for internet") and uploads by itself when the phone is back online.
- **Each photo says its state in words:** a progress line with a percentage, *Uploaded* with a check, *Waiting for internet* with a clock, or *Retry* in danger red with a red edge.
- **Pages are numbered** in the order they were taken. The student can open one to check it is readable, or remove it.
- **"Add page" opens the camera** directly. "From gallery" sits under it for photos taken earlier.
- **One status line under the grid** sums things up: "Uploading 3 of 5…", "1 didn't upload — tap Retry", "All 5 uploaded".
- Don't let the student submit while any photo is still uploading or failed. Say why next to the Submit button.
- Crop and rotate happen in the platform's camera or editor, not here.
