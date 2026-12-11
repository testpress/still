**CertificateCard** shows a certificate in the app: a preview, the course it is for, and Download and Share actions.

**Provide** `cert` (the `Certificate` props). Optional: `onOpen`, `onDownload`, `onShare`, `progress` and `left` (when not yet earned).

- **Earned:** a scaled preview of the certificate, then "Earned 11 Dec 2026" with a check, then **Download PDF** (tonal) and **Share** (text).
- Tapping the preview opens the certificate full screen.
- **Not earned yet:** no preview. A certificate icon and what's left ("Finish 9 lessons and the final test"), with a progress line.
- **Download saves the PDF on the phone**, so it opens offline later.
- **Share sends the PDF or the verify link** through the system share sheet. still. doesn't provide its own.
- It appears on the course page (one card) and in You → Certificates (a list of cards).
