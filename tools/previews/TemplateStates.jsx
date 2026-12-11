const cover = (a, b, shape) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="160" height="90" fill="url(#g)"/>${shape || ''}</svg>`);
const C1 = cover('#4f74b3', '#243a63', '<circle cx="118" cy="30" r="18" fill="#fff" opacity=".18"/><path d="M20 70 L60 40 L90 62 L120 48 L140 70Z" fill="#fff" opacity=".14"/>');
const C2 = cover('#5f8c7f', '#294a42', '<rect x="96" y="18" width="40" height="54" rx="4" fill="#fff" opacity=".16"/>');
const C3 = cover('#a07548', '#4d3220', '<circle cx="40" cy="45" r="22" fill="none" stroke="#fff" stroke-width="3" opacity=".25"/>');
const NAV = [
  { value: 'home', label: 'Home', icon: 'house' }, { value: 'courses', label: 'Courses', icon: 'book-open' },
  { value: 'tests', label: 'Tests', icon: 'exam', badge: 1 }, { value: 'doubts', label: 'Doubts', icon: 'chats-circle', badge: true },
  { value: 'you', label: 'You', icon: 'user-circle' },
];
const { TopBar, BottomNav, ConnectionBanner, SystemState, ContinueCard, LessonRow, SectionHeader, ListRow } = window.Still;
function Banner({ status }) {
  return (
    <div className="tpl-phone">
      <TopBar title="Home" actions={[{ icon: 'bell', label: 'Notifications' }]} />
      <ConnectionBanner status={status} />
      <div className="tpl-scroll"><div className="tpl-pad" style={{ paddingTop: 20 }}>
        <p className="title-s" style={{ margin: '0 0 8px' }}>Downloaded</p>
        <LessonRow type="video" title="Velocity and speed" meta="Complete Physics · 18 min" download={{ state: 'done' }} thumbnail={{ src: C1, duration: '18:42', width: 96 }} offline={status === 'offline'} />
        <LessonRow type="video" title="SN1 and SN2" meta="Organic Chemistry · 31 min" download={{ state: 'done' }} thumbnail={{ src: C3, duration: '31:05', width: 96 }} offline={status === 'offline'} />
        <p className="title-s" style={{ margin: '24px 0 8px' }}>Continue</p>
        <LessonRow type="video" title="Equations of motion" meta="Complete Physics · 19 min" thumbnail={{ src: C2, duration: '19:02', width: 96 }} offline={status === 'offline'} />
        <LessonRow type="test" title="Kinematics test" meta="20 questions" offline={status === 'offline'} />
      </div></div>
      <BottomNav items={NAV} value="home" />
    </div>
  );
}
function Full({ kind, code, back = true }) {
  return (
    <div className="tpl-phone">
      {back ? <TopBar title="" onBack={() => {}} /> : <div style={{ height: 56 }} />}
      <div className="tpl-scroll" style={{ display: 'grid', alignContent: 'center', paddingBottom: 80 }}>
        <div className="tpl-pad" style={{ paddingTop: 0 }}><SystemState kind={kind} code={code} /></div>
      </div>
    </div>
  );
}
function Demo() {
  return (
    <div className="tpl-stage" style={{ gridTemplateColumns: 'repeat(4, 360px)' }}>
      <div><p className="pv-cap">Offline — a banner, not a blocking screen; downloads still play</p><Banner status="offline" /></div>
      <div><p className="pv-cap">Needs the internet — one way out to downloads</p><Full kind="offline" /></div>
      <div><p className="pv-cap">Server error — take responsibility, keep progress, show a code</p><Full kind="error" code="5XX-2417" /></div>
      <div><p className="pv-cap">Update required — the only blocking screen</p><Full kind="update" back={false} /></div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
