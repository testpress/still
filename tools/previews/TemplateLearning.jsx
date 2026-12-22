const cover = (a, b, shape) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="160" height="90" fill="url(#g)"/>${shape || ''}</svg>`);
const C1 = cover('#4f74b3', '#243a63', '<circle cx="118" cy="30" r="18" fill="#fff" opacity=".18"/><path d="M20 70 L60 40 L90 62 L120 48 L140 70Z" fill="#fff" opacity=".14"/>');
const C2 = cover('#5f8c7f', '#294a42', '<rect x="96" y="18" width="40" height="54" rx="4" fill="#fff" opacity=".16"/>');
const C3 = cover('#a07548', '#4d3220', '<circle cx="40" cy="45" r="22" fill="none" stroke="#fff" stroke-width="3" opacity=".25"/>');
const C4 = cover('#7d6aa8', '#352a57', '<path d="M100 66 q20 -44 40 0" fill="none" stroke="#fff" stroke-width="3" opacity=".25"/>');
const NAV = [
  { value: 'home', label: 'Home', icon: 'house' }, { value: 'courses', label: 'Courses', icon: 'book-open' },
  { value: 'tests', label: 'Tests', icon: 'exam', badge: 1 }, { value: 'doubts', label: 'Doubts', icon: 'chats-circle', badge: true },
  { value: 'you', label: 'You', icon: 'user-circle' },
];
const { VideoPlayer, Tabs, TabPanel, LessonRow, ListRow, Chip, ChipRow, ChapterGroup, NavRail, Avatar, Button } = window.Still;
const poster = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 90"><rect width="160" height="90" fill="#1d3b33"/><rect x="10" y="10" width="140" height="70" rx="3" fill="#24493f"/><path d="M24 64 L60 30 L88 52 L120 24" stroke="#e8efe9" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".85"/><circle cx="120" cy="24" r="2.4" fill="#f2c41a"/><text x="24" y="24" font-family="Georgia" font-size="7" fill="#e8efe9" opacity=".8">v = u + at</text></svg>');
const chapters = [{ start: 0, title: 'Introduction' }, { start: 180, title: 'Displacement' }, { start: 480, title: 'Velocity and speed' }, { start: 840, title: 'Graphs of motion' }];
function Info() {
  const [saved, setSaved] = React.useState(false);
  return (
    <div className="tpl-linfo">
      <p className="body-s ink2" style={{ margin: 0 }}>Motion in a straight line · Lesson 2 of 7</p>
      <h1 className="title-m" style={{ margin: '4px 0 0' }}>Velocity and speed</h1>
      <div className="tpl-teacher" style={{ marginTop: 12 }}><Avatar name="Anitha Rao" size={32} /><span className="body ink2">Dr. Anitha Rao</span></div>
      <div style={{ height: 12 }} />
      <ChipRow label="Lesson actions">
        <Chip icon={saved ? 'bookmark-simple-fill' : 'bookmark-simple'} selected={saved} onClick={() => setSaved(!saved)}>Save</Chip>
        <Chip icon="download-simple">Download</Chip>
        <Chip icon="file-text">Notes PDF</Chip>
        <Chip icon="chat-circle-text">Ask a doubt</Chip>
      </ChipRow>
    </div>
  );
}
function UpNext() {
  return (
    <>
      <LessonRow index={3} type="notes" title="Formula sheet" meta="PDF · 6 pages" status="done" onClick={() => {}} />
      <LessonRow index={4} type="video" title="Acceleration" meta="22 min" onClick={() => {}} />
      <LessonRow index={5} type="video" title="Equations of motion" meta="19 min" onClick={() => {}} />
      <LessonRow index={6} type="test" title="Chapter test" meta="20 questions · 30 min" onClick={() => {}} />
    </>
  );
}
function Doubts() {
  return (
    <>
      <ListRow leading={<Avatar name="Rahul K" />} title="Why is average velocity zero here?" subtitle="At 06:12 · Answered by Dr. Anitha Rao" meta="2 days ago" onClick={() => {}} />
      <ListRow leading={<Avatar name="Sneha P" />} title="Can speed be negative?" subtitle="At 09:40 · 3 replies" meta="5 days ago" onClick={() => {}} />
    </>
  );
}
function Phone() {
  const [tab, setTab] = React.useState('next');
  const swipe = (d) => { const v = ['next', 'notes', 'doubts']; const i = v.indexOf(tab) + (d === 'next' ? 1 : -1); if (v[i]) setTab(v[i]); };
  return (
    <div className="tpl-phone">
      <div className="tpl-statusbar" />
      <div className="tpl-fullbleed"><VideoPlayer poster={poster} title="Velocity and speed" duration={1122} defaultTime={760} chapters={chapters} onBack={() => {}} onDoubt={() => {}} /></div>
      <div className="tpl-scroll">
        <div className="tpl-pad" style={{ paddingTop: 16 }}>
          <Info />
          <div style={{ height: 4 }} />
          <Tabs id="lt" label="Lesson" value={tab} onChange={setTab} items={[{ value: 'next', label: 'Up next' }, { value: 'notes', label: 'Notes' }, { value: 'doubts', label: 'Doubts', count: 2 }]} />
          <div style={{ paddingTop: 8 }}>
            <TabPanel tabsId="lt" value="next" current={tab} onSwipe={swipe}><UpNext /></TabPanel>
            <TabPanel tabsId="lt" value="doubts" current={tab} onSwipe={swipe}><Doubts /></TabPanel>
            <TabPanel tabsId="lt" value="notes" current={tab} onSwipe={swipe}><div className="st-content"><p className="body-l">Velocity is displacement per unit time; speed is distance per unit time. Speed is never negative.</p></div></TabPanel>
          </div>
          <div style={{ height: 24 }} />
        </div>
      </div>
    </div>
  );
}
function Tablet() {
  return (
    <div className="tpl-tablet">
      <NavRail items={NAV} value="courses" />
      <div className="tpl-scroll" style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 360px' }}>
        <div className="tpl-tpad" style={{ paddingTop: 24 }}>
          <VideoPlayer poster={poster} title="Velocity and speed" duration={1122} defaultTime={500} chapters={chapters} onBack={() => {}} onDoubt={() => {}} />
          <div style={{ height: 20 }} />
          <Info />
          <div style={{ height: 32 }} />
          <p className="title-s" style={{ margin: '0 0 8px' }}>Doubts on this lesson</p>
          <Doubts />
        </div>
        <aside className="tpl-lside">
          <p className="caption ink2" style={{ margin: '0 0 4px' }}>Physics complete course</p>
          <ChapterGroup number={2} title="Motion in a straight line" done={2} total={7} duration="2 h 10 min" defaultOpen>
            <LessonRow index={1} type="video" title="Position and displacement" meta="14 min" status="done" onClick={() => {}} />
            <LessonRow index={2} type="video" title="Velocity and speed" meta="11 min left" playing onClick={() => {}} />
            <UpNext />
          </ChapterGroup>
          <ChapterGroup number={3} title="Motion in a plane" done={0} total={8} duration="2 h 40 min" />
        </aside>
      </div>
    </div>
  );
}
function Landscape() {
  return (
    <div className="tpl-land"><VideoPlayer poster={poster} title="Velocity and speed" duration={1122} defaultTime={760} chapters={chapters} onBack={() => {}} onDoubt={() => {}}
      captionsText="So the slope of this line gives us the velocity." /></div>
  );
}
function Demo() {
  return (
    <div className="tpl-stage" style={{ rowGap: 40 }}>
      <div><p className="pv-cap">Phone · portrait — video pinned edge to edge, lesson below</p><Phone /></div>
      <div><p className="pv-cap">Tablet · expanded — video and notes beside the chapter list</p><Tablet /></div>
      <div style={{ gridColumn: '1 / -1' }}><p className="pv-cap">Phone · landscape — the video fills the screen</p><Landscape /></div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
