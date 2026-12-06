import { cx } from './util.js';
import { IconButton } from './actions.jsx';
import { Icon } from './Icon.jsx';

const FOCUSABLE = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])';

/** Keeps an overlay mounted through its exit animation. Returns 'open' | 'closing' | null. */
function usePresence(open, ms = 200) {
  const [state, setState] = React.useState(open ? 'open' : null);
  React.useEffect(() => {
    if (open) { setState('open'); return undefined; }
    if (!state) return undefined;
    setState('closing');
    const reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t = setTimeout(() => setState(null), reduce ? 0 : ms);
    return () => clearTimeout(t);
  }, [open]);
  return state;
}

/**
 * What every modal needs: focus moves in and is trapped, Escape closes, the page behind can't scroll,
 * and focus returns to whatever opened it. Skipped for `inline` previews.
 */
function useModal(ref, { active, inline, onClose }) {
  React.useEffect(() => {
    if (!active || inline) return undefined;
    const el = ref.current;
    const before = document.activeElement;
    const first = el.querySelector('[data-autofocus]') || el.querySelector(FOCUSABLE) || el;
    first.focus({ preventScroll: true });
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape' && onClose) { e.preventDefault(); onClose(); return; }
      if (e.key !== 'Tab') return;
      const list = Array.from(el.querySelectorAll(FOCUSABLE)).filter((n) => n.offsetParent !== null);
      if (!list.length) { e.preventDefault(); return; }
      const f = list[0], l = list[list.length - 1];
      if (e.shiftKey && document.activeElement === f) { e.preventDefault(); l.focus(); }
      else if (!e.shiftKey && document.activeElement === l) { e.preventDefault(); f.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      if (before && before.focus) before.focus({ preventScroll: true });
    };
  }, [active, inline]);
}

/**
 * Sheet that rises from the bottom over a scrim, for choices and short tasks tied to the current screen.
 * Drag the handle down to close; with `expandable`, drag up to take the full height.
 * `footer` stays pinned while the body scrolls. `inline` renders it in place (for previews).
 */
export function BottomSheet({ open = true, title, onClose, children, footer, expandable, defaultExpanded, inline, className }) {
  const presence = usePresence(open, 200);
  const sheetRef = React.useRef(null);
  const bodyRef = React.useRef(null);
  const titleId = React.useId();
  const [expanded, setExpanded] = React.useState(!!defaultExpanded);
  const [drag, setDrag] = React.useState(null); // { start, dy }
  const [overflows, setOverflows] = React.useState(false);
  useModal(sheetRef, { active: presence === 'open', inline, onClose });
  React.useEffect(() => { if (open) setExpanded(!!defaultExpanded); }, [open]);

  React.useLayoutEffect(() => {
    const b = bodyRef.current; if (!b) return undefined;
    const check = () => setOverflows(b.scrollHeight > b.clientHeight + 1);
    check();
    if (typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver(check); ro.observe(b); return () => ro.disconnect();
  }, [presence, expanded, children]);

  if (!presence) return null;

  const onDown = (e) => { if (e.button > 0) return; e.currentTarget.setPointerCapture(e.pointerId); setDrag({ start: e.clientY, t: Date.now(), dy: 0 }); };
  const onMove = (e) => { if (!drag) return; let dy = e.clientY - drag.start; if (dy < 0) dy = expandable && !expanded ? Math.max(dy, -120) : dy / 4; setDrag({ ...drag, dy }); };
  const onUp = () => {
    if (!drag) return;
    const h = sheetRef.current.offsetHeight; const v = drag.dy / Math.max(1, Date.now() - drag.t);
    if (drag.dy > h * 0.3 || (drag.dy > 24 && v > 0.6)) { if (expanded) setExpanded(false); else if (onClose) onClose(); }
    else if (expandable && !expanded && (drag.dy < -48 || (drag.dy < -16 && v < -0.6))) setExpanded(true);
    setDrag(null);
  };
  const handlers = { onPointerDown: onDown, onPointerMove: onMove, onPointerUp: onUp, onPointerCancel: () => setDrag(null) };

  const sheet = (
    <div ref={sheetRef} role="dialog" aria-modal={!inline} aria-labelledby={title ? titleId : undefined} aria-label={title ? undefined : 'Sheet'} tabIndex={-1}
      className={cx('st-sheet', expanded && 'is-expanded', drag && 'is-dragging', presence === 'closing' && 'is-closing', className)}
      style={drag ? { transform: `translateY(${Math.max(drag.dy, expandable && !expanded ? drag.dy : -24)}px)` } : undefined}>
      <div className="st-sheet__drag" {...handlers}>
        <span className="st-sheet__grab" aria-hidden="true" />
        {title ? (
          <div className="st-sheet__head">
            <h2 id={titleId} className="title-m">{title}</h2>
            {onClose ? <IconButton icon="x" label="Close" onClick={onClose} onPointerDown={(e) => e.stopPropagation()} /> : null}
          </div>
        ) : null}
      </div>
      <div ref={bodyRef} className="st-sheet__body">{children}</div>
      {footer ? <div className={cx('st-sheet__footer', overflows && 'has-edge')}>{footer}</div> : null}
    </div>
  );
  return (
    <div className={cx('st-overlay', 'st-overlay--sheet', inline && 'st-overlay--inline', presence === 'closing' && 'is-closing')}
      onClick={(e) => { if (e.target === e.currentTarget && onClose) onClose(); }}>{sheet}</div>
  );
}

/**
 * Centred decision that blocks the screen until answered. Two actions at most.
 * Escape and a tap on the scrim call `onClose` (the same as the dismissive action) unless `persistent`.
 */
export function Dialog({ open = true, title, children, actions, onClose, persistent, inline, className }) {
  const presence = usePresence(open, 200);
  const ref = React.useRef(null);
  const titleId = React.useId();
  const bodyId = React.useId();
  useModal(ref, { active: presence === 'open', inline, onClose: persistent ? undefined : onClose });
  if (!presence) return null;
  return (
    <div className={cx('st-overlay', 'st-overlay--dialog', inline && 'st-overlay--inline', presence === 'closing' && 'is-closing')}
      onClick={(e) => { if (e.target === e.currentTarget && onClose && !persistent) onClose(); }}>
      <div ref={ref} role="alertdialog" aria-modal={!inline} aria-labelledby={title ? titleId : undefined} aria-describedby={children ? bodyId : undefined}
        tabIndex={-1} className={cx('st-dialog', className)}>
        {title ? <h2 id={titleId} className="title-m">{title}</h2> : null}
        {children ? <div id={bodyId} className="st-dialog__body body">{children}</div> : null}
        {actions ? <div className="st-dialog__actions">{actions}</div> : null}
      </div>
    </div>
  );
}

/**
 * Overflow menu behind a ⋮ button — the third and later actions of a TopBar, or row actions.
 * Opens below the button (above if there's no room), closes on choice, Escape or a tap outside, and gives focus back.
 */
export function Menu({ items = [], label = 'More options', icon = 'dots-three-vertical', align = 'end', defaultOpen = false, className }) {
  const [open, setOpen] = React.useState(defaultOpen);
  const [up, setUp] = React.useState(false);
  const anchor = React.useRef(null);
  const menu = React.useRef(null);
  const byUser = React.useRef(false);
  const id = React.useId();
  const trigger = () => anchor.current && anchor.current.querySelector('.st-iconbtn');
  const close = (refocus) => { setOpen(false); if (refocus && trigger()) trigger().focus(); };
  const enabled = () => Array.from(menu.current ? menu.current.querySelectorAll('[role="menuitem"]:not(:disabled)') : []);

  React.useEffect(() => {
    if (!open) return undefined;
    const r = anchor.current.getBoundingClientRect(); const h = menu.current.offsetHeight;
    setUp(r.bottom + h + 8 > window.innerHeight && r.top - h - 8 > 0);
    if (byUser.current) { const f = enabled()[0]; if (f) f.focus(); }
    const onDown = (e) => { if (!anchor.current.contains(e.target)) close(false); };
    const onKey = (e) => { if (e.key === 'Escape') { e.preventDefault(); close(true); } };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('pointerdown', onDown); document.removeEventListener('keydown', onKey); };
  }, [open]);

  const onKeyDown = (e) => {
    const list = enabled(); const i = list.indexOf(document.activeElement);
    let n = null;
    if (e.key === 'ArrowDown') n = (i + 1) % list.length;
    else if (e.key === 'ArrowUp') n = (i - 1 + list.length) % list.length;
    else if (e.key === 'Home') n = 0;
    else if (e.key === 'End') n = list.length - 1;
    else if (e.key === 'Tab') { close(false); return; }
    if (n === null) return;
    e.preventDefault(); list[n].focus();
  };

  return (
    <span ref={anchor} className={cx('st-menu-anchor', className)}>
      <IconButton icon={icon} label={label} aria-haspopup="menu" aria-expanded={open} aria-controls={open ? id : undefined}
        onClick={() => { byUser.current = true; setOpen(!open); }} />
      {open ? (
        <div ref={menu} id={id} role="menu" aria-label={label} onKeyDown={onKeyDown}
          className={cx('st-menu', align === 'start' && 'st-menu--start', up && 'st-menu--up')}>
          {items.map((it, i) => it.divider ? <div key={i} role="separator" className="st-menu__sep" /> : (
            <button key={i} type="button" role="menuitem" disabled={it.disabled}
              className={cx('st-menu__item', it.tone === 'danger' && 'is-danger')}
              onClick={() => { close(true); if (it.onClick) it.onClick(); }}>
              {it.icon ? <Icon name={it.icon} size={20} /> : null}
              <span className="body-l">{it.label}</span>
            </button>
          ))}
        </div>
      ) : null}
    </span>
  );
}

/**
 * A small anchored card behind an (i) button, for secondary facts that should be one tap away, not on the page.
 * Not for anything the person needs to act on. Tap outside or Escape closes it.
 */
export function InfoTip({ label = 'More info', icon = 'info', align = 'end', defaultOpen = false, children, className }) {
  const [open, setOpen] = React.useState(defaultOpen);
  const anchor = React.useRef(null);
  const id = React.useId();
  React.useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => { if (!anchor.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(false); const b = anchor.current.querySelector('.st-iconbtn'); if (b) b.focus(); } };
    document.addEventListener('pointerdown', onDown); document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('pointerdown', onDown); document.removeEventListener('keydown', onKey); };
  }, [open]);
  return (
    <span ref={anchor} className={cx('st-menu-anchor st-infotip-anchor', className)}>
      <IconButton icon={icon} label={label} aria-expanded={open} aria-controls={open ? id : undefined} onClick={() => setOpen(!open)} />
      {open ? <div id={id} role="dialog" aria-label={label} className={cx('st-infotip', align === 'start' && 'st-infotip--start')}>{children}</div> : null}
    </span>
  );
}

/** One fact inside an InfoTip: icon, then text. */
export function InfoLine({ icon, children }) {
  return <p className="st-infotip__line body">{icon ? <Icon name={icon} size={18} /> : null}<span>{children}</span></p>;
}
InfoTip.Line = InfoLine;
