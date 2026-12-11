# Fonts

The Satoshi font files are **not committed** to this repository. The ITF Free Font License allows free use, including in commercial apps, but not redistribution of the files.

## Get them

1. Download **Satoshi** from https://www.fontshare.com/fonts/satoshi
2. Put these two files in this folder (names must match `tokens.json → type.fonts`):
   - `Satoshi-Regular.woff2` (400)
   - `Satoshi-Medium.woff2` (500)
3. For native apps, use the TTF/OTF files from the same download (see `exports/README.md`).

Without them, previews use the system sans-serif font. Layouts still work, but spacing and widths will look slightly different.

Indian scripts use Noto Sans (OFL), loaded by the apps themselves.
