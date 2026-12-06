import { cx } from './util.js';
import { Icon } from './Icon.jsx';
import { Button, IconButton } from './actions.jsx';
import { Avatar } from './content.jsx';

const KIND = {
  live: 'video-camera', doubt: 'chats-circle', result: 'trophy', lesson: 'play-circle', test: 'exam',
  payment: 'receipt', notice: 'bell-simple', download: 'download-simple', ai: 'lightbulb',
};

/**
 * One notification. `kind` picks the icon (live · doubt · result · lesson · test · payment · notice · download).
 * Unread: title in Medium and an accent dot. Optional one `action` ("Join") for time-sensitive ones.
 */
export function NotificationRow({ kind = 'notice', title, body, time, unread, action, onAction, onClick, className }) {
  return (
    <div className={cx('st-row st-notif', unread && 'is-unread', className)}>
      <button type="button" className="st-row__hit" onClick={onClick}>
        <span className={cx('st-row__icon st-notif__icon', kind === 'live' && 'is-live')}><Icon name={KIND[kind] || KIND.notice} size={22} /></span>
        <span className="st-notif__text">
          <span className="st-notif__title body-l">{title}</span>
          {body ? <span className="st-notif__body body">{body}</span> : null}
          <span className="st-notif__time body-s">{time}</span>
        </span>
        {unread ? <span className="st-notif__dot" aria-label="Unread" /> : null}
      </button>
      {action ? <Button variant={kind === 'live' ? 'primary' : 'tonal'} size="md" onClick={onAction} className="st-notif__action">{action}</Button> : null}
    </div>
  );
}

/** A titled group of rows (settings, profile menus). Small label above, optional note below. */
export function ListSection({ title, note, children, className }) {
  return (
    <section className={cx('st-lsection', className)}>
      {title ? <h2 className="label st-lsection__title">{title}</h2> : null}
      <div className="st-lsection__rows">{children}</div>
      {note ? <p className="body-s st-lsection__note">{note}</p> : null}
    </section>
  );
}

/** The top of the You tab: photo or initials, name, how they signed in, the institute. */
export function ProfileHeader({ name, detail, institute, photo, onEdit, className }) {
  return (
    <div className={cx('st-profile', className)}>
      <Avatar name={name} src={photo} size={64} />
      <div className="st-profile__text">
        <p className="title-m st-profile__name">{name}</p>
        {detail ? <p className="body st-profile__detail">{detail}</p> : null}
        {institute ? <p className="body-s st-profile__inst">{institute}</p> : null}
      </div>
      {onEdit ? <IconButton icon="pencil-simple" label="Edit profile" variant="tonal" onClick={onEdit} /> : null}
    </div>
  );
}

/** Three or four plain numbers in a row — this week's learning. Numbers, not badges or streak flames. */
export function StatRow({ items = [], className }) {
  return (
    <dl className={cx('st-stats', className)}>
      {items.map((it) => (
        <div key={it.label} className="st-stats__item">
          <dd className="title-l st-stats__value">{it.value}</dd>
          <dt className="body-s st-stats__label">{it.label}</dt>
        </div>
      ))}
    </dl>
  );
}

/** A signed-in device. `current` marks this phone; others get Sign out. */
export function DeviceRow({ name, detail, current, onSignOut, kind = 'phone', className }) {
  return (
    <div className={cx('st-row st-device', className)}>
      <span className="st-row__icon"><Icon name={kind === 'computer' ? 'monitor' : 'device-mobile'} size={22} /></span>
      <span className="st-row__text">
        <span className="st-row__title item">{name}{current ? <span className="st-device__this label-s">This phone</span> : null}</span>
        {detail ? <span className="st-row__subtitle body">{detail}</span> : null}
      </span>
      {!current && onSignOut ? <Button variant="text" size="md" tone="danger" onClick={onSignOut}>Sign out</Button> : null}
    </div>
  );
}
