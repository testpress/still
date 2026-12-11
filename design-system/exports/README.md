# still. — exports for native apps

These files are generated from `tokens.json` by the design-system build. **Don't edit them by hand.** Change `tokens.json`, then regenerate.

| Folder | For | What's in it |
| --- | --- | --- |
| `flutter/still_tokens.dart` | Flutter | `StillColors` (ThemeExtension, light/dark, `withBrand`), `StillSpace`, `StillRadius`, `StillStroke`, `StillSize`, `StillIcon`, `StillDuration`, `StillEasing`, `StillType`, `StillElevation` |
| `compose/StillTokens.kt` | Android (Jetpack Compose) | `StillColors` (Light/Dark, `withBrand`), `LocalStillColors`, the same objects as above |
| `swiftui/StillTokens.swift` | iOS (SwiftUI) | `StillColors` (light/dark, `withBrand`), `\.stillColors` environment value, the same enums |
| `brand/derive.mjs` | Server or CI (Node 18+) | Turns an institute's brand colour into the accent token set for light and dark, with a contrast report |

## Theming an institute

```sh
node exports/brand/derive.mjs "#1d6b5f" > brand.json          # exit code 2 if a contrast check fails
node exports/brand/derive.mjs "#e08a00" --highlight "#7a2e8f"  # override the highlight colour
```

`brand.json` has `light` and `dark` maps of token name → hex. Apps load it at start-up and call `withBrand(...)` on the base colours.

It contains only accent-family tokens; everything else is fixed.

`brand/example-brand.json` is the output for `#1d6b5f`.

## Fonts

Satoshi (Regular 400, Medium 500) from Fontshare. Use the TTF/OTF files in native apps; the `.woff2` files in `fonts/` are for the web. Indian scripts fall back to Noto Sans.

These files have not been compiled on each platform. Run your platform's build once after importing them, and report anything that needs adjusting.
