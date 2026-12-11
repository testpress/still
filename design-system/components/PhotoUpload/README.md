**PhotoUpload** uploads photos of handwritten answer sheets, or a photo of a question for a doubt.

**Provide** `photos` (`{ id, src, state, progress }`), `onAdd(source)` (`'camera'` or `'gallery'`), `onRetry`, `onRemove` and `onOpen`. Optional: `label`, `helper`, `max`.

- **Never lose a photo.** Save it on the phone first, then upload it.
- If the network drops, the photo shows "Waiting for internet" and uploads automatically when the phone is back online.
- **Each photo shows its state in words:** a progress line with a percentage, *Uploaded* with a check, *Waiting for internet* with a clock, or *Retry* in danger red with a red border.
- **Pages are numbered** in the order they were taken. The student can open a photo to check it is readable, or remove it.
- **"Add page" opens the camera** directly. "From gallery" is below it, for photos taken earlier.
- **One status line under the grid** summarises progress: "Uploading 3 of 5…", "1 didn't upload — tap Retry", "All 5 uploaded".
- Don't allow submission while any photo is uploading or has failed. Explain why next to the Submit button.
- Cropping and rotation happen in the platform's camera or editor, not in this component.
