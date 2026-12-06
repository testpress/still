import { ICONS } from './icons-data.js';
/** Phosphor icon from the curated still. set. */
export function Icon({ name, weight = 'regular', size = 24, color, className, title, style }) {
  const key = weight === 'fill' ? `${name}-fill` : name;
  const d = ICONS[key] || (weight === 'fill' ? ICONS[name] : null);
  if (!d) { if (typeof console !== 'undefined') console.warn(`[still.] Unknown icon "${key}"`); return null; }
  return (
    <svg className={['st-icon', className].filter(Boolean).join(' ')} viewBox="0 0 256 256" width={size} height={size}
      fill="currentColor" style={{ color, ...style }} aria-hidden={title ? undefined : true} role={title ? 'img' : undefined}>
      {title ? <title>{title}</title> : null}
      <path d={d} />
    </svg>
  );
}
Icon.names = Object.keys(ICONS);
