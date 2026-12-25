import { cx } from './util.js';
import { COVERS } from './covers-data.js';

/** A drawing for each type of content, shown when an item has no picture of its own. Fills its container. */
export function ContentCover({ type = 'course', className }) {
  const key = COVERS[type] ? type : 'course';
  return (
    <svg className={cx('st-cover', `st-cover--${key}`, className)} viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice"
      aria-hidden="true" focusable="false" dangerouslySetInnerHTML={{ __html: COVERS[key].art }} />
  );
}
