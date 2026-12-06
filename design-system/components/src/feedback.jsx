import { cx } from './util.js';
import { Icon } from './Icon.jsx';

/** Short status label. Always a word, never colour alone. */
export function StatusPill({ tone = 'neutral', icon, children, className }) {
  return (
    <span className={cx('st-pill body-s', `st-pill--${tone}`, className)}>
      {icon ? <Icon name={icon} size={16} /> : null}{children}
    </span>
  );
}

/** Linear progress. */
export function ProgressBar({ value = 0, label, showValue, className }) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div className={cx('st-progress', className)}>
      {label || showValue ? (
        <div className="st-progress__head body-s"><span>{label}</span>{showValue ? <span className="st-progress__val">{Math.round(v)}%</span> : null}</div>
      ) : null}
      <div className="st-progress__track" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={v} aria-label={label}>
        <span className="st-progress__fill" style={{ width: `${v}%` }} />
      </div>
    </div>
  );
}

/** Brief confirmation at the bottom of the screen, with one optional action. */
export function Snackbar({ message, action, onAction, className }) {
  return (
    <div role="status" className={cx('st-snackbar', className)}>
      <span className="body">{message}</span>
      {action ? <button type="button" className="st-snackbar__action label" onClick={onAction}>{action}</button> : null}
    </div>
  );
}
