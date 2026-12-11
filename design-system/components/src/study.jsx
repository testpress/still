import { cx } from './util.js';
import { Icon } from './Icon.jsx';
import { Button, IconButton } from './actions.jsx';
import { ListRow } from './content.jsx';
import { ProgressRing } from './lms.jsx';
import { BottomSheet } from './overlays.jsx';

/* ───────────────────────────── Reader ───────────────────────────── */

/**
 * Notes and PDF reader. Pages stay white in dark mode (they are the institute's documents, like images).
 * The bar above and the page bar below hide on a tap on the page, so the page can use the whole screen.
 * `pages`: array of nodes or image URLs — all of them, or the window being shown, starting at `firstPage`. `state`: ready · loading · offline (not downloaded and no internet).
 */
export function Reader({ title, pages = [], firstPage = 1, page = 1, onPage, total, bookmarks = [], onBookmark, onContents,
  downloaded, onDownload, zoom = 1, onZoom, onBack, state = 'ready', chrome: chromeProp, className }) {
  const [chromeOwn, setChrome] = React.useState(true);
  const chrome = chromeProp ?? chromeOwn;
  const n = total || pages.length;
  const marked = bookmarks.includes(page);
  const scroller = React.useRef(null);
  const onScroll = () => {
    const el = scroller.current; if (!el || !onPage) return;
    const kids = [...el.querySelectorAll('.st-reader__page')];
    const mid = el.scrollTop + el.clientHeight / 3;
    const i = kids.findIndex((k) => k.offsetTop + k.offsetHeight > mid);
    if (i >= 0 && firstPage + i !== page) onPage(firstPage + i);
  };
  return (
    <div className={cx('st-reader', !chrome && 'is-immersive', className)}>
      <header className="st-reader__bar">
        {onBack ? <IconButton icon="arrow-left" label="Back" onClick={onBack} /> : null}
        <h1 className="st-reader__title title-s">{title}</h1>
        {onContents ? <IconButton icon="text-align-left" label="Contents and bookmarks" onClick={onContents} /> : null}
        {onBookmark ? <IconButton icon="bookmark-simple" selected={marked}
          label={marked ? `Remove bookmark on page ${page}` : `Bookmark page ${page}`} onClick={() => onBookmark(page)} /> : null}
        {onDownload ? <IconButton icon="download-simple" selectedIcon="arrow-circle-down" selected={!!downloaded}
          label={downloaded ? 'Downloaded — works offline' : 'Download for offline'} onClick={onDownload} /> : null}
      </header>
      <div ref={scroller} className="st-reader__pages" onScroll={onScroll}
        onClick={(e) => { if (chromeProp === undefined && !e.target.closest('button')) setChrome((c) => !c); }}>
        {state === 'offline' ? (
          <div className="st-reader__state">
            <Icon name="wifi-slash" size={32} />
            <p className="title-s">Needs internet</p>
            <p className="body">These notes aren’t downloaded. Connect to open them, then download to read offline.</p>
          </div>
        ) : state === 'loading' ? (
          <div className="st-reader__state"><ProgressRing value={35} size={40} label="Opening" /><p className="body">Opening…</p></div>
        ) : pages.map((p, i) => (
          <div key={i} className="st-reader__page" style={{ width: `calc(${zoom * 100}% - ${zoom > 1 ? 0 : 32}px)` }} aria-label={`Page ${firstPage + i}`}>
            <div className="st-reader__paper" data-theme="light">{typeof p === 'string' ? <img src={p} alt={`Page ${firstPage + i}`} /> : p}</div>
            {bookmarks.includes(firstPage + i) ? <span className="st-reader__mark" aria-hidden="true"><Icon name="bookmark-simple" weight="fill" size={20} /></span> : null}
          </div>
        ))}
      </div>
      {state === 'ready' ? (
        <footer className="st-reader__foot">
          <span className="st-reader__pageno label" aria-live="polite">Page {page} of {n}</span>
          <span className="st-reader__track" aria-hidden="true"><span style={{ width: `${(page / Math.max(n, 1)) * 100}%` }} /></span>
          {onZoom ? (
            <span className="st-reader__zoom">
              <IconButton icon="minus" label="Zoom out" onClick={() => onZoom(Math.max(1, +(zoom - 0.25).toFixed(2)))} disabled={zoom <= 1} />
              <span className="label-s">{Math.round(zoom * 100)}%</span>
              <IconButton icon="plus" label="Zoom in" onClick={() => onZoom(Math.min(3, +(zoom + 0.25).toFixed(2)))} disabled={zoom >= 3} />
            </span>
          ) : null}
        </footer>
      ) : null}
    </div>
  );
}
/** The contents list, for a sheet: chapters with page numbers, then bookmarked pages. */
Reader.Contents = function ReaderContents({ items = [], bookmarks = [], page, onJump, className }) {
  const current = [...items].reverse().find((c) => c.page <= page);
  return (
    <div className={cx('st-reader-toc', className)}>
      {items.map((c, i) => (
        <ListRow key={i} title={c.title} trailing={<span className="body-s">{c.page}</span>} selected={c === current} onClick={() => onJump && onJump(c.page)} />
      ))}
      {bookmarks.length ? <h3 className="label st-reader-toc__head">Bookmarks</h3> : null}
      {bookmarks.map((b) => (
        <ListRow key={b} leadingIcon="bookmark-simple" title={`Page ${b}`} subtitle={([...items].reverse().find((c) => c.page <= b) || {}).title}
          onClick={() => onJump && onJump(b)} />
      ))}
    </div>
  );
};

/* ───────────────────────────── PhotoUpload ───────────────────────────── */

const PHOTO = {
  queued: { icon: 'clock', text: 'Waiting for internet' },
  failed: { icon: 'warning-circle', text: 'Didn’t upload' },
  done: { icon: 'check', text: 'Uploaded' },
};

/**
 * Photos of handwritten answers or a question. Each photo is kept on the phone first, then uploaded,
 * so nothing is lost when the network drops: offline photos wait ("Waiting for internet") and upload by themselves.
 * `photos`: [{ id, src, state: 'uploading' | 'queued' | 'failed' | 'done', progress }].
 */
export function PhotoUpload({ label = 'Answer sheets', helper, photos = [], max = 10, onAdd, onRetry, onRemove, onOpen, className }) {
  const done = photos.filter((p) => p.state === 'done').length;
  const failed = photos.filter((p) => p.state === 'failed').length;
  const queued = photos.filter((p) => p.state === 'queued').length;
  const status = !photos.length ? helper
    : failed ? `${failed} didn’t upload — tap Retry`
    : queued ? `${queued} waiting for internet — they’ll upload by themselves`
    : done === photos.length ? (done === 1 ? 'Uploaded' : `All ${done} uploaded`) : `Uploading ${done + 1} of ${photos.length}…`;
  return (
    <div className={cx('st-photos', className)}>
      <div className="st-photos__head">
        <span className="label-l">{label}</span>
        <span className="body-s st-photos__count">{photos.length} of {max}</span>
      </div>
      <ul className="st-photos__grid">
        {photos.map((p, i) => {
          const s = PHOTO[p.state];
          return (
            <li key={p.id} className={cx('st-photo', `is-${p.state}`)}>
              <button type="button" className="st-photo__img" onClick={() => onOpen && onOpen(p.id)} aria-label={`Page ${i + 1}${s ? `, ${s.text}` : ''}`}>
                {p.src ? <img src={p.src} alt="" /> : <span className="st-photo__blank" />}
              </button>
              <span className="st-photo__no label-s">{i + 1}</span>
              {onRemove ? <IconButton icon="x" label={`Remove page ${i + 1}`} className="st-photo__remove" onClick={() => onRemove(p.id)} /> : null}
              <span className="st-photo__state body-s">
                {p.state === 'uploading'
                  ? <><span className="st-photo__bar" aria-hidden="true"><span style={{ width: `${p.progress || 0}%` }} /></span><span className="st-photo__pct" aria-label={`Uploading, ${p.progress || 0}%`}>{p.progress || 0}%</span></>
                  : s ? <><Icon name={s.icon} size={16} />{p.state === 'failed' && onRetry ? <button type="button" className="st-photo__retry label" onClick={() => onRetry(p.id)}>Retry</button> : <span>{s.text}</span>}</> : null}
              </span>
            </li>
          );
        })}
        {photos.length < max && onAdd ? (
          <li className="st-photo st-photo--add">
            <button type="button" className="st-photo__addbtn" onClick={() => onAdd('camera')}>
              <Icon name="camera" size={28} /><span className="label">Add page</span>
            </button>
            <button type="button" className="st-photo__gallery label-s" onClick={() => onAdd('gallery')}>From gallery</button>
          </li>
        ) : null}
      </ul>
      {status ? <p className={cx('body-s st-photos__status', failed && 'is-failed')}>{failed ? <Icon name="warning-circle" size={16} /> : null}{status}</p> : null}
    </div>
  );
}

/* ───────────────────────────── ResultSummary ───────────────────────────── */

const fmtN = (v) => (typeof v === 'number' ? (v < 0 ? '\u2212' : '') + Math.abs(v).toLocaleString('en-IN') : v);

/**
 * The top of a test result: score, rank, percentile, then right / wrong / skipped and each section.
 * Rank and percentile can come later (`resultsOn`) — say when, don't show a blank.
 */
export function ResultSummary({ score, total, rank, candidates, percentile, resultsOn, correct = 0, wrong = 0, skipped = 0,
  accuracy, time, sections = [], className }) {
  const q = correct + wrong + skipped || 1;
  return (
    <section className={cx('st-score', className)}>
      <div className="st-score__score">
        <span className="label">Your score</span>
        <p className="st-score__big"><span className="display">{fmtN(score)}</span><span className="title-m st-score__of">/ {fmtN(total)}</span></p>
      </div>
      {rank || percentile != null ? (
        <dl className="st-score__ranks">
          {rank ? <div><dt className="body-s">Rank</dt><dd className="title-m">{fmtN(rank)}{candidates ? <span className="body st-score__of"> of {fmtN(candidates)}</span> : null}</dd></div> : null}
          {percentile != null ? <div><dt className="body-s">Percentile</dt><dd className="title-m">{percentile}</dd></div> : null}
        </dl>
      ) : resultsOn ? (
        <p className="body st-score__later"><Icon name="clock" size={18} />Rank and percentile on {resultsOn}, after everyone finishes.</p>
      ) : null}
      <div className="st-score__split">
        <div className="st-score__bar" aria-hidden="true">
          <span className="is-right" style={{ flexGrow: correct }} /><span className="is-wrong" style={{ flexGrow: wrong }} /><span className="is-skip" style={{ flexGrow: skipped }} />
        </div>
        <ul className="st-score__legend body-s">
          <li><Icon name="check" size={16} className="is-right" /><b className="label">{correct}</b> right</li>
          <li><Icon name="x" size={16} className="is-wrong" /><b className="label">{wrong}</b> wrong</li>
          <li><Icon name="minus" size={16} className="is-skip" /><b className="label">{skipped}</b> skipped</li>
          {accuracy != null ? <li className="st-score__extra">Accuracy <b className="label">{accuracy}%</b></li> : null}
          {time ? <li className="st-score__extra">Time <b className="label">{time}</b></li> : null}
        </ul>
        <span className="st-sr">{correct} right, {wrong} wrong, {skipped} skipped out of {q}.</span>
      </div>
      {sections.length ? (
        <div className="st-score__sections">
          {sections.map((s) => {
            const pct = Math.max(0, Math.min(100, (s.score / s.total) * 100));
            return (
              <div key={s.name} className="st-score__sec">
                <span className="item">{s.name}</span>
                <span className="st-score__secbar" aria-hidden="true"><span style={{ width: `${pct}%` }} /></span>
                <span className="label st-score__secscore">{fmtN(s.score)}<span className="body-s st-score__of"> / {fmtN(s.total)}</span></span>
              </div>
            );
          })}
        </div>
      ) : null}
    </section>
  );
}

/* ───────────────────────────── DateStrip ───────────────────────────── */

const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const weekStart = (d) => addDays(d, -((d.getDay() + 6) % 7)); // Monday

/**
 * One week of days for a schedule. The chosen day is filled (fill means "on"); today has a "Today" label;
 * a dot under a day means something is on it (with the count for screen readers).
 * `value`: the chosen date. `marks`: { 'YYYY-MM-DD': count }.
 */
export function DateStrip({ value, onChange, today = new Date(), marks = {}, className }) {
  const [week, setWeek] = React.useState(weekStart(value || today));
  React.useEffect(() => { if (value) setWeek(weekStart(value)); }, [value && iso(value)]);
  const days = Array.from({ length: 7 }, (_, i) => addDays(week, i));
  const month = days[3].toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
  const thisWeek = iso(weekStart(today)) === iso(week);
  return (
    <div className={cx('st-dates', className)}>
      <div className="st-dates__head">
        <span className="title-s">{month}</span>
        {!thisWeek ? <Button variant="text" size="md" onClick={() => { setWeek(weekStart(today)); onChange && onChange(today); }}>Today</Button> : null}
        <IconButton icon="caret-left" label="Previous week" onClick={() => setWeek(addDays(week, -7))} />
        <IconButton icon="caret-right" label="Next week" onClick={() => setWeek(addDays(week, 7))} />
      </div>
      <div className="st-dates__row" role="radiogroup" aria-label="Day">
        {days.map((d) => {
          const k = iso(d); const on = value && iso(value) === k; const isToday = iso(today) === k; const n = marks[k] || 0;
          return (
            <button key={k} type="button" role="radio" aria-checked={!!on} className={cx('st-day', on && 'is-on', isToday && 'is-today')}
              onClick={() => onChange && onChange(d)}
              aria-label={`${d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}${isToday ? ', today' : ''}${n ? `, ${n} scheduled` : ''}`}>
              <span className="st-day__wd label-s">{isToday ? 'Today' : d.toLocaleDateString('en-IN', { weekday: 'short' })}</span>
              <span className="st-day__n title-s">{d.getDate()}</span>
              <span className={cx('st-day__dot', n && 'has')} aria-hidden="true" />
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ───────────────────────────── ScheduleRow ───────────────────────────── */

/**
 * One thing on the timetable: time on the left, what and who on the right.
 * `kind`: live · test · lesson · deadline. `status`: upcoming · now · done · missed. "Now" gets one action.
 */
export function ScheduleRow({ time, end, kind = 'live', title, detail, status = 'upcoming', action, onAction, onClick, className }) {
  const icon = { live: 'video-camera', test: 'exam', lesson: 'play-circle', deadline: 'clipboard-text' }[kind];
  const word = { now: 'Now', done: 'Done', missed: 'Missed' }[status];
  return (
    <div className={cx('st-row st-sched', `is-${status}`, className)}>
      <span className="st-sched__time"><span className="label">{time}</span>{end ? <span className="body-s">{end}</span> : null}</span>
      <span className="st-sched__line" aria-hidden="true" />
      <button type="button" className="st-row__hit" onClick={onClick}>
        <span className="st-row__text">
          <span className="st-sched__kind body-s"><Icon name={icon} size={16} />{{ live: 'Live class', test: 'Test', lesson: 'Lesson', deadline: 'Due' }[kind]}{word ? <> · <b className="st-sched__word">{word}</b></> : null}</span>
          <span className="st-row__title item">{title}</span>
          {detail ? <span className="st-row__subtitle body">{detail}</span> : null}
        </span>
      </button>
      {status === 'now' && action ? <Button variant="primary" size="md" onClick={onAction}>{action}</Button> : null}
    </div>
  );
}

/* ───────────────────────────── BatchSwitcher ───────────────────────────── */

/**
 * For students in more than one batch: shows the batch you're looking at, and a sheet to switch.
 * Shown only when there are two or more; one batch gets no switcher at all.
 * `batches`: [{ id, name, detail, ended }].
 */
export function BatchSwitcher({ batches = [], value, onChange, defaultOpen = false, inline, className }) {
  const [open, setOpen] = React.useState(defaultOpen);
  if (batches.length < 2) return null;
  const cur = batches.find((b) => b.id === value) || batches[0];
  const active = batches.filter((b) => !b.ended); const ended = batches.filter((b) => b.ended);
  const row = (b) => (
    <ListRow key={b.id} leadingIcon="graduation-cap" title={b.name} subtitle={b.detail} selected={b.id === cur.id}
      trailing={b.id === cur.id ? <Icon name="check" size={20} /> : null}
      onClick={() => { onChange && onChange(b.id); setOpen(false); }} />
  );
  return (
    <div className={cx('st-batch', className)}>
      <button type="button" className="st-batch__btn" onClick={() => setOpen(true)} aria-haspopup="dialog" aria-label={`Batch: ${cur.name}. Change batch`}>
        <span className="st-batch__name title-s">{cur.name}</span>
        <Icon name="caret-down" size={18} />
      </button>
      <BottomSheet open={open} title="Your batches" onClose={() => setOpen(false)} inline={inline}>
        {active.map(row)}
        {ended.length ? <><h3 className="label st-batch__head">Ended — still available to revise</h3>{ended.map(row)}</> : null}
      </BottomSheet>
    </div>
  );
}
