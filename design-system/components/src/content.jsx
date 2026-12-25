import { cx } from './util.js';
import { Icon } from './Icon.jsx';
import { ContentCover } from './cover.jsx';

/** Section heading with an optional trailing link. */
export function SectionHeader({ title, action, onAction, className }) {
  return (
    <div className={cx('st-sectionheader', className)}>
      <h2 className="title-l">{title}</h2>
      {action ? <button type="button" className="st-link label" onClick={onAction}>{action}</button> : null}
    </div>
  );
}

/** Initials or photo in a circle. */
export function Avatar({ name = '', src, size = 40, className }) {
  const initials = name.trim().split(/\s+/).slice(0, 2).map((w) => w[0] || '').join('').toUpperCase();
  return (
    <span className={cx('st-avatar', className)} style={{ width: size, height: size, fontSize: Math.round(size * 0.4) }}>
      {src ? <img src={src} alt={name} /> : <span aria-hidden="true">{initials}</span>}
    </span>
  );
}

/** 16:9 thumbnail with optional duration and watched progress. Without a picture it shows the cover for its type. */
export function Thumbnail({ src, alt = '', cover = 'video', duration, progress, width = 96, className }) {
  const [failedSrc, setFailedSrc] = React.useState(null);
  return (
    <span className={cx('st-thumb', className)} style={{ width }}>
      {src && failedSrc !== src ? <img src={src} alt={alt} loading="lazy" onError={() => setFailedSrc(src)} />
        : <ContentCover type={cover} />}
      {duration ? <span className="st-thumb__dur">{duration}</span> : null}
      {progress > 0 ? <span className="st-thumb__bar" aria-hidden="true"><span style={{ width: Math.min(100, progress) + '%' }} /></span> : null}
    </span>
  );
}

function RowControl({ control, checked, onCheckedChange, disabled, name, value }) {
  const change = (e) => onCheckedChange && onCheckedChange(control === 'radio' ? value : e.target.checked);
  if (control === 'switch') {
    return (
      <span className={cx('st-switch st-row__control', disabled && 'is-disabled')}>
        <input type="checkbox" role="switch" checked={!!checked} disabled={disabled} onChange={change} />
        <span className="st-switch__track" aria-hidden="true"><span className="st-switch__thumb" /></span>
      </span>
    );
  }
  const radio = control === 'radio';
  return (
    <span className={cx('st-check st-check--bare st-row__control', radio && 'st-radio', disabled && 'is-disabled')}>
      <input type={radio ? 'radio' : 'checkbox'} name={name} value={value} checked={!!checked} disabled={disabled} onChange={change} />
      {radio ? <span className="st-radio__dot" aria-hidden="true" />
        : <span className="st-check__box" aria-hidden="true"><Icon name="check" size={14} /></span>}
    </span>
  );
}

/**
 * The workhorse row. Three ways to be interactive, never nested:
 * - `onClick` — the row opens something; a stretched button covers it, and trailing buttons stay tappable above it.
 * - `control` — 'switch' | 'checkbox' | 'radio'; the whole row is a label that toggles it.
 * - neither — a static row.
 */
export function ListRow({ leading, leadingIcon, thumbnail, title, subtitle, meta, detail, trailing, chevron, divider, onClick,
  selected, disabled, control, checked, onCheckedChange, name, value, lang, className }) {
  const Root = control ? 'label' : 'div';
  const text = (
    <span className="st-row__text" lang={lang}>
      <span className="st-row__title item">{title}</span>
      {subtitle ? <span className="st-row__subtitle body">{subtitle}</span> : null}
      {meta ? <span className="st-row__meta body-s">{meta}</span> : null}
    </span>
  );
  const ctrl = control ? <RowControl control={control} checked={checked} onCheckedChange={onCheckedChange} disabled={disabled} name={name} value={value} /> : null;
  return (
    <Root className={cx('st-row', (onClick || control) && !disabled && 'st-row--action', selected && 'is-selected', disabled && 'is-disabled',
      divider && 'st-row--divider', thumbnail && 'st-row--media', className)}>
      {control && control !== 'switch' ? ctrl : null}
      {leadingIcon ? <span className="st-row__icon"><Icon name={leadingIcon} size={22} /></span> : null}
      {thumbnail ? <Thumbnail {...thumbnail} /> : null}
      {leading ? <span className="st-row__leading">{leading}</span> : null}
      {onClick && !control ? (
        <button type="button" className="st-row__hit" onClick={onClick} disabled={disabled} aria-current={selected ? 'true' : undefined}>{text}</button>
      ) : text}
      {detail ? <span className="st-row__detail body">{detail}</span> : null}
      {trailing ? <span className="st-row__trailing">{trailing}</span> : null}
      {control === 'switch' ? ctrl : null}
      {chevron ? <Icon name="caret-right" size={18} className="st-row__chevron" /> : null}
    </Root>
  );
}

/**
 * An image in a fixed proportion. Grey stand-in while it loads, a quiet fade when it arrives.
 * If it fails or is missing: the cover for its type, or an icon when no `cover` is given.
 * `children` are overlays (a pill, a duration) placed by the caller.
 */
export function Media({ src, alt = '', ratio = 'video', radius = 'md', cover, fallbackIcon = 'image', children, className, style }) {
  // The result is stored with its src. Resetting to "loading" in an effect could undo a load event that came first.
  const [result, setResult] = React.useState({});
  const img = React.useRef(null);
  const state = !src ? 'failed' : result.src === src ? result.state : 'loading';
  const settle = (next) => setResult({ src, state: next });
  React.useEffect(() => {
    // On a server-rendered page the image can finish before React attaches onLoad.
    if (img.current && img.current.complete) img.current.decode().then(() => settle('loaded'), () => settle('failed'));
  }, [src]);
  return (
    <span className={cx('st-media', `is-${state}`, className)}
      style={{ aspectRatio: `var(--ratio-${ratio})`, borderRadius: `var(--radius-${radius})`, ...style }}>
      {state === 'failed' ? (cover ? <ContentCover type={cover} /> : <Icon name={fallbackIcon} size={24} className="st-media__ph" />)
        : <img ref={img} src={src} alt={alt} loading="lazy" decoding="async" onLoad={() => settle('loaded')} onError={() => settle('failed')} />}
      {children}
    </span>
  );
}

/**
 * Course in a grid or a horizontal row: 16:9 cover, title, teacher, then progress (enrolled) or price (store).
 * No surface of its own — the image is the block. The whole card is one button.
 */
export function CourseCard({ image, imageAlt = '', cover = 'course', title, meta, badge, progress, price, wasPrice, onClick, lang, width, className }) {
  const body = (
    <>
      <Media src={image} alt={imageAlt} cover={cover}>
        {badge ? <span className="st-coursecard__badge">{badge}</span> : null}
      </Media>
      <span className="st-coursecard__text" lang={lang}>
        <span className="st-coursecard__title title-s">{title}</span>
        {meta ? <span className="st-coursecard__meta body">{meta}</span> : null}
      </span>
      {progress !== undefined ? (
        <span className="st-coursecard__progress">
          <span className="st-progress__track" aria-hidden="true"><span className="st-progress__fill" style={{ width: Math.max(0, Math.min(100, progress)) + '%' }} /></span>
          <span className="body-s">{progress >= 100 ? 'Completed' : progress > 0 ? Math.round(progress) + '% complete' : 'Not started'}</span>
        </span>
      ) : price ? (
        <span className="st-coursecard__price">
          <span className="title-s">{price}</span>
          {wasPrice ? <s className="body-s">{wasPrice}</s> : null}
        </span>
      ) : null}
    </>
  );
  const Tag = onClick ? 'button' : 'div';
  return (
    <Tag type={onClick ? 'button' : undefined} onClick={onClick} style={width ? { width } : undefined}
      className={cx('st-coursecard', onClick && 'st-coursecard--action', className)}>{body}</Tag>
  );
}

/** The one "pick up where you left off" card at the top of Home. Whole card resumes. */
export function ContinueCard({ image, cover, title, meta, progress = 0, duration, onClick, lang, className }) {
  return (
    <button type="button" onClick={onClick} className={cx('st-card st-card--raised st-card--pad-md st-card--action st-continue', className)}>
      <Thumbnail src={image} cover={cover} progress={progress} duration={duration} width={112} />
      <span className="st-continue__text" lang={lang}>
        <span className="st-continue__title title-s"><span className="st-sr">Resume: </span>{title}</span>
        {meta ? <span className="st-continue__meta body-s">{meta}</span> : null}
      </span>
      <span className="st-continue__play" aria-hidden="true"><Icon name="play" size={20} /></span>
    </button>
  );
}

/** Horizontal, snapping row of cards that bleeds to the screen edges; the next card peeks in. */
export function CardRow({ children, label, className }) {
  return <div className={cx('st-cardrow', className)} role="list" aria-label={label}>
    {React.Children.map(children, (c) => c ? <div role="listitem" style={{ display: 'grid' }}>{c}</div> : null)}
  </div>;
}

/** Grey placeholder block. Wrap a group of them in an element with aria-busy and a "Loading" label. */
export function Skeleton({ width = '100%', height = 16, radius = 'xs', circle, className, style }) {
  return <span aria-hidden="true" className={cx('st-skel', className)}
    style={{ width: circle ? height : width, height, borderRadius: circle ? '50%' : `var(--radius-${radius})`, ...style }} />;
}

/** Loading stand-in for ListRow — same height and leading shape, so nothing jumps when content arrives. */
export function ListRowSkeleton({ leading = 'icon', lines = 2, count = 1, className }) {
  const widths = ['72%', '48%', '30%'];
  return (
    <div role="status" aria-busy="true" aria-label="Loading" className={className}>
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className={cx('st-row st-row--skel', leading === 'thumbnail' && 'st-row--media')}>
          {leading === 'icon' ? <Skeleton width={40} height={40} radius="md" /> : null}
          {leading === 'avatar' ? <Skeleton height={40} circle /> : null}
          {leading === 'thumbnail' ? <Skeleton width={96} height={54} radius="sm" /> : null}
          <span className="st-row__text" style={{ gap: 8 }}>
            {Array.from({ length: lines }, (_, j) => <Skeleton key={j} width={j === 0 ? (i % 2 ? '60%' : widths[0]) : widths[j]} height={j === 0 ? 14 : 12} />)}
          </span>
        </div>
      ))}
    </div>
  );
}

/** 64px tinted icon tile with a caption. Used in a row of four. */
export function QuickAction({ icon, label, badge, onClick, className }) {
  return (
    <button type="button" className={cx('st-quick', className)} onClick={onClick}>
      <span className="st-quick__tile">
        <Icon name={icon} size={28} />
        {badge ? <span className="st-quick__badge label-s">{badge}</span> : null}
      </span>
      <span className="st-quick__label caption">{label}</span>
    </button>
  );
}

/** A surface block for content that is genuinely one object. No border, no shadow. */
export function Card({ tone = 'secondary', padding = 'md', onClick, children, className }) {
  const Tag = onClick ? 'button' : 'div';
  const look = onClick && tone === 'secondary' ? 'raised' : tone;
  return (
    <Tag type={onClick ? 'button' : undefined} onClick={onClick}
      className={cx('st-card', `st-card--${look}`, `st-card--pad-${padding}`, onClick && 'st-card--action', className)}>
      {children}
    </Tag>
  );
}
