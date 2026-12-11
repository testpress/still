**Clarity through restraint.** A design system by Testpress.

*Quiet in appearance. Tactile in interaction.*

still. is the visual language of Testpress's white-labelled mobile LMS. Every institution sees its own colour, but the structure underneath is always the same: a quiet, white, typography-led interface where **space does the grouping**.

It covers foundations (colour and institutional theming, type, spacing, radii, surfaces, elevation, composition), the Phosphor icon set, and a React component library exposed as `window.Still`.

## Start here

- **Developers:** open *Start here → GettingStarted*. Tokens are the source of truth; native token files (Flutter, Compose, SwiftUI) and the institute-theming script are in `exports/`.
- **Everyone:** *Start here → Accessibility* — contrast (measured), text size, touch, screen readers, and how to test.

## The governing principle

**Spacing first, surfaces second, borders last.**

When two things need to be told apart, reach for these in order and stop at the first one that works:

1. **Space.** Put more space *between* groups than *within* them. Most of a screen should be separated by nothing but `space-10` gaps on `surface`.
2. **Surface.** If a set of items must read as one unit (a summary, a settings cluster, a selectable tile), place it on `surface-secondary` or `surface-accent` with `radius-lg`. No border.
3. **Border.** Only when space and surface both fail — usually long, dense lists — add a 1px `border-subtle` hairline *between* rows. Never draw a box around a group.

Cards are allowed when they serve a purpose (a thing you can tap as a whole, a thing that holds state). They are never the default way to make a section.

## Content fundamentals

- **Sentence case** everywhere: titles, buttons, tabs. "Continue learning", not "Continue Learning".
- **Plain and direct**, second person: "Your tests", "You scored 72%". No exclamation marks in system copy.
- **No emoji** in product UI. Status is a word ("Overdue", "Completed") plus colour, never colour alone.
- **Numbers are Indian-formatted**: ₹1,20,000 · 2 December · 9:09 pm.
- Keep labels short enough to fit two lines at `label` under a 64px tile.

## Colour

The palette is almost entirely neutral. Colour is reserved for the institution's accent and for status.

- Screen background is always `surface`: pure white in light, a cool near-black (#0f1216) in dark. Never tint the whole screen.
- Cool neutral `surface-secondary` is the only grouping fill for neutral content; `surface-tertiary` is its pressed or nested state.
- Text uses three inks: `ink` for what you read first, `ink-secondary` for what explains it, `ink-tertiary` for metadata. Don't introduce a fourth grey.
- `ink-tertiary` is for small text on `surface`, `surface-secondary` and `surface-accent` only; on `surface-tertiary` use `ink-secondary`.
- Status pairs: `success` / `success-subtle`, `warning` / `warning-subtle`, `danger` / `danger-subtle`. Status colours are fixed — they never follow the institution.
- Destructive buttons add `danger-pressed` (ledge and pressed fill), `on-danger` (label on a danger fill: white in light, a deep red in dark — the same idea as `on-accent`) and `danger-subtle-pressed`.
- Interactive outlines that are a control's only edge use `border-control` (3:1). Decorative outlines use `border-default`.
- **One exception: the streak flame.** `flame-outer`, `flame-mid` and `flame-core` are real flame colours, used only by `Streak.Flame`. Fire has to look like fire. Never use them for text, buttons or anything else.

## Dark theme

Dark is a selected palette, not an inversion. Every colour token has its own dark value, checked against the same contrast rules as light.

- **Higher means lighter.** `surface` #0f1216 (the page) → `surface-secondary` #1a1e24 (groups) → `surface-raised` #22272e (sheets, dialogs). Shadows barely show on dark, so lightness carries elevation; shadows are deepened as a supporting cue. Never pure black — it smears on OLED screens while scrolling and makes white text glare.
- **Inside a sheet**, grouped blocks on `surface-secondary` read as recessed wells — that is intended.
- **Text** is off-white, never pure white. Headings and labels use `ink` (#eef1f5); reading paragraphs use `ink-body` (#d9dee6), a touch dimmer, so headings stay brightest and long text doesn't glare. `.st-content` applies it automatically.
- **Colours are desaturated.** Vivid hues vibrate against dark backgrounds: the accent is a pastel with chroma ≤ 0.10 (OKLCH), status colours at about 0.105–0.125, and chart hues are eased by about 20%, each re-checked for contrast and colour-blind separation.
- **Accent becomes a soft pastel** of the brand hue (L 0.80) with a **deep same-hue label** (`on-accent`, e.g. navy on light blue) — warm, crisp (≥ 7:1) and never muddy. The ledge (`accent-pressed`) is a mid-tone of the same hue.
- **Outlined buttons stay unfilled** and switch to an `accent` label with a brighter outline (`ink-button`, `border-button`). A white label inside a faint outline reads as text on a dark screen; an accent label reads as an action.
- **Status colours** are lighter and their subtle backgrounds are deep tints, so pills keep their meaning.
- **Charts**: the categorical hues are re-stepped and desaturated for the dark surface and re-validated; `chart-neutral` gets darker so "you" still leads; the sequential ramp runs dark → light (low → high).
- `surface-inverse` flips: snackbars and tooltips are light on a dark screen.
- Follow the system setting by default; offer Light / Dark / System in settings.

## Institutional theming

An institution supplies **one brand colour**. A single formula derives every accent token for both themes; nobody picks them by hand. The formula ships as code — `Still.theme.derive(brand)` returns the tokens, `Still.theme.apply(brand)` writes them as CSS variables, and `Still.theme.check(tokens)` reports every contrast pair it guarantees. Native apps port the same steps.

All steps work in **OKLCH** on the brand's hue H; chroma is reduced automatically wherever a colour would fall outside sRGB. Lb and Cb are the brand's own lightness and chroma.

| Token | Light | Dark |
| --- | --- | --- |
| `accent` | Brand, lightness lowered in 0.005 steps until **4.5:1 on `surface-secondary`** (so also on white and under white text). | **Soft pastel**: L 0.80, C ≤ 0.10. Glows on dark without vibrating. |
| `on-accent` | White. | **Deep shade of the same hue**: L 0.27, C ≤ 0.11 — lowered further until ≥ 7:1 on the fill. Never neutral black. |
| `accent-pressed` (ledge) | accent L − 0.07 (or + 0.07 if accent L < 0.35). | Mid-tone: L 0.71, C ≤ 0.11. |
| `surface-accent` | L 0.965, C ≤ 0.025 | L 0.30, C ≤ 0.06 |
| `surface-accent-strong` | L 0.925, C ≤ 0.05 | L 0.40, C ≤ 0.085 |
| `surface-accent-pressed` | L 0.88, C ≤ 0.07 | L 0.46, C ≤ 0.095 |
| `accent-ink` | L min(accent − 0.06, 0.42), accent's C | L 0.86, C ≤ 0.08 |
| `chart-you` | = accent, lifted to L 0.45 if darker | L 0.68, C 0.10–0.14 (the pastel is too bright among chart hues) |
| `chart-seq-100…700` | L 0.95 → 0.34, C clamped 0.08–0.16, eased at the light end | L 0.25 → 0.85, C ≤ 0.14 |
| `highlight` (marked for review) | **Macaw yellow** `#f2c41a` — unless the brand's hue is within 45° of it (orange, amber, gold, lime): then a deep shade of the brand, L 0.40. An institution may pass its own. | Macaw yellow, or a light tint of the brand, L 0.86 |
| `on-highlight` | Whichever of a deep same-hue ink or white reads better on it (≥ 4.5:1) | Same rule |

**Guaranteed pairs** (checked for any brand colour — tested on blue, saffron, green, maroon, teal, yellow, purple, neon green, grey and black):

- Light: accent 4.5:1 on `surface-secondary`; white on accent 4.5:1; `accent-ink` 4.5:1 on every accent tint; `ink-tertiary` 4.5:1 on `surface-accent`.
- Dark: `on-accent` ≥ 7:1 on the accent; accent 4.5:1 on the page; the ledge 3:1 on the page; `accent-ink` 4.5:1 on every accent tint.
- Both: `on-highlight` 4.5:1 on `highlight`; dark `highlight` 3:1 on the page.

**Why macaw yellow.** Blue with a bright yellow eye ring is the hyacinth macaw's palette — the yellow sits beside blue, purple, green, teal and most reds without fighting them. When the brand is itself yellow-orange, yellow would disappear into it, so the formula switches to the brand's own deep shade. Override with `Still.theme.derive(brand, { highlight: '#hex' })`.

Rules:

- Only the accent tokens above, `highlight` / `on-highlight`, and `focus-ring` (which aliases `accent`) change per institution. Neutrals, inks and status colours never do.
- Use the accent sparingly: one primary action per screen, links, active states, progress. A screen that is mostly accent has lost its hierarchy.
- An institution whose brand is green or red still gets fixed status colours. Status is always labelled, so it cannot be confused with the accent.
- Grey or black brands work (the formula yields a neutral accent) but lose the institutional feel — suggest the institution's secondary colour instead.
- The institution's logo sits on `surface`; never place it on an accent fill.

## Charts

Charts follow the same quiet rules as the rest of the interface: thin marks, horizontal grid lines only (`chart-grid`), one baseline (`chart-axis`), and every label in the text inks — never in the series colour.

**Colour by the job it does**

| Job | Tokens | Rule |
| --- | --- | --- |
| You vs others | `chart-you`, `chart-neutral` | The student's own data takes the institution accent; class average, topper or last attempt stays grey. The most common LMS chart — use this before reaching for categories. |
| Categories (subjects, sections) | `chart-1` … `chart-6` | Assign in this fixed order, never cycled. The order keeps neighbours apart for colour-blind readers. More than six series → fold the rest into "Other" or split the chart. Scatter and dot plots: at most three. |
| Magnitude (heatmaps, practice calendar) | `chart-seq-100` … `chart-seq-700` | One hue, light → dark, derived from the accent. Ordinal steps (tiers, levels) start at `chart-seq-300`. |
| Change, above/below average | `chart-div-neg` … `chart-div-pos` | Orange ↔ blue with a grey midpoint. Never red ↔ green. |
| Pass / fail, thresholds | `success`, `warning`, `danger` | Status colours keep their meaning — never used as "series 4". Always with an icon and a word. |

**Marks**

- Bars: 18–26px wide, 4px rounded ends at the data edge only, square at the baseline; 2px gap between neighbouring bars and stacked segments.
- Lines 2px; end-point markers 9px with a 2px `surface` ring. Label the last point directly ("You 74"), not every point.
- Two or more series always get a legend above the chart; up to four are also labelled directly.
- One y-axis per chart. Two measures with different scales are two charts.
- Every chart has a hover/tap tooltip (`surface-inverse`, `radius-md`) and an accessible description; offer a table view for `chart-6` and `chart-neutral`, which sit below 3:1.
- A single headline number is a stat (`display`), not a chart.

## Typography

One family: **Satoshi**, in Regular (400) and Medium (500). There is no bold — hierarchy comes from size, weight step and ink, not heaviness.

- Screen titles use `headline` at regular weight; section headings use `title-l`.
- A list row is `item` (Regular, in `ink`) over `body` (in `ink-secondary`), with `body-s` metadata in `ink-tertiary`. A single card or tile title uses `title-s` (Medium).
- Reading content (lessons, questions) is `body-l`. Never set paragraphs below `body`.
- **Medium (500) is for what you read as a name or act on**: headings, single card titles, button labels, chips, links, status pills, and the *active* item in navigation and segmented controls.
- **Regular (400) for everything descriptive or repeated**: list-row titles (`item`), trailing amounts, body text, metadata, `caption` (quick-action captions, text-field labels), and *inactive* navigation and segment labels. Anything repeated across a grid stays Regular — eight Medium captions in a row read as noise.
- Buttons use `label-l`; chips, links and active tabs use `label`; status pills use `body-s` size at Medium (13px/500) — the one repeated element that stays Medium, because it's a signal you scan for and thin coloured strokes lose their hue; badges use `label-s`; quick-action captions and field labels use `caption`.
- `display` is for one hero figure per screen at most (a score, a rank, an amount). Use tabular figures for numbers that update.
- Never pair two styles that differ by only one step on the same line of hierarchy; skip a step so the difference is obvious.

### Indian scripts

Satoshi covers Latin only. `--font-sans` continues with Noto Sans Devanagari, Tamil, Telugu, Kannada, Malayalam, Bengali, Gujarati, Gurmukhi and Oriya, so every style falls back glyph by glyph to a face designed to sit beside it. Native apps use the platform's Noto faces on Android and the system Indian-script fonts on iOS.

- Mark content with its language (`lang="hi"`, `"ta"`…), including user-generated text such as names and answers when the language is known.
- **No letter-spacing** on Indian scripts: any tracking breaks the headline bar of Devanagari, Bengali and Gurmukhi and crowds conjuncts. The component styles reset it automatically for tagged content.
- **Taller line heights** for marks above and below the line: body-l 28, body 24, body-s 22; titles and labels gain 4–8px. Applied automatically for tagged content.
- Keep the same size and weight as Latin — don't enlarge Indian scripts to "match"; Noto is already drawn to Satoshi's proportions.
- Mixed rows are fine (English title, Hindi subtitle). Don't mix scripts within a single word or label.
- Numbers stay in Western Arabic digits unless the institution asks for native digits.

### Text size settings

Students may turn up the phone's text size. still. supports it fully.

- Set every size in `sp` (Android) or with Dynamic Type (iOS) so it scales.
- Support up to 200%. Above 130%, `display` and `headline` stop growing; reading text keeps scaling.
- Containers grow with their text: buttons and fields get taller, rows wrap to more lines. Never clip or shrink text to fit.
- Primary button labels never truncate. At large sizes, side-by-side buttons stack vertically.
- Bottom navigation labels stay one line; if they can't, hide labels and keep icons with accessible names.

### Maths and science

Formulas are written in LaTeX and rendered with **KaTeX** (with the mhchem extension for chemistry). Wrap lessons, questions and explanations in `.st-content`.

- **All mathematics in LaTeX**, even a single variable. Variables italic; units, functions and chemical symbols upright.
- KaTeX is scaled to `math-scale` (1.12em) so its x-height sits level with Satoshi.
- **Number + unit** with a thin non-breaking space: `9.8\,\text{m/s}^2`. SI units; real minus, times and degree signs, never hyphens, "x" or "deg".
- **Inline** maths for short expressions in a sentence; **display** maths for fractions, sums, matrices or more than one operator.
- Display maths is left-aligned with the text, `space-4` above and below, and **scrolls sideways when too wide — never shrink it**.
- **Figures** fill the reading column up to `figure-max-height` (320px) and open full screen on tap. Draw in `ink` and `accent`; grid lines in `border-subtle`; captions in `body-s`/`ink-tertiary`.
- **Tables** (`.st-table`): header in `label`/`ink-secondary` with units in brackets, numbers right-aligned in tabular figures, `border-subtle` hairlines between rows.
- In Indian-language questions, only the prose changes script; mathematics stays Latin.
- Render with MathML output so screen readers can speak formulas; give every figure alt text that states what it shows.

## Spacing and layout

Everything sits on a **4-point grid**. Use only the spacing tokens.

- Horizontal screen margin is `margin-screen` (20px) on every screen. Headings, rows and the first item of a horizontal scroller all align to it; scrollers bleed off the right edge to hint at more.
- **Within** a group: `space-1` to `space-4`. **Between** groups in a section: `space-6`. **Between** sections: `space-10`. Above the first section on a top-level screen: `space-12`.
- The gap between groups must be at least twice the gap inside them. If it isn't, the eye can't tell where one group ends.
- Section heading to its content: `space-4`.
- **Measure to what the eye sees, not to boxes.** The 48px `Tabs` bar already carries about 14px of space above its labels — don't add a full section gap on top of it, or the margin doubles. Put the bar `space-2` (8px) below the content above, so the labels land about `space-6` (24px) away. A row of chips belongs to the block above it: `space-4` (16px).
- Quick-action grids are four columns of 64px tiles with captions below at `space-2`.
- Content that scrolls under a bottom navigation ends with `space-16` of empty space.

## Layout across window sizes

Layout follows the **width the app actually has**, not the device, so split-screen, foldables and tablets all behave correctly.

| Window class | Width | Columns | Margin | Navigation | Panes |
| --- | --- | --- | --- | --- | --- |
| Compact | under `bp-medium` (600px) | 4 | `margin-screen` 20px | `BottomNav` | One |
| Medium | 600–839px | 8 | `margin-medium` 32px | `NavRail` | One, wider |
| Expanded | `bp-expanded` (840px) and up | 12 | `margin-expanded` 40px per pane | `NavRail` | List + detail |

- **Never scale type, spacing or touch targets up on tablets.** Extra width buys more columns and panes, not bigger things.
- **Reading text** (lessons, explanations, question stems) is capped at `reading-width` (680px) and centred in its pane.
- **Grids:** cards go 1 → 2 → 3 columns across the classes, `gutter-compact` 16px on phones and `gutter-wide` 24px from 600px. Quick actions keep 64px tiles and grow to 8 per row instead of stretching.
- **List–detail** from 840px: a `list-pane-width` (360px) list beside the detail. The selected row uses `surface-accent`. Panes are separated by space and a single `border-subtle` hairline — never two cards side by side.
- **Tests on expanded windows:** the question sits in the reading column; the question palette moves from a bottom sheet into a side pane.
- **Sheets** from 600px are centred and capped at `sheet-max-width` (640px); **dialogs** grow to 400px. On expanded windows prefer a side pane over a sheet for anything longer than a short choice.
- **Landscape phones** stay compact: no rail, and video goes full screen.
- **`--page-margin`** is the content margin of the pane you're in. Edge-to-edge pieces (`Tabs`, `CardRow`, `ChipRow`) bleed by it. It defaults to `margin-screen`; a medium or expanded layout sets it on its content wrapper (`--page-margin: var(--margin-expanded)`).
- Media queries can't read custom properties: use 600px and 840px literally, with a comment naming the token.

## Corner radii

Soft, but not bubbly. Radii stay small and close together (6 · 12 · 14 · 16) so shapes read as precise rather than inflated.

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

Vary surfaces across a screen the way the reference does: plain white for lists, a cool block for a cluster, tinted tiles for actions. Repeating the same card treatment for every section is the pattern to avoid.

## Elevation

Shadows mean **floating above the scroll plane**. In-flow content is always `elevation-0`.

- `elevation-1`: the floating action pill, a sticky header once content scrolls under it.
- `elevation-2`: bottom sheets, always with `scrim` behind.
- `elevation-3`: dialogs and menus.
- Never use a shadow to make a card "pop", and never combine a shadow with a border.
- Stacking order uses the `layer-*` tokens: content, sticky, nav, floating, sheet, dialog, snackbar — lowest to highest. Snackbars sit above everything so confirmations are never hidden.

## Borders

- Weights come from the `stroke-*` tokens: `stroke-hairline` 1px, `stroke-control` 1.5px for checkboxes, `stroke-focus` 2px for focus and error states.
- `border-subtle`, 1px, between rows in long dense lists only, inset to start at the text (not the icon) and end at `margin-screen`.
- `border-default` outlines neutral secondary buttons and unselected chips.
- `border-control` outlines text fields and checkboxes.
- No borders around sections, cards or surfaces.

## Motion

Calm and physical: elements decelerate into place like light objects, with no bounce or overshoot. Motion explains where something came from — it never decorates.

- Small state changes: `duration-short` with `ease-standard`.
- Tactile press: `duration-instant` down, `duration-release` back up.
- Sheets and dialogs enter with `duration-medium` + `ease-enter` and leave with `duration-exit` + `ease-exit`.
- Honour the OS reduced-motion setting: replace movement with a `duration-short` crossfade.

### Screen transitions

| Moment | Transition | Timing |
| --- | --- | --- |
| **Going deeper** (list → course → lesson) | **Push:** the new screen slides in from 25% to the right while fading in; the old one stays put underneath. | `duration-long`, `ease-standard` |
| **Going back** | **Pop:** the previous screen returns from 8% to the left while fading in. Back is quicker than forward. | `duration-medium` |
| **Switching top-level places** (BottomNav, NavRail) | **Fade through:** the old screen fades out, the new one fades in from 98% scale. No sliding — these are peers, not a sequence. Each place keeps its scroll position. | `duration-medium` |
| **Switching tabs** | Content crossfades; the underline slides. | `duration-short` / `duration-medium` |
| **Next question in a test** | A crossfade with a 16px nudge in the direction of travel — fast enough never to slow a student down. | `duration-short` |
| **Sheets, dialogs, menus** | Rise or grow from where they belong; leave faster than they came. | see above |
| **Video to full screen** | The OS rotation; the player's controls fade back in once it settles. | `duration-medium` |

### Loading and changing content

- **Under 300ms, show nothing.** After that, a skeleton in the final shape; when content arrives it fades in over `duration-short`. Nothing jumps.
- **Images** fade in over `duration-medium` on their grey block.
- **Adding to a list:** the row opens its space and fades in (`duration-short`). **Removing:** it collapses (`duration-exit`) and a Snackbar offers Undo.
- **Numbers that change** (counts, scores, progress) update in place — progress bars and rings ease to the new value over `duration-medium`; text never counts up.
- **Never animate the test timer**, prices, or anything someone must read under pressure.

## The tactile primary

Quiet doesn't mean everything is flat — it means every visual element justifies its presence. The surrounding interface stays calm so that the one action that matters can feel physical.

- The `primary` button carries a 3px `ledge` in `accent-pressed`, drawn inside its 48px height. On press the face sinks into it in `duration-instant` and settles back in `duration-release`. No bounce, no gradient, no drop shadow.
- Pair it with a light haptic tap on press.
- Use it for commitment actions only: start, resume, continue, submit, join, pay. **One tactile button in view at a time**; repeated actions in lists and cards use `tonal`.
- Everything else — secondary actions, filters, navigation, settings, admin — stays flat.

## States and focus

- **Overlays** (sheets, dialogs, menus): focus moves in, stays in, and returns to what opened them; Escape closes; the page behind doesn't scroll. They leave faster than they arrive (`duration-exit`, `ease-exit`).
- Pressed fills on rows and cards bleed **8px** around the content, with corners at the inner radius + 8 so they stay concentric. Only the element's own button presses it — a nested icon button presses itself. (iOS needs a touch listener for pressed states; the bundle adds one.)
- Pressed: the tactile primary sinks into its ledge; neutral fills step to `surface-tertiary`; tinted fills to `surface-accent-strong`.
- Focus (keyboard, switch access): 2px solid `focus-ring`, offset 2px, following the control's radius.
- Disabled: `ink-disabled` text, fills drop to `surface-secondary`, no shadow.
- **Tap targets are at least 48 × 48px**, even when the visible control is smaller (a 22px checkbox, a 20px icon). For labelled controls the whole row is the target.

## Iconography

Icons come from **Phosphor** (phosphoricons.com, MIT licence). The curated set lives in `assets/Icons` and in the `Icon` component.

- Use the **Regular** weight everywhere. Its 1.5px-equivalent stroke matches Satoshi's regular weight.
- **Fill** marks "on": the active item in `BottomNav` and `NavRail`, and a toggled-on `IconButton` (bookmarked, saved). The one exception is video play/pause, which is solid everywhere people watch video. No other weights (thin, light, bold, duotone).
- Sizes are tokens: `icon-lg` 24px default; `icon-xl` 28px inside 64px quick-action tiles; `icon-md` 20px in large buttons and fields; `icon-sm` 16px in chips and pills.
- Icons take the colour of the text they accompany: `ink`, `ink-secondary`, or `accent-ink` on accent surfaces.
- Icons support labels; they rarely replace them. An icon-only control is an `IconButton` with a `label`.
- **One meaning per icon**, across every institution's app: `hand-palm` is raise hand, `push-pin` is pinned, `flag` is mark for review, `bookmark-simple` is save for later, `star` is rating, `thumbs-up` / `thumbs-down` is feedback on AI answers, `chalkboard-teacher` is ask a teacher.
- **AI has no icon.** No `sparkle`, no magic wand. AI is marked with the text "AI" (`AiMark`). The `Icon` component guide lists them.
- No emoji or illustrations in their place. To add an icon, take it from Phosphor in Regular weight — never mix in another family. The `Icon` guide has the five steps.

## AI

AI is a helper inside the app, not a feature with its own look. **Same surfaces, type, spacing and colours as everything else.**

**Who said it is always clear.** Anything written by AI carries the small text mark "AI" (`AiMark`) and, where it can, its sources ("From your course · Equations of motion · 12:30"). Teacher content never carries it. AI never imitates a teacher's name or photo.

**No AI look.** No sparkles or wand icons, no purple, no gradients, no glow, no shimmer on finished text, no typing animation beyond a plain caret.

**Where it helps**
- *Watching:* `Transcript` (tap to jump, search), `KeyMoments` summary, translated captions, "Ask about this moment".
- *After a test:* "Why your answer was wrong" (`AiAnswer` above the teacher's solution), test analysis (`InsightCard`s: one finding, its evidence, one action), next steps.
- *Doubts:* AI answers first, a teacher is one tap away ("Ask a teacher" on every answer); photo of a question in.
- *Practice:* hints in steps, "Similar question", adaptive sets.

**Where it never goes**
- **During a live test.** No hints, chat or explanations until the test is submitted.
- **In place of the teacher's solution.** AI explains *your* mistake; the solution stays the teacher's.
- **As certainty about the future.** No rank or readiness predictions stated as fact.

**Behaviour**
- Thinking says what it's doing in plain words ("Reading Lesson 4…"). Streaming can always be stopped. Errors say what happened and give one way out.
- Every finished answer has feedback (helpful / not helpful → one-tap reason) and a one-line caveat: "AI can make mistakes. Check the working."
- Limits are stated before they bite ("7 questions left today"), never as a surprise wall.
- Maths in AI answers renders like everywhere else (`st-content`, KaTeX).

## Offline and errors

Students learn on shared phones, patchy mobile data and trains. Assume the connection will drop.

- **Downloads always work.** Offline, everything downloaded stays usable; the rest says "Needs internet" in place. No pop-ups.
- **A line, not a wall.** Connection changes are a `ConnectionBanner` under the top bar. Full-screen `SystemState` only when the screen has nothing to show.
- **Blame the system.** "Something went wrong on our side" — never "Invalid request" or a bare error number.
- **Never lose work.** Answers, notes and progress save on the phone first and sync later.
- **Retry on its own** when the connection returns.
- **One blocking screen:** Update required. Everything else has a way back.

## Patterns

When a screen needs a little brand texture — a drawer header, a section band, a promo strip — use a `PatternSurface`, not an illustration.

- **31 patterns, all from the accent:** six *scenes* — scattered line drawings of study things (study, science, maths, campus, exam, doodles) — four *ideas* with a meaning (ripple, building blocks, pixels, knowledge network) and 21 geometric ones. Each is a black tile used as a mask; the institute's colour fills it. No new colours, ever.
- **Three tones:** soft (accent tint), plain (white, faint), bold (accent ground).
- **Fades keep text clean:** the pattern fades out on the side where text sits.
- **One pattern per app** is a brand choice; **one patterned surface per screen** is the limit.
- **Never behind learning content** — questions, solutions, tests, forms, chat or lists stay on plain surface.

## Moments

Festivals and national days get their own background for a few days — automatically. `Moments` is a `PatternSurface` that picks its pattern by date.

- **20 moments:** New Year, Makar Sankranti, Pongal, Republic Day, Holi, Eid al-Fitr, International Women's Day, Tamil New Year, Easter, Eid al-Adha, Independence Day, Onam, Ganesh Chaturthi, Teachers' Day, Navratri · Dussehra, Ayudha · Saraswati Puja, Diwali, Guru Nanak Jayanti, Children's Day, Christmas.
- **Same rules as patterns:** one colour (the accent), line drawings, light and dark. No deities, no people, no multicolour.
- **Short and on time:** on from a day or three before, off after the day. Christmas is not up in November.
- **Regional ones need a region:** Pongal, Tamil New Year, Onam and Ayudha Puja show only where the institute is.
- **Institutes choose:** any moment can be turned off. Religious moments should be a switch in the institute's settings.
- **Dates are data:** lunar dates move every year, and the Eids depend on the moon being sighted. Confirm them each year and push them from the backend.
- **Where:** drawer header and home greeting band. Never on learning or test screens.

## Imagery

Images are content, not decoration. Course covers, lesson thumbnails and teacher photos — never stock filler or illustration for its own sake.

- **Three proportions**, as tokens: `ratio-video` 16:9 (course covers, lesson thumbnails — the default), `ratio-cover` 3:4 (books, notes, test-series covers), `ratio-square` 1:1 (teacher photos, institute logos). Images are cropped to fit (`object-fit: cover`), never stretched.
- **Corners:** `radius-md` for covers in cards, `radius-sm` for list thumbnails.
- **While loading:** a `surface-tertiary` block in the final proportion, pulsing slowly; the image fades in over `duration-medium` when it arrives. Nothing shifts.
- **If it fails:** the grey block stays, with a quiet icon in `ink-tertiary` (`graduation-cap` for courses, `play` for lessons). Never a broken-image glyph.
- **Edge:** a 1px `media-edge` line inside every image, so a white diagram doesn't melt into a white screen, or a dark photo into a dark one. It should be felt, not seen.
- **Text over images:** only small badges — a `StatusPill` in the top-left corner, or a duration on `media-scrim` bottom-right. Titles always sit below the image, never on it.
- Images keep their colours in dark mode. No dimming filters.

## Components

Components live in `components/` (React 18, global `window.Still`, styles in `components/bundle.css`). Each has a guideline and a live preview.

- **Actions:** `Button`, `IconButton`, `ActionPill`, `ActionBar`.
- **Navigation:** `TopBar`, `BottomNav` (phones), `NavRail` (600px and wider), `Tabs` / `TabPanel`, `SegmentedControl`.
- **Content:** `SectionHeader`, `ListRow` (with `Thumbnail`), `ListRowSkeleton` / `Skeleton`, `QuickAction`, `Card`, `CourseCard`, `ContinueCard`, `CardRow`, `Media`, `Avatar`.
- **Selection and input:** `Chip`, `Switch`, `Checkbox`, `Radio` / `RadioGroup`, `SearchField`, `SearchBar` / `SearchSuggestions` / `Highlight` / `ChipRow`, `TextField`, `OtpField`, `SelectField`.
- **Learning:** `LessonRow`, `ChapterGroup`, `DownloadButton`, `ExamCard`, `QuestionHeader`, `AnswerOptions`, `NumericAnswer`, `QuestionPalette`, `TestTimer`, `QuestionStats`, `SolutionBlock`, `VideoPlayer`, `PlaybackSettings`, `Reader` (notes and PDFs), `ResultSummary`, `DateStrip`, `ScheduleRow`, `ExamCalculator` (only where the real exam has one — CAT basic, GATE scientific).
- **Uploads:** `PhotoUpload` — answer sheets and doubt photos; saved on the phone first, never lost.
- **Batches:** `BatchSwitcher` — only for students in two or more batches.
- **Motivation:** `Leaderboard` (opens around you; no podium), `Streak` (a small real flame, lit and flickering once today is done; rest days keep it).
- **First launch:** `Onboarding` — three slides at most, Skip always there, the institute's pattern as art.
- **Certificates:** `Certificate` (the A4 document — one layout for app and PDF), `CertificateCard` (preview, Download PDF, Share; or what's left).
- **More content:** `Banners` (Home promos — swipe, no auto-play), `NoticeRow` (the notice board), `Disclosure` (FAQs and sections that open).
- **Feedback and fields:** `Callout` (a message inside the page), `RatingPrompt` (rate a class), `DateField` (date and time with the phone's own picker).
- **Feedback:** `StatusPill`, `ProgressBar`, `ProgressRing`, `StepIndicator`, `Snackbar`, `EmptyState`.
- **Overlays:** `BottomSheet`, `Dialog`, `Menu`, `InfoTip`.
- **AI:** `AiMark`, `AiAnswer` (with `.Source`, `.Feedback`, `.Thinking`), `ChatMessage`, `AiComposer`, `Transcript`, `KeyMoments`, `InsightCard`, `HintSteps`.
- **Live and doubts:** `LiveBadge`, `LiveCard`, `LiveChat`, `LivePoll`, `DoubtRow`; `VideoPlayer` has a `live` mode.
- **Patterns:** `PatternSurface` (31 patterns — 6 scenes, 4 ideas, 21 geometric; tones soft · plain · bold, fades), `Moments` (20 festival and national-day backgrounds that switch on by date).
- **Notifications and account:** `NotificationRow`, `ListSection`, `ProfileHeader`, `StatRow`, `DeviceRow`.
- **Offline and states:** `StorageMeter`, `ConnectionBanner`, `SystemState`; `LessonRow offline`; more `DownloadButton` states.
- **Sign in and buying:** `ResendCode`, `PriceTag`, `PlanOption`, `CouponField`, `OrderSummary`, `ResultPanel`.

Build a screen from `SectionHeader` + content on `surface`, separated by `space-10`. Reach for `Card` only when a group is genuinely one object. Components carry no outer margin; the screen supplies `margin-screen` and the gaps.

## Name and logo

The system is written **still.** — lowercase, with the full stop — and set in Satoshi Medium. There is no drawn mark. In the product, each institution's own logo appears in its place.
