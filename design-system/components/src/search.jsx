import { cx } from './util.js';
import { Icon } from './Icon.jsx';
import { IconButton } from './actions.jsx';
import { SearchField } from './inputs.jsx';

/**
 * Marks matches inside results: the words that matched `query` go Medium.
 * With `typed`, it's for suggestions instead: the part they already typed steps back to ink-tertiary,
 * so the eye lands on what each suggestion would add — no extra weight in a repeated list.
 */
export function Highlight({ text = '', query = '', typed }) {
  const q = query.trim();
  if (!q) return text;
  const esc = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = String(text).split(new RegExp(`(${esc})`, 'ig')).filter((p) => p !== '');
  return parts.map((p, i) => {
    if (p.toLowerCase() !== q.toLowerCase()) return <React.Fragment key={i}>{p}</React.Fragment>;
    return <mark key={i} className={typed ? 'st-hl st-hl--typed' : 'st-hl'}>{p}</mark>;
  });
}

/** Top of the search screen: back arrow and a focused search field. Replaces the TopBar while searching. */
export function SearchBar({ value, onChange, onBack, onSubmit, placeholder = 'Search courses and tests', autoFocus = true, className }) {
  return (
    <form role="search" className={cx('st-searchbar', className)} onSubmit={(e) => { e.preventDefault(); if (onSubmit) onSubmit(value); }}>
      {onBack ? <IconButton icon="arrow-left" label="Back" onClick={onBack} /> : null}
      <SearchField value={value} onChange={onChange} placeholder={placeholder} autoFocus={autoFocus} />
    </form>
  );
}

/**
 * What shows under the search bar before results: recent searches when the field is empty,
 * suggestions as they type. Tap a row to search it; the ↖ fills the field so they can keep typing.
 */
export function SearchSuggestions({ query = '', recent = [], suggestions = [], onSelect, onFill, onRemove, onClearRecent, className }) {
  const typing = query.trim().length > 0;
  const items = typing ? suggestions : recent;
  if (!items.length) return null;
  return (
    <div className={cx('st-suggest', className)}>
      {!typing ? (
        <div className="st-suggest__head">
          <span className="caption">Recent</span>
          {onClearRecent ? <button type="button" className="st-link label" onClick={onClearRecent}>Clear all</button> : null}
        </div>
      ) : null}
      <ul className="st-suggest__list" role="listbox" aria-label={typing ? 'Suggestions' : 'Recent searches'}>
        {items.map((t) => (
          <li key={t} className="st-suggest__row" role="option" aria-selected="false">
            <button type="button" className="st-suggest__hit" onClick={() => onSelect && onSelect(t)}>
              <Icon name={typing ? 'magnifying-glass' : 'clock-counter-clockwise'} size={20} />
              <span className="st-suggest__text item">{typing ? <Highlight text={t} query={query} typed /> : t}</span>
            </button>
            {typing
              ? (onFill ? <IconButton icon="arrow-up-left" label={`Fill in “${t}”`} onClick={() => onFill(t)} /> : null)
              : (onRemove ? <IconButton icon="x" label={`Remove “${t}” from recent`} onClick={() => onRemove(t)} /> : null)}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Horizontal, scrolling row of chips that bleeds to the screen edges — filters under a search bar. */
export function ChipRow({ children, label, className }) {
  return <div className={cx('st-chiprow', className)} role="group" aria-label={label}>{children}</div>;
}

/** Nothing to show — no results, no downloads, no doubts yet. Says what happened and what to do next. */
export function EmptyState({ icon = 'magnifying-glass', title, body, action, className }) {
  return (
    <div className={cx('st-empty', className)} role="status">
      <span className="st-empty__icon"><Icon name={icon} size={28} /></span>
      <p className="st-empty__title title-m">{title}</p>
      {body ? <p className="st-empty__body body">{body}</p> : null}
      {action ? <div className="st-empty__action">{action}</div> : null}
    </div>
  );
}
