const NAV = [
  { value: 'home', label: 'Home', icon: 'house' }, { value: 'courses', label: 'Courses', icon: 'book-open' },
  { value: 'tests', label: 'Tests', icon: 'exam', badge: 1 }, { value: 'doubts', label: 'Doubts', icon: 'chats-circle', badge: true },
  { value: 'you', label: 'You', icon: 'user-circle' },
];
const { Icon, TopBar, BottomNav, NotificationRow, ListSection, ListRow, EmptyState, Button, ActionBar } = window.Still;
function List() {
  return (
    <div className="tpl-phone">
      <div className="tpl-scroll">
        <TopBar title="Notifications" onBack={() => {}} actions={[{ icon: 'gear-six', label: 'Notification settings' }]} />
        <div className="tpl-pad" style={{ paddingTop: 8 }}>
          <div className="tpl-grouphead"><p className="title-s">Today</p><button type="button" className="st-link label">Mark all as read</button></div>
          <NotificationRow kind="live" unread title="Projectile motion is live" body="Dr. Anitha Rao started the class · 1,240 watching" time="Now" action="Join" />
          <NotificationRow kind="doubt" unread title="Your doubt was answered" body="“Why is the range the same for 30° and 60°?” — Dr. Anitha Rao replied" time="1 h ago" />
          <NotificationRow kind="result" title="Kinematics test results are out" body="52 / 80 · see what stood out and the solutions" time="3 h ago" />
          <div className="tpl-grouphead" style={{ marginTop: 20 }}><p className="title-s">Earlier</p></div>
          <NotificationRow kind="lesson" title="New lesson in Complete Physics" body="Equations of motion · 19 min" time="Mon" />
          <NotificationRow kind="payment" title="Payment confirmed" body="Complete Physics · ₹4,499 · receipt in Purchases" time="12 Nov" />
          <NotificationRow kind="notice" title="Holiday on 14 November" body="No live classes. Recorded lessons as usual." time="10 Nov" />
        </div>
      </div>
    </div>
  );
}
function Ask() {
  return (
    <div className="tpl-phone">
      <div className="tpl-scroll" style={{ display: 'grid', alignContent: 'center' }}>
        <div className="tpl-pad" style={{ paddingTop: 0 }}>
          <span className="tpl-bigicon"><Icon name="bell" size={28} /></span>
          <h1 className="headline" style={{ margin: '0 0 12px' }}>Know when class starts</h1>
          <p className="body-l ink2" style={{ margin: '0 0 24px' }}>Turn on notifications for:</p>
          <ul className="tpl-ticks body-l"><li>Live classes, 10 minutes before</li><li>Replies to your doubts</li><li>Test results</li></ul>
          <p className="body ink2" style={{ margin: '24px 0 0' }}>Offers from your institute are off unless you turn them on.</p>
        </div>
      </div>
      <ActionBar><Button variant="text">Not now</Button><Button>Turn on</Button></ActionBar>
    </div>
  );
}
function Settings() {
  const [s, set] = React.useState({ live: true, doubt: true, result: true, lesson: true, offers: false });
  const t = (k) => (v) => set({ ...s, [k]: v });
  return (
    <div className="tpl-phone">
      <div className="tpl-scroll">
        <TopBar title="Notification settings" onBack={() => {}} />
        <div className="tpl-pad" style={{ paddingTop: 8 }}>
          <ListSection title="Tell me about">
            <ListRow control="switch" checked={s.live} onCheckedChange={t('live')} title="Live classes" subtitle="10 minutes before, and when they start" />
            <ListRow control="switch" checked={s.doubt} onCheckedChange={t('doubt')} title="Doubt replies" />
            <ListRow control="switch" checked={s.result} onCheckedChange={t('result')} title="Test results" />
            <ListRow control="switch" checked={s.lesson} onCheckedChange={t('lesson')} title="New lessons" />
            <ListRow control="switch" checked={s.offers} onCheckedChange={t('offers')} title="Offers and new courses" subtitle="At most once a week" />
          </ListSection>
          <ListSection title="Quiet hours" note="Nothing makes a sound in quiet hours. Live class reminders still show silently.">
            <ListRow title="10:00 pm – 7:00 am" chevron onClick={() => {}} />
          </ListSection>
        </div>
      </div>
    </div>
  );
}
function Empty() {
  return (
    <div className="tpl-phone">
      <TopBar title="Notifications" onBack={() => {}} actions={[{ icon: 'gear-six', label: 'Notification settings' }]} />
      <div className="tpl-scroll" style={{ display: 'grid', alignContent: 'center', paddingBottom: 80 }}>
        <div className="tpl-pad" style={{ paddingTop: 0 }}><EmptyState icon="bell-simple" title="You're all caught up" body="Class reminders, doubt replies and results show up here." /></div>
      </div>
    </div>
  );
}
function Demo() {
  return (
    <div className="tpl-stage" style={{ gridTemplateColumns: 'repeat(4, 360px)' }}>
      <div><p className="pv-cap">Notifications — unread first, one action when it's urgent</p><List /></div>
      <div><p className="pv-cap">Asking permission — say what they'll get first</p><Ask /></div>
      <div><p className="pv-cap">Settings — by type, offers off by default</p><Settings /></div>
      <div><p className="pv-cap">Nothing new</p><Empty /></div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
