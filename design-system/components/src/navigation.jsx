import { cx } from './util.js';
import { Icon } from './Icon.jsx';
import { IconButton } from './actions.jsx';
import { Menu } from './overlays.jsx';

/**
 * True once `ref`'s element (or the page, without a ref) has scrolled past `threshold` px.
 * Feed it to TopBar's `scrolled`.
 */
export function useScrolled(ref, threshold = 4) {
  const [s, setS] = React.useState(false);
  React.useEffect(() => {
    const el = ref && ref.current;
    const target = el || window;
    const read = () => setS((el ? el.scrollTop : window.scrollY) > threshold);
    read();
    target.addEventListener('scroll', read, { passive: true });
    return () => target.removeEventListener('scroll', read);
  }, [ref, threshold]);
  return s;
}

/**
 * Top app bar: back, title, actions. Two icons at most — a third or more go behind ⋮ automatically.
 * `large` puts a headline below the bar; when `scrolled`, the small title fades into the bar and a soft shadow appears.
 */
export function TopBar({ title, onBack, backLabel = 'Back', actions = [], variant = 'standard', scrolled, sticky, className }) {
  const shown = actions.length > 2 ? actions.slice(0, 1) : actions;
  const overflow = actions.length > 2 ? actions.slice(1) : [];
  const large = variant === 'large';
  const bar = (
    <header className={cx('st-topbar', `st-topbar--${variant}`, sticky && 'st-topbar--sticky', scrolled && 'is-scrolled', className)}>
      <div className="st-topbar__bar">
        {onBack ? <IconButton icon="arrow-left" label={backLabel} onClick={onBack} /> : <span className="st-topbar__spacer" />}
        {large
          ? <span className="st-topbar__title st-topbar__title--mini title-m" aria-hidden={!scrolled}>{title}</span>
          : <h1 className="st-topbar__title title-m">{title}</h1>}
        <div className="st-topbar__actions">
          {shown.map((a, i) => <IconButton key={i} icon={a.icon} label={a.label} onClick={a.onClick} selected={a.selected} badge={a.badge} />)}
          {overflow.length ? <Menu items={overflow} /> : null}
        </div>
      </div>
    </header>
  );
  // The headline sits outside the (sticky) bar, so it scrolls away with the content.
  return large ? <>{bar}<h1 className="st-topbar__headline headline">{title}</h1></> : bar;
}

/** Dot for "something new", a number for "this many". 1–99, then 99+. */
function NavBadge({ badge, cls }) {
  if (!badge) return null;
  if (badge === true) return <span className={`${cls}__dot`} aria-label="New" />;
  const n = Number(badge);
  return <span className={`st-navcount ${cls}__count`} aria-label={`${n} new`}>{n > 99 ? '99+' : n}</span>;
}

/** Bottom navigation, 3–5 destinations. Active item gets the fill icon and an accent indicator. */
export function BottomNav({ items = [], value, onChange, className }) {
  return (
    <nav className={cx('st-bottomnav', className)} aria-label="Primary">
      {items.map((it) => {
        const on = it.value === value;
        return (
          <button key={it.value} type="button" className={cx('st-bottomnav__item', on && 'is-active')}
            aria-current={on ? 'page' : undefined} onClick={() => onChange && onChange(it.value)}>
            <span className="st-bottomnav__ind"><Icon name={it.icon} weight={on ? 'fill' : 'regular'} size={24} /></span>
            <span className="st-bottomnav__label label-s">{it.label}</span>
            <NavBadge badge={it.badge} cls="st-bottomnav" />
          </button>
        );
      })}
    </nav>
  );
}

/** Vertical navigation for medium and expanded windows (≥ 600px). Same items as BottomNav. */
export function NavRail({ items = [], value, onChange, header, className }) {
  return (
    <nav className={cx('st-rail', className)} aria-label="Primary">
      {header ? <div className="st-rail__header">{header}</div> : null}
      <div className="st-rail__items">
        {items.map((it) => {
          const on = it.value === value;
          return (
            <button key={it.value} type="button" className={cx('st-rail__item', on && 'is-active')}
              aria-current={on ? 'page' : undefined} onClick={() => onChange && onChange(it.value)}>
              <span className="st-rail__ind"><Icon name={it.icon} weight={on ? 'fill' : 'regular'} size={24} /></span>
              <span className="st-rail__label label-s">{it.label}</span>
              <NavBadge badge={it.badge} cls="st-rail" />
            </button>
          );
        })}
      </div>
    </nav>
  );
}

/** Arrow keys, Home and End move between tabs and select (roving tabindex, automatic activation). */
function useTabKeys(values, value, onChange) {
  const refs = React.useRef({});
  const onKeyDown = (e) => {
    const i = values.indexOf(value);
    let n = null;
    if (e.key === 'ArrowRight') n = (i + 1) % values.length;
    else if (e.key === 'ArrowLeft') n = (i - 1 + values.length) % values.length;
    else if (e.key === 'Home') n = 0;
    else if (e.key === 'End') n = values.length - 1;
    if (n === null) return;
    e.preventDefault();
    if (onChange) onChange(values[n]);
    const el = refs.current[values[n]]; if (el) el.focus();
  };
  return { refs, onKeyDown };
}

/**
 * Sections of one screen — Overview, Lessons, Notes, Tests, Doubts. Scrolls sideways when they don't fit;
 * the selected tab carries an accent underline. Pair each section with a TabPanel.
 */
export function Tabs({ items = [], value, onChange, label, id, sticky, className }) {
  const autoId = React.useId();
  const base = id || autoId;
  const values = items.map((it) => it.value);
  const { refs, onKeyDown } = useTabKeys(values, value, onChange);
  const scroller = React.useRef(null);
  const [ind, setInd] = React.useState(null);
  const [edges, setEdges] = React.useState({ start: false, end: false });

  const measure = React.useCallback(() => {
    const sc = scroller.current; const el = refs.current[value];
    if (sc) setEdges({ start: sc.scrollLeft > 1, end: sc.scrollLeft + sc.clientWidth < sc.scrollWidth - 1 });
    if (el) {
      const t = el.querySelector('.st-tabs__text');
      setInd({ left: el.offsetLeft + t.offsetLeft, width: t.offsetWidth });
    }
  }, [value]);

  React.useLayoutEffect(() => { measure(); }, [measure, items.length]);
  React.useEffect(() => {
    const el = refs.current[value];
    if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
    if (typeof ResizeObserver === 'undefined' || !scroller.current) return undefined;
    const ro = new ResizeObserver(measure); ro.observe(scroller.current);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    return () => ro.disconnect();
  }, [value, measure]);

  return (
    <div className={cx('st-tabs', sticky && 'st-tabs--sticky', edges.start && 'has-more-start', edges.end && 'has-more-end', className)}>
      <div ref={scroller} className="st-tabs__scroll" role="tablist" aria-label={label} onScroll={measure} onKeyDown={onKeyDown}>
        {items.map((it) => {
          const on = it.value === value;
          return (
            <button key={it.value} ref={(el) => { refs.current[it.value] = el; }} type="button" role="tab"
              id={`${base}-tab-${it.value}`} aria-controls={`${base}-panel-${it.value}`} aria-selected={on} tabIndex={on ? 0 : -1}
              className={cx('st-tabs__tab', on && 'is-active')} onClick={() => onChange && onChange(it.value)}>
              <span className="st-tabs__text label" lang={it.lang}>
                <span className="st-tabs__label" data-text={it.label}>{it.label}</span>
                {it.count !== undefined ? <span className="st-tabs__count">{it.count}</span> : null}
              </span>
            </button>
          );
        })}
        {ind ? <span className="st-tabs__ind" aria-hidden="true" style={{ transform: `translateX(${ind.left}px)`, width: ind.width }} /> : null}
      </div>
    </div>
  );
}

/** The content for one tab. Pass the same `tabsId` you gave Tabs (`id`). Hidden panels stay mounted only if `keepMounted`. */
const NO_SWIPE = '[data-no-swipe], input, textarea, select, .st-chiprow, .st-cardrow, .st-banners, .st-tabs, .st-player, .st-flash, .st-compare';

/**
 * One tab's content. With `onSwipe`, a horizontal thumb swipe on the content moves to the next ('next') or previous ('prev') tab,
 * so the tab bar at the top doesn't have to be reached. Rows that scroll sideways keep their own swipe.
 */
export function TabPanel({ tabsId, value, current, keepMounted, onSwipe, children, className }) {
  const g = React.useRef(null);
  const on = value === current;
  if (!on && !keepMounted) return null;
  const down = (e) => {
    if (!onSwipe || e.pointerType !== 'touch' || (e.target.closest && e.target.closest(NO_SWIPE))) return;
    g.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
  };
  const up = (e) => {
    const st = g.current; g.current = null; if (!st || st.id !== e.pointerId) return;
    const mx = e.clientX - st.x, my = e.clientY - st.y;
    if (Math.abs(mx) >= 56 && Math.abs(mx) > Math.abs(my) * 1.5) onSwipe(mx < 0 ? 'next' : 'prev');
  };
  return (
    <div role="tabpanel" id={`${tabsId}-panel-${value}`} aria-labelledby={`${tabsId}-tab-${value}`} hidden={!on} tabIndex={0}
      className={cx('st-tabpanel', onSwipe && 'is-swipeable', className)} onPointerDown={down} onPointerUp={up} onPointerCancel={() => { g.current = null; }}>{children}</div>
  );
}

/** Switches between 2–4 views of the same content. */
export function SegmentedControl({ options = [], value, onChange, fullWidth, label, className }) {
  const values = options.map((o) => (typeof o === 'string' ? o : o.value));
  const { refs, onKeyDown } = useTabKeys(values, value, onChange);
  return (
    <div role="tablist" aria-label={label} onKeyDown={onKeyDown} className={cx('st-segmented', fullWidth && 'st-segmented--full', className)}>
      {options.map((o) => {
        const v = typeof o === 'string' ? o : o.value; const l = typeof o === 'string' ? o : o.label;
        const on = v === value;
        return (
          <button key={v} ref={(el) => { refs.current[v] = el; }} type="button" role="tab" aria-selected={on} tabIndex={on ? 0 : -1}
            className={cx('st-segmented__opt label', on && 'is-active')}
            onClick={() => onChange && onChange(v)}>{l}</button>
        );
      })}
    </div>
  );
}
