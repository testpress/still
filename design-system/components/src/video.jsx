import { cx } from './util.js';
import { Icon } from './Icon.jsx';
import { IconButton } from './actions.jsx';
import { BottomSheet } from './overlays.jsx';
import { Chip } from './inputs.jsx';

const fmtT = (s) => {
  s = Math.max(0, Math.floor(s));
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60;
  return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(r).padStart(2, '0');
};
const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];

/** Playback settings: speed, quality, captions — chips in a bottom sheet. */
export function PlaybackSettings({ open, onClose, speed = 1, onSpeed, quality = 'auto', qualities = ['auto', '480p', '720p', '1080p'], onQuality,
  captions = 'off', captionOptions = [{ value: 'off', label: 'Off' }, { value: 'en', label: 'English' }], onCaptions, inline }) {
  const group = (label, items, value, on) => (
    <div className="st-pset__group">
      <p className="caption st-pset__label">{label}</p>
      <div className="st-pset__chips" role="radiogroup" aria-label={label}>
        {items.map((it) => <Chip key={it.value} selected={value === it.value} onClick={() => on && on(it.value)}>{it.label}</Chip>)}
      </div>
    </div>
  );
  return (
    <BottomSheet open={open} onClose={onClose} title="Playback" inline={inline}>
      <div className="st-pset">
        {group('Speed', SPEEDS.map((s) => ({ value: s, label: s === 1 ? 'Normal' : s + '×' })), speed, onSpeed)}
        {group('Quality', qualities.map((q) => ({ value: q, label: q === 'auto' ? 'Auto' : q })), quality, onQuality)}
        {group('Captions', captionOptions, captions, onCaptions)}
      </div>
    </BottomSheet>
  );
}

/**
 * Lesson video player. Always dark (the picture decides the light, not the app theme).
 * Controls fade after 3s of playback; tap to bring them back, double-tap either side to skip 10s.
 * Works with a real `src`, or simulates playback for previews when there's only a `poster`.
 */
export function VideoPlayer({ src, poster, title, duration: durProp = 0, chapters = [], captionsText, onBack, onDoubt, onFullscreen,
  live, autoHide = true, defaultTime = 0, defaultPlaying = false, defaultSettingsOpen = false, className }) {
  const vid = React.useRef(null);
  const bar = React.useRef(null);
  const [t, setT] = React.useState(defaultTime);
  const [dur, setDur] = React.useState(durProp);
  const [buffered, setBuffered] = React.useState(Math.min(durProp, defaultTime + 90));
  const [playing, setPlaying] = React.useState(defaultPlaying);
  const [shown, setShown] = React.useState(true);
  const [scrub, setScrub] = React.useState(null);
  const [speed, setSpeed] = React.useState(1);
  const [quality, setQuality] = React.useState('auto');
  const [cc, setCc] = React.useState('off');
  const [sheet, setSheet] = React.useState(defaultSettingsOpen);
  const [ripple, setRipple] = React.useState(null);
  const [full, setFull] = React.useState(false);
  const hideTimer = React.useRef(null);
  const lastTap = React.useRef({ t: 0, side: null });

  // Real video or simulated clock
  React.useEffect(() => {
    if (src) return undefined;
    if (!playing) return undefined;
    const id = setInterval(() => setT((x) => { const n = Math.min(dur, x + 0.25 * speed); setBuffered((b) => Math.max(b, Math.min(dur, n + 90))); if (n >= dur) setPlaying(false); return n; }), 250);
    return () => clearInterval(id);
  }, [playing, speed, src, dur]);
  React.useEffect(() => { if (vid.current) vid.current.playbackRate = speed; }, [speed]);

  const poke = React.useCallback(() => {
    setShown(true);
    clearTimeout(hideTimer.current);
    if (autoHide && playing && !sheet) hideTimer.current = setTimeout(() => setShown(false), 3000);
  }, [autoHide, playing, sheet]);
  React.useEffect(() => { poke(); return () => clearTimeout(hideTimer.current); }, [playing, sheet]);

  const seek = (to) => {
    const v = Math.max(0, Math.min(dur, to));
    setT(v); if (vid.current) vid.current.currentTime = v;
  };
  const toggle = () => {
    const next = !playing; setPlaying(next);
    if (vid.current) { if (next) vid.current.play(); else vid.current.pause(); }
  };
  const skip = (d) => { seek(t + d); setRipple({ side: d < 0 ? 'left' : 'right', key: Date.now() }); poke(); };

  const onSurfaceTap = (e) => {
    if (e.target.closest('button, [role="slider"]')) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const side = e.clientX - rect.left < rect.width / 3 ? 'left' : e.clientX - rect.left > (rect.width * 2) / 3 ? 'right' : 'mid';
    const now = Date.now();
    if (now - lastTap.current.t < 300 && side !== 'mid' && side === lastTap.current.side) { skip(side === 'left' ? -10 : 10); lastTap.current = { t: 0 }; return; }
    lastTap.current = { t: now, side };
    if (shown && playing) { setShown(false); clearTimeout(hideTimer.current); } else poke();
  };

  const posFrom = (clientX) => {
    const r = bar.current.getBoundingClientRect();
    return Math.max(0, Math.min(1, (clientX - r.left) / r.width)) * dur;
  };
  const onBarDown = (e) => { e.currentTarget.setPointerCapture(e.pointerId); setScrub(posFrom(e.clientX)); clearTimeout(hideTimer.current); };
  const onBarMove = (e) => { if (scrub !== null) setScrub(posFrom(e.clientX)); };
  const onBarUp = () => { if (scrub !== null) { seek(scrub); setScrub(null); poke(); } };
  const onBarKey = (e) => {
    const k = { ArrowRight: 5, ArrowLeft: -5, PageUp: 30, PageDown: -30 }[e.key];
    if (k) { e.preventDefault(); seek(t + k); poke(); }
    if (e.key === 'Home') seek(0); if (e.key === 'End') seek(dur);
  };
  const onKey = (e) => {
    if (e.target.getAttribute && e.target.getAttribute('role') === 'slider') return;
    if (e.key === ' ' || e.key === 'k') { e.preventDefault(); toggle(); poke(); }
    else if (e.key === 'j') skip(-10); else if (e.key === 'l') skip(10);
    else if (e.key === 'c') setCc(cc === 'off' ? 'en' : 'off');
  };

  const shownT = scrub !== null ? scrub : t;
  const pct = (x) => (dur ? (x / dur) * 100 : 0) + '%';
  const chapterAt = (x) => [...chapters].reverse().find((c) => x >= c.start);
  const ch = chapterAt(shownT);
  const visible = shown || !playing || scrub !== null;

  return (
    <div data-theme="dark" className={cx('st-player', visible && 'is-shown', full && 'is-full', className)} onKeyDown={onKey}>
      <div className="st-player__stage" onClick={onSurfaceTap}>
        {src ? <video ref={vid} src={src} poster={poster} playsInline onTimeUpdate={(e) => setT(e.target.currentTime)}
          onLoadedMetadata={(e) => setDur(e.target.duration)} onProgress={(e) => { const b = e.target.buffered; if (b.length) setBuffered(b.end(b.length - 1)); }}
          onEnded={() => setPlaying(false)} />
          : poster ? <img src={poster} alt="" /> : null}
        {ripple ? <span key={ripple.key} className={cx('st-player__ripple', `is-${ripple.side}`)} aria-hidden="true">
          <Icon name={ripple.side === 'left' ? 'arrow-counter-clockwise' : 'arrow-clockwise'} size={20} />10s</span> : null}
        <span className="st-player__mini" aria-hidden="true"><span style={{ width: pct(t) }} /></span>
        {cc !== 'off' && captionsText ? <p className="st-player__cc body-l">{captionsText}</p> : null}

        <div className="st-player__chrome" aria-hidden={!visible}>
          <div className="st-player__top">
            {onBack ? <IconButton icon="arrow-left" label="Back" onClick={onBack} /> : null}
            <p className="st-player__title title-s">{title}</p>
            {onDoubt ? <button type="button" className="st-player__doubt label" aria-label={`Ask a doubt at ${fmtT(t)}`} onClick={() => onDoubt(Math.floor(t))}>
              <Icon name="chat-circle-text" size={18} /><span className="st-player__doubt-long">Ask a doubt at </span>{fmtT(t)}</button> : null}
          </div>

          <div className="st-player__mid">
            <button type="button" className="st-player__skip" aria-label="Back 10 seconds" onClick={() => skip(-10)}>
              <Icon name="arrow-counter-clockwise" size={28} /><span>10</span></button>
            <button type="button" className="st-player__play" aria-label={playing ? 'Pause' : 'Play'} onClick={() => { toggle(); poke(); }}>
              <Icon name={playing ? 'pause-fill' : 'play-fill'} size={30} /></button>
            {live && !live.behind ? <span className="st-player__skip is-hidden" aria-hidden="true" /> : <button type="button" className="st-player__skip" aria-label="Forward 10 seconds" onClick={() => skip(10)}>
              <Icon name="arrow-clockwise" size={28} /><span>10</span></button>}
          </div>

          <div className="st-player__bottom">
            <div className="st-player__row">
              {live ? (
                live.behind ? (
                  <button type="button" className="st-player__golive label-s" onClick={live.onGoLive}><span className="st-livedot is-off" aria-hidden="true" />{fmtT(live.behind)} behind · Go live</button>
                ) : (
                  <span className="st-player__live label-s"><span className="st-livedot" aria-hidden="true" />Live{live.viewers ? <span className="st-player__viewers"> · {live.viewers} watching</span> : null}</span>
                )
              ) : <span className="st-player__time label-s"><b>{fmtT(shownT)}</b> / {fmtT(dur)}</span>}
              {!live && ch ? <span className="st-player__chapter body-s">· {ch.title}</span> : <span />}
              <span className="st-player__tools">
                {live ? null : <button type="button" className="st-player__speed label" onClick={() => setSheet(true)} aria-label={`Playback speed ${speed}×`}>{speed}×</button>}
                <IconButton icon={cc !== 'off' ? 'closed-captioning-fill' : 'closed-captioning'} label="Captions" selected={cc !== 'off'} onClick={() => setCc(cc === 'off' ? 'en' : 'off')} />
                <IconButton icon="gear-six" label="Playback settings" onClick={() => setSheet(true)} />
                <IconButton icon={full ? 'corners-in' : 'corners-out'} label={full ? 'Exit full screen' : 'Full screen'} onClick={() => { setFull(!full); if (onFullscreen) onFullscreen(!full); }} />
              </span>
            </div>
            <div ref={bar} className={cx('st-seek', scrub !== null && 'is-scrubbing')} role="slider" tabIndex={0} aria-label="Seek"
              aria-valuemin={0} aria-valuemax={Math.round(dur)} aria-valuenow={Math.round(shownT)} aria-valuetext={`${fmtT(shownT)} of ${fmtT(dur)}`}
              onPointerDown={onBarDown} onPointerMove={onBarMove} onPointerUp={onBarUp} onPointerCancel={() => setScrub(null)} onKeyDown={onBarKey}>
              <span className="st-seek__track">
                <span className="st-seek__buf" style={{ width: pct(buffered) }} />
                <span className={cx('st-seek__fill', live && !live.behind && 'is-live')} style={{ width: live ? (live.behind ? `${100 - Math.min(100, (live.behind / Math.max(dur, 1)) * 100)}%` : '100%') : pct(shownT) }} />
                {chapters.filter((c) => c.start > 0).map((c) => <span key={c.start} className="st-seek__gap" style={{ left: pct(c.start) }} />)}
              </span>
              <span className="st-seek__thumb" style={{ left: live ? (live.behind ? `${100 - Math.min(100, (live.behind / Math.max(dur, 1)) * 100)}%` : '100%') : pct(shownT) }} />
              {scrub !== null ? <span className="st-seek__bubble" style={{ left: pct(scrub) }}>
                <b className="label">{fmtT(scrub)}</b>{chapterAt(scrub) ? <span className="body-s">{chapterAt(scrub).title}</span> : null}</span> : null}
            </div>
          </div>
        </div>
      </div>
      <PlaybackSettings open={sheet} onClose={() => setSheet(false)} speed={speed} onSpeed={setSpeed} quality={quality} onQuality={setQuality}
        captions={cc} onCaptions={setCc} captionOptions={[{ value: 'off', label: 'Off' }, { value: 'en', label: 'English' }, { value: 'hi', label: 'हिन्दी' }]} />
    </div>
  );
}
