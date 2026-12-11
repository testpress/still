const cover = (a, b, shape) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="160" height="90" fill="url(#g)"/>${shape || ''}</svg>`);
const C1 = cover('#4f74b3', '#243a63', '<circle cx="118" cy="30" r="18" fill="#fff" opacity=".18"/><path d="M20 70 L60 40 L90 62 L120 48 L140 70Z" fill="#fff" opacity=".14"/>');
const C2 = cover('#5f8c7f', '#294a42', '<rect x="96" y="18" width="40" height="54" rx="4" fill="#fff" opacity=".16"/>');
const C3 = cover('#a07548', '#4d3220', '<circle cx="40" cy="45" r="22" fill="none" stroke="#fff" stroke-width="3" opacity=".25"/>');
const NAV = [
  { value: 'home', label: 'Home', icon: 'house' }, { value: 'courses', label: 'Courses', icon: 'book-open' },
  { value: 'tests', label: 'Tests', icon: 'exam', badge: 1 }, { value: 'doubts', label: 'Doubts', icon: 'chats-circle', badge: true },
  { value: 'you', label: 'You', icon: 'user-circle' },
];
const { TopBar, BottomNav, BottomSheet, LessonRow, StorageMeter, ConnectionBanner, RadioGroup, Switch, Button, ActionBar, ListRow, SectionHeader } = window.Still;
function Group({ title, meta, children }) {
  return (
    <section style={{ marginTop: 24 }}>
      <p className="title-s" style={{ margin: 0 }}>{title}</p>
      <p className="body-s ink2" style={{ margin: '2px 0 8px' }}>{meta}</p>
      {children}
    </section>
  );
}
function Downloads() {
  return (
    <div className="tpl-phone">
      <div className="tpl-scroll">
        <TopBar title="Downloads" actions={[{ icon: 'gear-six', label: 'Download settings' }]} />
        <div className="tpl-pad" style={{ paddingTop: 8 }}>
          <StorageMeter used={2560} free={18400} other={41000} />
          <Group title="Complete Physics" meta="5 lessons · 1.4 GB">
            <LessonRow type="video" title="Equations of motion" meta="320 MB" download={{ state: 'downloading', progress: 42 }} thumbnail={{ src: C1, duration: '19:02', width: 96 }} />
            <LessonRow type="video" title="Projectile motion" meta="410 MB · Waiting for Wi-Fi" download={{ state: 'paused' }} thumbnail={{ src: C2, duration: '24:40', width: 96 }} />
            <LessonRow type="video" title="Relative velocity" meta="Couldn't finish · Tap to retry" download={{ state: 'failed' }} thumbnail={{ src: C3, duration: '16:10', width: 96 }} />
            <LessonRow type="video" title="Velocity and speed" meta="280 MB" status="done" download={{ state: 'done' }} thumbnail={{ src: C1, duration: '18:42', width: 96 }} />
          </Group>
          <Group title="Organic Chemistry" meta="2 lessons · 610 MB">
            <LessonRow type="notes" title="Reaction mechanisms — notes" meta="PDF · 4 MB" download={{ state: 'done' }} />
            <LessonRow type="video" title="SN1 and SN2" meta="606 MB" download={{ state: 'done' }} thumbnail={{ src: C3, duration: '31:05', width: 96 }} />
          </Group>
          <div style={{ height: 24 }} />
        </div>
      </div>
      <BottomNav items={NAV} value="you" />
    </div>
  );
}
function Quality() {
  const [q, setQ] = React.useState('480');
  const [wifi, setWifi] = React.useState(true);
  return (
    <div className="tpl-phone">
      <div className="tpl-scroll">
        <TopBar title="Complete Physics" onBack={() => {}} />
        <div className="tpl-pad" style={{ paddingTop: 8 }}>
          <LessonRow type="video" index={4} title="Acceleration" meta="22 min" download={{ state: 'idle' }} />
          <LessonRow type="video" index={5} title="Equations of motion" meta="19 min" download={{ state: 'idle' }} />
        </div>
      </div>
      <BottomSheet inline title="Download quality" onClose={() => {}} footer={<Button fullWidth>Download · 180 MB</Button>}>
        <RadioGroup value={q} onChange={setQ} options={[
          { value: '240', label: 'Data saver', description: '240p · about 90 MB' },
          { value: '480', label: 'Standard', description: '480p · about 180 MB · clear board writing' },
          { value: '720', label: 'HD', description: '720p · about 320 MB' },
        ]} />
        <div style={{ height: 12 }} />
        <Switch label="Download on Wi-Fi only" checked={wifi} onChange={setWifi} />
        <p className="body-s ink2" style={{ margin: '12px 0 0' }}>You can change this later in Download settings.</p>
      </BottomSheet>
    </div>
  );
}
function Offline() {
  return (
    <div className="tpl-phone">
      <TopBar title="Complete Physics" onBack={() => {}} />
      <ConnectionBanner status="offline" />
      <div className="tpl-scroll">
        <div className="tpl-pad" style={{ paddingTop: 16 }}>
          <p className="title-s" style={{ margin: '0 0 8px' }}>Motion in a straight line</p>
          <LessonRow type="video" index={1} title="Distance and displacement" meta="14 min" status="done" download={{ state: 'done' }} offline />
          <LessonRow type="video" index={2} title="Velocity and speed" meta="18 min" download={{ state: 'done' }} offline />
          <LessonRow type="notes" index={3} title="Formula sheet" meta="PDF" download={{ state: 'done' }} offline />
          <LessonRow type="video" index={4} title="Acceleration" meta="22 min" download={{ state: 'idle' }} offline />
          <LessonRow type="video" index={5} title="Equations of motion" meta="19 min" download={{ state: 'idle' }} offline />
          <LessonRow type="test" index={6} title="Chapter test" meta="20 questions" offline />
        </div>
      </div>
    </div>
  );
}
function Manage() {
  const [a, setA] = React.useState(true); const [b, setB] = React.useState(true); const [c, setC] = React.useState(false);
  const total = (a ? 1.2 : 0) + (b ? 0.6 : 0) + (c ? 0.3 : 0);
  return (
    <div className="tpl-phone">
      <div className="tpl-scroll">
        <TopBar title="Free up space" onBack={() => {}} />
        <div className="tpl-pad" style={{ paddingTop: 8 }}>
          <StorageMeter used={2560} free={600} other={60000} />
          <div style={{ height: 24 }} />
          <ListRow control="checkbox" checked={a} onCheckedChange={setA} title="Lessons you've finished" subtitle="9 lessons · 1.2 GB" />
          <ListRow control="checkbox" checked={b} onCheckedChange={setB} title="Not opened in 30 days" subtitle="3 lessons · 610 MB" />
          <ListRow control="checkbox" checked={c} onCheckedChange={setC} title="Notes and PDFs" subtitle="14 files · 300 MB" />
          <p className="body-s ink2" style={{ margin: '16px 0 0' }}>Your progress and notes stay. You can download these again any time.</p>
        </div>
      </div>
      <ActionBar><Button tone="danger" variant="secondary" fullWidth disabled={!total}>Remove {total.toFixed(1)} GB</Button></ActionBar>
    </div>
  );
}
function Demo() {
  return (
    <div className="tpl-stage" style={{ gridTemplateColumns: 'repeat(4, 360px)' }}>
      <div><p className="pv-cap">Downloads — storage, progress, every state in words</p><Downloads /></div>
      <div><p className="pv-cap">First download — quality, size, Wi-Fi only</p><Quality /></div>
      <div><p className="pv-cap">Offline — downloaded lessons stay available</p><Offline /></div>
      <div><p className="pv-cap">Phone almost full — free up space safely</p><Manage /></div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
