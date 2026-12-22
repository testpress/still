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
const { ActionBar, TopBar, Media, Avatar, ProgressBar, Button, Tabs, TabPanel, ChapterGroup, LessonRow, ExamCard, NavRail, StatusPill } = window.Still;
function Head({ enrolled }) {
  return (
    <div className="tpl-chead">
      <h1 className="title-l" style={{ margin: 0 }}>JEE Main 2027 — Physics complete course</h1>
      <div className="tpl-teacher"><Avatar name="Anitha Rao" size={32} /><span className="body ink2">Dr. Anitha Rao · 14 years teaching</span></div>
      <p className="body-s ink2" style={{ margin: 0 }}>48 lessons · 12 tests · 18 h · English and हिन्दी</p>
      {enrolled ? <div style={{ marginTop: 8 }}><ProgressBar value={45} label="Your progress" showValue /></div> : null}
    </div>
  );
}
function LockedLessons() {
  return (
    <>
      <ChapterGroup number={1} title="Units and measurement" done={0} total={5} duration="1 h 20 min" defaultOpen>
        <LessonRow index={1} type="video" title="Why we measure" meta="Free preview · 9 min" onClick={() => {}} />
        <LessonRow index={2} type="video" title="SI units" meta="16 min" locked="buy" onClick={() => {}} />
        <LessonRow index={3} type="video" title="Dimensional analysis" meta="21 min" locked="buy" onClick={() => {}} />
        <LessonRow index={4} type="notes" title="Formula sheet" meta="PDF · 4 pages" locked="buy" onClick={() => {}} />
        <LessonRow index={5} type="test" title="Chapter test" meta="15 questions · 20 min" locked="buy" onClick={() => {}} />
      </ChapterGroup>
      <ChapterGroup number={2} title="Motion in a straight line" done={0} total={7} duration="2 h 10 min" />
      <ChapterGroup number={3} title="Motion in a plane" done={0} total={8} duration="2 h 40 min" />
    </>
  );
}
function Lessons() {
  return (
    <>
      <ChapterGroup number={1} title="Units and measurement" done={5} total={5} duration="1 h 20 min" />
      <ChapterGroup number={2} title="Motion in a straight line" done={2} total={7} duration="2 h 10 min" defaultOpen>
        <LessonRow index={1} type="video" title="Position and displacement" meta="14 min" status="done" onClick={() => {}} />
        <LessonRow index={2} type="video" title="Velocity and speed" meta="11 min left" playing onClick={() => {}} />
        <LessonRow index={3} type="notes" title="Formula sheet" meta="PDF · 6 pages" status="done" onClick={() => {}} />
        <LessonRow index={4} type="video" title="Acceleration" meta="22 min" onClick={() => {}} />
        <LessonRow index={5} type="test" title="Chapter test" meta="20 questions · 30 min" onClick={() => {}} />
      </ChapterGroup>
      <ChapterGroup number={3} title="Motion in a plane" done={0} total={8} duration="2 h 40 min" />
    </>
  );
}
const TABS = [{ value: 'overview', label: 'Overview' }, { value: 'lessons', label: 'Lessons', count: 48 }, { value: 'tests', label: 'Tests', count: 12 }, { value: 'notes', label: 'Notes' }, { value: 'doubts', label: 'Doubts', count: 3 }];
function Phone() {
  const [tab, setTab] = React.useState('lessons');
  const swipe = (d) => { const v = TABS.map((t) => t.value); const i = v.indexOf(tab) + (d === 'next' ? 1 : -1); if (v[i]) setTab(v[i]); };
  return (
    <div className="tpl-phone">
      <div className="tpl-scroll">
        <TopBar title="" onBack={() => {}} actions={[{ icon: 'bookmark-simple', label: 'Save' }, { icon: 'share-network', label: 'Share' }]} />
        <div className="tpl-pad" style={{ paddingTop: 4 }}>
          <Media src={C1} />
          <div style={{ height: 20 }} />
          <Head enrolled />
          <div style={{ height: 8 }} />
          <Tabs id="cd" label="Course" value={tab} onChange={setTab} items={TABS} sticky />
          <div style={{ paddingTop: 8 }}>
            <TabPanel tabsId="cd" value="lessons" current={tab} onSwipe={swipe}><Lessons /></TabPanel>
            <TabPanel tabsId="cd" value="tests" current={tab} onSwipe={swipe}><div style={{ paddingTop: 12 }}><ExamCard status="open" kind="Chapter test" title="Kinematics chapter test" questions={20} minutes={30} marks={80} closesIn="2 days" /></div></TabPanel>
            <TabPanel tabsId="cd" value="overview" current={tab} onSwipe={swipe}><p className="body-l" style={{ margin: '16px 0' }}>Everything in Class 11 and 12 Physics for JEE Main, taught concept-first with a test after every chapter.</p></TabPanel>
          </div>
          <div style={{ height: 96 }} />
        </div>
      </div>
      <ActionBar><Button fullWidth icon="play">Continue · Velocity and speed</Button></ActionBar>
    </div>
  );
}
function Tablet() {
  const [tab, setTab] = React.useState('lessons');
  return (
    <div className="tpl-tablet">
      <NavRail items={NAV} value="courses" />
      <div className="tpl-scroll">
        <div className="tpl-tpad" style={{ paddingTop: 24 }}>
          <div style={{ marginLeft: -12 }}><TopBar title="" onBack={() => {}} actions={[{ icon: 'bookmark-simple', label: 'Save' }, { icon: 'share-network', label: 'Share' }]} /></div>
          <div className="tpl-detail">
            <aside className="tpl-detail__side">
              <Media src={C1}><span style={{ position: 'absolute', top: 8, left: 8 }}><StatusPill tone="accent">Bestseller</StatusPill></span></Media>
              <Head />
              <div className="tpl-buy">
                <p style={{ margin: 0 }}><span className="title-l">₹4,999</span> <s className="body ink3">₹7,999</s></p>
                <p className="body-s ink2" style={{ margin: 0 }}>One year access · 7-day refund</p>
                <Button fullWidth>Buy course</Button>
                <Button fullWidth variant="secondary" icon="play">Watch a free lesson</Button>
              </div>
            </aside>
            <div>
              <Tabs id="cd2" label="Course" value={tab} onChange={setTab} items={TABS} />
              <div style={{ paddingTop: 8 }}><TabPanel tabsId="cd2" value="lessons" current={tab}><LockedLessons /></TabPanel></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
function Demo() {
  return (
    <div className="tpl-stage">
      <div><p className="pv-cap">Phone · enrolled — progress, chapters, a pinned Continue</p><Phone /></div>
      <div><p className="pv-cap">Tablet · not yet bought — course and price beside the syllabus</p><Tablet /></div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
