import { cx } from './util.js';
import { Icon } from './Icon.jsx';
import { Button } from './actions.jsx';

const gb = (mb) => (mb >= 1024 ? `${(mb / 1024).toFixed(1)} GB` : `${Math.round(mb)} MB`);

/** How much space downloads use, against what's free on the phone. Amounts in MB. */
export function StorageMeter({ used = 0, free = 0, other, className }) {
  const total = used + free + (other || 0);
  const p = (n) => (total ? (n / total) * 100 : 0) + '%';
  const low = free < 1024;
  return (
    <div className={cx('st-storage', low && 'is-low', className)}>
      <p className="st-storage__row">
        <span className="label-l">{gb(used)} <span className="body st-storage__soft">in downloads</span></span>
        <span className="body st-storage__free">{gb(free)} free</span>
      </p>
      <div className="st-storage__bar" aria-hidden="true">
        <span className="is-used" style={{ width: p(used) }} />
        {other ? <span className="is-other" style={{ width: p(other) }} /> : null}
      </div>
      {low ? <p className="body-s st-storage__warn"><Icon name="warning-circle" size={16} />Your phone is almost full. New downloads may fail.</p> : null}
    </div>
  );
}

const CONN = {
  offline: ['wifi-slash', "You're offline", 'Downloads still work'],
  slow: ['wifi-slash', 'Slow connection', 'Videos play in lower quality'],
  online: ['check-circle', 'Back online', null],
};

/** A thin line under the top bar about the connection. Never a dialog, never blocks the screen. */
export function ConnectionBanner({ status = 'offline', action, onAction, className }) {
  const [icon, title, sub] = CONN[status] || CONN.offline;
  return (
    <div className={cx('st-conn', `is-${status}`, className)} role="status" aria-live="polite">
      <Icon name={icon} size={18} />
      <p className="body st-conn__text"><b>{title}</b>{sub ? <span className="st-conn__sub"> · {sub}</span> : null}</p>
      {action ? <button type="button" className="st-link label" onClick={onAction}>{action}</button> : null}
    </div>
  );
}

const KIND = {
  offline: { icon: 'wifi-slash', title: "You're offline", body: 'This needs the internet. Your downloads still work.', primary: 'Try again', secondary: 'Go to downloads' },
  error: { icon: 'warning-circle', title: 'Something went wrong on our side', body: "It's not you. Try again in a moment — your progress is saved.", primary: 'Try again', secondary: 'Contact support' },
  update: { icon: 'arrow-circle-down', title: 'Update to keep learning', body: 'This version is too old to sign in. The update takes about a minute; your downloads stay.', primary: 'Update now' },
  maintenance: { icon: 'clock', title: 'Back by 6:00 pm', body: "We're improving the app. Downloads still play in the meantime.", primary: 'Go to downloads' },
  signedout: { icon: 'lock-simple', title: 'Please sign in again', body: 'You were signed out for your security — this happens when you sign in on a new phone.', primary: 'Sign in' },
  notfound: { icon: 'magnifying-glass', title: "This isn't available any more", body: 'The teacher may have moved or removed it.', primary: 'Go to home' },
};

/**
 * Whole-screen states: offline, error, update, maintenance, signedout, notfound. Each says what happened, whether it's
 * the student's fault (it rarely is), and the one thing to do. Override any text.
 */
export function SystemState({ kind = 'error', title, body, primary, onPrimary, secondary, onSecondary, code, fill, className }) {
  const k = KIND[kind] || KIND.error;
  const p = primary !== undefined ? primary : k.primary;
  const s = secondary !== undefined ? secondary : k.secondary;
  return (
    <div className={cx('st-system', `is-${kind}`, fill && 'is-fill', className)} role={kind === 'error' ? 'alert' : 'status'}>
      <span className="st-system__icon"><Icon name={k.icon} size={28} /></span>
      <h2 className="title-m st-system__title">{title || k.title}</h2>
      <p className="body-l st-system__body">{body || k.body}</p>
      {p || s ? (
        <div className="st-system__actions">
          {p ? <Button variant={kind === 'update' || kind === 'signedout' ? 'primary' : 'tonal'} onClick={onPrimary}>{p}</Button> : null}
          {s ? <Button variant="text" onClick={onSecondary}>{s}</Button> : null}
        </div>
      ) : null}
      {code ? <p className="body-s st-system__code">Error code {code}</p> : null}
    </div>
  );
}
