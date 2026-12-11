**Certificate** is the certificate document itself, in A4 landscape (842 × 595 at 1×).

**Provide** `institute`, `name`, `course`, `date` and `signer`. Optional: `logo`, `title`, `detail`, `signerRole`, `signature` (an image), `id`, `verifyUrl`, `pattern`, `accent`.

- **Use one layout for the app and the PDF.** Render the PDF on the server from this layout, so the download matches what students see in the app.
- **The institute's pattern runs down the left edge** in its accent. It is the only decoration: no seals, ribbons, gold borders or script fonts.
- **The student's name is the largest text**, then the course. `detail` is one line of facts ("48 lessons · 12 tests · average score 81%").
- **The paper is always light**, even in dark mode, because it is a document.
- **`accent`:** pass the institute's hex when rendering outside the themed app (server PDF, email).
- **Verification:** a certificate ID and a verify address under the date. The verify page should show the same details.
- Names in Indian scripts are supported, because the font stack includes a Noto face for each script.
