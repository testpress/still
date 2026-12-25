**Clarity through restraint.** A design system by Testpress.

still. is the design system for Testpress's white-labelled mobile LMS apps. Each institution provides a brand colour, and the accent colours are derived from it.

Layout, type, spacing and components are the same in every app. Hierarchy comes from typography and spacing.

The governing principle is **spacing first, surfaces second, borders last**.

It covers:

- Foundations: colour and institutional theming, type, spacing, radii, surfaces, elevation and composition
- Icons from the Phosphor set
- A React component library, exposed as `window.Still`

## Start here

- **Developers:** open *Start here → Getting started*. Tokens are the source of truth.
- Native token files (Flutter, Compose, SwiftUI) and the institute-theming script are in `exports/`.
- **AI design and coding tools:** use [`DESIGN.md` on GitHub](https://github.com/testpress/still/blob/main/design-system/DESIGN.md). It follows Google's DESIGN.md format and is generated from `tokens.json` and the component guidelines.
- **Everyone:** *Start here → Accessibility* covers measured contrast, text size, touch targets, screen readers and testing.

## The governing principle

**Spacing first, surfaces second, borders last.**

Use the following methods in order of preference, and stop at the first one that works:

1. **Space:** Use larger gaps between groups than within them. Separate sections using `space-10` on `surface`.
2. **Surface:** Group related content, such as summaries, settings or selectable tiles, using `surface-secondary` or `surface-accent` with `radius-lg`. Do not add borders.
3. **Border:** Use 1px `border-subtle` dividers between rows in dense lists where spacing and surfaces are insufficient. Don't put a border around a whole group.

Use cards for items that are tapped as a whole or that maintain their own state. Avoid using cards to wrap ordinary sections.

## One-handed use

Students often use the app with one hand: on a bus, while eating, or holding a book. It may be either hand. Every frequent task works with one thumb.

- **Frequent and primary actions go in the bottom half** of the screen: `ActionBar`, `BottomNav`, `ActionPill`, sheet footers.
- **The top of the screen is for titles, back and occasional actions**, such as info, settings and share. It is never the only way to do something students do often.
- **Work with either hand.** Swipes go both ways and paired buttons mirror each other. Nothing frequent sits only in one corner.
- **Offer a swipe for repeated actions:** sorting a flashcard, moving to the next tab. A visible button always does the same thing.
- **Full-screen states and results put their actions at the bottom** (`fill` on `SystemState`, `ResultPanel` and `Flashcards`).
- **On phones, choices go in a `BottomSheet`.** Use a centred `Dialog` only for short confirmations.
- **Back works with the system back gesture**, not only the button in the top corner.
- **Exception:** test screens follow the real exam's layout, even where its controls are at the top.

## Content guidelines

- Use sentence case for titles, buttons and tabs. For example, "Continue learning" instead of "Continue Learning".
- Write in plain language and address the student directly. For example, "Your tests" or "You scored 72%".
- Avoid emoji and exclamation marks in the product interface.
- Show status with text or an icon, such as "Overdue" or "Completed". Never use colour alone.
- Follow Indian number, date and time formats: ₹1,20,000, 2 December, 9:09 pm.
- Keep tile labels short enough to fit within two lines of the `caption` type style below a 64px tile.

## Colour

The palette is predominantly neutral. Colour is reserved for institutional accents, status, the review highlight, charts, festival moments and the streak flame.

- Use `surface` as the screen background in both themes: white in light mode and cool near-black (#0f1216) in dark mode. Do not tint the entire screen.
- Use `surface-secondary` as the only grouping fill for neutral content. Use `surface-tertiary` for its pressed and nested states.
- Use only three neutral text colours: `ink` for primary text, `ink-secondary` for supporting text and `ink-tertiary` for metadata.
- Use `ink-tertiary` for small text only on `surface`, `surface-secondary` and `surface-accent`. On `surface-tertiary`, use `ink-secondary`.
- Status colour pairs are `success` / `success-subtle`, `warning` / `warning-subtle` and `danger` / `danger-subtle`. These remain fixed across institutions.
- Destructive buttons use the additional tokens `danger-pressed` for the ledge and pressed fill, `on-danger` for labels and `danger-subtle-pressed` for pressed tonal fills.
- `on-danger` follows the same convention as `on-accent`: white in light mode and deep red in dark mode.
- Use `border-control` for outlines that form the only visible boundary of a control, with a minimum contrast ratio of 3:1. Use `border-default` for decorative outlines.
- Reserve `flame-outer`, `flame-mid` and `flame-core` exclusively for `Streak.Flame`.

## Dark theme

Each colour token has a defined dark theme value, validated against the same contrast requirements as the light theme. Colours are not automatically inverted.

### Surfaces and elevation

- `surface` (#0f1216): screen background.
- `surface-secondary` (#1a1e24): grouped content.
- `surface-raised` (#22272e): sheets, dialogs and cards the student opens or acts on.

Use lighter surfaces to indicate higher elevation. Stronger shadows provide a secondary indication of depth.

Within sheets, grouped content on `surface-secondary` appears recessed. This is intended.

Do not use pure black backgrounds, as they can cause smearing during scrolling on OLED displays and increase perceived text glare.

### Text

- Use `ink` (#eef1f5) for headings and labels.
- Use `ink-body` (#d9dee6) for reading content to reduce glare. The `.st-content` class applies this automatically.
- Do not use pure white for standard text.

### Accent and status colours

Reduce colour saturation to minimise visual vibration against dark backgrounds.

- Accent: brand hue with lightness 0.80 and chroma ≤ 0.10 in OKLCH.
- `on-accent`: a deep shade of the same hue, with a minimum contrast ratio of 7:1 against the accent.
- `accent-pressed`: a mid-tone of the brand hue.
- Status colours: lighter shades with chroma around 0.105–0.125, paired with darker tinted backgrounds.

Validate all colours for contrast and colour-vision deficiencies.

### Buttons

Outlined buttons remain unfilled. Use `ink-button` for the accent-coloured label and `border-button` for the higher-contrast outline.

### Charts

- Keep each categorical hue. Raise lightness to about L 0.68 and reduce chroma by about 15–25%.
- Use a darker `chart-neutral` to maintain emphasis on the student's data.
- Use a sequential colour scale progressing from dark to light as values increase.

### Inverse surfaces

`surface-inverse` uses a light background for snackbars and tooltips in dark mode.

### Theme preference

Follow the system appearance setting by default. Provide Light, Dark and System options in settings.

## Institutional theming

Each institution provides a brand colour. All accent tokens for light and dark themes are derived from it using a predefined formula.

The formula is code:

- `Still.theme.derive(brand)` returns the tokens.
- `Still.theme.apply(brand)` writes them as CSS variables.
- `Still.theme.check(tokens)` reports every contrast pair it guarantees.
- Native apps implement the same steps.

All steps work in **OKLCH** on the brand's hue H. Chroma is reduced automatically wherever a colour would fall outside sRGB. Lb and Cb are the brand's own lightness and chroma.

| Token | Light | Dark |
| --- | --- | --- |
| `accent` | Brand, with lightness lowered in 0.005 steps until **4.5:1 on `surface-secondary`** (so it also passes on white and under white text). | **Pastel**: L 0.80, C ≤ 0.10. |
| `on-accent` | White. | **Deep shade of the same hue**: L 0.27, C ≤ 0.11, lowered further until ≥ 7:1 on the fill. Never neutral black. |
| `accent-pressed` (ledge) | accent L − 0.07 (or + 0.07 if accent L < 0.35). | Mid-tone: L 0.71, C ≤ 0.11. |
| `surface-accent` | L 0.965, C ≤ 0.025 | L 0.30, C ≤ 0.06 |
| `surface-accent-strong` | L 0.925, C ≤ 0.05 | L 0.40, C ≤ 0.085 |
| `surface-accent-pressed` | L 0.88, C ≤ 0.07 | L 0.46, C ≤ 0.095 |
| `accent-ink` | L min(accent − 0.06, 0.42), accent's C | L 0.86, C ≤ 0.08 |
| `chart-you` | = accent, raised to L 0.45 if darker | L 0.68, C 0.10–0.14 (the pastel is too bright among chart hues) |
| `chart-seq-100…700` | L 0.95 → 0.34, C clamped 0.08–0.16, eased at the light end | L 0.25 → 0.85, C ≤ 0.14 |
| `highlight` (marked for review) | **Macaw yellow** `#f2c41a`, unless the brand's hue is within 45° of it (orange, amber, gold, lime); then a deep shade of the brand, L 0.40. An institution may pass its own. | Macaw yellow, or a light tint of the brand, L 0.86 |
| `on-highlight` | A deep same-hue ink or white, whichever has more contrast on it (≥ 4.5:1) | Same rule |

**Guaranteed pairs.** These hold for any brand colour. They were tested on blue, saffron, green, maroon, teal, yellow, purple, neon green, grey and black.

- Light: accent 4.5:1 on `surface-secondary`; white on accent 4.5:1; `accent-ink` 4.5:1 on every accent tint; `ink-tertiary` 4.5:1 on `surface-accent`.
- Dark: `on-accent` ≥ 7:1 on the accent; accent 4.5:1 on the page; the ledge 3:1 on the page; `accent-ink` 4.5:1 on every accent tint.
- Both: `on-highlight` 4.5:1 on `highlight`; dark `highlight` 3:1 on the page.

**Why yellow for `highlight`.** Yellow stays distinct next to blue, purple, green, teal and most reds. It is called macaw yellow after the colour of the hyacinth macaw's eye ring.

When the brand is itself yellow-orange, yellow would not stand out from it, so the formula uses a deep shade of the brand instead.

To override it, use `Still.theme.derive(brand, { highlight: '#hex' })`.

Rules:

- Only these change per institution: the accent tokens above, `highlight` / `on-highlight`, and `focus-ring` (an alias of `accent`). Neutrals, inks and status colours never change.
- Use the accent sparingly: one primary action per screen, links, active states, progress. If most of a screen is accent, the hierarchy is lost.
- An institution whose brand is green or red still gets the fixed status colours. Status is always labelled, so it can't be confused with the accent.
- Grey or black brands work (the formula produces a neutral accent), but the app then has little institutional colour. Suggest the institution's secondary colour instead.
- Place the institution's logo on `surface`. Never place it on an accent fill.

## Charts

Charts follow the same rules as the rest of the interface: thin marks, horizontal grid lines only (`chart-grid`), and one baseline (`chart-axis`).

All chart labels use the text inks, never the series colour.

**Choose colours by purpose**

| Purpose | Tokens | Rule |
| --- | --- | --- |
| You vs others | `chart-you`, `chart-neutral` | The student's own data uses the institution accent; the class average, topper or last attempt stays grey. This is the most common LMS chart; consider it before using categories. |
| Categories (subjects, sections) | `chart-1` … `chart-6` | Assign in this fixed order and never cycle. The order keeps neighbouring colours distinguishable for colour-blind readers. For more than six series, group the rest into "Other" or split the chart. Scatter and dot plots: three series at most. |
| Magnitude (heatmaps, practice calendar) | `chart-seq-100` … `chart-seq-700` | One hue, light → dark, derived from the accent. Ordinal steps (tiers, levels) start at `chart-seq-300`. |
| Change, above/below average | `chart-div-neg` … `chart-div-pos` | Orange ↔ blue with a grey midpoint. Never red ↔ green. |
| Pass / fail, thresholds | `success`, `warning`, `danger` | Status colours keep their meaning and are never used as an extra series. Always pair them with an icon and a word. |

**Marks**

- Bars: 18–26px wide, with 4px rounded ends at the data edge only and square at the baseline. 2px gap between neighbouring bars and stacked segments.
- Lines: 2px. End-point markers: 9px with a 2px `surface` ring. Label the last point directly ("You 74"), not every point.
- Two or more series always have a legend above the chart. Up to four series are also labelled directly.
- One y-axis per chart. Two measures with different scales need two charts.
- Every chart has a hover/tap tooltip (`surface-inverse`, `radius-md`) and an accessible description.
- Offer a table view for `chart-6` and `chart-neutral`, which are below 3:1.
- Show a single headline number as a stat (`display`), not as a chart.

## Typography

One family: **Satoshi**, in Regular (400) and Medium (500). There is no bold. Hierarchy comes from size, the weight step and ink colour.

- Screen titles use `headline` at regular weight. Section headings use `title-l`.
- A list row is `item` (Regular, in `ink`) over `body` (in `ink-secondary`), with `body-s` metadata in `ink-tertiary`. A single card or tile title uses `title-s` (Medium).
- Reading content (lessons, questions) uses `body-l`. Never set paragraphs smaller than `body`.
- **Medium (500)** is for names and things you act on: headings, single card titles, button labels, chips, links, status pills, and the *active* item in navigation and segmented controls.
- **Regular (400)** is for descriptive or repeated text: list-row titles (`item`), trailing amounts, body text, metadata, `caption`, and *inactive* navigation and segment labels.
- Anything repeated across a grid stays Regular, because a row of Medium captions is too heavy.
- Buttons use `label-l`. Chips, links and active tabs use `label`. Badges use `label-s`. Quick-action captions and field labels use `caption`.
- Status pills use `body-s` size at Medium (13px/500). They are the only repeated element in Medium, because they are scanned for and thin coloured strokes lose their hue.
- Use `display` for at most one main figure per screen (a score, a rank, an amount). Use tabular figures for numbers that update.
- Don't pair two styles that differ by only one step at the same level of hierarchy. Skip a step so the difference is clear.

### Indian scripts

Satoshi covers Latin only. `--font-sans` continues with Noto Sans Devanagari, Tamil, Telugu, Kannada, Malayalam, Bengali, Gujarati, Gurmukhi and Oriya.

Each style falls back glyph by glyph to a Noto face designed for use with Latin text. Native apps use the platform's Noto faces on Android and the system Indian-script fonts on iOS.

- Mark content with its language (`lang="hi"`, `"ta"`…), including user-generated text such as names and answers when the language is known.
- **No letter-spacing** on Indian scripts. Tracking breaks the headline bar of Devanagari, Bengali and Gurmukhi and crowds conjuncts. The component styles reset it for tagged content.
- **Taller line heights** to fit marks above and below the line: body-l 28, body 24, body-s 22; titles and labels gain 4–8px. Applied automatically for tagged content.
- Keep the same size and weight as Latin. Don't enlarge Indian scripts; Noto is already drawn to Satoshi's proportions.
- Mixed rows are fine (English title, Hindi subtitle). Don't mix scripts within a single word or label.
- Numbers use Western Arabic digits unless the institution asks for native digits.

### Text size settings

Students may increase the phone's text size. still. supports this.

- Set every size in `sp` (Android) or with Dynamic Type (iOS) so it scales.
- Support up to 200%. Above 130%, `display` and `headline` stop growing; reading text continues to scale.
- Containers grow with their text: buttons and fields get taller, and rows wrap to more lines. Never clip or shrink text to fit.
- Primary button labels never truncate. At large sizes, side-by-side buttons stack vertically.
- Bottom navigation labels stay on one line. If they don't fit, hide the labels and keep the icons with accessible names.

### Maths and science

Write formulas in LaTeX and render them with **KaTeX** (with the mhchem extension for chemistry). Wrap lessons, questions and explanations in `.st-content`.

- **All mathematics in LaTeX**, even a single variable. Variables are italic; units, functions and chemical symbols are upright.
- KaTeX is scaled to `math-scale` (1.12em) so its x-height matches Satoshi.
- **Number + unit** with a thin non-breaking space: `9.8\,\text{m/s}^2`. Use SI units and real minus, times and degree signs, never hyphens, "x" or "deg".
- Use **inline** maths for short expressions in a sentence. Use **display** maths for fractions, sums, matrices or more than one operator.
- Display maths is left-aligned with the text, with `space-4` above and below. **When it is too wide, it scrolls sideways; never shrink it.**
- **Figures** fill the reading column up to `figure-max-height` (320px) and open full screen on tap.
- Draw figures in `ink` and `accent`, with grid lines in `border-subtle` and captions in `body-s`/`ink-tertiary`.
- **Tables** (`.st-table`): header in `label`/`ink-secondary` with units in brackets, numbers right-aligned in tabular figures, `border-subtle` lines between rows.
- In Indian-language questions, only the prose changes script; mathematics stays in Latin.
- Render with MathML output so screen readers can read formulas aloud. Give every figure alt text that states what it shows.

## Spacing and layout

All spacing is on a **4-point grid**. Use only the spacing tokens.

- The horizontal screen margin is `margin-screen` (20px) on every screen.
- Headings, rows and the first item of a horizontal scroller align to it. Scrollers extend past the right edge to show there is more.
- **Within** a group: `space-1` to `space-4`. **Between** groups in a section: `space-6`. **Between** sections: `space-10`. Above the first section on a top-level screen: `space-12`.
- The gap between groups must be at least twice the gap inside them. Otherwise it is hard to see where one group ends.
- Section heading to its content: `space-4`.
- **Measure the visible space, not the boxes.** The 48px `Tabs` bar already has about 14px of space above its labels.
- Place the `Tabs` bar `space-2` (8px) below the content above it, so the labels are about `space-6` (24px) away. A full section gap would double the margin.
- A row of chips belongs to the block above it: `space-4` (16px).
- Quick-action grids are four columns of 64px tiles, with captions `space-2` below.
- Content that scrolls under a bottom navigation ends with `space-16` of empty space.

## Layout across window sizes

Layout follows the **width available to the app**, not the device type. This keeps split-screen, foldables and tablets correct.

| Window class | Width | Columns | Margin | Navigation | Panes |
| --- | --- | --- | --- | --- | --- |
| Compact | under `bp-medium` (600px) | 4 | `margin-screen` 20px | `BottomNav` | One |
| Medium | 600–839px | 8 | `margin-medium` 32px | `NavRail` | One, wider |
| Expanded | `bp-expanded` (840px) and up | 12 | `margin-expanded` 40px per pane | `NavRail` | List + detail |

- **Never scale type, spacing or touch targets up on tablets.** Extra width is used for more columns and panes, not larger elements.
- **Reading text** (lessons, explanations, question stems) is capped at `reading-width` (680px) and centred in its pane.
- **Grids:** cards go 1 → 2 → 3 columns across the window classes, with `gutter-compact` 16px on phones and `gutter-wide` 24px from 600px.
- Quick actions keep 64px tiles and increase to 8 per row instead of stretching.
- **List–detail** from 840px: a list `list-pane-width` (360px) wide beside the detail. The selected row uses `surface-accent`.
- Panes are separated by space and a single `border-subtle` line, never by two cards side by side.
- **Tests on expanded windows:** the question is in the reading column, and the question palette moves from a bottom sheet into a side pane.
- **Sheets** from 600px are centred and capped at `sheet-max-width` (640px). **Dialogs** grow to 400px.
- On expanded windows, use a side pane instead of a sheet for anything longer than a short choice.
- **Landscape phones** stay compact: no rail, and video goes full screen.
- **`--page-margin`** is the content margin of the current pane. Edge-to-edge components (`Tabs`, `CardRow`, `ChipRow`) extend into it.
- `--page-margin` defaults to `margin-screen`. A medium or expanded layout sets it on its content wrapper (`--page-margin: var(--margin-expanded)`).
- Media queries can't read custom properties. Use 600px and 840px directly, with a comment naming the token.

## Corner radii

Radii are small and close together (6 · 12 · 14 · 16), so shapes stay precise.

- Buttons and text fields share `radius-md` (12px) so they line up side by side.
- Chips, pills, search fields, icon buttons and avatars are fully round (`radius-full`).
- Blocks on `surface-secondary` / `surface-accent` and 64px icon tiles use `radius-lg`.
- Row icon tiles use `radius-md`; thumbnails and nested wells use `radius-sm`.
- **Nested corners**: inner radius = outer radius − padding. A `radius-lg` (14px) block with 8px padding holds `radius-sm` (6px) children.
- Bottom sheets use `radius-xl` (16px) on their top corners only; dialogs use it on all four.
- Never exceed 16px on anything that isn't fully round.

## Surfaces

| Surface | Use for | Not for |
| --- | --- | --- |
| `surface` | Every screen background; most content sits directly on it | — |
| `surface-secondary` | A group that must read as one unit; search fields; neutral chips | Whole-screen backgrounds; wrapping every section |
| `surface-tertiary` | Pressed state, nested wells, skeletons, progress tracks | Large areas |
| `surface-accent` | Quick-action icon tiles; one featured block per screen; selected rows | Text-heavy blocks |
| `surface-accent-strong` | Selected chip or segment; active nav indicator | Backgrounds |
| `surface-inverse` | Snackbars and tooltips | Anything persistent |

Vary surfaces across a screen: white for lists, a cool neutral block for a cluster, tinted tiles for actions. Avoid giving every section the same card treatment.

## Elevation

Elevation is for elements positioned above scrolling content, and for cards the student opens or acts on. Higher elevation levels use stronger shadows.

| Token | Usage |
|---|---|
| `elevation-0` | Sections, rows, tiles, course cards and blocks the student only reads. No shadow. |
| `elevation-1` | `ContinueCard`, `LiveCard`, `ExamCard` and a `Card` with `onClick`; floating action pills; sticky headers when content scrolls underneath. |
| `elevation-2` | Bottom sheets with a scrim. |
| `elevation-3` | Dialogs and menus. |

A card the student opens or acts on is white with `elevation-1`. A block they only read, such as a solution, an AI answer, an insight or stats, is flat `surface-secondary`. Do not add shadows to other in-flow content. Do not combine shadows with borders.

Stacking order uses the `layer-*` tokens, lowest to highest: content, sticky, nav, floating, sheet, dialog, snackbar. Snackbars are on top so confirmations are never hidden.

## Borders

- Weights come from the `stroke-*` tokens: `stroke-hairline` 1px, `stroke-control` 1.5px for checkboxes, `stroke-focus` 2px for focus and error states.
- `border-subtle`, 1px, between rows in long dense lists only. It starts at the text (not the icon) and ends at `margin-screen`.
- `border-default` outlines neutral secondary buttons and unselected chips.
- `border-control` outlines text fields and checkboxes.
- No borders around sections, cards or surfaces.

## Motion

Elements decelerate into place, with no bounce or overshoot. Motion shows where something came from; it is not decoration.

- Small state changes: `duration-short` with `ease-standard`.
- Tactile press: `duration-instant` down, `duration-release` back up.
- Sheets and dialogs enter with `duration-medium` + `ease-enter` and leave with `duration-exit` + `ease-exit`.
- Follow the OS reduced-motion setting: replace movement with a `duration-short` crossfade.

### Screen transitions

| Moment | Transition | Timing |
| --- | --- | --- |
| **Going deeper** (list → course → lesson) | **Push:** the new screen slides in from 25% to the right while fading in; the old one stays in place underneath. | `duration-long`, `ease-standard` |
| **Going back** | **Pop:** the previous screen returns from 8% to the left while fading in. Back is faster than forward. | `duration-medium` |
| **Switching top-level destinations** (BottomNav, NavRail) | **Fade through:** the old screen fades out and the new one fades in from 98% scale. No sliding, because the destinations are peers, not a sequence. Each keeps its scroll position. | `duration-medium` |
| **Switching tabs** | Content crossfades; the underline slides. | `duration-short` / `duration-medium` |
| **Next question in a test** | A crossfade with a 16px shift in the direction of travel. | `duration-short` |
| **Sheets, dialogs, menus** | Rise or grow from where they are anchored; leave faster than they enter. | see above |
| **Video to full screen** | The OS rotation; the player's controls fade back in once it finishes. | `duration-medium` |

### Loading and changing content

- **Under 300ms, show nothing.** After that, show a skeleton in the final shape. When content arrives, it fades in over `duration-short`. Nothing moves.
- **Images** fade in over `duration-medium` on their grey placeholder.
- **Adding to a list:** the row opens its space and fades in (`duration-short`). **Removing:** it collapses (`duration-exit`) and a Snackbar offers Undo.
- **Numbers that change** (counts, scores, progress) update in place. Progress bars and rings ease to the new value over `duration-medium`; text values don't count up.
- **Never animate the test timer**, prices, or anything that must be read under time pressure.

## The tactile primary button

Most of the interface is flat. The primary action is the exception: it has a visible ledge and moves when pressed.

- The `primary` button has a 3px `ledge` in `accent-pressed`, drawn inside its 48px height.
- On press, the face moves down into the ledge in `duration-instant` and returns in `duration-release`. No bounce, gradient or drop shadow.
- Pair it with a light haptic tap on press.
- Use it for commitment actions only: start, resume, continue, submit, join, pay.
- **Show one tactile button at a time.** Repeated actions in lists and cards use `tonal`.
- Everything else (secondary actions, filters, navigation, settings, admin) stays flat.

## States and focus

- **Overlays** (sheets, dialogs, menus): focus moves in, stays in, and returns to the element that opened them.
- Escape closes an overlay, and the page behind doesn't scroll. Overlays leave faster than they enter (`duration-exit`, `ease-exit`).
- Pressed fills on rows and cards extend **8px** around the content, with a corner radius of the inner radius + 8 so the corners stay concentric.
- Only the element's own button triggers its pressed state; a nested icon button triggers only itself. iOS needs a touch listener for pressed states; the bundle adds one.
- Pressed: the tactile primary moves into its ledge; neutral fills change to `surface-tertiary`; tinted fills to `surface-accent-strong`.
- Focus (keyboard, switch access): 2px solid `focus-ring`, offset 2px, following the control's radius.
- Disabled: `ink-disabled` text, fills change to `surface-secondary`, no shadow.
- **Tap targets are at least 48 × 48px**, even when the visible control is smaller (a 22px checkbox, a 20px icon). For labelled controls, the whole row is the target.

## Iconography

Icons come from **Phosphor** (phosphoricons.com, MIT licence). The curated set is in `assets/Icons` and in the `Icon` component.

- Use the **Regular** weight everywhere. Its stroke, equivalent to 1.5px, matches Satoshi's regular weight.
- **Fill** means "on": the active item in `BottomNav` and `NavRail`, and a toggled-on `IconButton` (bookmarked, saved).
- The exception is video play/pause, which is solid in all video players. Don't use other weights (thin, light, bold, duotone).
- Sizes are tokens: `icon-lg` 24px by default; `icon-xl` 28px inside 64px quick-action tiles; `icon-md` 20px in large buttons and fields; `icon-sm` 16px in chips and pills.
- Icons use the colour of the text they accompany: `ink`, `ink-secondary`, or `accent-ink` on accent surfaces.
- Icons support labels and rarely replace them. An icon-only control is an `IconButton` with a `label`.
- **One meaning per icon**, in every institution's app. The `Icon` guide lists them.
- For example: `hand-palm` is raise hand, `push-pin` is pinned, `flag` is mark for review, `bookmark-simple` is save for later.
- `star` is rating, `thumbs-up` / `thumbs-down` is feedback on AI answers, `chalkboard-teacher` is ask a teacher.
- **AI has no icon.** Don't use `sparkle` or a magic wand. Mark AI with the text "AI" (`AiMark`).
- Don't use emoji or illustrations in place of icons. To add an icon, take it from Phosphor in the Regular weight; don't mix in other icon families. The `Icon` guide has the steps.

## AI

AI features use the same surfaces, type, spacing and colours as the rest of the app. They have no separate visual style.

**Authorship is always shown.** Content written by AI carries the text mark "AI" (`AiMark`) and, where possible, its sources ("From your course · Equations of motion · 12:30").

Teacher content never carries the mark. AI never uses a teacher's name or photo.

**Not allowed:** sparkle or wand icons, purple, gradients, glow, shimmer on finished text, and typing animations other than a plain caret.

**Where AI is used**

- *Watching:* `Transcript` (tap to jump, search), `KeyMoments` summary, translated captions, "Ask about this moment".
- *After a test:* "Why your answer was wrong" (`AiAnswer` above the teacher's solution) and next steps.
- *Test analysis:* `InsightCard`s, each with one finding, its evidence and one action.
- *Doubts:* AI answers first, and a teacher is one tap away ("Ask a teacher" on every answer). Students can send a photo of a question.
- *Practice:* hints in steps, "Similar question", adaptive sets.

**Where AI is not used**

- **During a live test.** No hints, chat or explanations until the test is submitted.
- **In place of the teacher's solution.** AI explains the student's mistake; the solution remains the teacher's.
- **For predictions stated as fact.** No rank or readiness predictions presented as certain.

**Behaviour**

- While working, AI says what it is doing in plain words ("Reading Lesson 4…"). Streaming can always be stopped. Errors say what happened and offer one way forward.
- Every finished answer has feedback (helpful / not helpful → one-tap reason) and a one-line caveat: "AI can make mistakes. Check the working."
- State limits before they are reached ("7 questions left today"). Don't block the student without warning.
- Maths in AI answers renders the same as everywhere else (`st-content`, KaTeX).

## Offline and errors

Students use shared phones, unreliable mobile data and trains. Assume the connection will drop.

- **Downloads always work.** Offline, everything downloaded stays usable. Everything else shows "Needs internet" in place, with no pop-ups.
- **Use a banner, not a blocking screen.** Connection changes appear in a `ConnectionBanner` under the top bar. Use a full-screen `SystemState` only when the screen has nothing to show.
- **Errors take responsibility.** Say "Something went wrong on our side", not "Invalid request" or a bare error number.
- **Never lose work.** Answers, notes and progress save on the phone first and sync later.
- **Retry automatically** when the connection returns.
- **Only one blocking screen:** Update required. Every other state has a way back.

## Patterns

For brand texture on a screen (a drawer header, a section band, a promo strip), use a `PatternSurface`, not an illustration.

- **31 patterns, all in the accent colour.**
- Six *scenes* of scattered line drawings of study objects: study, science, maths, campus, exam, doodles.
- Four *ideas* with a meaning: ripple, building blocks, pixels, knowledge network. And 21 geometric patterns.
- Each pattern is a black tile used as a mask and filled with the institute's colour. Patterns never add colours.
- **Three tones:** soft (accent tint), plain (white, faint), bold (accent ground).
- **Fades keep text readable:** the pattern fades out on the side where text sits.
- Use **one pattern per app** (a brand choice) and **one patterned surface per screen** at most.
- **Never behind learning content.** Questions, solutions, tests, forms, chat and lists stay on a plain surface.

## Moments

Festivals and national days get their own background for a few days, switched on automatically. `Moments` is a `PatternSurface` that selects its pattern by date.

- **20 moments.** January to May: New Year, Makar Sankranti, Pongal, Republic Day, Holi, Eid al-Fitr, International Women's Day, Tamil New Year, Easter, Eid al-Adha.
- August to December: Independence Day, Onam, Ganesh Chaturthi, Teachers' Day, Navratri · Dussehra, Ayudha · Saraswati Puja, Diwali, Guru Nanak Jayanti, Children's Day, Christmas.
- **Same rules as patterns:** one colour (the accent), line drawings, light and dark. No deities, no people, no multiple colours.
- **Short windows:** a moment starts one to three days before the day and ends after it. For example, Christmas does not show in November.
- **Regional moments need a region:** Pongal, Tamil New Year, Onam and Ayudha Puja show only in the institute's region.
- **Institutes choose:** any moment can be turned off. Religious moments should be a setting in the institute's configuration.
- **Dates are data:** lunar dates change every year, and the Eids depend on the moon being sighted. Confirm the dates each year and send them from the backend.
- **Where:** the drawer header and the Home greeting band. Never on learning or test screens.

## Imagery

Images are content. Use course covers, lesson thumbnails and teacher photos; don't use stock images or illustrations as filler.

An item with no picture shows the `ContentCover` for its type, such as an answer sheet for a test or an open book for notes. These are the only drawings in the system.

- **Three proportions**, as tokens: `ratio-video` 16:9 (course covers, lesson thumbnails; the default), `ratio-cover` 3:4 (books, notes, test-series covers).
- `ratio-square` 1:1 (teacher photos, institute logos). Images are cropped to fit (`object-fit: cover`), never stretched.
- **Corners:** `radius-md` for covers in cards, `radius-sm` for list thumbnails.
- **While loading:** a `surface-tertiary` block in the final proportion, pulsing slowly. The image fades in over `duration-medium` when it arrives. Nothing shifts.
- **If loading fails, or there is no picture:** courses and lessons show the `ContentCover` for their type. Other images keep the grey block, with an icon in `ink-tertiary`. Never show a broken-image icon.
- **Edge:** every image has a 1px `media-edge` line inside it, so a white diagram stays visible on a white screen and a dark photo on a dark one. The line should be barely visible.
- **Text over images:** only small badges, such as a `StatusPill` in the top-left corner or a duration on `media-scrim` bottom-right. Titles always go below the image.
- Images keep their colours in dark mode. No dimming filters.

## Components

Components are in `components/` (React 18, global `window.Still`, styles in `components/bundle.css`). Each has a guideline and a live preview.

- **Actions:** `Button`, `IconButton`, `ActionPill`, `ActionBar`.
- **Navigation:** `TopBar`, `BottomNav` (phones), `NavRail` (600px and wider), `Tabs` / `TabPanel`, `SegmentedControl`.
- **Content:** `SectionHeader`, `ListRow` (with `Thumbnail`), `ListRowSkeleton` / `Skeleton`, `QuickAction`, `Card`, `CourseCard`, `ContinueCard`, `CardRow`, `Media`, `ContentCover` (the drawing for items with no picture), `Avatar`.
- **Selection and input:** `Chip`, `Switch`, `Checkbox`, `Radio` / `RadioGroup`, `SearchField`, `SearchBar` / `SearchSuggestions` / `Highlight` / `ChipRow`, `TextField`, `OtpField`, `SelectField`.
- **Learning:** `LessonRow`, `ChapterGroup`, `DownloadButton`, `VideoPlayer`, `PlaybackSettings`, `Reader` (notes and PDFs), `DateStrip`, `ScheduleRow`.
- **Tests:** `ExamCard`, `QuestionHeader`, `AnswerOptions`, `NumericAnswer`, `QuestionPalette`, `TestTimer`, `QuestionStats`, `SolutionBlock`, `ResultSummary`.
- **Practice:** `MasteryLevel`, `TopicRow`, `Flashcards` (with `.Summary`), `QuestionList` for practice quizzes, and `SavedQuestionRow` for mistakes and saved questions.
- **Exam calculator:** `ExamCalculator`, only where the real exam has one (CAT basic, GATE scientific).
- **Uploads:** `PhotoUpload` for answer sheets and doubt photos. Photos are saved on the phone first, so they are never lost.
- **Batches:** `BatchSwitcher`, only for students in two or more batches.
- **Motivation:** `Leaderboard` (opens on the student's own position; no podium) and `Streak` (a flame that is lit once today's study is done; rest days keep the streak).
- **First launch:** `Onboarding`: three slides at most, Skip always available, the institute's pattern as artwork.
- **Certificates:** `Certificate` (the A4 document; one layout for app and PDF) and `CertificateCard` (preview, Download PDF, Share; or progress towards it).
- **More content:** `Banners` (Home promos; swipe, no auto-play), `NoticeRow` (the notice board), `Disclosure` (FAQs and expandable sections).
- **Feedback and fields:** `Callout` (a message inside the page), `RatingPrompt` (rate a class), `DateField` (date and time with the phone's own picker).
- **Feedback:** `StatusPill`, `ProgressBar`, `ProgressRing`, `StepIndicator`, `Snackbar`, `EmptyState`.
- **Overlays:** `BottomSheet`, `Dialog`, `Menu`, `InfoTip`.
- **AI:** `AiMark`, `AiAnswer` (with `.Source`, `.Feedback`, `.Thinking`), `ChatMessage`, `AiComposer`, `Transcript`, `KeyMoments`, `InsightCard`, `HintSteps`.
- **Live and doubts:** `LiveBadge`, `LiveCard`, `LiveChat`, `LivePoll`, `DoubtRow`; `VideoPlayer` has a `live` mode.
- **Patterns:** `PatternSurface` (31 patterns: 6 scenes, 4 ideas, 21 geometric; tones soft · plain · bold; fades) and `Moments` (20 festival and national-day backgrounds selected by date).
- **Notifications and account:** `NotificationRow`, `ListSection`, `ProfileHeader`, `StatRow`, `DeviceRow`.
- **Offline and states:** `StorageMeter`, `ConnectionBanner`, `SystemState`; `LessonRow offline`; more `DownloadButton` states.
- **Sign in and buying:** `ResendCode`, `PriceTag`, `PlanOption`, `ComparisonTable`, `CouponField`, `OrderSummary`, `ResultPanel`.

Build a screen from `SectionHeader` + content on `surface`, separated by `space-10`. Use `Card` only when a group is one object.

Components have no outer margin; the screen supplies `margin-screen` and the gaps.

## Name and logo

The system name is written **still.** in lowercase, with the full stop, and set in Satoshi Medium. There is no logo mark. In the product, each institution's own logo is used instead.
