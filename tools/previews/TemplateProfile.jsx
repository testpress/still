const NAV = [
  { value: 'home', label: 'Home', icon: 'house' }, { value: 'courses', label: 'Courses', icon: 'book-open' },
  { value: 'tests', label: 'Tests', icon: 'exam', badge: 1 }, { value: 'doubts', label: 'Doubts', icon: 'chats-circle', badge: true },
  { value: 'you', label: 'You', icon: 'user-circle' },
];
const { TopBar, BottomNav, ProfileHeader, StatRow, ListSection, ListRow, SegmentedControl, DeviceRow, Dialog, Button } = window.Still;
function You({ dialog }) {
  return (
    <div className="tpl-phone">
      <div className="tpl-scroll">
        <TopBar title="You" />
        <div className="tpl-pad" style={{ paddingTop: 8 }}>
          <ProfileHeader name="Meera Krishnan" detail="+91 98765 43210" institute="Apex Academy · JEE 2027" onEdit={() => {}} />
          <div style={{ height: 24 }} />
          <p className="label ink2" style={{ margin: '0 0 8px' }}>This week</p>
          <StatRow items={[{ value: '6h 20m', label: 'learning' }, { value: '14', label: 'lessons' }, { value: '2', label: 'tests' }]} />
          <div style={{ height: 32 }} />
          <ListSection>
            <ListRow leadingIcon="book-open" title="My courses" detail="3" chevron onClick={() => {}} />
            <ListRow leadingIcon="download-simple" title="Downloads" detail="2.5 GB" chevron onClick={() => {}} />
            <ListRow leadingIcon="certificate" title="Certificates" chevron onClick={() => {}} />
            <ListRow leadingIcon="receipt" title="Purchases and receipts" chevron onClick={() => {}} />
          </ListSection>
          <ListSection>
            <ListRow leadingIcon="gear-six" title="Settings" chevron onClick={() => {}} />
            <ListRow leadingIcon="headset" title="Help and support" chevron onClick={() => {}} />
          </ListSection>
          <div style={{ height: 16 }} />
          <Button variant="text" tone="danger">Sign out</Button>
          <p className="body-s" style={{ color: 'var(--ink-tertiary)', margin: '8px 0 24px' }}>Version 4.2.0</p>
        </div>
      </div>
      <BottomNav items={NAV} value="you" />
      {dialog ? (
        <Dialog inline title="Sign out?" onClose={() => {}} actions={<><Button variant="text">Cancel</Button><Button variant="text" tone="danger">Sign out</Button></>}>
          Downloads will be removed from this phone. Your progress, notes and purchases are saved to your account.
        </Dialog>
      ) : null}
    </div>
  );
}
function Settings() {
  const [theme, setTheme] = React.useState('system');
  const [wifi, setWifi] = React.useState(true);
  const [auto, setAuto] = React.useState(true);
  return (
    <div className="tpl-phone">
      <div className="tpl-scroll">
        <TopBar title="Settings" onBack={() => {}} />
        <div className="tpl-pad" style={{ paddingTop: 8 }}>
          <ListSection title="Appearance">
            <div style={{ padding: '8px 0 12px' }}><SegmentedControl fullWidth label="Theme" value={theme} onChange={setTheme} options={[{ value: 'light', label: 'Light' }, { value: 'dark', label: 'Dark' }, { value: 'system', label: 'Auto' }]} /></div>
            <ListRow title="Language" detail="English" chevron onClick={() => {}} />
            <ListRow title="Text size" detail="Default" chevron onClick={() => {}} />
          </ListSection>
          <ListSection title="Videos">
            <ListRow title="Download quality" detail="Standard" chevron onClick={() => {}} />
            <ListRow control="switch" checked={wifi} onCheckedChange={setWifi} title="Download on Wi-Fi only" />
            <ListRow control="switch" checked={auto} onCheckedChange={setAuto} title="Play the next lesson" />
          </ListSection>
          <ListSection title="Tests">
            <ListRow title="Question palette" detail="Exam style" chevron onClick={() => {}} />
          </ListSection>
          <ListSection title="Account">
            <ListRow title="Notifications" chevron onClick={() => {}} />
            <ListRow title="Signed-in devices" detail="2 of 2" chevron onClick={() => {}} />
          </ListSection>
          <div style={{ height: 24 }} />
        </div>
      </div>
    </div>
  );
}
function Devices() {
  return (
    <div className="tpl-phone">
      <div className="tpl-scroll">
        <TopBar title="Signed-in devices" onBack={() => {}} />
        <div className="tpl-pad" style={{ paddingTop: 8 }}>
          <p className="body-l ink2" style={{ margin: '0 0 20px' }}>Apex Academy allows <b style={{ color: 'var(--ink)', fontWeight: 500 }}>2 devices</b> per account. To sign in somewhere new, sign out of one here.</p>
          <DeviceRow name="Redmi Note 13" detail="Coimbatore · active now" current />
          <DeviceRow name="Chrome on Windows" kind="computer" detail="Chennai · last used 3 days ago" onSignOut={() => {}} />
          <p className="body-s ink2" style={{ margin: '20px 0 0' }}>Don't recognise a device? Sign it out and tell support.</p>
        </div>
      </div>
    </div>
  );
}
function Demo() {
  return (
    <div className="tpl-stage" style={{ gridTemplateColumns: 'repeat(4, 360px)' }}>
      <div><p className="pv-cap">You — who, this week, everything personal</p><You /></div>
      <div><p className="pv-cap">Settings — grouped, current value on the right</p><Settings /></div>
      <div><p className="pv-cap">Devices — the institute's limit, said plainly</p><Devices /></div>
      <div><p className="pv-cap">Sign out — say what goes and what stays</p><You dialog /></div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
