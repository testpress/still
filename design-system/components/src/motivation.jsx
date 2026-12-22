import { cx } from './util.js';
import { Icon } from './Icon.jsx';
import { Avatar } from './content.jsx';
import { Button } from './actions.jsx';
import { PatternSurface } from './patterns.jsx';
import { derive } from './theme.js';

const n = (v) => (typeof v === 'number' ? v.toLocaleString('en-IN') : v);

/* ───────────────────────────── Leaderboard ───────────────────────────── */

/** One rank on a leaderboard. `change`: places moved since last time (+ up, − down). */
function LeaderRow({ rank, name, detail, score, change, you, photo }) {
  return (
    <li className={cx('st-row st-lead__row', you && 'is-you')} aria-current={you ? 'true' : undefined}>
      <span className={cx('st-lead__rank', rank <= 3 && 'is-top')}>{n(rank)}</span>
      <Avatar name={name} src={photo} size={36} />
      <span className="st-row__text">
        <span className="st-row__title item">{name}{you ? <span className="st-lead__you label-s">You</span> : null}</span>
        {detail ? <span className="st-row__meta body-s">{detail}</span> : null}
      </span>
      <span className="st-lead__score">
        <span className="label-l">{n(score)}</span>
        {change ? (
          <span className={cx('st-lead__change body-s', change > 0 ? 'is-up' : 'is-down')}>
            <Icon name={change > 0 ? 'caret-up' : 'caret-down'} size={14} />{Math.abs(change)}
            <span className="st-sr">{change > 0 ? ' places up' : ' places down'}</span>
          </span>
        ) : null}
      </span>
    </li>
  );
}

/**
 * Ranks for one test, one batch or one week. The student always sees themselves:
 * if they aren't in the rows shown, their row is pinned at the bottom after a gap.
 * No podium, no medals — the top three get bolder numbers and that's all.
 * `rows`: [{ rank, name, detail, score, change, you, photo }]. `you`: your row when it isn't in `rows`.
 */
export function Leaderboard({ rows = [], you, scoreLabel = 'Score', total, className }) {
  const youIn = rows.some((r) => r.you);
  return (
    <div className={cx('st-lead', className)}>
      <div className="st-lead__head body-s"><span>Rank</span><span>{total ? `${n(total)} students` : ''}</span><span>{scoreLabel}</span></div>
      <ol className="st-lead__list">
        {rows.map((r) => <LeaderRow key={r.rank + r.name} {...r} />)}
      </ol>
      {!youIn && you ? (
        <ol className="st-lead__list st-lead__pinned" aria-label="Your rank">
          <li className="st-lead__gap" aria-hidden="true">···</li>
          <LeaderRow {...you} you />
        </ol>
      ) : null}
    </div>
  );
}
Leaderboard.Row = LeaderRow;

/* ───────────────────────────── Streak ───────────────────────────── */

/**
 * The streak flame. Lit: three layers of real flame colour that flicker gently (still when the phone asks for
 * reduced motion). Unlit: the same shape as a grey outline. It catches once when today gets done.
 */
function Flame({ lit, size = 40, className }) {
  const h = Math.round(size * 1.25);
  return (
    <svg className={cx('st-flame', lit ? 'is-lit' : 'is-out', className)} width={size} height={h} viewBox="0 0 32 40" aria-hidden="true">
      {lit ? (
        <>
          <path className="st-flame__outer" d="M16 1.5c1.6 6.4 10.8 11.3 10.8 22.2 0 8.2-5.1 14.3-10.8 14.3S5.2 31.9 5.2 24.1c0-6 3.4-9.1 5.5-14 1.1 3.6 2.3 5.5 4.3 6.8C14.1 11.6 14.6 6.4 16 1.5z" />
          <path className="st-flame__mid" d="M16.3 12.5c1.6 4.7 7 7.6 7 14.6 0 6.1-3.3 10.8-7.3 10.8S8.8 33.6 8.8 28.4c0-4 2.6-6.1 3.9-9.1.8 2.4 1.8 3.7 3.4 4.6-.6-3.8-.6-7.4.2-11.4z" />
          <path className="st-flame__core" d="M16 22.5c1.7 3 4.3 5.1 4.3 9.1 0 3.6-2 6.3-4.3 6.3s-4.3-2.6-4.3-5.8c0-3.4 2.7-5.6 4.3-9.6z" />
        </>
      ) : (
        <path className="st-flame__line" d="M16 1.5c1.6 6.4 10.8 11.3 10.8 22.2 0 8.2-5.1 14.3-10.8 14.3S5.2 31.9 5.2 24.1c0-6 3.4-9.1 5.5-14 1.1 3.6 2.3 5.5 4.3 6.8C14.1 11.6 14.6 6.4 16 1.5z" />
      )}
    </svg>
  );
}

/**
 * Days in a row with some study. The flame is lit when today is done — a small, real flame that flickers.
 * Kind by design: a rest day (if the institute allows one) keeps the streak, and losing it says so plainly, once.
 * `week`: seven entries from Monday — 'done' | 'rest' | 'missed' | 'today' | 'future'.
 */
export function Streak({ days = 0, best, week = [], todayDone, goal = 'Watch a lesson or answer 10 questions', className }) {
  const WD = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const FULL = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const WORD = { done: 'studied', rest: 'rest day', missed: 'missed', today: todayDone ? 'studied' : 'not yet', future: '' };
  const atRisk = days > 0 && !todayDone;
  return (
    <div className={cx('st-streak', todayDone && 'is-done', className)}>
      <div className="st-streak__top">
        <span className="st-streak__flame"><Flame lit={todayDone} size={34} /></span>
        <div className="st-streak__count">
          <p className="title-l">{days} {days === 1 ? 'day' : 'days'}</p>
          <p className="body-s st-streak__sub">{todayDone ? 'Today is done' : days ? 'Study today to keep it going' : 'Start a streak today'}</p>
        </div>
        {best ? <p className="body-s st-streak__best">Best<br /><b className="label-l">{best}</b></p> : null}
      </div>
      <ol className="st-streak__week" aria-label="This week">
        {WD.map((d, i) => {
          const s = week[i] || 'future'; const st = s === 'today' && todayDone ? 'done' : s;
          return (
            <li key={i} className={cx('st-streak__day', `is-${st}`, s === 'today' && 'is-today')} aria-label={`${FULL[i]}${WORD[s] ? `: ${WORD[s]}` : ''}`}>
              <span className="st-streak__dot">{st === 'done' ? <Icon name="check" size={14} /> : st === 'rest' ? <Icon name="minus" size={14} /> : null}</span>
              <span className="label-s">{d}</span>
            </li>
          );
        })}
      </ol>
      {atRisk ? <p className="body-s st-streak__goal">{goal}</p> : null}
    </div>
  );
}

/** The flame on its own — for a Home header or the You tab. */
Streak.Flame = Flame;

/* ───────────────────────────── Onboarding ───────────────────────────── */

/**
 * First-launch slides: what this app does for you, in three screens at most. Skip is always there.
 * Art is the institute's own pattern with one icon — no illustrations, no stock people.
 * `slides`: [{ title, body, icon, pattern }].
 */
export function Onboarding({ slides = [], onDone, onSkip, start = 0, className }) {
  const list = slides.slice(0, 3);
  const track = React.useRef(null);
  const [i, setI] = React.useState(start);
  React.useLayoutEffect(() => { const el = track.current; if (el && start) el.scrollLeft = start * el.clientWidth; }, []);
  const onScroll = () => { const el = track.current; if (el) setI(Math.round(el.scrollLeft / el.clientWidth)); };
  const go = (n) => { const el = track.current; if (el) el.scrollTo({ left: n * el.clientWidth, behavior: 'smooth' }); setI(n); };
  const last = i >= list.length - 1;
  return (
    <div className={cx('st-onb', className)} aria-roledescription="carousel" aria-label="Welcome">
      <div ref={track} className="st-onb__track" onScroll={onScroll}>
        {list.map((s, n) => (
          <section key={n} className="st-onb__slide" aria-roledescription="slide" aria-label={`${n + 1} of ${list.length}`} aria-hidden={n !== i}>
            <PatternSurface pattern={s.pattern || 'study'} tone="soft" fade="center" className="st-onb__art">
              {s.icon ? <span className="st-onb__icon"><Icon name={s.icon} size={40} /></span> : null}
            </PatternSurface>
            <div className="st-onb__text">
              <h2 className="headline st-onb__title">{s.title}</h2>
              {s.body ? <p className="body-l st-onb__body">{s.body}</p> : null}
            </div>
          </section>
        ))}
      </div>
      <div className="st-onb__foot">
        <div className="st-banners__dots st-onb__dots">
          {list.map((_, n) => <button key={n} type="button" className={cx('st-banners__dot', n === i && 'is-on')} aria-label={`Show ${n + 1} of ${list.length}`} aria-current={n === i ? 'true' : undefined} onClick={() => go(n)} />)}
        </div>
        {/* Skip sits beside Next at the bottom, in reach of either thumb — not in the top corner. */}
        <div className="st-onb__buttons">
          {!last && onSkip ? <Button variant="text" onClick={onSkip}>Skip</Button> : null}
          <Button fullWidth onClick={() => (last ? onDone && onDone() : go(i + 1))}>{last ? 'Get started' : 'Next'}</Button>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────────── Certificate ───────────────────────────── */

/**
 * The certificate itself, A4 landscape (842 × 595 at 1×). Paper stays white in dark mode.
 * The institute's pattern runs down the left edge in its accent — the only decoration.
 * Render it to PDF on the server from the same layout; the app shows it with CertificateCard.
 * `accent`: the institute's brand hex, when rendering outside the themed app (a server PDF, an email).
 */
export function Certificate({ institute, logo, accent, title = 'Certificate of completion', name, course, detail, date, signer, signerRole, signature, id, verifyUrl, pattern = 'study', className, style }) {
  return (
    <div className={cx('st-cert', className)} style={style} role="img" aria-label={`${title}: ${name}, ${course}, ${date}`}>
      <div className="st-cert__paper" data-theme="light" style={accent ? Object.fromEntries(Object.entries(derive(accent).light).map(([k, v]) => ['--' + k, v])) : undefined}>
        <PatternSurface pattern={pattern} tone="bold" className="st-cert__band" aria-hidden="true" />
        <div className="st-cert__body">
          <div className="st-cert__head">
            {logo ? <img src={logo} alt="" className="st-cert__logo" /> : null}
            <span className="st-cert__inst">{institute}</span>
          </div>
          <p className="st-cert__kicker">{title}</p>
          <p className="st-cert__lead">This is to certify that</p>
          <p className="st-cert__name">{name}</p>
          <p className="st-cert__lead">has completed</p>
          <p className="st-cert__course">{course}</p>
          {detail ? <p className="st-cert__detail">{detail}</p> : null}
          <div className="st-cert__foot">
            <div className="st-cert__sign">
              {signature ? <img src={signature} alt="" /> : <span className="st-cert__sigline" />}
              <span className="st-cert__signer">{signer}</span>
              {signerRole ? <span className="st-cert__role">{signerRole}</span> : null}
            </div>
            <div className="st-cert__meta">
              <span>Issued {date}</span>
              {id ? <span>Certificate ID {id}</span> : null}
              {verifyUrl ? <span>Verify at {verifyUrl}</span> : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * A certificate in the app: a preview, what it's for, Download and Share.
 * Not earned yet: the preview is hidden and progress says what's left.
 */
export function CertificateCard({ cert = {}, progress, left, onDownload, onShare, onOpen, className }) {
  const box = React.useRef(null);
  const [scale, setScale] = React.useState(0.35);
  React.useLayoutEffect(() => {
    const el = box.current; if (!el) return undefined;
    const fit = () => setScale(el.clientWidth / 842);
    fit(); if (typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver(fit); ro.observe(el); return () => ro.disconnect();
  }, []);
  const earned = progress === undefined || progress >= 100;
  return (
    <div className={cx('st-certcard', !earned && 'is-locked', className)}>
      <button type="button" ref={box} className="st-certcard__preview" onClick={earned ? onOpen : undefined} disabled={!earned} aria-label={earned ? `Open certificate: ${cert.course}` : 'Certificate not earned yet'}>
        {earned ? <Certificate {...cert} style={{ transform: `scale(${scale})` }} /> : (
          <span className="st-certcard__lock"><Icon name="certificate" size={32} /><span className="label">{left || 'Finish the course to earn it'}</span></span>
        )}
      </button>
      <div className="st-certcard__text">
        <p className="item">{cert.course}</p>
        <p className="body-s st-certcard__meta">{earned ? <><Icon name="seal-check" size={16} />Earned {cert.date}{cert.detail ? ` · ${cert.detail}` : ''}</> : `${Math.round(progress)}% done`}</p>
        {!earned ? <span className="st-certcard__bar"><span style={{ width: `${progress}%` }} /></span> : null}
      </div>
      {earned ? (
        <div className="st-certcard__actions">
          <Button variant="tonal" size="md" icon="download-simple" onClick={onDownload}>Download PDF</Button>
          {onShare ? <Button variant="text" size="md" icon="share-network" onClick={onShare}>Share</Button> : null}
        </div>
      ) : null}
    </div>
  );
}
