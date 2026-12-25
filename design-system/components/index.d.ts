// still. — component types (documentation). Global: window.Still. Requires React 18 + ReactDOM 18, tokens.css and components/bundle.css.
import type { ReactNode, ReactElement } from 'react';

/** Every icon in the curated set. `-fill` names are the Fill weight, used only for "on" states. */
export type IconName =
  | 'arrow-left' | 'bell' | 'book-open' | 'book-open-fill' | 'trash' | 'bookmark-simple' | 'bookmark-simple-fill'
  | 'calendar-blank' | 'caret-down' | 'caret-left' | 'caret-right' | 'certificate' | 'chart-line-up' | 'chats-circle'
  | 'chats-circle-fill' | 'check' | 'check-circle' | 'clipboard-text' | 'clock' | 'currency-inr'
  | 'dots-three-vertical' | 'download-simple' | 'eye' | 'eye-slash' | 'exam' | 'exam-fill' | 'file-text'
  | 'funnel-simple' | 'gear-six' | 'graduation-cap' | 'house' | 'house-fill' | 'info' | 'lightbulb' | 'lock-simple'
  | 'magnifying-glass' | 'minus' | 'notebook' | 'pause' | 'play' | 'play-circle' | 'plus' | 'question' | 'receipt'
  | 'share-network' | 'sign-out' | 'timer' | 'trophy' | 'user-circle' | 'user-circle-fill' | 'video-camera'
  | 'warning-circle' | 'x' | 'x-circle' | 'flag' | 'star' | 'pencil-simple' | 'upload-simple' | 'arrow-clockwise'
  | 'wifi-slash' | 'caret-up' | 'camera' | 'paperclip' | 'image' | 'arrow-right' | 'headphones' | 'translate'
  | 'sort-ascending' | 'flag-fill' | 'star-fill' | 'clock-counter-clockwise' | 'arrow-up-left' | 'arrow-circle-down'
  | 'arrow-circle-down-fill' | 'bell-simple' | 'map-pin-fill' | 'arrow-counter-clockwise' | 'closed-captioning'
  | 'closed-captioning-fill' | 'corners-out' | 'corners-in' | 'picture-in-picture' | 'play-fill' | 'pause-fill'
  | 'chat-circle-text' | 'squares-four' | 'users'
  | 'storefront' | 'storefront-fill' | 'shopping-cart-simple' | 'shopping-bag' | 'tag' | 'seal-percent'
  | 'credit-card' | 'wallet';

export interface IconProps {
  name: IconName;
  /** 'fill' exists only for house, book-open, exam, chats-circle, user-circle (active navigation). Default 'regular'. */
  weight?: 'regular' | 'fill';
  /** 16 | 20 | 24 | 28. Default 24. */
  size?: number;
  /** CSS colour, normally a token: 'var(--ink-secondary)'. Defaults to currentColor. */
  color?: string;
  /** Accessible name; omit for decorative icons. */
  title?: string;
  className?: string;
}

export interface ButtonProps {
  /** primary: tactile commitment action, one in view · tonal: secondary emphasis · secondary: outlined neutral · text: low emphasis. */
  variant?: 'primary' | 'tonal' | 'secondary' | 'text';
  /** 'danger' keeps the variant's shape and swaps to danger colours. For deleting, leaving, cancelling something paid. */
  tone?: 'danger';
  /** lg = 48px (default, button-height), md = 40px (button-height-md). */
  size?: 'lg' | 'md';
  /** Holds the face pressed with a spinner and ignores taps. */
  loading?: boolean;
  /** Light vibration on press for primary buttons where the platform supports it. Default true. */
  haptics?: boolean;
  icon?: IconName;
  iconEnd?: IconName;
  fullWidth?: boolean;
  disabled?: boolean;
  type?: 'button' | 'submit';
  onClick?: () => void;
  children: ReactNode;
}

export interface IconButtonProps {
  icon: IconName;
  /** Required accessible label. */
  label: string;
  variant?: 'plain' | 'tonal' | 'accent';
  /** md = 40px (default), lg = 48px. */
  size?: 'md' | 'lg';
  weight?: 'regular' | 'fill';
  /** Makes it a toggle (aria-pressed). On = the Fill version of `icon` in accent, with a light haptic. */
  selected?: boolean;
  /** A different icon for the on state, when the Fill version isn't right. */
  selectedIcon?: IconName;
  /** true = a dot (something new); a number = a count (99+ above 99). Read out with the label. */
  badge?: boolean | number;
  haptics?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}

/** Pinned bottom bar for the screen's one main action. One or two Buttons. */
export interface ActionBarProps { children: ReactNode; }

export interface ActionPillProps { icon?: IconName; onClick?: () => void; children: ReactNode; }

export interface TopBarAction { icon: IconName; label: string; onClick?: () => void; selected?: boolean; badge?: boolean | number; }
export interface TopBarProps {
  title: string;
  /** Shows a back button when provided. */
  onBack?: () => void;
  backLabel?: string;
  /** Two show as icons. With three or more, the first shows and the rest go into a ⋮ Menu. */
  actions?: TopBarAction[];
  /** standard: title in the bar · large: headline below the bar that scrolls away. */
  variant?: 'standard' | 'large';
  /** Content has scrolled under the bar: soft elevation-1 shadow; for large, the small title fades into the bar. Use useScrolled(). */
  scrolled?: boolean;
  /** position: sticky at the top (layer-nav). */
  sticky?: boolean;
}

/** True once the element (or the page) has scrolled past `threshold` px. For large bars, pass the headline height (~48). */
export declare function useScrolled(ref?: { current: HTMLElement | null }, threshold?: number): boolean;

/** Secondary facts behind an (i). Children are InfoTip.Line. */
export interface InfoTipProps { label?: string; icon?: IconName; align?: 'start' | 'end'; defaultOpen?: boolean; children?: React.ReactNode; className?: string; }
export interface InfoLineProps { icon?: IconName; children?: React.ReactNode; }

export interface MenuItem { label: string; icon?: IconName; onClick?: () => void; disabled?: boolean; /** Destructive — goes last, after a divider. */ tone?: 'danger'; }
export interface MenuProps {
  items: Array<MenuItem | { divider: true }>;
  /** Accessible name of the ⋮ button. Default 'More options'. */
  label?: string;
  icon?: IconName;
  /** Which edge the menu lines up with. 'end' (default) for ⋮ at the right of a bar or row. */
  align?: 'start' | 'end';
  defaultOpen?: boolean;
}

export interface BottomNavItem { value: string; label: string; icon: IconName; /** true = dot (something new) · number = count of things waiting for you (99+ above 99). */ badge?: boolean | number; }
export interface BottomNavProps { items: BottomNavItem[]; value: string; onChange?: (value: string) => void; }

/** Same items as BottomNav; use from 600px wide. `header` holds an optional top slot (logo or a primary IconButton). */
export interface NavRailProps { items: BottomNavItem[]; value: string; onChange?: (value: string) => void; header?: ReactNode; }

export interface SegmentedControlProps {
  options: Array<string | { value: string; label: string }>;
  value: string;
  onChange?: (value: string) => void;
  fullWidth?: boolean;
  /** Accessible name for the group, e.g. 'Tests'. */
  label?: string;
}

export interface TabItem { value: string; label: string; /** Shown after the label in ink-tertiary, e.g. 48 lessons. */ count?: number; lang?: string; }

export interface TabsProps {
  items: TabItem[];
  value: string;
  onChange?: (value: string) => void;
  /** Accessible name, e.g. 'Course sections'. */
  label?: string;
  /** Prefix that links tabs to TabPanels. Pass the same value as TabPanel's tabsId. */
  id?: string;
  /** Stick under the top bar while the content scrolls. */
  sticky?: boolean;
}

export interface TabPanelProps { tabsId: string; value: string; current: string; /** Keep hidden panels in the DOM (preserve scroll, video). */ keepMounted?: boolean; /** Swipe the content to change tab with one thumb. */ onSwipe?: (direction: 'next' | 'prev') => void; children: ReactNode; }

export interface SectionHeaderProps { title: string; action?: string; onAction?: () => void; }

/** The types that have a default cover. */
export type ContentType = 'video' | 'live' | 'notes' | 'test' | 'quiz' | 'assignment' | 'post' | 'audio' | 'flashcards' | 'course';

export interface ContentCoverProps {
  /** Default 'course'. */
  type?: ContentType;
}

export interface ThumbnailProps {
  src?: string;
  alt?: string;
  /** Cover shown when there is no picture, or it fails to load. Default 'video'. */
  cover?: ContentType;
  /** Shown bottom-right on media-scrim, e.g. '18:42'. */
  duration?: string;
  /** 0–100 watched; a 3px accent bar along the bottom. */
  progress?: number;
  /** Width in px; height follows 16:9. Default 96. */
  width?: number;
}

export interface ListRowProps {
  /** Icon in a 40px neutral tile. */
  leadingIcon?: IconName;
  /** 16:9 video thumbnail, 96 × 54. */
  thumbnail?: ThumbnailProps;
  /** Custom leading visual, e.g. Avatar. */
  leading?: ReactNode;
  title: ReactNode;
  subtitle?: ReactNode;
  meta?: ReactNode;
  /** Value, StatusPill, icon, or one IconButton (stays tappable above the row). Never a Switch — use `control`. */
  trailing?: ReactNode;
  chevron?: boolean;
  /** Hairline under the row — dense lists only. */
  divider?: boolean;
  /** The row opens something. The whole row becomes one button. */
  onClick?: () => void;
  /** The row toggles a control; the whole row is its label. Switch sits trailing; checkbox and radio lead. */
  control?: 'switch' | 'checkbox' | 'radio';
  checked?: boolean;
  /** Called with the new boolean (switch, checkbox) or this row's `value` (radio). */
  onCheckedChange?: (v: any) => void;
  /** Radio rows: shared group name and this row's value. */
  name?: string;
  value?: string;
  /** The item you're on — playing lesson, current chapter. surface-accent fill, accent-ink title. */
  selected?: boolean;
  /** Genuinely unavailable: greyed, not tappable. Locked-but-buyable content stays enabled with a lock icon. */
  disabled?: boolean;
  lang?: string;
}

export interface MediaProps {
  src?: string;
  alt?: string;
  /** video 16:9 (default) · cover 3:4 · square 1:1 */
  ratio?: 'video' | 'cover' | 'square';
  radius?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** Cover shown when the image fails or is missing. */
  cover?: ContentType;
  /** Without a cover: the icon shown on the grey block when the image fails or is missing. */
  fallbackIcon?: IconName;
  /** Overlays — a StatusPill, a duration. */
  children?: ReactNode;
}

export interface CourseCardProps {
  image?: string;
  imageAlt?: string;
  /** Cover shown when there is no image, or it fails to load. Default 'course'. Set it when the card shows a test, notes or a post. */
  cover?: ContentType;
  title: string;
  /** Teacher · lessons. One line. */
  meta?: string;
  /** One StatusPill over the cover's top-left corner. */
  badge?: ReactNode;
  /** Enrolled: 0–100. Use this or price. */
  progress?: number;
  /** Store: '₹4,999' or 'Free'. */
  price?: string;
  wasPrice?: string;
  onClick?: () => void;
  lang?: string;
  /** Fixed width, e.g. outside a CardRow. */
  width?: number | string;
}

export interface ContinueCardProps {
  image?: string;
  /** Cover shown when there is no image. Default 'video'. */
  cover?: ContentType;
  title: string;
  /** Subject · Lesson n of m · time left */
  meta?: string;
  progress?: number;
  duration?: string;
  onClick?: () => void;
  lang?: string;
}

export interface CardRowProps { children: ReactNode; /** Accessible name, e.g. 'My courses'. */ label?: string; }

export interface SkeletonProps {
  width?: number | string;
  height?: number;
  radius?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  circle?: boolean;
}

export interface ListRowSkeletonProps {
  leading?: 'icon' | 'avatar' | 'thumbnail' | 'none';
  /** Text lines per row, 1–3. Default 2. */
  lines?: number;
  count?: number;
}

export interface QuickActionProps { icon: IconName; label: string; badge?: string; onClick?: () => void; }

export interface CardProps {
  /** secondary: neutral cluster, grey, or white with a shadow when it has onClick · accent: the one featured block on a screen. */
  tone?: 'secondary' | 'accent';
  /** sm 12 · md 16 (default) · lg 20. */
  padding?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  children: ReactNode;
}

export interface AvatarProps { name: string; src?: string; /** 32 · 40 (default) · 56 · 72. */ size?: number; }

/** Solutions review. */
export interface QuestionStatsProps { yourTime?: string; avgTime?: string; /** 0–100 */ correctPct?: number; }
export interface SolutionBlockProps { title?: string; video?: { poster?: string; duration?: string; teacher?: string }; onPlayVideo?: () => void; children: ReactNode; }

export interface ChipProps { selected?: boolean; icon?: IconName; disabled?: boolean; onClick?: () => void; children: ReactNode; }

export interface SwitchProps { checked?: boolean; onChange?: (checked: boolean) => void; label?: string; disabled?: boolean; }

export interface CheckboxProps {
  checked?: boolean;
  /** Partly selected — for a parent "Select all" when only some children are checked. Shows a minus. */
  indeterminate?: boolean;
  onChange?: (checked: boolean) => void;
  label?: string;
  /** Second line in body-s, ink-tertiary. */
  description?: string;
  /** Language of the label, e.g. 'hi', 'ta' — applies Indian-script line heights. */
  lang?: string;
  disabled?: boolean;
  /** Required when there is no label. */
  'aria-label'?: string;
}

export interface RadioProps {
  value: string;
  name?: string;
  checked?: boolean;
  onChange?: (value: string) => void;
  label?: string;
  description?: string;
  lang?: string;
  disabled?: boolean;
  'aria-label'?: string;
}

export interface RadioOption { value: string; label: string; description?: string; lang?: string; disabled?: boolean; }

export interface RadioGroupProps {
  /** The question, shown as the group's caption. */
  label?: string;
  name?: string;
  value?: string | null;
  onChange?: (value: string) => void;
  /** 2–6 options. More than that → a select that opens a bottom sheet. */
  options: RadioOption[];
  /** Shown under the options; also rings every option in danger. Show only after the person tries to continue. */
  error?: string | null;
}

export interface SearchFieldProps {
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Called after the clear (×) button empties the field. Focus stays in the field. */
  onClear?: () => void;
  autoFocus?: boolean;
}

export interface TextFieldProps {
  label?: string;
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  helper?: string;
  /** Replaces helper; turns the field to danger. */
  error?: string;
  icon?: IconName;
  /** Fixed text before the value, e.g. '+91'. */
  prefix?: string;
  /** Fixed text after the value — units, e.g. 'minutes'. */
  suffix?: string;
  /** A FieldAction-sized element at the end. Ignored for type="password", which adds show/hide itself. */
  trailing?: ReactNode;
  /** 'password' adds a show/hide toggle. */
  type?: string;
  /** Text area that grows from `rows` (default 3) to `maxRows` (default 8), then scrolls. */
  multiline?: boolean;
  rows?: number;
  maxRows?: number;
  maxLength?: number;
  /** Show "n / max" under the field. Defaults to on for multiline fields with maxLength. */
  counter?: boolean;
  disabled?: boolean;
  /** Shown on surface-secondary with no edge — for values set by the institute. */
  readOnly?: boolean;
  inputMode?: 'text' | 'tel' | 'numeric' | 'decimal' | 'email' | 'url' | 'search';
  autoComplete?: string;
  name?: string;
  onChange?: (value: string) => void;
}

export interface OtpFieldProps {
  /** Number of digits. Default 6. */
  length?: number;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Called once every box is filled — verify straight away, no extra button needed. */
  onComplete?: (value: string) => void;
  label?: string;
  helper?: string;
  error?: string;
  disabled?: boolean;
  autoFocus?: boolean;
}

export interface SelectOption { value: string; label: string; description?: string; lang?: string; disabled?: boolean; }

export interface SelectFieldProps {
  label?: string;
  value?: string | null;
  options: SelectOption[];
  onChange?: (value: string) => void;
  /** Shown in ink-tertiary until something is chosen. Default 'Choose'. */
  placeholder?: string;
  /** Sheet heading. Defaults to label. */
  sheetTitle?: string;
  helper?: string;
  error?: string;
  disabled?: boolean;
  /** Force search on or off. Default: on above 8 options. */
  searchable?: boolean;
  defaultOpen?: boolean;
  /** Render the sheet in place (previews). */
  inline?: boolean;
}

export interface SearchBarProps {
  value: string;
  onChange?: (value: string) => void;
  onBack?: () => void;
  /** Enter on the keyboard. */
  onSubmit?: (value: string) => void;
  placeholder?: string;
  autoFocus?: boolean;
}

export interface SearchSuggestionsProps {
  query?: string;
  /** Shown while the field is empty. Newest first, up to 5. */
  recent?: string[];
  /** Shown while typing. Up to 5. */
  suggestions?: string[];
  onSelect?: (text: string) => void;
  /** ↖ — copy a suggestion into the field. */
  onFill?: (text: string) => void;
  /** × on a recent search. */
  onRemove?: (text: string) => void;
  onClearRecent?: () => void;
}

export interface HighlightProps {
  text: string;
  query: string;
  /** Suggestions: dim the typed part instead of bolding the match. */
  typed?: boolean;
}

export interface ChipRowProps { children: ReactNode; label?: string; }

export interface EmptyStateProps {
  icon?: IconName;
  title: string;
  body?: string;
  /** One Button, tonal or secondary. */
  action?: ReactNode;
}

export interface ProgressRingProps {
  value: number;
  /** px. 64 course · 32 chapter · 24 download. Default 40. */
  size?: number;
  stroke?: number;
  /** Accessible name, e.g. 'Course 45% complete'. */
  label?: string;
  /** success only for "complete". */
  tone?: 'accent' | 'success';
  /** Centre content: a percentage, a number, an icon. */
  children?: ReactNode;
}

export interface DownloadButtonProps {
  state?: 'idle' | 'downloading' | 'done';
  progress?: number;
  onDownload?: () => void;
  onCancel?: () => void;
  onRemove?: () => void;
}

export interface LessonRowProps {
  type?: 'video' | 'notes' | 'test' | 'quiz' | 'assignment' | 'live' | 'audio';
  /** Shown before the title: "3." */
  index?: number;
  title: string;
  /** Duration, pages, questions, teacher. The type word is added in front automatically. */
  meta?: string;
  /** 16:9 thumbnail; pass {} to use the default cover for the type. Without it, a tile with the type icon. */
  thumbnail?: ThumbnailProps;
  status?: 'done' | 'progress';
  progress?: number;
  /** Currently playing — selected row. */
  playing?: boolean;
  /** buy: paid plan, stays tappable with a lock · release: not out yet, disabled. */
  locked?: 'buy' | 'release';
  releaseDate?: string;
  download?: DownloadButtonProps;
  live?: { state: 'upcoming' | 'live' | 'recorded'; time?: string; reminded?: boolean; onRemind?: () => void };
  onClick?: () => void;
  lang?: string;
}

export interface ChapterGroupProps {
  number: number;
  title: string;
  done?: number;
  total?: number;
  /** "2 h 10 min" */
  duration?: string;
  defaultOpen?: boolean;
  children?: ReactNode;
}

export interface QuestionHeaderProps {
  number: number;
  total?: number;
  /** 'Single correct' · 'One or more correct' · 'Numerical' */
  kind?: string;
  marks?: number;
  /** Negative marks for a wrong answer, e.g. 1 → "−1". */
  negative?: number;
  flagged?: boolean;
  onFlag?: () => void;
  /** Match the palette: 'nta' (purple flag, default) or 'still' (highlight badge). */
  scheme?: 'nta' | 'still';
}

export interface AnswerOption { value: string; content: ReactNode; image?: string; imageAlt?: string; lang?: string; /** Defaults to A, B, C… */ label?: string; }

export interface AnswerOptionsProps {
  options: AnswerOption[];
  /** Single: the chosen value. Multiple: an array. */
  value?: string | string[] | null;
  onChange?: (value: any) => void;
  multiple?: boolean;
  /** After submitting: the correct value(s). Turns on review mode. */
  review?: { correct: string | string[] };
  /** Shows "Clear response" once something is chosen. */
  onClear?: () => void;
  label?: string;
  name?: string;
}

export interface NumericAnswerProps {
  value?: string;
  onChange?: (value: string) => void;
  unit?: string;
  helper?: string;
  review?: { correct: number; tolerance?: number };
}

export interface ExamCardProps {
  status: 'upcoming' | 'open' | 'inprogress' | 'pending' | 'result' | 'missed';
  title: string;
  /** 'Mock test', 'Chapter test' */
  kind?: string;
  subject?: string;
  questions?: number;
  minutes?: number;
  marks?: number;
  /** upcoming: 'Mon 8 Dec, 6 PM' */
  opensAt?: string;
  /** open: '2 days' */
  closesIn?: string;
  /** missed: '2 Dec' */
  closedOn?: string;
  /** inprogress: '32 min' */
  timeLeft?: string;
  answered?: number;
  /** pending: '10 Dec' */
  resultsOn?: string;
  score?: number; total?: number; rank?: string; candidates?: string; accuracy?: number; timeTaken?: string;
  reminded?: boolean;
  /** Start/Resume becomes the tactile primary. One per screen. */
  featured?: boolean;
  onStart?: () => void; onResume?: () => void; onRemind?: () => void; onSolutions?: () => void; onPractice?: () => void;
  lang?: string;
}

/** unanswered and unvisited render alike — both are 'not answered'. */
export type QuestionState = 'answered' | 'unanswered' | 'marked' | 'answered-marked' | 'unvisited'
  /** After submitting — the review scheme shows these as Correct / Wrong. */
  | 'correct' | 'wrong' | 'correct-marked' | 'wrong-marked';
export interface QuestionPaletteProps {
  states: QuestionState[];
  /** 1-based. */
  current?: number;
  onJump?: (n: number) => void;
  legend?: boolean;
  /** nta: NTA / JEE / NEET / CUET / IBPS / SBI / GATE / CAT · bluebook: SAT / PSAT · review: GRE / GMAT list · still: our own, a student's choice. Default nta. */
  scheme?: 'nta' | 'bluebook' | 'review' | 'still';
  /** Graded `still` only: dims questions that don't match, without reflowing the grid. */
  filter?: 'all' | 'correct' | 'wrong' | 'skipped' | 'marked';
}

export interface TestTimerProps {
  seconds: number;
  running?: boolean;
  /** Seconds left when the warning tint starts. Default 300. */
  warnAt?: number;
  onEnd?: () => void;
}

export interface StepIndicatorProps { steps: string[]; /** 1-based. */ current: number; }

export interface VideoChapter { start: number; title: string; }

export interface VideoPlayerProps {
  /** Video URL. Without it, the player simulates playback over the poster (previews). */
  src?: string;
  poster?: string;
  title?: string;
  /** Seconds. Read from the video when src is given. */
  duration?: number;
  /** Chapter starts in seconds — gaps on the seek bar, names in the time row and scrub bubble. */
  chapters?: VideoChapter[];
  /** The current caption line (your caption engine supplies it). */
  captionsText?: string;
  onBack?: () => void;
  /** Shows "Ask a doubt at 12:40"; called with the current second. */
  onDoubt?: (second: number) => void;
  onFullscreen?: (full: boolean) => void;
  /** Hide controls after 3s of playback. Default true. */
  autoHide?: boolean;
  defaultTime?: number;
  defaultPlaying?: boolean;
}

export interface PlaybackSettingsProps {
  open?: boolean;
  onClose?: () => void;
  speed?: number; onSpeed?: (s: number) => void;
  quality?: string; qualities?: string[]; onQuality?: (q: string) => void;
  captions?: string; captionOptions?: Array<{ value: string; label: string }>; onCaptions?: (c: string) => void;
  inline?: boolean;
}

export interface StatusPillProps {
  tone?: 'neutral' | 'accent' | 'success' | 'warning' | 'danger';
  icon?: IconName;
  children: ReactNode;
}

export interface ProgressBarProps { /** 0–100. */ value: number; label?: string; showValue?: boolean; }

export interface SnackbarProps { message: string; action?: string; onAction?: () => void; }

export interface BottomSheetProps {
  open?: boolean;
  title?: string;
  onClose?: () => void;
  /** Render inside the nearest positioned parent instead of the viewport (previews: no focus trap or scroll lock). */
  inline?: boolean;
  children: ReactNode;
  /** Pinned under the body — one or two Buttons that share the width. Stays put while the body scrolls. */
  footer?: ReactNode;
  /** Drag the handle up to take the full height (long lists, filters). */
  expandable?: boolean;
  defaultExpanded?: boolean;
}

export interface DialogProps {
  open?: boolean;
  title: string;
  children?: ReactNode;
  /** Up to two Buttons: text variant for dismiss, primary for confirm. */
  actions?: ReactElement[];
  /** Escape and a tap on the scrim call this — same as the dismissive action. */
  onClose?: () => void;
  /** Ignore Escape and the scrim; only the buttons close it. For flows that must be answered. */
  persistent?: boolean;
  inline?: boolean;
}

/** Institutional theming — `Still.theme`. One brand colour in, every accent token out. */
export type AccentTokens = Record<'accent' | 'accent-pressed' | 'on-accent' | 'surface-accent' | 'surface-accent-strong' | 'surface-accent-pressed' | 'accent-ink' | 'chart-you' | 'highlight' | 'on-highlight' | `chart-seq-${100 | 200 | 300 | 400 | 500 | 600 | 700}`, string>;
export interface StillTheme {
  /** Derive light and dark accent tokens from a brand hex (e.g. '#f28c28'). */
  /** Derive light and dark tokens. `opts.highlight` overrides the marked-for-review colour. */
  derive(brand: string, opts?: { highlight?: string }): { light: AccentTokens; dark: AccentTokens };
  /** Write the derived tokens as CSS custom properties for both themes; returns them. */
  apply(brand: string, scope?: string, opts?: { highlight?: string }): { light: AccentTokens; dark: AccentTokens };
  /** Every contrast pair the formula guarantees, with ratio and pass/fail. */
  check(tokens: { light: AccentTokens; dark: AccentTokens }): Array<{ name: string; ratio: number; min: number; pass: boolean }>;
  contrast(a: string, b: string): number;
  oklch(L: number, C: number, H: number): string;
  toOklch(hex: string): [number, number, number];
}

/* ---------- AI ---------- */
export interface AiMarkProps { children?: React.ReactNode; className?: string; }
export interface AiSource { kind?: 'video' | 'lesson' | 'note' | 'question' | 'doubt'; title: string; meta?: string; onClick?: () => void; }
export interface AiAnswerProps {
  title?: string; note?: React.ReactNode;
  status?: 'thinking' | 'streaming' | 'done' | 'stopped' | 'error';
  thinkingText?: string; sources?: AiSource[]; onStop?: () => void; onRetry?: () => void;
  feedback?: boolean; onFeedback?: (value: 'up' | 'down' | null, reason?: string) => void; onCopy?: () => void;
  prompts?: string[]; onPrompt?: (p: string) => void; footer?: React.ReactNode; disclaimer?: string | false;
  /** No card — for chat. */ plain?: boolean; children?: React.ReactNode; className?: string;
}
export interface ChatMessageProps { from?: 'me' | 'ai' | 'teacher'; name?: string; image?: string; time?: string; children?: React.ReactNode; className?: string; }
export interface AiComposerProps {
  value?: string; onChange?: (v: string) => void; onSend?: (v: string) => void; onPhoto?: () => void; onVoice?: () => void;
  busy?: boolean; onStop?: () => void; placeholder?: string; hint?: string; disabled?: boolean; className?: string;
}
export interface TranscriptProps { segments: Array<{ t: number; text: string }>; current?: number; onSeek?: (t: number) => void; query?: string; follow?: boolean; generated?: boolean; className?: string; }
export interface KeyMomentsProps { points: Array<{ t: number; text: string }>; onSeek?: (t: number) => void; title?: string; className?: string; }
export interface InsightCardProps { title: string; children?: React.ReactNode; evidence?: string[]; onEvidence?: (e: string) => void; action?: string; onAction?: () => void; ai?: boolean; className?: string; }
export interface HintStepsProps { hints: Array<{ content: React.ReactNode; label?: string }>; opened?: number; onOpen?: (n: number) => void; answerLabel?: string; ai?: boolean; className?: string; }
/* AiComposerProps also takes: context?: { icon?: IconName; label: string }; onClearContext?: () => void; */

/* ---------- Sign in & buying ---------- */
export interface ResendCodeProps { seconds?: number; onResend?: () => void; className?: string; }
export interface PriceTagProps { price: number; was?: number; per?: string; note?: string; size?: 'lg' | 'sm'; className?: string; }
export interface PlanOptionProps { title: string; detail?: string; price: number; was?: number; badge?: string; selected?: boolean; onSelect?: (value: string) => void; name?: string; value: string; className?: string; }
export interface CouponFieldProps { code?: string; onCode?: (v: string) => void; onApply?: () => void; onRemove?: () => void; state?: 'idle' | 'applying' | 'applied' | 'invalid'; saving?: number; error?: string; className?: string; }
export interface OrderSummaryProps { lines: Array<{ label: string; amount: number; tone?: 'saving' }>; total: number; totalLabel?: string; note?: string; className?: string; }
export interface ResultPanelProps { tone?: 'success' | 'pending' | 'failed'; title: string; children?: React.ReactNode; details?: Array<[string, string]>; primary?: string; onPrimary?: () => void; secondary?: string; onSecondary?: () => void; /** Fill the screen, with the actions at the bottom. */ fill?: boolean; className?: string; }

/* ---------- Live & doubts ---------- */
export interface LiveBadgeProps { viewers?: string; className?: string; }
export interface LiveCardProps { title: string; teacher?: string; subject?: string; status?: 'upcoming' | 'live' | 'ended'; when?: string; startsIn?: string; viewers?: string; reminded?: boolean; onRemind?: () => void; onJoin?: () => void; recording?: boolean; onWatch?: () => void; className?: string; }
export interface LiveChatProps { messages: Array<{ name?: string; text: string; role?: 'student' | 'teacher' | 'me' }>; pinned?: { name: string; text: string }; onSend?: (t: string) => void; slowMode?: number; disabled?: boolean; onRaiseHand?: () => void; handRaised?: boolean; className?: string; }
export interface LivePollProps { question: string; options: string[]; voted?: number | null; onVote?: (i: number) => void; results?: number[]; correct?: number; secondsLeft?: number; className?: string; }
export interface DoubtRowProps { title: string; subject?: string; image?: string; status?: 'waiting' | 'ai' | 'answered' | 'solved'; replies?: number; time?: string; unread?: boolean; onClick?: () => void; className?: string; }
/* VideoPlayerProps also takes: live?: { viewers?: string; behind?: number; onGoLive?: () => void }; */

/* ---------- Offline & states ---------- */
export interface StorageMeterProps { used: number; free: number; other?: number; className?: string; }
export interface ConnectionBannerProps { status?: 'offline' | 'slow' | 'online'; action?: string; onAction?: () => void; className?: string; }
export interface SystemStateProps { kind?: 'offline' | 'error' | 'update' | 'maintenance' | 'signedout' | 'notfound'; title?: string; body?: string; primary?: string | null; onPrimary?: () => void; secondary?: string | null; onSecondary?: () => void; code?: string; /** Fill the screen, with the actions at the bottom. */ fill?: boolean; className?: string; }
/* DownloadButton state also: 'queued' | 'paused' | 'failed' (onRetry). LessonRow also: offline?: boolean. */

/* ---------- Notifications & account ---------- */
export interface NotificationRowProps { kind?: 'live' | 'doubt' | 'result' | 'lesson' | 'test' | 'payment' | 'notice' | 'download'; title: string; body?: string; time?: string; unread?: boolean; action?: string; onAction?: () => void; onClick?: () => void; className?: string; }
export interface ListSectionProps { title?: string; note?: string; children?: React.ReactNode; className?: string; }
export interface ProfileHeaderProps { name: string; detail?: string; institute?: string; photo?: string; onEdit?: () => void; className?: string; }
export interface StatRowProps { items: Array<{ value: string; label: string }>; className?: string; }
export interface DeviceRowProps { name: string; detail?: string; current?: boolean; kind?: 'phone' | 'computer'; onSignOut?: () => void; className?: string; }
/* ListRowProps also takes: detail?: React.ReactNode — current value on the right. */

/* ---------- Patterns ---------- */
export type PatternName = 'dots' | 'grid' | 'graph' | 'ruled' | 'diagonal' | 'crosshatch' | 'plus' | 'math' | 'rings' | 'waves' | 'zigzag' | 'chevron' | 'triangles' | 'hexagons' | 'diamonds' | 'bricks' | 'checks' | 'bubbles' | 'confetti' | 'contours' | 'orbits' | 'study' | 'science' | 'maths' | 'campus' | 'exam' | 'doodles' | 'ripple' | 'blocks' | 'pixels' | 'network';
export interface PatternSurfaceProps { pattern?: PatternName; tone?: 'soft' | 'plain' | 'bold'; fade?: 'none' | 'left' | 'right' | 'top' | 'bottom' | 'center'; scale?: number; as?: keyof JSX.IntrinsicElements; children?: React.ReactNode; className?: string; style?: React.CSSProperties; }

export type MomentId = 'newyear' | 'sankranti' | 'pongal' | 'republic' | 'holi' | 'eidfitr' | 'womensday' | 'tamilnewyear' | 'easter' | 'eidadha' | 'independence' | 'onam' | 'ganesh' | 'teachers' | 'navratri' | 'ayudha' | 'diwali' | 'gurunanak' | 'childrens' | 'christmas';
export interface Moment { id: MomentId; name: string; greeting: string; type: 'civic' | 'festival'; regions: string[] | null; fixed?: string; dates?: Record<string, [string, string]>; lead: number; verify?: number[]; }
export interface ActiveMoment extends Moment { start: Date; end: Date; isDay: boolean; }
export interface MomentsOptions { regions?: string[]; only?: MomentId[]; skip?: MomentId[]; }
export interface MomentsProps extends MomentsOptions { date?: Date; moment?: MomentId; fallback?: PatternName; tone?: 'soft' | 'plain' | 'bold'; fade?: 'none' | 'left' | 'right' | 'top' | 'bottom' | 'center'; scale?: number; as?: keyof JSX.IntrinsicElements; children?: React.ReactNode | ((moment: ActiveMoment | Moment | null) => React.ReactNode); className?: string; style?: React.CSSProperties; }
export declare const Moments: React.FC<MomentsProps> & {
  Greeting: React.FC<{ moment: Moment | null; className?: string }>;
  active(date?: Date, opts?: MomentsOptions): ActiveMoment | null;
  list(): Moment[]; get(id: MomentId): Moment | undefined; svg(id: MomentId): string;
  daysIn(m: Moment, year: number): [Date, Date] | null;
  setCalendar(updates: Array<Partial<Moment> & { id: MomentId }>): void;
};

export interface ReaderProps { title: string; pages?: Array<string | React.ReactNode>; firstPage?: number; page?: number; onPage?: (page: number) => void; total?: number; bookmarks?: number[]; onBookmark?: (page: number) => void; onContents?: () => void; downloaded?: boolean; onDownload?: () => void; zoom?: number; onZoom?: (zoom: number) => void; onBack?: () => void; state?: 'ready' | 'loading' | 'offline'; chrome?: boolean; className?: string; }
export declare const Reader: React.FC<ReaderProps> & { Contents: React.FC<{ items?: { title: string; page: number }[]; bookmarks?: number[]; page?: number; onJump?: (page: number) => void; className?: string }> };
export interface UploadPhoto { id: string | number; src?: string; state: 'uploading' | 'queued' | 'failed' | 'done'; progress?: number; }
export interface PhotoUploadProps { label?: string; helper?: string; photos?: UploadPhoto[]; max?: number; onAdd?: (source: 'camera' | 'gallery') => void; onRetry?: (id: UploadPhoto['id']) => void; onRemove?: (id: UploadPhoto['id']) => void; onOpen?: (id: UploadPhoto['id']) => void; className?: string; }
export declare const PhotoUpload: React.FC<PhotoUploadProps>;
export interface ResultSummaryProps { score: number; total: number; rank?: number; candidates?: number; percentile?: number | string; resultsOn?: string; correct?: number; wrong?: number; skipped?: number; accuracy?: number; time?: string; sections?: { name: string; score: number; total: number }[]; className?: string; }
export declare const ResultSummary: React.FC<ResultSummaryProps>;
export interface DateStripProps { value?: Date; onChange?: (date: Date) => void; today?: Date; marks?: Record<string, number>; className?: string; }
export declare const DateStrip: React.FC<DateStripProps>;
export interface ScheduleRowProps { time: string; end?: string; kind?: 'live' | 'test' | 'lesson' | 'deadline'; title: string; detail?: string; status?: 'upcoming' | 'now' | 'done' | 'missed'; action?: string; onAction?: () => void; onClick?: () => void; className?: string; }
export declare const ScheduleRow: React.FC<ScheduleRowProps>;
export interface Batch { id: string; name: string; detail?: string; ended?: boolean; }
export interface BatchSwitcherProps { batches?: Batch[]; value?: string; onChange?: (id: string) => void; defaultOpen?: boolean; inline?: boolean; className?: string; }
export declare const BatchSwitcher: React.FC<BatchSwitcherProps>;

export interface BannerItem { src: string; alt: string; onClick?: () => void; }
export interface BannersProps { items?: BannerItem[]; ratio?: 'video' | 'square' | 'cover'; label?: string; className?: string; }
export declare const Banners: React.FC<BannersProps>;
export interface NoticeRowProps { title: string; body?: string; from?: string; time?: string; attachments?: number; pinned?: boolean; unread?: boolean; onClick?: () => void; className?: string; }
export declare const NoticeRow: React.FC<NoticeRowProps>;
export interface DisclosureProps { title: React.ReactNode; subtitle?: string; defaultOpen?: boolean; open?: boolean; onToggle?: (open: boolean) => void; divider?: boolean; children?: React.ReactNode; className?: string; }
export declare const Disclosure: React.FC<DisclosureProps>;
export interface RatingPromptProps { question?: string; subject?: string; value?: number; onChange?: (value: number) => void; reasons?: string[]; onSubmit?: (r: { rating: number; reasons: string[]; comment: string }) => void; onSkip?: () => void; done?: boolean; doneNote?: string; className?: string; }
export declare const RatingPrompt: React.FC<RatingPromptProps>;
export interface DateFieldProps { label?: string; type?: 'date' | 'time'; value?: string; onChange?: (value: string) => void; min?: string; max?: string; placeholder?: string; helper?: string; error?: string; disabled?: boolean; className?: string; }
export declare const DateField: React.FC<DateFieldProps>;
export interface CalloutProps { tone?: 'info' | 'success' | 'warning' | 'danger'; title?: string; children?: React.ReactNode; action?: string; onAction?: () => void; onClose?: () => void; className?: string; }
export declare const Callout: React.FC<CalloutProps>;

export interface ExamCalculatorProps { kind?: 'basic' | 'scientific'; onClose?: () => void; title?: string; className?: string; }
export declare const ExamCalculator: React.FC<ExamCalculatorProps>;

export interface LeaderRow { rank: number; name: string; detail?: string; score: number | string; change?: number; you?: boolean; photo?: string; }
export interface LeaderboardProps { rows?: LeaderRow[]; you?: LeaderRow; scoreLabel?: string; total?: number; className?: string; }
export declare const Leaderboard: React.FC<LeaderboardProps> & { Row: React.FC<LeaderRow> };
export type StreakDay = 'done' | 'rest' | 'missed' | 'today' | 'future';
export interface StreakProps { days?: number; best?: number; week?: StreakDay[]; todayDone?: boolean; goal?: string; className?: string; }
export declare const Streak: React.FC<StreakProps> & { Flame: React.FC<{ lit?: boolean; size?: number; className?: string }> };

export interface OnboardingSlide { title: string; body?: string; icon?: string; pattern?: PatternName; }
export interface OnboardingProps { slides?: OnboardingSlide[]; onDone?: () => void; onSkip?: () => void; start?: number; className?: string; }
export declare const Onboarding: React.FC<OnboardingProps>;

export interface CertificateProps { institute: string; logo?: string; accent?: string; title?: string; name: string; course: string; detail?: string; date: string; signer?: string; signerRole?: string; signature?: string; id?: string; verifyUrl?: string; pattern?: PatternName; className?: string; style?: React.CSSProperties; }
export declare const Certificate: React.FC<CertificateProps>;
export interface CertificateCardProps { cert?: Partial<CertificateProps>; progress?: number; left?: string; onDownload?: () => void; onShare?: () => void; onOpen?: () => void; className?: string; }
export declare const CertificateCard: React.FC<CertificateCardProps>;

export interface MasteryLevelProps { /** 0 … max. */ level?: number; max?: number; /** One word per level, from 0. Default: Not started, Learning, Practising, Mastered. */ labels?: string[]; showLabel?: boolean; className?: string; }
export declare const MasteryLevel: React.FC<MasteryLevelProps>;
export interface TopicStep { icon?: IconName; title: string; subtitle?: string; done?: boolean; disabled?: boolean; onClick?: () => void; }
export interface TopicRowProps { index?: number; title: React.ReactNode; level?: number; max?: number; labels?: string[]; tag?: React.ReactNode; steps?: TopicStep[]; defaultOpen?: boolean; open?: boolean; onToggle?: (open: boolean) => void; divider?: boolean; className?: string; }
export declare const TopicRow: React.FC<TopicRowProps>;
export interface Flashcard { front: React.ReactNode; back: React.ReactNode; lang?: string; }
export type FlashcardResult = 'knew' | 'learning';
export interface FlashcardsProps { cards?: Flashcard[]; index?: number; flipped?: boolean; results?: FlashcardResult[]; onAnswer?: (index: number, knew: boolean) => void; onFinish?: (results: FlashcardResult[]) => void; onView?: (pile: FlashcardResult) => void; onPractise?: (cards: Flashcard[]) => void; next?: { label: string; onClick: () => void }; /** Fill the container, so the buttons sit at the bottom of the screen. */ fill?: boolean; lang?: string; className?: string; }
export interface FlashcardsSummaryProps { learning?: number; knew?: number; onView?: (pile: FlashcardResult) => void; onPractise?: () => void; next?: { label: string; onClick: () => void }; fill?: boolean; className?: string; }
export declare const Flashcards: React.FC<FlashcardsProps> & {
  Card: React.FC<{ front: React.ReactNode; back: React.ReactNode; flipped?: boolean; onFlip?: () => void; onSwipe?: (pile: FlashcardResult) => void; lang?: string; className?: string }>;
  Summary: React.FC<FlashcardsSummaryProps>;
};
export type QuestionListState = 'answered' | 'unanswered' | 'unvisited' | 'correct' | 'wrong' | 'skipped';
export interface QuestionListItem { stem: React.ReactNode; state: QuestionListState; marked?: boolean; lang?: string; }
export interface QuestionListProps { questions?: QuestionListItem[]; /** 1-based. */ current?: number; onJump?: (n: number) => void; filter?: 'all' | 'answered' | 'unanswered' | 'marked' | 'correct' | 'wrong' | 'skipped'; onFilterChange?: (filter: string) => void; filters?: boolean; lang?: string; className?: string; }
export declare const QuestionList: React.FC<QuestionListProps>;
export interface ComparisonColumn { label: string; /** The institute's own column, or the recommended plan. One at most. */ highlight?: boolean; }
export interface ComparisonRow { label: string; note?: string; /** One per column: true = included, false = not included, or a short value. */ values: (boolean | string | null)[]; }
export interface ComparisonTableProps { caption?: string; columns?: ComparisonColumn[]; rows?: ComparisonRow[]; className?: string; }
export declare const ComparisonTable: React.FC<ComparisonTableProps>;
export interface SavedQuestionRowProps { stem: React.ReactNode; /** Why it is kept: wrong or not answered in a test, or saved by the student. */ reason?: 'wrong' | 'skipped' | 'saved'; /** Where it came from: "Mock test 3". */ from?: string; when?: string; subject?: string; understood?: boolean; onClick?: () => void; divider?: boolean; lang?: string; className?: string; }
export declare const SavedQuestionRow: React.FC<SavedQuestionRowProps>;
