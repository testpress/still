import { cx } from './util.js';
import { Icon } from './Icon.jsx';
import { Button, IconButton } from './actions.jsx';
import { Chip, TextField } from './inputs.jsx';

/* ───────────────────────────── Banners ───────────────────────────── */

/**
 * The institute's promo banners on Home. Swipe between them; the next one peeks in so people know there's more.
 * No auto-play — it moves only when the student moves it. Up to 5.
 * `items`: [{ src, alt, onClick }]. `alt` is required: banners carry their text inside the image.
 */
export function Banners({ items = [], ratio = 'video', label = 'Offers', className }) {
  const track = React.useRef(null);
  const [i, setI] = React.useState(0);
  const list = items.slice(0, 5);
  if (!list.length) return null;
  const onScroll = () => {
    const el = track.current; if (!el) return;
    const w = el.firstChild ? el.firstChild.getBoundingClientRect().width : el.clientWidth;
    setI(Math.max(0, Math.min(list.length - 1, Math.round(el.scrollLeft / (w + 12)))));
  };
  const go = (n) => { const el = track.current; if (el && el.children[n]) el.children[n].scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' }); };
  return (
    <section className={cx('st-banners', list.length === 1 && 'is-single', className)} aria-roledescription="carousel" aria-label={label}>
      <div ref={track} className="st-banners__track" onScroll={onScroll}>
        {list.map((b, n) => (
          <button key={n} type="button" className={cx('st-banner', `st-banner--${ratio}`)} onClick={b.onClick}
            aria-roledescription="slide" aria-label={`${n + 1} of ${list.length}: ${b.alt}`}>
            {b.src ? <img src={b.src} alt="" /> : null}
          </button>
        ))}
      </div>
      {list.length > 1 ? (
        <div className="st-banners__dots">
          {list.map((_, n) => (
            <button key={n} type="button" className={cx('st-banners__dot', n === i && 'is-on')} aria-label={`Show ${n + 1} of ${list.length}`}
              aria-current={n === i ? 'true' : undefined} onClick={() => go(n)} />
          ))}
        </div>
      ) : null}
    </section>
  );
}

/* ───────────────────────────── NoticeRow ───────────────────────────── */

/**
 * One notice from the institute or a teacher: holidays, timetable changes, fee dates.
 * Notices stay on the notice board (notifications come and go). Pinned ones sit on top.
 */
export function NoticeRow({ title, body, from, time, attachments = 0, pinned, unread, onClick, className }) {
  return (
    <div className={cx('st-row st-notice', unread && 'is-unread', className)}>
      <button type="button" className="st-row__hit" onClick={onClick}>
        <span className="st-row__icon"><Icon name="bell-simple" size={22} /></span>
        <span className="st-notice__text">
          {pinned ? <span className="st-notice__pin label-s"><Icon name="push-pin" size={14} />Pinned</span> : null}
          <span className="st-notice__title body-l">{title}</span>
          {body ? <span className="st-notice__body body">{body}</span> : null}
          <span className="st-notice__meta body-s">
            {[from, time].filter(Boolean).join(' · ')}
            {attachments ? <span className="st-notice__att"><Icon name="paperclip" size={14} />{attachments}<span className="st-sr"> attachment{attachments > 1 ? 's' : ''}</span></span> : null}
          </span>
        </span>
        {unread ? <span className="st-notif__dot" aria-label="Unread" /> : null}
      </button>
    </div>
  );
}

/* ───────────────────────────── Disclosure ───────────────────────────── */

/**
 * A question or heading that opens to show more: FAQs, syllabus units, "What's included".
 * Each opens on its own — opening one never closes another (people compare answers).
 */
export function Disclosure({ title, subtitle, defaultOpen = false, open: o, onToggle, divider = true, children, className }) {
  const [own, setOwn] = React.useState(defaultOpen);
  const open = o ?? own;
  const id = React.useId();
  const toggle = () => { if (o === undefined) setOwn(!open); if (onToggle) onToggle(!open); };
  return (
    <section className={cx('st-disc', open && 'is-open', divider && 'st-disc--divider', className)}>
      <h3 className="st-disc__h">
        <button type="button" className="st-disc__head" aria-expanded={open} aria-controls={id} onClick={toggle}>
          <span className="st-disc__text">
            <span className="item">{title}</span>
            {subtitle ? <span className="body-s st-disc__sub">{subtitle}</span> : null}
          </span>
          <Icon name="caret-down" size={20} className="st-disc__caret" />
        </button>
      </h3>
      <div id={id} className="st-disc__body body" hidden={!open}>{children}</div>
    </section>
  );
}

/* ───────────────────────────── RatingPrompt ───────────────────────────── */

const WORDS = ['Poor', 'Not good', 'Okay', 'Good', 'Excellent'];
const LOW = ['Audio', 'Video', 'Too fast', 'Too slow', 'Hard to follow', 'Started late'];
const HIGH = ['Clear explanation', 'Good examples', 'Answered doubts', 'Right pace'];

/**
 * "How was today's class?" — one tap on 1–5, then optional reasons and a comment.
 * Ask once, right after a class ends. Never during a class or a test, never twice for the same class.
 */
export function RatingPrompt({ question = 'How was today’s class?', subject, value: v, onChange, reasons, onSubmit, onSkip, done, doneNote, className }) {
  const [own, setOwn] = React.useState(0);
  const value = v ?? own;
  const [picked, setPicked] = React.useState([]);
  const [note, setNote] = React.useState('');
  const set = (n) => { if (v === undefined) setOwn(n); setPicked([]); if (onChange) onChange(n); };
  const opts = reasons || (value && value <= 3 ? LOW : HIGH);
  if (done) {
    return (
      <div className={cx('st-rate is-done', className)} role="status">
        <Icon name="check-circle" size={28} />
        <p className="title-s">Thanks — your teacher will see this</p>
        {doneNote ? <p className="body">{doneNote}</p> : null}
      </div>
    );
  }
  return (
    <div className={cx('st-rate', className)}>
      <div className="st-rate__q">
        <p className="title-s">{question}</p>
        {subject ? <p className="body-s st-rate__sub">{subject}</p> : null}
      </div>
      <div className="st-rate__stars" role="radiogroup" aria-label={question}>
        {WORDS.map((w, n) => (
          <button key={w} type="button" role="radio" aria-checked={value === n + 1} aria-label={`${n + 1} — ${w}`}
            className={cx('st-rate__star', n < value && 'is-on')} onClick={() => set(n + 1)}>
            <Icon name="star" weight={n < value ? 'fill' : 'regular'} size={36} />
          </button>
        ))}
      </div>
      <p className="label st-rate__word" aria-live="polite">{value ? WORDS[value - 1] : 'Tap a star'}</p>
      {value ? (
        <>
          <div className="st-rate__reasons">
            <p className="body-s st-rate__sub">{value <= 3 ? 'What went wrong?' : 'What went well?'} <span>(optional)</span></p>
            <div className="st-rate__chips">
              {opts.map((r) => <Chip key={r} selected={picked.includes(r)} onClick={() => setPicked(picked.includes(r) ? picked.filter((x) => x !== r) : [...picked, r])}>{r}</Chip>)}
            </div>
          </div>
          <TextField multiline rows={2} maxLength={300} placeholder="Anything else? (optional)" value={note} onChange={setNote} />
        </>
      ) : null}
      <div className="st-rate__actions">
        {onSkip ? <Button variant="text" size="md" onClick={onSkip}>Not now</Button> : null}
        <Button variant="primary" size="md" disabled={!value} onClick={() => onSubmit && onSubmit({ rating: value, reasons: picked, comment: note })}>Send</Button>
      </div>
    </div>
  );
}

/* ───────────────────────────── DateField ───────────────────────────── */

const pad = (n) => String(n).padStart(2, '0');
function show(type, v) {
  if (!v) return '';
  if (type === 'time') {
    const [h, m] = v.split(':').map(Number);
    return `${((h + 11) % 12) + 1}:${pad(m)} ${h < 12 ? 'AM' : 'PM'}`;
  }
  const [y, mo, d] = v.split('-').map(Number);
  const dt = new Date(y, mo - 1, d);
  return `${dt.toLocaleDateString('en-IN', { weekday: 'short' })}, ${d} ${dt.toLocaleDateString('en-IN', { month: 'short' })} ${y}`;
}

/**
 * A date or a time, picked with the phone's own picker (the one students already know).
 * Looks like every other field; shows "Sun, 21 Dec 2026" or "4:30 PM".
 * `value`: 'YYYY-MM-DD' for dates, 'HH:MM' (24-hour) for times. `min` / `max` in the same form.
 */
export function DateField({ label, type = 'date', value = '', onChange, min, max, placeholder, helper, error, disabled, className }) {
  const id = React.useId();
  const ref = React.useRef(null);
  const help = error || helper;
  const open = () => { const el = ref.current; if (!el || disabled) return; try { el.showPicker(); } catch (e) { el.focus(); el.click(); } };
  return (
    <div className={cx('st-field st-select st-datefield', error && 'is-error', disabled && 'is-disabled', className)}>
      {label ? <label htmlFor={id} className="st-field__label caption">{label}</label> : null}
      <div className="st-field__box st-select__box" onClick={open}>
        <Icon name={type === 'time' ? 'clock' : 'calendar-blank'} size={20} />
        <span className={cx('st-select__value body-l', !value && 'is-placeholder')} aria-hidden="true">
          {value ? show(type, value) : (placeholder || (type === 'time' ? 'Choose a time' : 'Choose a date'))}</span>
        <input ref={ref} id={id} type={type} className="st-datefield__native" value={value} min={min} max={max} disabled={disabled}
          aria-invalid={!!error || undefined} aria-describedby={help ? id + '-help' : undefined}
          onChange={(e) => onChange && onChange(e.target.value)} />
      </div>
      {help ? <p id={id + '-help'} className="st-field__help body-s">{error ? <Icon name="warning-circle" size={16} /> : null}{help}</p> : null}
    </div>
  );
}

/* ───────────────────────────── Callout ───────────────────────────── */

const TONE = { info: 'info', success: 'check-circle', warning: 'warning-circle', danger: 'x-circle' };

/**
 * A message inside the page: "Fees due on 10 Jan", "This test can be taken only once", "Results are delayed".
 * Not for connection problems (ConnectionBanner) or a moment's confirmation (Snackbar).
 * Icon + words always, so colour is never alone. At most one per screen.
 */
export function Callout({ tone = 'info', title, children, action, onAction, onClose, className }) {
  return (
    <div className={cx('st-callout', `st-callout--${tone}`, className)} role={tone === 'danger' || tone === 'warning' ? 'alert' : 'status'}>
      <Icon name={TONE[tone]} size={22} className="st-callout__icon" />
      <div className="st-callout__text">
        {title ? <p className="label-l st-callout__title">{title}</p> : null}
        {children ? <div className="body st-callout__body">{children}</div> : null}
        {action ? <Button variant="text" size="md" tone={tone === 'danger' ? 'danger' : undefined} onClick={onAction} className="st-callout__action">{action}</Button> : null}
      </div>
      {onClose ? <IconButton icon="x" label="Dismiss" onClick={onClose} className="st-callout__close" /> : null}
    </div>
  );
}
