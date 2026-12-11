import { cx } from './util.js';
import { Icon } from './Icon.jsx';
import { Avatar } from './content.jsx';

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
 * Days in a row with some study. The flame fills when today is done — fill means "on".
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
        <span className="st-streak__flame"><Icon name="fire-simple" weight={todayDone ? 'fill' : 'regular'} size={28} /></span>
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
