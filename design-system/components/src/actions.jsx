import { cx } from './util.js';
import { Icon } from './Icon.jsx';

/**
 * Labelled action. `primary` is tactile: a 3px ledge in accent-pressed that the face sinks into on press.
 * Use one primary in view at a time; everything else is flat.
 */
export function Button({ variant = 'primary', tone, size = 'lg', icon, iconEnd, fullWidth, disabled, loading, haptics = true,
  children, onClick, onPointerDown, type = 'button', className, ...rest }) {
  const iconSize = size === 'lg' ? 20 : 18;
  const handleDown = (e) => {
    if (haptics && variant === 'primary' && !disabled && !loading && typeof navigator !== 'undefined' && navigator.vibrate) {
      try { navigator.vibrate(8); } catch (err) { /* unsupported */ }
    }
    if (onPointerDown) onPointerDown(e);
  };
  return (
    <button type={type} className={cx('st-btn', `st-btn--${variant}`, tone === 'danger' && 'st-btn--danger', `st-btn--${size}`, fullWidth && 'st-btn--full', loading && 'is-loading', className)}
      disabled={disabled} aria-busy={loading || undefined} onClick={loading ? undefined : onClick} onPointerDown={handleDown} {...rest}>
      <span className="st-btn__face">
        {loading ? <span className="st-btn__spinner" aria-hidden="true" /> : icon ? <Icon name={icon} size={iconSize} /> : null}
        <span>{children}</span>
        {iconEnd && !loading ? <Icon name={iconEnd} size={iconSize} /> : null}
      </span>
    </button>
  );
}

/** "Notifications, 3 new" / "Doubts, new" — the badge is read with the label, never alone. */
const badgeLabel = (label, badge) => (!badge ? label : badge === true ? `${label}, new` : `${label}, ${Number(badge) > 99 ? '99+' : badge} new`);

/**
 * Icon-only button. Always give it a label for assistive tech.
 * Pass `selected` to make it a toggle (bookmark, save offline): it switches to the Fill icon in accent and sets aria-pressed.
 * `badge`: true for a dot (something new), a number for a count (99+ above 99). Screen readers hear it with the label.
 */
export function IconButton({ icon, label, variant = 'plain', size = 'md', weight, selected, selectedIcon, badge, haptics = true, disabled, onClick, className, ...rest }) {
  const isToggle = selected !== undefined;
  const name = isToggle && selected && selectedIcon ? selectedIcon : icon;
  const w = weight || (isToggle && selected && !selectedIcon ? 'fill' : undefined);
  const handleClick = (e) => {
    if (isToggle && haptics && typeof navigator !== 'undefined' && navigator.vibrate) { try { navigator.vibrate(8); } catch (err) { /* unsupported */ } }
    if (onClick) onClick(e);
  };
  return (
    <button type="button" aria-label={badgeLabel(label, badge)} title={label} disabled={disabled} onClick={handleClick}
      aria-pressed={isToggle ? !!selected : undefined}
      className={cx('st-iconbtn', `st-iconbtn--${variant}`, `st-iconbtn--${size}`, isToggle && selected && 'is-selected', badge && 'has-badge', className)} {...rest}>
      <Icon key={selected ? 'on' : 'off'} name={name} weight={w} size={size === 'lg' ? 24 : 22} />
      {badge ? (badge === true ? <span className="st-iconbtn__dot" aria-hidden="true" />
        : <span className="st-iconbtn__count" aria-hidden="true">{Number(badge) > 99 ? '99+' : badge}</span>) : null}
    </button>
  );
}

/** Floating pill for the screen's one persistent shortcut. Floats at elevation-1. */
export function ActionPill({ icon, children, onClick, className, ...rest }) {
  return (
    <button type="button" className={cx('st-actionpill', className)} onClick={onClick} {...rest}>
      {icon ? <Icon name={icon} size={22} /> : null}
      <span>{children}</span>
    </button>
  );
}

/**
 * Pinned bar at the bottom of a screen for its one main action (Continue, Buy, Submit, Next).
 * Sits above the content (and above the bottom nav's place — screens with an ActionBar hide the BottomNav).
 * Children share the width: one Button, or two (secondary + primary).
 */
export function ActionBar({ children, className }) {
  return <div className={cx('st-actionbar', className)}>{children}</div>;
}
