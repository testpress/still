import { cx } from './util.js';
import { Icon } from './Icon.jsx';
import { Button, IconButton } from './actions.jsx';
import { Avatar, Thumbnail } from './content.jsx';
import { AiMark } from './ai.jsx';

/** "● Live" — the one place red means "now", not "wrong". Optional viewer count. */
export function LiveBadge({ viewers, className }) {
  return (
    <span className={cx('st-livebadge label-s', className)}>
      <span className="st-livedot" aria-hidden="true" />Live{viewers ? <span className="st-livebadge__n"> · {viewers}</span> : null}
    </span>
  );
}

/**
 * A live class in a schedule. `status`: upcoming · live · ended.
 * Upcoming: when it starts and Remind me. Live: Join. Ended: the recording, or when it'll be ready.
 */
export function LiveCard({ title, teacher, subject, status = 'upcoming', when, startsIn, viewers, reminded, onRemind, onJoin, recording, onWatch, className }) {
  return (
    <section className={cx('st-livecard', `is-${status}`, className)}>
      <div className="st-livecard__top">
        {status === 'live' ? <LiveBadge viewers={viewers ? `${viewers} watching` : null} />
          : <span className="label-s st-livecard__when">{status === 'ended' ? 'Ended' : when}{status === 'upcoming' && startsIn ? <span className="st-livecard__soon"> · {startsIn}</span> : null}</span>}
        {subject ? <span className="body-s st-livecard__subject">{subject}</span> : null}
      </div>
      <h3 className="title-s st-livecard__title">{title}</h3>
      {teacher ? <div className="st-livecard__who"><Avatar name={teacher} size={24} /><span className="body-s">{teacher}</span></div> : null}
      <div className="st-livecard__foot">
        {status === 'live' ? <Button size="md" onClick={onJoin}>Join class</Button> : null}
        {status === 'upcoming' ? <Button variant={reminded ? 'tonal' : 'secondary'} size="md" icon={reminded ? 'bell-simple-ringing' : 'bell-simple'} onClick={onRemind}>{reminded ? 'Reminder set' : 'Remind me'}</Button> : null}
        {status === 'ended' ? (recording ? <Button variant="secondary" size="md" icon="play-circle" onClick={onWatch}>Watch recording</Button>
          : <span className="body-s st-livecard__note">Recording ready in about 30 min</span>) : null}
      </div>
    </section>
  );
}

/** One line of live chat. `role`: student · teacher · me. Teachers stand out by name colour and label, not a coloured slab. */
export function LiveChatMessage({ name, role = 'student', children, className }) {
  return (
    <li className={cx('st-lchat__msg', `is-${role}`, className)}>
      <span className="st-lchat__name label">{role === 'me' ? 'You' : name}{role === 'teacher' ? <span className="st-lchat__role label-s">Teacher</span> : null}</span>
      <span className="st-lchat__text body">{children}</span>
    </li>
  );
}

/**
 * Live chat under the player. Newest at the bottom; a pinned message from the teacher stays on top.
 * `slowMode` (seconds) is stated in the box, not discovered by failing.
 */
export function LiveChat({ messages = [], pinned, onSend, slowMode, disabled, onRaiseHand, handRaised, className }) {
  const [v, setV] = React.useState('');
  const list = React.useRef(null);
  React.useEffect(() => { if (list.current) list.current.scrollTop = list.current.scrollHeight; }, [messages.length]);
  const send = () => { if (!v.trim()) return; if (onSend) onSend(v.trim()); setV(''); };
  return (
    <div className={cx('st-lchat', className)}>
      {pinned ? (
        <div className="st-lchat__pin">
          <Icon name="push-pin" size={16} />
          <p className="body"><b>{pinned.name}</b> {pinned.text}</p>
        </div>
      ) : null}
      <ol className="st-lchat__list" ref={list} aria-live="polite">
        {messages.map((m, i) => <LiveChatMessage key={i} name={m.name} role={m.role}>{m.text}</LiveChatMessage>)}
      </ol>
      <div className="st-lchat__bar">
        <div className="st-lchat__box">
          <input className="st-lchat__input body-l" value={v} disabled={disabled} placeholder={disabled ? 'Chat is off for this class' : slowMode ? `Slow mode · ${slowMode}s` : 'Say something'}
            aria-label="Chat message" onChange={(e) => setV(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') send(); }} />
          {v.trim() ? <button type="button" className="st-composer__send" aria-label="Send" onClick={send}><Icon name="arrow-up" size={20} /></button> : null}
        </div>
        {onRaiseHand ? <IconButton icon="hand-palm" label={handRaised ? 'Lower hand' : 'Raise hand'} variant="tonal" size="lg" selected={!!handRaised} onClick={onRaiseHand} className="st-lchat__hand" /> : null}
      </div>
    </div>
  );
}

/**
 * A quick poll from the teacher during class. Vote once; results show as bars right after.
 * If the teacher reveals the answer (`correct`), it's marked in words.
 */
export function LivePoll({ question, options = [], voted, onVote, results, correct, secondsLeft, className }) {
  const total = results ? results.reduce((a, b) => a + b, 0) : 0;
  return (
    <section className={cx('st-poll', className)} aria-label="Poll">
      <div className="st-poll__head">
        <span className="label-s st-poll__kind"><Icon name="chart-bar-horizontal" size={16} />Poll</span>
        {secondsLeft != null && voted == null ? <span className="body-s st-poll__time">{secondsLeft}s left</span> : null}
        {voted != null && correct == null ? <span className="body-s st-poll__time">{total.toLocaleString('en-IN')} answered</span> : null}
      </div>
      <p className="body-l st-poll__q">{question}</p>
      <div className="st-poll__opts">
        {options.map((o, i) => {
          const k = String.fromCharCode(65 + i);
          if (voted == null) {
            return <button key={i} type="button" className="st-poll__opt" onClick={() => onVote && onVote(i)}><span className="st-poll__key label">{k}</span><span className="body-l">{o}</span></button>;
          }
          const p = total ? Math.round(((results ? results[i] : 0) / total) * 100) : 0;
          return (
            <div key={i} className={cx('st-poll__res', voted === i && 'is-mine', correct === i && 'is-correct')}>
              <span className="st-poll__bar" style={{ width: p + '%' }} aria-hidden="true" />
              <span className="st-poll__key label">{correct === i ? <Icon name="check" size={16} /> : k}</span>
              <span className="body-l st-poll__label">{o}{voted === i ? <span className="body-s st-poll__mine"> · Your answer</span> : null}</span>
              <span className="label st-poll__pct">{p}%</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

const DOUBT = {
  waiting: ['Waiting for teacher', 'neutral'],
  ai: ['AI answered', 'neutral'],
  answered: ['Teacher answered', 'accent'],
  solved: ['Solved', 'success'],
};

/** One doubt in a list: the question, where it's from, its status in words, and replies. Unread replies get a dot. */
export function DoubtRow({ title, subject, image, status = 'waiting', replies, time, unread, onClick, className }) {
  const [label, tone] = DOUBT[status] || DOUBT.waiting;
  return (
    <div className={cx('st-row st-doubt', unread && 'is-unread', className)}>
      <button type="button" className="st-row__hit" onClick={onClick}>
        <span className="st-doubt__text">
          <span className="st-doubt__title body-l">{title}</span>
          <span className="st-doubt__meta body-s">
            <span className={cx('st-doubt__status', `is-${tone}`)}>{status === 'ai' ? <><AiMark /> Answered</> : label}</span>
            {subject ? <span> · {subject}</span> : null}
            {replies ? <span> · {replies} {replies === 1 ? 'reply' : 'replies'}</span> : null}
            {time ? <span> · {time}</span> : null}
          </span>
        </span>
        {unread ? <span className="st-doubt__dot" aria-label="New reply" /> : null}
      </button>
      {image ? <img className="st-doubt__img" src={image} alt="" /> : null}
    </div>
  );
}
