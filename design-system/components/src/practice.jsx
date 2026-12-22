import { cx } from './util.js';
import { Icon } from './Icon.jsx';
import { Button } from './actions.jsx';
import { ProgressBar } from './feedback.jsx';
import { Chip } from './inputs.jsx';

/* ───────────────────────────── MasteryLevel ───────────────────────────── */

const LEVELS = ['Not started', 'Learning', 'Practising', 'Mastered'];

/**
 * How well a student knows a topic: filled segments (fill means "on") plus the level in words.
 * `level` 0…`max`. Levels are earned by quiz scores, never by time spent.
 */
export function MasteryLevel({ level = 0, max = 3, labels = LEVELS, showLabel = true, className }) {
  const l = Math.max(0, Math.min(max, level));
  const word = labels[l] || `Level ${l}`;
  return (
    <span className={cx('st-mastery', l === max && 'is-max', className)} role="img" aria-label={`${word}, level ${l} of ${max}`}>
      <span className="st-mastery__bars" aria-hidden="true">
        {Array.from({ length: max }, (_, i) => <span key={i} className={cx('st-mastery__seg', i < l && 'is-on')} />)}
      </span>
      {showLabel ? <span className="body-s st-mastery__word" aria-hidden="true">{word}</span> : null}
    </span>
  );
}

/* ───────────────────────────── TopicRow ───────────────────────────── */

/**
 * One topic of a chapter, with its mastery level. Opens to show the steps that raise the level:
 * study the material, then a quiz whose subtitle states the target score.
 */
export function TopicRow({ index, title, level = 0, max = 3, labels, tag, steps = [], defaultOpen = false, open: o, onToggle, divider = true, className }) {
  const [own, setOwn] = React.useState(defaultOpen);
  const open = o ?? own;
  const id = React.useId();
  const toggle = () => { if (o === undefined) setOwn(!open); if (onToggle) onToggle(!open); };
  return (
    <section className={cx('st-topic', open && 'is-open', divider && 'st-topic--divider', className)}>
      <h3 className="st-topic__h">
        <button type="button" className="st-topic__head" aria-expanded={open} aria-controls={id} onClick={toggle}>
          {index != null ? <span className="item st-topic__n">{index}</span> : null}
          <span className="st-topic__text">
            <span className="item st-topic__title">{title}</span>
            <span className="st-topic__meta"><MasteryLevel level={level} max={max} labels={labels} />{tag || null}</span>
          </span>
          <Icon name="caret-down" size={20} className="st-topic__caret" />
        </button>
      </h3>
      <div id={id} className="st-topic__body" hidden={!open}>
        {steps.map((s, i) => (
          <div key={i} className={cx('st-row st-topic__step', s.onClick && !s.disabled && 'st-row--action', s.disabled && 'is-disabled')}>
            <span className="st-row__icon"><Icon name={s.icon || 'cards'} size={22} /></span>
            {s.onClick ? (
              <button type="button" className="st-row__hit" onClick={s.onClick} disabled={s.disabled}>
                <span className="st-row__text"><span className="st-row__title item">{s.title}</span>{s.subtitle ? <span className="st-row__subtitle body">{s.subtitle}</span> : null}</span>
              </button>
            ) : (
              <span className="st-row__text"><span className="st-row__title item">{s.title}</span>{s.subtitle ? <span className="st-row__subtitle body">{s.subtitle}</span> : null}</span>
            )}
            {s.done ? <span className="st-row__trailing st-topic__done"><Icon name="check-circle" size={20} /><span className="st-sr">Done</span></span>
              : s.onClick ? <Icon name="caret-right" size={18} className="st-row__chevron" /> : null}
          </div>
        ))}
      </div>
    </section>
  );
}

/* ───────────────────────────── Flashcards ───────────────────────────── */

const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const buzz = (ms) => { try { if (typeof navigator !== 'undefined' && navigator.vibrate) navigator.vibrate(ms); } catch (e) { /* unsupported */ } };

/**
 * One flashcard. The whole card is the button that turns it over.
 * With `onSwipe`, it follows the thumb: right = "Knew it", left = "Still learning". Arrow keys do the same.
 */
function Card({ front, back, flipped, onFlip, onSwipe, lang, className }) {
  const ref = React.useRef(null);
  const g = React.useRef(null);
  const [dx, setDx] = React.useState(0);
  const [phase, setPhase] = React.useState('rest'); // rest · drag · back · out
  const limit = () => Math.min(110, (ref.current ? ref.current.offsetWidth : 320) * 0.3);
  const fling = (dir) => {
    if (!onSwipe) return;
    buzz(10);
    if (reduceMotion()) { onSwipe(dir); return; }
    setPhase('out'); setDx((dir === 'knew' ? 1 : -1) * (ref.current ? ref.current.offsetWidth * 1.4 : 500));
    setTimeout(() => onSwipe(dir), 180);
  };
  const down = (e) => {
    if (!onSwipe || (e.pointerType === 'mouse' && e.button !== 0)) return;
    g.current = { x: e.clientX, y: e.clientY, id: e.pointerId, axis: null, moved: false };
  };
  const move = (e) => {
    const s = g.current; if (!s || s.id !== e.pointerId) return;
    const mx = e.clientX - s.x, my = e.clientY - s.y;
    if (!s.axis) {
      if (Math.abs(mx) < 8 && Math.abs(my) < 8) return;
      s.axis = Math.abs(mx) > Math.abs(my) ? 'x' : 'y';
      if (s.axis === 'x') { try { ref.current.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ } }
    }
    if (s.axis !== 'x') return;
    s.moved = true; setPhase('drag'); setDx(mx);
  };
  const up = (e) => {
    const s = g.current; g.current = null; if (!s || !s.moved) return;
    ref.current.dataset.dragged = '1';
    if (Math.abs(dx) >= limit()) fling(dx > 0 ? 'knew' : 'learning');
    else { setPhase('back'); setDx(0); }
  };
  const click = (e) => {
    if (ref.current && ref.current.dataset.dragged) { delete ref.current.dataset.dragged; return; }
    if (onFlip) onFlip();
  };
  const key = (e) => {
    if (!onSwipe) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); fling('knew'); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); fling('learning'); }
  };
  const p = Math.max(-1, Math.min(1, dx / limit()));
  const still = reduceMotion();
  return (
    <button ref={ref} type="button" className={cx('st-flash', flipped && 'is-flipped', `is-${phase}`, onSwipe && 'is-swipeable', className)}
      style={dx ? { transform: `translateX(${dx}px) rotate(${still ? 0 : dx / 24}deg)` } : undefined}
      onClick={click} onKeyDown={key} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={() => { g.current = null; setPhase('back'); setDx(0); }}
      onTransitionEnd={() => { if (phase === 'back') setPhase('rest'); }}
      aria-label={flipped ? 'Answer shown. Tap to see the question' : 'Tap to see the answer'} aria-keyshortcuts={onSwipe ? 'ArrowLeft ArrowRight' : undefined} lang={lang}>
      <span className="st-flash__inner">
        <span className="st-flash__face st-flash__front" aria-hidden={flipped}>
          <span className="label-s st-flash__side">Question</span>
          <span className="st-content body-l st-flash__content">{front}</span>
          <span className="body-s st-flash__hint">Tap to turn over</span>
        </span>
        <span className="st-flash__face st-flash__back" aria-hidden={!flipped}>
          <span className="label-s st-flash__side">Answer</span>
          <span className="st-content body-l st-flash__content">{back}</span>
          {onSwipe ? <span className="body-s st-flash__hint">Swipe right if you knew it, left if not</span> : null}
        </span>
      </span>
      {onSwipe ? (
        <>
          <span className="label st-flash__verdict is-knew" aria-hidden="true" style={{ opacity: Math.max(0, p) }}><Icon name="check" size={18} />Knew it</span>
          <span className="label st-flash__verdict is-learning" aria-hidden="true" style={{ opacity: Math.max(0, -p) }}>Still learning</span>
        </>
      ) : null}
    </button>
  );
}

/** The end of a deck: the two piles, a way to view each, and practice for the cards still being learnt. */
function Summary({ learning = 0, knew = 0, onView, onPractise, next, fill, className }) {
  const total = learning + knew;
  return (
    <section className={cx('st-flashsum', fill && 'is-fill', className)} aria-labelledby="st-flashsum-h">
      <div className="st-flashsum__top">
        <h2 id="st-flashsum-h" className="title-l st-flashsum__title">Deck finished</h2>
        <p className="body st-flashsum__lead">You went through all {total} cards.</p>
        <dl className="st-flashsum__piles">
          <div className="st-flashsum__pile">
            <dt className="body-s">Still learning</dt>
            <dd><span className="headline">{learning}</span> <span className="body st-flashsum__unit">{learning === 1 ? 'card' : 'cards'}</span></dd>
            {onView && learning ? <Button variant="text" size="md" iconEnd="arrow-right" onClick={() => onView('learning')}>View</Button> : null}
          </div>
          <div className="st-flashsum__pile">
            <dt className="body-s st-flashsum__ok"><Icon name="check-circle" size={16} />Knew it</dt>
            <dd><span className="headline">{knew}</span> <span className="body st-flashsum__unit">{knew === 1 ? 'card' : 'cards'}</span></dd>
            {onView && knew ? <Button variant="text" size="md" iconEnd="arrow-right" onClick={() => onView('knew')}>View</Button> : null}
          </div>
        </dl>
      </div>
      <div className="st-flashsum__actions">
        {learning && onPractise ? <Button fullWidth onClick={onPractise}>Practise the {learning} again</Button> : null}
        {next ? <Button fullWidth variant={learning && onPractise ? 'secondary' : 'primary'} onClick={next.onClick}>{next.label}</Button> : null}
      </div>
    </section>
  );
}

/**
 * A deck of flashcards, built for one thumb. Swipe the card right for "Knew it" or left for "Still learning";
 * the same two answers are equal buttons at the bottom, on the side of their swipe. Undo is beside the card count. Tap the card to turn it over.
 * `fill` makes the deck fill its container, so the buttons land in the thumb's reach at the bottom of the screen.
 */
export function Flashcards({ cards = [], index: ix, flipped: fl, results: rs, onAnswer, onFinish, onView, onPractise, next, fill, lang, className }) {
  const [ownIx, setIx] = React.useState(0);
  const [ownFl, setFl] = React.useState(false);
  const [ownRs, setRs] = React.useState([]);
  const index = ix ?? ownIx;
  const flipped = fl ?? ownFl;
  const results = rs ?? ownRs;
  const done = index >= cards.length;
  const answer = (knew) => {
    const r = [...results]; r[index] = knew ? 'knew' : 'learning';
    setRs(r); setFl(false); setIx(index + 1);
    if (onAnswer) onAnswer(index, knew);
    if (index + 1 >= cards.length && onFinish) onFinish(r);
  };
  const undo = () => { if (index > 0) { const r = results.slice(0, index - 1); setRs(r); setFl(false); setIx(index - 1); } };
  if (done) {
    const learning = results.filter((x) => x === 'learning').length;
    return <Summary className={className} fill={fill} learning={learning} knew={results.length - learning} onView={onView}
      onPractise={onPractise ? () => onPractise(cards.filter((_, i) => results[i] === 'learning')) : undefined} next={next} />;
  }
  const card = cards[index];
  const after = cards[index + 1];
  return (
    <section className={cx('st-flashdeck', fill && 'is-fill', className)} aria-label="Flashcards">
      <div className="st-flashdeck__progress">
        <div className="st-flashdeck__count">
          <span className="label" aria-live="polite">Card {index + 1} of {cards.length}</span>
          {/* Undo is occasional, so it sits up here and leaves the bottom row to the two answers. */}
          <Button variant="text" size="md" icon="arrow-counter-clockwise" disabled={index === 0} onClick={undo} aria-label="Undo the last card">Undo</Button>
        </div>
        <ProgressBar value={(index / cards.length) * 100} />
      </div>
      <div className="st-flashdeck__stack">
        {after ? <span className="st-flash__face st-flashdeck__next" aria-hidden="true"><span className="label-s st-flash__side">Question</span></span> : null}
        <Card key={index} front={card.front} back={card.back} flipped={flipped} onFlip={() => setFl(!flipped)}
          onSwipe={(dir) => answer(dir === 'knew')} lang={card.lang || lang} />
      </div>
      <div className="st-flashdeck__actions">
        <Button variant="tonal" onClick={() => answer(false)}>Still learning</Button>
        <Button variant="tonal" onClick={() => answer(true)}>Knew it</Button>
      </div>
    </section>
  );
}
Flashcards.Card = Card;
Flashcards.Summary = Summary;

/* ───────────────────────────── QuestionList ───────────────────────────── */

const QSTATE = {
  answered: ['Answered', 'check-circle', 'is-answered'],
  unanswered: ['Not answered', 'minus', 'is-open'],
  unvisited: ['Not seen', null, 'is-unseen'],
  correct: ['Correct', 'check-circle', 'is-correct'],
  wrong: ['Wrong', 'x-circle', 'is-wrong'],
  skipped: ['Skipped', 'minus', 'is-open'],
};

/**
 * Every question of a practice quiz as a list: number, status in words, the start of the question, and a flag when marked.
 * Filters with counts sit above. For real-exam mocks use `QuestionPalette`, which follows the exam's own screen.
 */
export function QuestionList({ questions = [], current, onJump, filter: f, onFilterChange, filters = true, lang, className }) {
  const [own, setOwn] = React.useState('all');
  const filter = f ?? own;
  const graded = questions.some((q) => q.state === 'correct' || q.state === 'wrong');
  const count = (k) => questions.filter((q) => (k === 'marked' ? q.marked : q.state === k || (k === 'unanswered' && q.state === 'unvisited'))).length;
  const opts = graded
    ? [['all', 'All'], ['correct', 'Correct'], ['wrong', 'Wrong'], ['skipped', 'Skipped']]
    : [['all', 'All'], ['answered', 'Answered'], ['unanswered', 'Not answered'], ['marked', 'Marked']];
  const match = (q) => filter === 'all' || (filter === 'marked' ? q.marked : filter === 'unanswered' ? q.state === 'unanswered' || q.state === 'unvisited' : q.state === filter);
  const set = (k) => { if (f === undefined) setOwn(k); if (onFilterChange) onFilterChange(k); };
  const shown = questions.map((q, i) => ({ ...q, n: i + 1 })).filter(match);
  return (
    <div className={cx('st-qlist', className)}>
      {filters ? (
        <div className="st-chiprow st-qlist__filters" role="group" aria-label="Show questions">
          {opts.map(([k, label]) => (
            <Chip key={k} selected={filter === k} onClick={() => set(k)}>{label}<span className="st-chip__count">{k === 'all' ? questions.length : count(k)}</span></Chip>
          ))}
        </div>
      ) : null}
      <ol className="st-qlist__list" aria-label="Questions">
        {shown.map((q) => {
          const [word, icon, cls] = QSTATE[q.state] || QSTATE.unvisited;
          return (
            <li key={q.n} className={cx('st-qlist__row', cls, q.n === current && 'is-current')}>
              <button type="button" className="st-qlist__hit" onClick={() => onJump && onJump(q.n)} aria-current={q.n === current ? 'step' : undefined}
                aria-label={`Question ${q.n}, ${word}${q.marked ? ', marked for review' : ''}`}>
                <span className="st-qlist__top">
                  <span className="label st-qlist__n">Q{q.n}</span>
                  <span className="body-s st-qlist__status">{icon ? <Icon name={icon} size={16} /> : null}{word}</span>
                  {q.marked ? <span className="body-s st-qlist__mark"><Icon name="flag" weight="fill" size={16} />Marked</span> : null}
                </span>
                <span className="body st-content st-qlist__stem" lang={q.lang || lang}>{q.stem}</span>
              </button>
            </li>
          );
        })}
      </ol>
      {!shown.length ? <p className="body st-qlist__empty">No questions here.</p> : null}
    </div>
  );
}

/* ───────────────────────────── ComparisonTable ───────────────────────────── */

const cell = (v) => {
  if (v === true) return <><Icon name="check" size={20} className="st-compare__yes" /><span className="st-sr">Yes</span></>;
  if (v === false || v == null) return <><Icon name="minus" size={20} className="st-compare__no" /><span className="st-sr">No</span></>;
  return <span className="body-s">{v}</span>;
};

/**
 * A plain comparison of what is included: the institute against other ways to prepare, or plans against each other.
 * A real table: one row per feature, one column per option, `highlight` on the institute's own column.
 */
export function ComparisonTable({ caption, columns = [], rows = [], className }) {
  return (
    <div className={cx('st-compare', className)}>
      <table className="st-compare__table">
        {caption ? <caption className="title-m st-compare__caption">{caption}</caption> : null}
        <thead>
          <tr>
            <td className="st-compare__corner" />
            {columns.map((c, i) => (
              <th key={i} scope="col" className={cx('label st-compare__col', c.highlight && 'is-highlight')}>{c.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, j) => (
            <tr key={j}>
              <th scope="row" className="body st-compare__feature">{r.label}{r.note ? <span className="body-s st-compare__note">{r.note}</span> : null}</th>
              {columns.map((c, i) => (
                <td key={i} className={cx('st-compare__val', c.highlight && 'is-highlight', j === rows.length - 1 && 'is-last')}>{cell(r.values[i])}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ───────────────────────────── SavedQuestionRow ───────────────────────────── */

const WHY = {
  wrong: ['Wrong', 'x-circle', 'is-wrong'],
  skipped: ['Not answered', 'minus', 'is-skipped'],
  saved: ['Saved', 'bookmark-simple', 'is-saved'],
};

/**
 * One question kept for revision: a mistake from a test, or one the student saved.
 * Says why it is here and where it came from, shows the start of the question, and whether it's understood now.
 */
export function SavedQuestionRow({ stem, reason = 'wrong', from, when, subject, understood, onClick, divider = true, lang, className }) {
  const [word, icon, cls] = WHY[reason] || WHY.saved;
  const meta = [from, when].filter(Boolean).join(' · ');
  return (
    <div className={cx('st-saved', cls, understood && 'is-understood', divider && 'st-saved--divider', className)}>
      <button type="button" className="st-saved__hit" onClick={onClick}
        aria-label={`${understood ? 'Understood' : word}${from ? `, from ${from}` : ''}. ${typeof stem === 'string' ? stem : ''}`}>
        <span className="st-saved__top">
          <span className="body-s st-saved__why"><Icon name={icon} size={16} weight={reason === 'saved' ? 'fill' : undefined} />{word}</span>
          {meta ? <span className="body-s st-saved__meta">{meta}</span> : null}
          {understood ? <span className="body-s st-saved__ok"><Icon name="check-circle" size={16} />Understood</span> : null}
        </span>
        <span className="body st-content st-saved__stem" lang={lang}>{stem}</span>
        {subject ? <span className="body-s st-saved__subject">{subject}</span> : null}
      </button>
    </div>
  );
}
