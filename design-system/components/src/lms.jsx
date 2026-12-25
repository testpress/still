import { cx } from './util.js';
import { LiveBadge } from './live.jsx';
import { Icon } from './Icon.jsx';
import { IconButton, Button } from './actions.jsx';
import { ListRow, Thumbnail } from './content.jsx';
import { StatusPill } from './feedback.jsx';
import { TextField } from './inputs.jsx';

/** Circular progress. Determinate when `value` is 0–100. Optional centre content (a label, an icon). */
export function ProgressRing({ value = 0, size = 40, stroke = 3, label, children, tone = 'accent', className }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const v = Math.max(0, Math.min(100, value));
  return (
    <span className={cx('st-ring', `st-ring--${tone}`, className)} style={{ width: size, height: size }}
      role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(v)} aria-label={label}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <circle className="st-ring__track" cx={size / 2} cy={size / 2} r={r} strokeWidth={stroke} fill="none" />
        <circle className="st-ring__fill" cx={size / 2} cy={size / 2} r={r} strokeWidth={stroke} fill="none"
          strokeDasharray={c} strokeDashoffset={c * (1 - v / 100)} strokeLinecap="round" transform={`rotate(-90 ${size / 2} ${size / 2})`} />
      </svg>
      {children ? <span className="st-ring__centre">{children}</span> : null}
    </span>
  );
}

const TYPE = {
  video: { icon: 'play-circle', word: 'Video' },
  notes: { icon: 'file-text', word: 'Notes' },
  test: { icon: 'exam', word: 'Test' },
  live: { icon: 'video-camera', word: 'Live class' },
  audio: { icon: 'headphones', word: 'Audio' },
  quiz: { icon: 'clipboard-text', word: 'Quiz' },
  assignment: { icon: 'upload-simple', word: 'Assignment' },
};

/** Download control for a lesson: idle → downloading (ring, tap to cancel) → downloaded (Fill icon, tap for options). */
export function DownloadButton({ state = 'idle', progress = 0, onDownload, onCancel, onRemove, onRetry }) {
  if (state === 'queued') return <IconButton icon="clock" label="Waiting to download. Cancel" className="st-dl is-queued" onClick={onCancel} />;
  if (state === 'paused') return <IconButton icon="wifi-slash" label="Waiting for Wi-Fi. Cancel" className="st-dl is-paused" onClick={onCancel} />;
  if (state === 'failed') return <IconButton icon="arrow-clockwise" label="Download failed. Retry" className="st-dl is-failed" onClick={onRetry || onDownload} />;
  if (state === 'downloading') {
    return (
      <button type="button" className="st-iconbtn st-iconbtn--plain st-iconbtn--md st-dl" onClick={onCancel}
        aria-label={`Downloading, ${Math.round(progress)}%. Cancel`} title="Cancel download">
        <ProgressRing value={progress} size={24} stroke={2.5}><Icon name="x" size={12} /></ProgressRing>
      </button>
    );
  }
  if (state === 'done') return <IconButton icon="arrow-circle-down" weight="fill" label="Downloaded. Remove download" className="st-dl is-done" onClick={onRemove} />;
  return <IconButton icon="download-simple" label="Download" className="st-dl" onClick={onDownload} />;
}

/**
 * One item in a course's chapter list — video, notes, test, quiz, assignment, live class or audio.
 * Shows what it is, how long, whether it's done, and whether it's on the phone.
 */
export function LessonRow({ type = 'video', index, title, meta, thumbnail, status, progress, playing, locked, releaseDate,
  download, live, offline, onClick, lang, className }) {
  const t = TYPE[type] || TYPE.video;
  const done = status === 'done';
  const released = locked !== 'release';
  const parts = [];
  if (live && live.state === 'upcoming') parts.push(live.time);
  else if (live && live.state === 'live') parts.push('Live now');
  else parts.push(t.word);
  if (meta) parts.push(meta);
  if (playing) parts.splice(0, parts.length, 'Playing', ...(meta ? [meta] : []));
  if (!released && releaseDate) parts.splice(0, parts.length, `Releases ${releaseDate}`);
  const away = offline && released && !(download && download.state === 'done');
  if (away) parts.splice(0, parts.length, 'Needs internet');

  const metaNode = (
    <span className="st-lesson__meta">
      {done && released ? <span className="st-sr">Done. </span> : null}
      {status === 'progress' && progress > 0 && !thumbnail ? <>{Math.round(progress)}%{' · '}</> : null}
      {parts.join(' · ')}
    </span>
  );

  // Done = a small success tick on the leading visual's bottom-right corner — tile or thumbnail alike.
  const badge = done && released ? <span className="st-lesson__badge" aria-hidden="true"><Icon name="check" size={10} /></span> : null;
  const leading = thumbnail ? (
    <span className="st-lesson__media">
      <Thumbnail cover={type} {...thumbnail} duration={done ? undefined : thumbnail.duration} progress={done ? undefined : progress} />
      {badge}
    </span>
  ) : (
    <span className={cx('st-row__icon st-lesson__tile', done && 'is-done')}>
      <Icon name={t.icon} size={22} />
      {badge}
    </span>
  );

  let trailing = null;
  if (!released) trailing = <Icon name="lock-simple" size={18} />;
  else if (away) trailing = null;
  else if (locked === 'buy') trailing = <Icon name="lock-simple" size={18} aria-label="Locked" />;
  else if (live && live.state === 'live') trailing = <LiveBadge />;
  else if (live && live.state === 'upcoming') trailing = live.onRemind ? <IconButton icon="bell-simple" label="Remind me" selected={!!live.reminded} onClick={live.onRemind} /> : null;
  else if (download) trailing = <DownloadButton {...download} />;

  return (
    <ListRow className={cx('st-lesson', thumbnail && 'st-row--media', className)} leading={leading}
      title={index ? <><span className="st-lesson__index">{index}.</span> {title}</> : title}
      meta={metaNode} trailing={trailing} selected={playing} disabled={!released || away} onClick={released && !away ? onClick : undefined} lang={lang} />
  );
}

/** A chapter in a course: header with how much is done, collapsible list of LessonRows. */
export function ChapterGroup({ number, title, done = 0, total = 0, duration, defaultOpen = false, children, className }) {
  const [open, setOpen] = React.useState(defaultOpen);
  const id = React.useId();
  const pct = total ? (done / total) * 100 : 0;
  return (
    <section className={cx('st-chapter', open && 'is-open', className)}>
      <h3 className="st-chapter__h">
        <button type="button" className="st-chapter__head" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
          <ProgressRing value={pct} size={40} stroke={3} tone={done === total && total > 0 ? 'success' : 'accent'} label={`${done} of ${total} done`}>
            {done === total && total > 0 ? <Icon name="check" size={14} /> : <span className="st-chapter__num">{number}</span>}
          </ProgressRing>
          <span className="st-chapter__text">
            <span className="title-s">{title}</span>
            <span className="body-s st-chapter__meta">{done} of {total} done{duration ? ` · ${duration}` : ''}</span>
          </span>
          <Icon name="caret-down" size={20} className="st-chapter__caret" />
        </button>
      </h3>
      <div id={id} className="st-chapter__body" hidden={!open}>{children}</div>
    </section>
  );
}

const LETTERS = 'ABCDEFGH';

/** "Question 4 of 30", what it's worth, and the Mark for review flag. Sits above the question text. */
export function QuestionHeader({ number, total, marks, negative, kind, flagged, onFlag, scheme, className }) {
  const bits = [];
  if (kind) bits.push(kind);
  if (marks !== undefined) bits.push(`+${marks}${negative ? ` / −${negative}` : ''}`);
  return (
    <div className={cx('st-qhead', scheme === 'still' && 'st-qhead--still', className)}>
      <div className="st-qhead__text">
        <span className="label">Question {number}{total ? <span className="st-qhead__of"> of {total}</span> : null}</span>
        {bits.length ? <span className="body-s st-qhead__meta">{bits.join(' · ')}</span> : null}
      </div>
      {onFlag ? <IconButton icon="flag" label="Mark for review" selected={!!flagged} onClick={onFlag} /> : null}
    </div>
  );
}

/**
 * The answer choices of a question. Single answer (radio) or `multiple` (checkbox).
 * With `review` ({ correct }) it shows the result: your answer and the right one, in words as well as colour.
 */
export function AnswerOptions({ options = [], value, onChange, multiple, review, onClear, label = 'Answer', name, className }) {
  const autoName = React.useId();
  const group = name || autoName;
  const chosen = multiple ? (Array.isArray(value) ? value : []) : (value == null ? [] : [value]);
  const correct = review ? (Array.isArray(review.correct) ? review.correct : [review.correct]) : [];
  const toggle = (v) => {
    if (!onChange || review) return;
    if (multiple) onChange(chosen.includes(v) ? chosen.filter((x) => x !== v) : [...chosen, v]);
    else onChange(v);
  };
  return (
    <div className={cx('st-options', multiple && 'st-options--multi', review && 'is-review', className)}>
      {multiple ? <p className="st-options__hint body-s">Select all that apply</p> : null}
      <div role={multiple ? 'group' : 'radiogroup'} aria-label={label} className="st-options__list">
        {options.map((o, i) => {
          const on = chosen.includes(o.value);
          const isCorrect = correct.includes(o.value);
          let state = on ? 'selected' : 'idle';
          let note = null;
          if (review) {
            if (on && isCorrect) { state = 'correct'; note = 'Your answer · Correct'; }
            else if (on) { state = 'wrong'; note = 'Your answer'; }
            else if (isCorrect) { state = 'missed'; note = 'Correct answer'; }
            else state = 'rest';
          }
          const letter = o.label || LETTERS[i];
          return (
            <label key={o.value} className={cx('st-option', `is-${state}`, o.image && 'has-image')}>
              <input type={multiple ? 'checkbox' : 'radio'} name={group} value={o.value} checked={on} disabled={!!review}
                onChange={() => toggle(o.value)} />
              <span className="st-option__key label" aria-hidden="true">
                {state === 'correct' || state === 'missed' ? <Icon name="check" size={16} /> : state === 'wrong' ? <Icon name="x" size={16} /> : letter}
              </span>
              <span className="st-option__body" lang={o.lang}>
                <span className="st-sr">Option {letter}. </span>
                <span className="st-option__content body-l">{o.content}</span>
                {o.image ? <img className="st-option__img" src={o.image} alt={o.imageAlt || ''} /> : null}
                {note ? <span className="st-option__note body-s">{note}</span> : null}
              </span>
            </label>
          );
        })}
      </div>
      {onClear && chosen.length && !review ? <button type="button" className="st-link label st-options__clear" onClick={onClear}>Clear response</button> : null}
    </div>
  );
}

/** Numerical-value answer (JEE-style): one number, optional unit. In review, shows yours and the right one. */
export function NumericAnswer({ value, onChange, unit, helper = 'Enter a number', review, className }) {
  if (review) {
    const ok = review.correct !== undefined && String(value).trim() !== '' && Math.abs(Number(value) - Number(review.correct)) <= (review.tolerance || 0);
    return (
      <div className={cx('st-numeric is-review', className)}>
        <div className={cx('st-option', ok ? 'is-correct' : value ? 'is-wrong' : 'is-rest')}>
          <span className="st-option__key label" aria-hidden="true"><Icon name={ok ? 'check' : 'x'} size={16} /></span>
          <span className="st-option__body"><span className="st-option__content body-l">{value || '—'}{unit ? ` ${unit}` : ''}</span>
            <span className="st-option__note body-s">{ok ? 'Your answer · Correct' : value ? 'Your answer' : 'Not answered'}</span></span>
        </div>
        {!ok ? <div className="st-option is-missed"><span className="st-option__key label" aria-hidden="true"><Icon name="check" size={16} /></span>
          <span className="st-option__body"><span className="st-option__content body-l">{review.correct}{unit ? ` ${unit}` : ''}</span><span className="st-option__note body-s">Correct answer</span></span></div> : null}
      </div>
    );
  }
  return (
    <TextField className={cx('st-numeric', className)} label="Your answer" value={value} onChange={onChange} inputMode="decimal"
      placeholder="0" suffix={unit} helper={helper} autoComplete="off" />
  );
}

const EXAM_PILL = {
  upcoming: { tone: 'neutral', icon: 'calendar-blank', text: 'Upcoming' },
  open: { tone: 'accent', text: 'Open' },
  inprogress: { tone: 'warning', icon: 'timer', text: 'In progress' },
  pending: { tone: 'neutral', icon: 'clock', text: 'Submitted' },
  result: null,
  missed: { tone: 'neutral', text: 'Missed' },
};

/**
 * A test in a list: what it is, when, and the one thing to do now — remind, start, resume, wait, or see results.
 * `featured` gives the Start/Resume button the tactile primary (one per screen); otherwise it's tonal.
 */
export function ExamCard({ status = 'open', kind, subject, title, questions, minutes, marks, negative, opensAt, closesIn, closedOn,
  timeLeft, answered, score, total, rank, candidates, accuracy, timeTaken, resultsOn, reminded, featured,
  onStart, onResume, onRemind, onSolutions, onPractice, lang, className }) {
  const pill = EXAM_PILL[status];
  const facts = [questions && `${questions} questions`, minutes && `${minutes} min`, marks && `${marks} marks`].filter(Boolean).join(' · ');
  const eyebrow = [kind, subject].filter(Boolean).join(' · ');
  const primary = featured ? 'primary' : 'tonal';
  let when = null; let body = null; let action = null;

  if (status === 'upcoming') {
    when = <><Icon name="calendar-blank" size={16} />Opens {opensAt}</>;
    action = <Button variant="secondary" size="md" icon={reminded ? 'check' : 'bell-simple'} onClick={onRemind} aria-pressed={!!reminded}>{reminded ? 'Reminder set' : 'Remind me'}</Button>;
  } else if (status === 'open') {
    if (closesIn) when = <><Icon name="clock" size={16} />Closes in {closesIn}</>;
    action = <Button variant={primary} size="md" onClick={onStart}>Start test</Button>;
  } else if (status === 'inprogress') {
    when = <><Icon name="timer" size={16} />{timeLeft} left</>;
    body = answered !== undefined && questions ? (
      <div className="st-exam__answered">
        <div className="st-progress__track" aria-hidden="true"><span className="st-progress__fill" style={{ width: (answered / questions) * 100 + '%' }} /></div>
        <span className="body-s">{answered} of {questions} answered</span>
      </div>
    ) : null;
    action = <Button variant={primary} size="md" onClick={onResume}>Resume</Button>;
  } else if (status === 'pending') {
    when = <><Icon name="clock" size={16} />Results on {resultsOn}</>;
  } else if (status === 'result') {
    body = (
      <div className="st-exam__result">
        <p className="st-exam__score"><span className="title-l">{score}</span><span className="st-exam__total body-l"> / {total}</span></p>
        <dl className="st-exam__stats">
          {rank ? <div><dt className="body-s">Rank</dt><dd className="label-l">{rank}{candidates ? <span className="st-exam__of"> of {candidates}</span> : null}</dd></div> : null}
          {accuracy !== undefined ? <div><dt className="body-s">Accuracy</dt><dd className="label-l">{accuracy}%</dd></div> : null}
          {timeTaken ? <div><dt className="body-s">Time</dt><dd className="label-l">{timeTaken}</dd></div> : null}
        </dl>
      </div>
    );
    action = <Button variant="secondary" size="md" onClick={onSolutions}>View solutions</Button>;
  } else if (status === 'missed') {
    when = <>Closed on {closedOn}</>;
    action = onPractice ? <Button variant="secondary" size="md" onClick={onPractice}>Practise anyway</Button> : null;
  }

  return (
    <article className={cx('st-card st-card--raised st-exam', `is-${status}`, className)} lang={lang}>
      <div className="st-exam__top">
        {eyebrow ? <span className="body-s st-exam__eyebrow">{eyebrow}</span> : <span />}
        {pill ? <StatusPill tone={pill.tone} icon={pill.icon}>{pill.text}</StatusPill> : null}
      </div>
      <h3 className="st-exam__title title-s">{title}</h3>
      {facts ? <p className="st-exam__facts body-s">{facts}</p> : null}
      {body}
      {when || action ? (
        <div className="st-exam__foot">
          {when ? <span className="st-exam__when body-s">{when}</span> : <span />}
          {action}
        </div>
      ) : null}
    </article>
  );
}

const PALETTE_STATES = [
  ['unvisited', 'Not visited'],
  ['unanswered', 'Not answered'],
  ['answered', 'Answered'],
  ['marked', 'Marked for review'],
  ['answered-marked', 'Answered & marked for review'],
];

// Shapes follow the NTA / IBPS exam screens students already know. Drawn with a same-colour round-joined stroke so corners are soft.
const QSHAPE = {
  unvisited: <rect x="3" y="3" width="38" height="34" rx="7" />,
  unanswered: <path d="M5 5 H39 V25 L22 35 L5 25 Z" />,
  answered: <path d="M5 15 L22 5 L39 15 V35 H5 Z" />,
  marked: <circle cx="22" cy="20" r="17" />,
  'answered-marked': <circle cx="22" cy="20" r="17" />,
};

function QShape({ state }) {
  return <svg className="st-qcell__shape" viewBox="0 0 44 40" aria-hidden="true">{QSHAPE[state] || QSHAPE.unvisited}</svg>;
}

const isAns = (s) => s === 'answered' || s === 'answered-marked' || s.startsWith('correct') || s.startsWith('wrong');
const isMark = (s) => s === 'marked' || s.endsWith('-marked');

/**
 * The question palette of an exam. `scheme` picks the visual language students already know:
 * - 'nta'  (default) — NTA, JEE Main/Advanced, NEET, CUET, IBPS, SBI, GATE, CAT (TCS iON family): five shapes and colours.
 * - 'bluebook' — SAT / PSAT (College Board): dashed = unanswered, filled = answered, bookmark = for review, pin = current.
 * - 'review' — GRE / GMAT style: a list with each question's status in words and a bookmark for marked.
 * - 'still' — still.'s own, for students who choose it: soft circles, a flag badge for review, a proportion bar.
 * Tap a question to jump.
 */
export function QuestionPalette({ states = [], current, onJump, legend = true, scheme = 'nta', filter = 'all', className }) {
  const counts = {};
  states.forEach((s) => { counts[s] = (counts[s] || 0) + 1; });
  const word = Object.fromEntries(PALETTE_STATES);
  const jump = (n) => onJump && onJump(n);

  const gradedAll = states.length > 0 && states.every((x) => x.startsWith('correct') || x.startsWith('wrong') || !isAns(x));
  const isGraded = states.some((x) => x.startsWith('correct') || x.startsWith('wrong')) && gradedAll;
  if (scheme === 'still' && isGraded) {
    // Review: same soft circles, graded. Correct is a green tint, wrong a red tint with a ring (shape, not only hue),
    // not answered stays an empty ring. `filter` dims what doesn't match, so the overview never reflows.
    const ok = states.filter((x) => x.startsWith('correct')).length;
    const bad = states.filter((x) => x.startsWith('wrong')).length;
    const none = states.filter((x) => !isAns(x)).length;
    const mk = states.filter(isMark).length;
    const pct = (n) => (states.length ? (n / states.length) * 100 : 0) + '%';
    const flag = <span className="st-scell__flag" aria-hidden="true"><Icon name="flag" weight="fill" size={9} /></span>;
    const look = (s) => (s.startsWith('correct') ? 'correct' : s.startsWith('wrong') ? 'wrong' : 'seen');
    const match = (s) => filter === 'all' || (filter === 'marked' ? isMark(s) : filter === 'skipped' || filter === 'unanswered' ? !isAns(s) : s.startsWith(filter));
    const word2 = { correct: 'Correct', wrong: 'Wrong', seen: 'Not answered' };
    const key = [['correct', 'Correct', ok], ['wrong', 'Wrong', bad], ['seen', 'Not answered', none], ['marked', 'Marked', mk]];
    return (
      <div className={cx('st-palette st-palette--still is-graded', className)}>
        {legend ? (
          <div className="st-spal__summary">
            <p className="body-l st-palette__count"><b>{ok}</b> of {states.length} correct</p>
            <div className="st-spal__bar" aria-hidden="true">
              <span className="is-correct" style={{ width: pct(ok) }} />
              <span className="is-wrong" style={{ width: pct(bad) }} />
            </div>
            <ul className="st-spal__key">
              {key.map(([k, label, n]) => (
                <li key={k} className="body-s">
                  <span className={cx('st-scell st-scell--mini', k === 'marked' ? 'is-seen is-marked' : `is-${k}`)} aria-hidden="true">{k === 'marked' ? flag : null}</span>
                  <span className="st-spal__label">{label}</span><b>{n}</b>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        <div className="st-palette__grid" role="list" aria-label="Questions">
          {states.map((s, i) => {
            const n = i + 1;
            return (
              <div role="listitem" key={n}>
                <button type="button" className={cx('st-scell', n === current ? 'is-current' : `is-${look(s)}`, isMark(s) && 'is-marked', n !== current && !match(s) && 'is-dim')}
                  aria-current={n === current ? 'step' : undefined} aria-label={`Question ${n}, ${word2[look(s)]}${isMark(s) ? ', marked' : ''}`} onClick={() => jump(n)}>
                  {n}
                  {isMark(s) ? flag : null}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (scheme === 'still') {
    const ans = states.filter(isAns).length;
    const mk = states.filter(isMark).length;
    const seen = states.filter((s) => s === 'unanswered' || s === 'marked').length;
    const unseen = states.filter((s) => s === 'unvisited').length;
    const pct = (n) => (states.length ? (n / states.length) * 100 : 0) + '%';
    const flag = <span className="st-scell__flag" aria-hidden="true"><Icon name="flag" weight="fill" size={9} /></span>;
    const key = [
      ['answered', 'Answered', ans],
      ['seen', 'Not answered', seen],
      ['unvisited', 'Not visited', unseen],
      ['marked', 'Marked for review', mk],
    ];
    return (
      <div className={cx('st-palette st-palette--still', className)}>
        {legend ? (
          <div className="st-spal__summary">
            <p className="body-l st-palette__count"><b>{ans}</b> of {states.length} answered</p>
            <div className="st-spal__bar" aria-hidden="true">
              <span className="is-answered" style={{ width: pct(ans) }} />
              <span className="is-seen" style={{ width: pct(seen) }} />
            </div>
            <ul className="st-spal__key">
              {key.map(([k, label, n]) => (
                <li key={k} className="body-s">
                  <span className={cx('st-scell st-scell--mini', k === 'marked' ? 'is-seen' : `is-${k}`, k === 'marked' && 'is-marked')} aria-hidden="true">{k === 'marked' ? flag : null}</span>
                  <span className="st-spal__label">{label}</span><b>{n}</b>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        <div className="st-palette__grid" role="list" aria-label="Questions">
          {states.map((s, i) => {
            const n = i + 1;
            const look = isAns(s) ? 'answered' : s === 'unvisited' ? 'unvisited' : 'seen';
            return (
              <div role="listitem" key={n}>
                <button type="button" className={cx('st-scell', `is-${look}`, isMark(s) && 'is-marked', n === current && 'is-current')}
                  aria-current={n === current ? 'step' : undefined} aria-label={`Question ${n}, ${word[s] || s}`} onClick={() => jump(n)}>
                  {n}
                  {isMark(s) ? flag : null}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (scheme === 'review') {
    const graded = states.some((x) => x === 'correct' || x === 'wrong' || x === 'correct-marked' || x === 'wrong-marked');
    const status = (s) => (s.startsWith('correct') ? 'Correct' : s.startsWith('wrong') ? 'Wrong' : isAns(s) ? 'Answered' : s === 'unvisited' ? 'Not seen' : 'Not answered');
    return (
      <div className={cx('st-palette st-palette--review', className)}>
        {legend ? (graded
          ? <p className="body-l st-palette__count"><b>{states.filter((x) => x.startsWith('correct')).length}</b> correct · <b>{states.filter((x) => x.startsWith('wrong')).length}</b> wrong · <b>{states.filter((x) => !isAns(x)).length}</b> not answered</p>
          : <p className="body-l st-palette__count"><b>{states.filter(isAns).length}</b> of {states.length} answered · <b>{states.filter(isMark).length}</b> marked</p>) : null}
        <div className="st-rlist" role="list" aria-label="Questions">
          <div className="st-rlist__head body-s" aria-hidden="true"><span>Question</span><span>Status</span><span>Marked</span></div>
          {states.map((s, i) => {
            const n = i + 1;
            return (
              <div role="listitem" key={n}>
                <button type="button" className={cx('st-rlist__row', n === current && 'is-current', !isAns(s) && 'is-open', s.startsWith('wrong') && 'is-wrong', s.startsWith('correct') && 'is-correct')}
                  aria-current={n === current ? 'step' : undefined} aria-label={`Question ${n}, ${status(s)}${isMark(s) ? ', marked' : ''}`} onClick={() => jump(n)}>
                  <span className="st-rlist__n label">{n}</span>
                  <span className="st-rlist__status body">{status(s)}</span>
                  <span className="st-rlist__mark">{isMark(s) ? <Icon name="bookmark-simple" weight="fill" size={18} /> : null}</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (scheme === 'bluebook') {
    const cell = (cls, n, s, cur) => (
      <span className={cx('st-bcell', cls)}>
        {cur ? <span className="st-bcell__pin"><Icon name="map-pin-fill" size={14} /></span> : null}
        {n}
        {s && isMark(s) ? <span className="st-bcell__mark"><Icon name="bookmark-simple" weight="fill" size={12} /></span> : null}
      </span>
    );
    return (
      <div className={cx('st-palette st-palette--bluebook', className)}>
        {legend ? (
          <ul className="st-palette__legend st-palette__legend--row">
            <li className="body-s"><Icon name="map-pin-fill" size={16} className="st-bcell__pinkey" />Current</li>
            <li className="body-s"><span className="st-bkey is-open" aria-hidden="true" />Unanswered</li>
            <li className="body-s"><Icon name="bookmark-simple" weight="fill" size={16} className="st-bcell__markkey" />For review</li>
          </ul>
        ) : null}
        <div className="st-palette__grid" role="list" aria-label="Questions">
          {states.map((s, i) => {
            const n = i + 1;
            return (
              <div role="listitem" key={n}>
                <button type="button" className={cx('st-bbtn', n === current && 'is-current')} aria-current={n === current ? 'step' : undefined}
                  aria-label={`Question ${n}, ${isAns(s) ? 'answered' : 'unanswered'}${isMark(s) ? ', for review' : ''}`} onClick={() => jump(n)}>
                  {cell(isAns(s) ? 'is-answered' : 'is-open', n, s, n === current)}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const tick = <span className="st-qcell__tick" aria-hidden="true"><Icon name="check" size={9} /></span>;
  return (
    <div className={cx('st-palette', className)}>
      {legend ? (
        <ul className="st-palette__legend">
          {PALETTE_STATES.map(([k, label]) => (
            <li key={k} className="body-s">
              <span className={cx('st-qcell st-qcell--mini', `is-${k}`)} aria-hidden="true"><QShape state={k} /><span className="st-qcell__n">{counts[k] || 0}</span>{k === 'answered-marked' ? tick : null}</span>
              <span>{label}</span>
            </li>
          ))}
        </ul>
      ) : null}
      <div className="st-palette__grid" role="list" aria-label="Questions">
        {states.map((s, i) => {
          const n = i + 1;
          return (
            <div role="listitem" key={n}>
              <button type="button" className={cx('st-qcell', `is-${s}`, n === current && 'is-current')}
                aria-current={n === current ? 'step' : undefined} aria-label={`Question ${n}, ${word[s] || s}`} onClick={() => jump(n)}>
                <QShape state={s} />
                <span className="st-qcell__n">{n}</span>
                {s === 'answered-marked' ? tick : null}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function fmt(sec) {
  const s = Math.max(0, Math.round(sec));
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60;
  const mm = String(m).padStart(h ? 2 : 1, '0'), ss = String(r).padStart(2, '0');
  return h ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}

/**
 * Time left in a test. Calm until it matters: plain ink, then a warning tint in the last `warnAt` seconds (5 min),
 * danger in the last minute. Never blinks. Screen readers hear it only at those two moments.
 */
export function TestTimer({ seconds, running = true, warnAt = 300, onEnd, className }) {
  const [left, setLeft] = React.useState(seconds);
  const [said, setSaid] = React.useState('');
  React.useEffect(() => { setLeft(seconds); }, [seconds]);
  React.useEffect(() => {
    if (!running) return undefined;
    const end = Date.now() + left * 1000;
    const t = setInterval(() => {
      const l = Math.max(0, Math.round((end - Date.now()) / 1000));
      setLeft(l);
      if (l === 0) { clearInterval(t); if (onEnd) onEnd(); }
    }, 1000);
    return () => clearInterval(t);
  }, [running]);
  const level = left <= 60 ? 'danger' : left <= warnAt ? 'warning' : 'calm';
  const prev = React.useRef(level);
  React.useEffect(() => {
    // Only when the level changes while the clock runs — never on first render.
    if (prev.current === level) return;
    prev.current = level;
    if (!running) return;
    if (level === 'warning') setSaid(`${Math.round(warnAt / 60)} minutes left`);
    if (level === 'danger') setSaid('1 minute left');
    if (level !== 'calm' && typeof navigator !== 'undefined' && navigator.vibrate) { try { navigator.vibrate(12); } catch (e) { /* unsupported */ } }
  }, [level]);
  return (
    <span className={cx('st-timer', `is-${level}`, className)} role="timer" aria-label={`Time left ${fmt(left)}`}>
      <Icon name="timer" size={18} />
      <span className="st-timer__time label-l" aria-hidden="true">{fmt(left)}</span>
      <span className="st-sr" aria-live="polite">{said}</span>
    </span>
  );
}

/** Where you are in a short flow (sign-up, checkout): "Step 2 of 4", the step's name, and segments. */
export function StepIndicator({ steps = [], current = 1, className }) {
  return (
    <div className={cx('st-steps', className)}>
      <p className="st-steps__text body-s"><span className="st-steps__count">Step {current} of {steps.length}</span>{steps[current - 1] ? ` · ${steps[current - 1]}` : ''}</p>
      <div className="st-steps__bar" role="progressbar" aria-valuemin={1} aria-valuemax={steps.length} aria-valuenow={current}
        aria-valuetext={`Step ${current} of ${steps.length}: ${steps[current - 1] || ''}`}>
        {steps.map((s, i) => <span key={i} className={cx('st-steps__seg', i < current - 1 && 'is-done', i === current - 1 && 'is-current')} />)}
      </div>
    </div>
  );
}

/** Small facts under a reviewed question: your time, the average, and how many got it right. */
export function QuestionStats({ yourTime, avgTime, correctPct, className }) {
  return (
    <p className={cx('st-qstats body-s', className)}>
      {yourTime ? <span><Icon name="timer" size={16} />You took {yourTime}{avgTime ? <span className="st-qstats__soft"> · average {avgTime}</span> : null}</span> : null}
      {correctPct !== undefined ? <span><Icon name="users" size={16} />{correctPct}% got this right</span> : null}
    </p>
  );
}

/**
 * The worked solution under a question in review. Text, maths and figures go in as children (rendered as .st-content);
 * an optional video solution sits at the top as a compact row.
 */
export function SolutionBlock({ title = 'Solution', video, onPlayVideo, children, className }) {
  return (
    <section className={cx('st-solution', className)}>
      <h3 className="st-solution__title title-s">{title}</h3>
      {video ? (
        <button type="button" className="st-solution__video" onClick={onPlayVideo}>
          <Thumbnail src={video.poster} duration={video.duration} width={88} />
          <span className="st-solution__vtext"><span className="item">Video solution</span><span className="body-s">{video.teacher || ''}{video.teacher && video.duration ? ' · ' : ''}{video.duration || ''}</span></span>
          <Icon name="play-circle" size={24} />
        </button>
      ) : null}
      <div className="st-solution__body st-content body-l">{children}</div>
    </section>
  );
}
