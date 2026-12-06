# Fonts

The Satoshi font files are **not committed** to this repository — the ITF Free Font License allows free use (including commercial apps) but not redistributing the files themselves.

## Get them

1. Download **Satoshi** from https://www.fontshare.com/fonts/satoshi
2. Put these two files in this folder (names must match `tokens.json → type.fonts`):
   - `Satoshi-Regular.woff2` (400)
   - `Satoshi-Medium.woff2` (500)
3. For native apps, use the TTF/OTF files from the same download (see `exports/README.md`).

Without them, previews fall back to the system sans-serif — layouts still work, but spacing and widths will look slightly off.

Indian scripts use Noto Sans (OFL), loaded by the apps themselves.
