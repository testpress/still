import { cx } from './util.js';
import { Icon } from './Icon.jsx';
import { Button } from './actions.jsx';

const inr = (n) => '₹' + Number(n).toLocaleString('en-IN');

/** "Resend code in 0:24", then a Resend link. Counts down on its own. */
export function ResendCode({ seconds = 30, onResend, className }) {
  const [left, setLeft] = React.useState(seconds);
  React.useEffect(() => {
    if (left <= 0) return undefined;
    const t = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(t);
  }, [left]);
  if (left > 0) {
    return <p className={cx('st-resend body', className)} aria-live="off">Resend code in <span className="st-resend__t">0:{String(left).padStart(2, '0')}</span></p>;
  }
  return (
    <p className={cx('st-resend body', className)}>
      Didn't get it? <button type="button" className="st-link label" onClick={() => { setLeft(seconds); if (onResend) onResend(); }}>Resend code</button>
    </p>
  );
}

/** Price with the old price struck through and the saving in words. Amounts in rupees. */
export function PriceTag({ price, was, per, note, size = 'lg', className }) {
  const off = was && was > price ? Math.round(((was - price) / was) * 100) : 0;
  return (
    <div className={cx('st-price', `st-price--${size}`, className)}>
      <p className="st-price__row">
        <span className={size === 'lg' ? 'title-l' : 'title-s'}>{inr(price)}</span>
        {per ? <span className="body st-price__per">{per}</span> : null}
        {was && was > price ? <s className="body st-price__was" aria-label={`was ${inr(was)}`}>{inr(was)}</s> : null}
        {off ? <span className="label st-price__off">{off}% off</span> : null}
      </p>
      {note ? <p className="body-s st-price__note">{note}</p> : null}
    </div>
  );
}

/** One choice of plan (validity, batch, with or without test series). Use several inside a radiogroup. */
export function PlanOption({ title, detail, price, was, badge, selected, onSelect, name, value, className }) {
  return (
    <label className={cx('st-plan', selected && 'is-selected', className)}>
      <input type="radio" className="st-plan__input" name={name} value={value} checked={!!selected} onChange={() => onSelect && onSelect(value)} />
      <span className="st-plan__radio" aria-hidden="true" />
      <span className="st-plan__text">
        <span className="st-plan__title label-l">{title}{badge ? <span className="st-plan__badge label-s">{badge}</span> : null}</span>
        {detail ? <span className="body-s st-plan__detail">{detail}</span> : null}
      </span>
      <span className="st-plan__price">
        <span className="label-l">{inr(price)}</span>
        {was ? <s className="body-s st-plan__was">{inr(was)}</s> : null}
      </span>
    </label>
  );
}

/**
 * Coupon code: type, Apply. Applied shows the saving and Remove; a bad code says why.
 * `state`: idle · applying · applied · invalid. Controlled by the screen (it talks to the server).
 */
export function CouponField({ code = '', onCode, onApply, onRemove, state = 'idle', saving, error = "That code isn't valid for this course.", className }) {
  if (state === 'applied') {
    return (
      <div className={cx('st-coupon is-applied', className)}>
        <Icon name="check-circle" size={20} />
        <p className="body st-coupon__msg"><b>{code.toUpperCase()}</b> applied{saving ? <span className="st-coupon__save"> · −{inr(saving)}</span> : null}</p>
        <button type="button" className="st-link label" onClick={onRemove}>Remove</button>
      </div>
    );
  }
  const id = React.useId();
  return (
    <div className={cx('st-coupon', state === 'invalid' && 'is-invalid', className)}>
      <div className="st-coupon__box">
        <input id={id} className="st-coupon__input body-l" value={code} placeholder="Coupon code" autoCapitalize="characters" autoComplete="off"
          aria-label="Coupon code" aria-invalid={state === 'invalid' || undefined} onChange={(e) => onCode && onCode(e.target.value)} />
        <Button variant="text" size="md" loading={state === 'applying'} disabled={!code.trim()} onClick={onApply}>Apply</Button>
      </div>
      {state === 'invalid' ? <p className="body-s st-coupon__error" role="alert"><Icon name="warning-circle" size={16} />{error}</p> : null}
    </div>
  );
}

/** What you're paying for. `lines`: {label, amount, tone?: 'saving'}; `total`. Savings show as minus, in green. */
export function OrderSummary({ lines = [], total, totalLabel = 'Total', note, className }) {
  return (
    <div className={cx('st-order', className)}>
      <dl className="st-order__lines">
        {lines.map((l, i) => (
          <div key={i} className={cx('st-order__line', l.tone === 'saving' && 'is-saving')}>
            <dt className="body">{l.label}</dt>
            <dd className="body">{l.tone === 'saving' ? '−' : ''}{inr(Math.abs(l.amount))}</dd>
          </div>
        ))}
        <div className="st-order__line is-total">
          <dt className="label-l">{totalLabel}</dt>
          <dd className="title-s">{inr(total)}</dd>
        </div>
      </dl>
      {note ? <p className="body-s st-order__note">{note}</p> : null}
    </div>
  );
}

/**
 * The outcome of something that took a while — a payment, a submission, an upload.
 * `tone`: success · pending · failed. One primary action, at most one secondary.
 */
export function ResultPanel({ tone = 'success', title, children, details, primary, onPrimary, secondary, onSecondary, fill, className }) {
  const icon = tone === 'success' ? 'check-circle' : tone === 'pending' ? 'clock' : 'warning-circle';
  return (
    <div className={cx('st-result', `st-result--${tone}`, fill && 'is-fill', className)} role="status">
      <span className="st-result__icon"><Icon name={icon} size={32} /></span>
      <h2 className="title-m st-result__title">{title}</h2>
      {children ? <div className="body-l st-result__body">{children}</div> : null}
      {details && details.length ? (
        <dl className="st-result__details">
          {details.map(([k, v]) => <div key={k}><dt className="body-s">{k}</dt><dd className="body">{v}</dd></div>)}
        </dl>
      ) : null}
      {primary || secondary ? (
        <div className="st-result__actions">
          {primary ? <Button fullWidth onClick={onPrimary}>{primary}</Button> : null}
          {secondary ? <Button variant="text" fullWidth onClick={onSecondary}>{secondary}</Button> : null}
        </div>
      ) : null}
    </div>
  );
}
