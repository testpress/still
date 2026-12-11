**Certificate** — the certificate itself, as an A4 landscape document (842 × 595 at 1×).

**Provide** `institute`, `name`, `course`, `date`, `signer`. Optional: `logo`, `title`, `detail`, `signerRole`, `signature` (an image), `id`, `verifyUrl`, `pattern`, `accent`.

- **One layout for the app and the PDF.** Render the PDF on the server from this same layout, so what students see is what they download.
- **The institute's pattern runs down the left edge** in its accent. That's the only decoration: no seals, ribbons, gold borders or script fonts.
- **The name is the biggest thing on the page**, then the course. Detail is one line of facts ("48 lessons · 12 tests · average score 81%").
- **The paper is always light**, even in dark mode, because it's a document.
- **`accent`:** pass the institute's hex when rendering outside the themed app (server PDF, email).
- **Verifiable:** a certificate ID and a verify address under the date. The verify page should show the same details.
- Names in Indian scripts work, because the font stack includes Noto for each script.
