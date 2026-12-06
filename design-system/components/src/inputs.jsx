import { cx } from './util.js';
import { Icon } from './Icon.jsx';
import { BottomSheet } from './overlays.jsx';

/** Filter or choice chip. */
export function Chip({ selected, icon, children, onClick, disabled, className }) {
  return (
    <button type="button" aria-pressed={!!selected} disabled={disabled} onClick={onClick}
      className={cx('st-chip label', selected && 'is-selected', className)}>
      {selected ? <Icon name="check" size={16} /> : icon ? <Icon name={icon} size={16} /> : null}
      <span>{children}</span>
    </button>
  );
}

/** On/off setting that applies immediately. */
export function Switch({ checked, onChange, label, disabled, className }) {
  return (
    <label className={cx('st-switch', disabled && 'is-disabled', className)}>
      {label ? <span className="st-switch__label body-l">{label}</span> : null}
      <input type="checkbox" role="switch" checked={!!checked} disabled={disabled} onChange={(e) => onChange && onChange(e.target.checked)} />
      <span className="st-switch__track" aria-hidden="true"><span className="st-switch__thumb" /></span>
    </label>
  );
}

/** Label + optional description shared by Checkbox and Radio. */
function ChoiceText({ label, description, lang }) {
  if (!label) return null;
  return (
    <span className="st-choice__text" lang={lang}>
      <span className="body-l">{label}</span>
      {description ? <span className="st-choice__desc body-s">{description}</span> : null}
    </span>
  );
}

/** Multi-select option. `indeterminate` shows the partly-selected state of a parent ("Select all"). */
export function Checkbox({ checked, indeterminate, onChange, label, description, lang, disabled, className, ...rest }) {
  const ref = React.useRef(null);
  React.useEffect(() => { if (ref.current) ref.current.indeterminate = !!indeterminate; }, [indeterminate]);
  return (
    <label className={cx('st-check', !label && 'st-check--bare', disabled && 'is-disabled', className)}>
      <input ref={ref} type="checkbox" checked={!!checked} disabled={disabled}
        aria-checked={indeterminate ? 'mixed' : undefined} onChange={(e) => onChange && onChange(e.target.checked)} {...rest} />
      <span className="st-check__box" aria-hidden="true"><Icon name={indeterminate ? 'minus' : 'check'} size={14} /></span>
      <ChoiceText label={label} description={description} lang={lang} />
    </label>
  );
}

/** Single-select option. Usually rendered through RadioGroup. */
export function Radio({ checked, onChange, value, name, label, description, lang, disabled, className, ...rest }) {
  return (
    <label className={cx('st-check st-radio', !label && 'st-check--bare', disabled && 'is-disabled', className)}>
      <input type="radio" name={name} value={value} checked={!!checked} disabled={disabled}
        onChange={(e) => e.target.checked && onChange && onChange(value)} {...rest} />
      <span className="st-radio__dot" aria-hidden="true" />
      <ChoiceText label={label} description={description} lang={lang} />
    </label>
  );
}

/** One choice from a short list (2–6 options). Longer lists belong in a select that opens a bottom sheet. */
export function RadioGroup({ label, name, value, onChange, options = [], error, className }) {
  const id = React.useId();
  const groupName = name || id;
  return (
    <fieldset className={cx('st-radiogroup', error && 'is-error', className)} aria-invalid={!!error || undefined}
      aria-describedby={error ? id + '-err' : undefined}>
      {label ? <legend className="st-radiogroup__label caption">{label}</legend> : null}
      <div role="radiogroup">
        {options.map((o) => (
          <Radio key={o.value} name={groupName} value={o.value} label={o.label} description={o.description} lang={o.lang}
            disabled={o.disabled} checked={value === o.value} onChange={onChange} />
        ))}
      </div>
      {error ? <p id={id + '-err'} className="st-field__help body-s"><Icon name="warning-circle" size={16} />{error}</p> : null}
    </fieldset>
  );
}

/** 48px icon action that sits at the trailing edge of a field (clear, show password). */
function FieldAction({ icon, label, onClick, className }) {
  return (
    <button type="button" className={cx('st-field__action', className)} aria-label={label} title={label}
      onMouseDown={(e) => e.preventDefault()} onClick={onClick}>
      <Icon name={icon} size={20} />
    </button>
  );
}

/** Keeps controlled and uncontrolled inputs working the same way. */
function useFieldValue(value, defaultValue, onChange) {
  const [inner, setInner] = React.useState(defaultValue ?? '');
  const controlled = value !== undefined;
  const v = controlled ? value : inner;
  const set = (next) => { if (!controlled) setInner(next); if (onChange) onChange(next); };
  return [v ?? '', set];
}

/** Fully round search input on surface-secondary. A clear button appears once there's text. */
export function SearchField({ placeholder = 'Search', value, defaultValue, onChange, onClear, autoFocus, className, ...rest }) {
  const [v, set] = useFieldValue(value, defaultValue, onChange);
  const ref = React.useRef(null);
  return (
    <label className={cx('st-search', v && 'has-value', className)}>
      <Icon name="magnifying-glass" size={20} />
      <input ref={ref} type="search" className="body-l" placeholder={placeholder} value={v} autoFocus={autoFocus}
        enterKeyHint="search" onChange={(e) => set(e.target.value)} {...rest} />
      {v ? <FieldAction icon="x-circle" label="Clear search" className="st-search__clear"
        onClick={() => { set(''); if (onClear) onClear(); if (ref.current) ref.current.focus(); }} /> : null}
    </label>
  );
}

/**
 * Labelled text input. Covers single-line, password (with show/hide), prefixed (+91), units,
 * and multi-line (`multiline`, grows from `rows` up to `maxRows`).
 */
export function TextField({ label, value, defaultValue, placeholder, helper, error, icon, prefix, suffix, trailing,
  disabled, readOnly, type = 'text', multiline, rows = 3, maxRows = 8, maxLength, counter, onChange, className, ...rest }) {
  const id = React.useId();
  const [v, set] = useFieldValue(value, defaultValue, onChange);
  const [shown, setShown] = React.useState(false);
  const ref = React.useRef(null);
  const isPassword = type === 'password';
  const showCount = counter ?? (multiline && !!maxLength);

  React.useLayoutEffect(() => {
    const el = ref.current;
    if (!multiline || !el) return;
    const lh = parseFloat(getComputedStyle(el).lineHeight) || 24;
    el.style.height = 'auto';
    el.style.height = Math.min(Math.max(el.scrollHeight, rows * lh), maxRows * lh) + 'px';
  }, [v, multiline, rows, maxRows]);

  const common = {
    id, ref, className: 'body-l', value: v, placeholder, disabled, readOnly, maxLength,
    'aria-invalid': !!error || undefined, 'aria-describedby': (error || helper) ? id + '-help' : undefined,
    onChange: (e) => set(e.target.value), ...rest,
  };
  const help = error || helper;
  return (
    <div className={cx('st-field', error && 'is-error', disabled && 'is-disabled', readOnly && 'is-readonly', className)}>
      {label ? <label htmlFor={id} className="st-field__label caption">{label}</label> : null}
      <div className={cx('st-field__box', multiline && 'st-field__box--multiline')}>
        {icon ? <Icon name={icon} size={20} /> : null}
        {prefix ? <span className="st-field__affix body-l" aria-hidden="true">{prefix}</span> : null}
        {multiline ? <textarea rows={rows} {...common} />
          : <input type={isPassword && shown ? 'text' : type} {...common} />}
        {suffix ? <span className="st-field__affix body-l">{suffix}</span> : null}
        {isPassword && !disabled ? <FieldAction icon={shown ? 'eye-slash' : 'eye'} label={shown ? 'Hide password' : 'Show password'}
          onClick={() => setShown(!shown)} /> : trailing || null}
      </div>
      {help || showCount ? (
        <div className="st-field__foot">
          {help ? <p id={id + '-help'} className="st-field__help body-s">{error ? <Icon name="warning-circle" size={16} /> : null}{help}</p> : <span />}
          {showCount ? <span className="st-field__count body-s" aria-live="polite">{v.length}{maxLength ? ' / ' + maxLength : ''}</span> : null}
        </div>
      ) : null}
    </div>
  );
}

/**
 * One-time code. One real input (so SMS autofill, paste and backspace just work) drawn as `length` boxes.
 * Calls `onComplete` when every box is filled.
 */
export function OtpField({ length = 6, value, defaultValue, onChange, onComplete, label, helper, error, disabled, autoFocus, className }) {
  const id = React.useId();
  const [v, set] = useFieldValue(value, defaultValue, onChange);
  const [focused, setFocused] = React.useState(false);
  const handle = (e) => {
    const next = e.target.value.replace(/\D/g, '').slice(0, length);
    set(next);
    if (next.length === length && onComplete) onComplete(next);
  };
  const help = error || helper;
  return (
    <div className={cx('st-field st-otp', error && 'is-error', disabled && 'is-disabled', className)}>
      {label ? <label htmlFor={id} className="st-field__label caption">{label}</label> : null}
      <div className="st-otp__boxes">
        {Array.from({ length }, (_, i) => (
          <span key={i} aria-hidden="true"
            className={cx('st-otp__box title-l', v[i] && 'is-filled', focused && (i === Math.min(v.length, length - 1)) && 'is-active')}>{v[i] || ''}</span>
        ))}
        <input id={id} className="st-otp__input" value={v} onChange={handle} disabled={disabled} autoFocus={autoFocus}
          inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]*" maxLength={length}
          aria-invalid={!!error || undefined} aria-describedby={help ? id + '-help' : undefined}
          onFocus={(e) => { setFocused(true); const n = e.target.value.length; e.target.setSelectionRange(n, n); }} onBlur={() => setFocused(false)} />
      </div>
      {help ? <p id={id + '-help'} className="st-field__help body-s">{error ? <Icon name="warning-circle" size={16} /> : null}{help}</p> : null}
    </div>
  );
}

/**
 * Looks like a field, opens a bottom sheet of options. For lists too long for radios (7+) or that need searching.
 * Search appears automatically above 8 options. `inline` renders the sheet in place (for previews).
 */
export function SelectField({ label, value, options = [], onChange, placeholder = 'Choose', sheetTitle, helper, error, disabled,
  searchable, defaultOpen = false, inline, className }) {
  const id = React.useId();
  const [open, setOpen] = React.useState(defaultOpen);
  const [q, setQ] = React.useState('');
  const current = options.find((o) => o.value === value);
  const canSearch = searchable ?? options.length > 8;
  const shown = q ? options.filter((o) => (o.label + ' ' + (o.description || '')).toLowerCase().includes(q.toLowerCase())) : options;
  const close = () => { setOpen(false); setQ(''); };
  const help = error || helper;
  return (
    <div className={cx('st-field st-select', error && 'is-error', disabled && 'is-disabled', className)}>
      {label ? <span id={id + '-label'} className="st-field__label caption">{label}</span> : null}
      <button type="button" className="st-field__box st-select__box" disabled={disabled} onClick={() => setOpen(true)}
        aria-haspopup="dialog" aria-expanded={open} aria-labelledby={label ? id + '-label ' + id + '-value' : undefined}
        aria-invalid={!!error || undefined} aria-describedby={help ? id + '-help' : undefined}>
        <span id={id + '-value'} className={cx('st-select__value body-l', !current && 'is-placeholder')} lang={current && current.lang}>
          {current ? current.label : placeholder}</span>
        <Icon name="caret-down" size={20} />
      </button>
      {help ? <p id={id + '-help'} className="st-field__help body-s">{error ? <Icon name="warning-circle" size={16} /> : null}{help}</p> : null}
      <BottomSheet open={open} title={sheetTitle || label} onClose={close} inline={inline} className="st-select__sheet">
        {canSearch ? <SearchField placeholder={'Search ' + (label || '').toLowerCase()} value={q} onChange={setQ} className="st-select__search" /> : null}
        <div role="listbox" aria-label={sheetTitle || label} className="st-select__list">
          {shown.map((o) => {
            const sel = o.value === value;
            return (
              <button key={o.value} type="button" role="option" aria-selected={sel} disabled={o.disabled} lang={o.lang}
                className={cx('st-select__option', sel && 'is-selected')} onClick={() => { if (onChange) onChange(o.value); close(); }}>
                <span className="st-choice__text">
                  <span className="item">{o.label}</span>
                  {o.description ? <span className="st-choice__desc body-s">{o.description}</span> : null}
                </span>
                {sel ? <Icon name="check" size={20} /> : null}
              </button>
            );
          })}
          {shown.length === 0 ? <p className="st-select__empty body">No match for “{q}”</p> : null}
        </div>
      </BottomSheet>
    </div>
  );
}
