import { cx } from './util.js';
import { Icon } from './Icon.jsx';
import { Button, IconButton } from './actions.jsx';
import { Chip } from './inputs.jsx';
import { ChipRow, Highlight } from './search.jsx';
import { Avatar } from './content.jsx';

/**
 * still. AI — quiet by design. AI content looks like the rest of the app; the only difference is a small "AI" mark
 * and its sources, so students always know who said it. No sparkles, gradients or glow.
 */

/** The small "AI" mark. Text, not a sparkle. Optional `children` adds a short note after it ("From your lessons"). */
export function AiMark({ children, className }) {
  return (
    <span className={cx('st-aimark', className)}>
      <span className="st-aimark__tag" aria-label="AI generated">AI</span>
      {children ? <span className="body-s st-aimark__note">{children}</span> : null}
    </span>
  );
}

const SRC_ICON = { video: 'play-circle', lesson: 'file-text', note: 'notebook', question: 'exam', doubt: 'chats-circle' };

/** Where an answer came from — tappable, opens the lesson at that moment. */
export function SourceLink({ kind = 'video', title, meta, onClick, className }) {
  return (
    <button type="button" className={cx('st-source', className)} onClick={onClick}>
      <Icon name={SRC_ICON[kind] || 'file-text'} size={20} />
      <span className="st-source__title body">{title}</span>
      {meta ? <span className="st-source__meta body-s">{meta}</span> : null}
    </button>
  );
}

/** Helpful / not helpful. Not helpful asks why, in one tap, then thanks — never a form. */
export function AiFeedback({ value, onChange, onCopy, reasons = ['Wrong', 'Not clear', 'Not in my syllabus', 'Too long'], className }) {
  const [v, setV] = React.useState(value || null);
  const [why, setWhy] = React.useState(null);
  const set = (n) => { const next = v === n ? null : n; setV(next); setWhy(null); if (onChange) onChange(next); };
  return (
    <div className={cx('st-aifb', className)}>
      <div className="st-aifb__row">
        <IconButton icon="thumbs-up" label="Helpful" selected={v === 'up'} onClick={() => set('up')} />
        <IconButton icon="thumbs-down" label="Not helpful" selected={v === 'down'} onClick={() => set('down')} />
        {onCopy ? <IconButton icon="copy" label="Copy" onClick={onCopy} /> : null}
        {v === 'up' ? <span className="body-s st-aifb__thanks" role="status">Thanks</span> : null}
      </div>
      {v === 'down' ? (
        why ? <p className="body-s st-aifb__thanks" role="status">Thanks — this goes to your teacher too.</p> : (
          <div className="st-aifb__why">
            <p className="body-s">What was wrong?</p>
            <ChipRow label="What was wrong">{reasons.map((r) => <Chip key={r} onClick={() => { setWhy(r); if (onChange) onChange('down', r); }}>{r}</Chip>)}</ChipRow>
          </div>
        )
      ) : null}
    </div>
  );
}

/** Thinking: says what it's doing in plain words, over three soft lines. */
export function AiThinking({ children = 'Thinking…', className }) {
  return (
    <div className={cx('st-aithink', className)} role="status" aria-live="polite">
      <p className="body-s st-aithink__text">{children}</p>
      <span className="st-aithink__line" style={{ width: '92%' }} />
      <span className="st-aithink__line" style={{ width: '78%' }} />
      <span className="st-aithink__line" style={{ width: '54%' }} />
    </div>
  );
}

/**
 * An AI answer. `status`: thinking · streaming · done · stopped · error.
 * Children are the answer (rendered as .st-content: maths, lists, figures). `plain` drops the card, for chat.
 */
export function AiAnswer({
  title, note, status = 'done', thinkingText, sources = [], onStop, onRetry, feedback = true, onFeedback, onCopy,
  prompts, onPrompt, footer, disclaimer = 'AI can make mistakes. Check the working.', plain, children, className,
}) {
  const live = status === 'streaming';
  return (
    <section className={cx('st-ai', plain && 'st-ai--plain', className)} aria-busy={live || status === 'thinking'}>
      <header className="st-ai__head">
        {title ? <h3 className="title-s st-ai__title">{title}</h3> : null}
        <AiMark>{note}</AiMark>
      </header>
      {status === 'thinking' ? <AiThinking>{thinkingText}</AiThinking> : null}
      {status === 'error' ? (
        <div className="st-ai__error">
          <p className="body">Couldn't get an answer. Check your connection and try again.</p>
          {onRetry ? <Button variant="secondary" size="md" icon="arrow-clockwise" onClick={onRetry}>Try again</Button> : null}
        </div>
      ) : null}
      {status !== 'thinking' && status !== 'error' ? (
        <div className={cx('st-ai__body st-content', live && 'is-streaming')} aria-live={live ? 'polite' : undefined}>
          {children}
          {status === 'stopped' ? <p className="body-s st-ai__stopped">Stopped</p> : null}
        </div>
      ) : null}
      {live && onStop ? <div><Button variant="secondary" size="md" icon="stop" onClick={onStop}>Stop</Button></div> : null}
      {(status === 'done' || status === 'stopped') && sources.length ? (
        <div className="st-ai__sources">
          <p className="label-s st-ai__label">From your course</p>
          {sources.map((s, i) => <SourceLink key={i} {...s} />)}
        </div>
      ) : null}
      {(status === 'done') && prompts && prompts.length ? (
        <ChipRow label="Ask more">{prompts.map((p) => <Chip key={p} onClick={() => onPrompt && onPrompt(p)}>{p}</Chip>)}</ChipRow>
      ) : null}
      {status === 'done' && (feedback || footer) ? (
        <div className="st-ai__foot">
          {feedback ? <AiFeedback onChange={onFeedback} onCopy={onCopy} /> : <span />}
          {footer || null}
        </div>
      ) : null}
      {status === 'done' && disclaimer ? <p className="body-s st-ai__disclaimer">{disclaimer}</p> : null}
    </section>
  );
}

/** A chat turn. `from`: me · ai · teacher. AI turns are AiAnswer (plain); yours are a soft bubble on the right. */
export function ChatMessage({ from = 'me', name, image, time, children, className }) {
  if (from === 'me') {
    return (
      <div className={cx('st-msg st-msg--me', className)}>
        {image ? <img className="st-msg__img" src={image} alt="Attached photo" /> : null}
        {children ? <div className="st-msg__bubble body-l">{children}</div> : null}
        {time ? <span className="body-s st-msg__time">{time}</span> : null}
      </div>
    );
  }
  if (from === 'teacher') {
    return (
      <div className={cx('st-msg st-msg--teacher', className)}>
        <div className="st-msg__who"><Avatar name={name} size={28} /><span className="label">{name}</span><span className="body-s st-msg__role">Teacher</span></div>
        <div className="st-content body-l">{children}</div>
      </div>
    );
  }
  return <div className={cx('st-msg st-msg--ai', className)}>{children}</div>;
}

/**
 * Ask box for doubts and "Ask about this lesson". Grows to five lines. Camera on the left; on the right, the mic when
 * empty and Send when there's text; Stop while an answer is streaming. `hint` sits under it ("3 questions left today").
 */
export function AiComposer({ value: v, onChange, onSend, onPhoto, onVoice, busy, onStop, placeholder = 'Ask a doubt', hint, disabled, context, onClearContext, className }) {
  const [inner, setInner] = React.useState('');
  const value = v !== undefined ? v : inner;
  const set = (x) => { if (v === undefined) setInner(x); if (onChange) onChange(x); };
  const ref = React.useRef(null);
  React.useLayoutEffect(() => {
    const t = ref.current; if (!t) return;
    t.style.height = 'auto'; t.style.height = Math.min(t.scrollHeight, 5 * 22 + 20) + 'px';
  }, [value]);
  const send = () => { if (!value.trim() || disabled) return; if (onSend) onSend(value.trim()); set(''); };
  return (
    <div className={cx('st-composer', disabled && 'is-disabled', className)}>
      {context ? (
        <div className="st-composer__context">
          <span className="st-composer__ctx label-s">{context.icon ? <Icon name={context.icon} size={14} /> : null}{context.label}</span>
          {onClearContext ? <button type="button" className="st-composer__ctxx" aria-label="Remove context" onClick={onClearContext}><Icon name="x" size={14} /></button> : null}
        </div>
      ) : null}
      <div className="st-composer__box">
        {onPhoto ? <IconButton icon="camera" label="Add a photo" onClick={onPhoto} disabled={disabled} /> : null}
        <textarea ref={ref} rows={1} className="st-composer__input body-l" value={value} placeholder={placeholder} disabled={disabled}
          aria-label={placeholder} onChange={(e) => set(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); send(); } }} />
        {busy ? (
          <button type="button" className="st-composer__send is-stop" aria-label="Stop" onClick={onStop}><Icon name="stop" weight="fill" size={16} /></button>
        ) : value.trim() || !onVoice ? (
          <button type="button" className="st-composer__send" aria-label="Send" disabled={!value.trim() || disabled} onClick={send}><Icon name="arrow-up" size={20} /></button>
        ) : (
          <IconButton icon="microphone" label="Speak" onClick={onVoice} disabled={disabled} />
        )}
      </div>
      {hint ? <p className="body-s st-composer__hint">{hint}</p> : null}
    </div>
  );
}

const ts = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

/**
 * Lesson transcript, synced to the video. Tap a line to jump there. `current` is the playhead in seconds;
 * `query` highlights matches. `follow` keeps the current line in view.
 */
export function Transcript({ segments = [], current = 0, onSeek, query, follow = true, generated = true, className }) {
  const idx = segments.reduce((a, s, i) => (s.t <= current ? i : a), -1);
  const box = React.useRef(null);
  React.useEffect(() => {
    if (!follow || !box.current) return;
    const el = box.current.querySelector('.st-tline.is-now');
    if (el && el.scrollIntoView) {
      const r = el.getBoundingClientRect(); const b = box.current.getBoundingClientRect();
      if (r.top < b.top || r.bottom > b.bottom) el.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }
  }, [idx, follow]);
  const q = (query || '').trim().toLowerCase();
  return (
    <div className={cx('st-transcript', className)} ref={box}>
      {generated ? <AiMark className="st-transcript__mark">Auto transcript · may have errors</AiMark> : null}
      <ol className="st-transcript__list">
        {segments.map((s, i) => {
          const hit = q && s.text.toLowerCase().includes(q);
          return (
            <li key={i}>
              <button type="button" className={cx('st-tline', i === idx && 'is-now', i < idx && 'is-past', q && !hit && 'is-miss')}
                aria-current={i === idx ? 'time' : undefined} onClick={() => onSeek && onSeek(s.t)}>
                <span className="st-tline__t body-s">{ts(s.t)}</span>
                <span className="st-tline__text body-l">{q ? <Highlight text={s.text} query={query} /> : s.text}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/** Key moments of a video — an AI summary as timestamped points. Tap to jump. */
export function KeyMoments({ points = [], onSeek, title = 'Key moments', className }) {
  return (
    <section className={cx('st-moments', className)}>
      <header className="st-ai__head"><h3 className="title-s st-ai__title">{title}</h3><AiMark /></header>
      <ol className="st-moments__list">
        {points.map((p, i) => (
          <li key={i}>
            <button type="button" className="st-moment" onClick={() => onSeek && onSeek(p.t)}>
              <span className="st-moment__t label">{ts(p.t)}</span>
              <span className="st-moment__text body">{p.text}</span>
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}

/**
 * One finding and one thing to do about it — for test analysis and weekly summaries.
 * `evidence` is a short list of chips (question numbers) that open the questions.
 */
export function InsightCard({ title, children, evidence, onEvidence, action, onAction, ai = true, className }) {
  return (
    <section className={cx('st-insight', className)}>
      <h3 className="title-s st-insight__title">{title}</h3>
      {children ? <div className="body st-insight__body">{children}</div> : null}
      {evidence && evidence.length ? (
        <div className="st-insight__evidence">
          {evidence.map((e) => <button key={e} type="button" className="st-insight__q label" onClick={() => onEvidence && onEvidence(e)}>{e}</button>)}
        </div>
      ) : null}
      {action || ai ? (
        <div className="st-insight__foot">
          {ai ? <AiMark /> : <span />}
          {action ? <Button variant="tonal" size="md" onClick={onAction}>{action}</Button> : null}
        </div>
      ) : null}
    </section>
  );
}
/**
 * Hints in steps — a nudge, then the method, then the worked answer. Each is opened by choice; what was opened
 * is remembered and reported ("Solved with 2 hints"). Never available during a live test.
 */
export function HintSteps({ hints = [], opened: o, onOpen, answerLabel = 'Show the answer', ai = true, className }) {
  const [inner, setInner] = React.useState(0);
  const opened = o !== undefined ? o : inner;
  const open = () => { const n = Math.min(opened + 1, hints.length); if (o === undefined) setInner(n); if (onOpen) onOpen(n); };
  const nextLabel = opened === hints.length - 1 ? answerLabel : opened === 0 ? 'Get a hint' : 'Next hint';
  return (
    <section className={cx('st-hints', className)}>
      {opened > 0 ? (
        <ol className="st-hints__list">
          {hints.slice(0, opened).map((h, i) => (
            <li key={i} className={cx('st-hint', i === hints.length - 1 && 'is-answer')}>
              <p className="label-s st-hint__label">{h.label || (i === hints.length - 1 ? 'Answer' : `Hint ${i + 1}`)}</p>
              <div className="st-content body-l">{h.content}</div>
            </li>
          ))}
        </ol>
      ) : null}
      <div className="st-hints__foot">
        {opened < hints.length ? <Button variant="secondary" size="md" icon={opened === hints.length - 1 ? 'eye' : 'lightbulb'} onClick={open}>{nextLabel}</Button> : <span />}
        {ai ? <AiMark>{opened > 0 && opened < hints.length ? `${opened} of ${hints.length - 1} hints` : null}</AiMark> : null}
      </div>
    </section>
  );
}

AiAnswer.Source = SourceLink; AiAnswer.Feedback = AiFeedback; AiAnswer.Thinking = AiThinking;
