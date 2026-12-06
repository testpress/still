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
const { BottomNav, NavRail, SearchField, ContinueCard, QuickAction, SectionHeader, CardRow, CourseCard, ExamCard, LessonRow, IconButton, Avatar } = window.Still;
function Greeting() {
  return (
    <header className="tpl-greet">
      <div><p className="title-l" style={{ margin: 0 }}>Good evening, Priya</p><p className="body ink2" style={{ margin: '2px 0 0' }}>JEE 2027 · Morning batch</p></div>
      <Avatar name="Priya Raman" />
    </header>
  );
}
function Quick() {
  return (
    <div className="tpl-quick">
      <QuickAction icon="video-camera" label="Live classes" badge="2" />
      <QuickAction icon="exam" label="Tests" />
      <QuickAction icon="chats-circle" label="Doubts" />
      <QuickAction icon="download-simple" label="Downloads" />
    </div>
  );
}
function UpNext({ featured, live = true }) {
  return (
    <section>
      <SectionHeader title="Up next" action="Timetable" />
      <div style={{ display: 'grid', gap: 12 }}>
        <ExamCard status="open" featured={featured} kind="Chapter test" subject="Physics" title="Kinematics chapter test" questions={20} minutes={30} marks={80} closesIn="2 days" />
        {live ? <LessonRow type="live" title="Graphs of motion" live={{ state: 'upcoming', time: 'Today, 6:00 PM', onRemind: () => {} }} meta="Dr. Anitha Rao" onClick={() => {}} /> : null}
      </div>
    </section>
  );
}
function Courses() {
  return (
    <section>
      <SectionHeader title="My courses" action="See all" />
      <CardRow label="My courses">
        <CourseCard image={C1} title="JEE Main 2027 — Physics complete course" meta="Dr. Anitha Rao · 48 lessons" progress={45} onClick={() => {}} />
        <CourseCard image={C3} title="Organic chemistry crash course" meta="Karthik S · 22 lessons" progress={0} onClick={() => {}} />
        <CourseCard image={C4} title="Maths: calculus foundations" meta="Meera N · 30 lessons" progress={100} onClick={() => {}} />
      </CardRow>
    </section>
  );
}
function Phone() {
  return (
    <div className="tpl-phone">
      <div className="tpl-scroll">
        <div className="tpl-pad">
          <Greeting />
          <div style={{ marginTop: 20 }}><SearchField placeholder="Search courses and tests" /></div>
          <div className="tpl-gap-lg" />
          <ContinueCard image={C2} title="Velocity and speed" meta="Physics · Lesson 2 of 7 · 11 min left" progress={40} onClick={() => {}} />
          <div className="tpl-gap-md" />
          <Quick />
          <div className="tpl-gap-lg" />
          <UpNext featured />
          <div className="tpl-gap-lg" />
          <Courses />
          <div style={{ height: 64 }} />
        </div>
      </div>
      <BottomNav items={NAV} value="home" />
    </div>
  );
}
function Tablet() {
  return (
    <div className="tpl-tablet">
      <NavRail items={NAV} value="home" />
      <div className="tpl-scroll">
        <div className="tpl-tpad">
          <Greeting />
          <div style={{ marginTop: 20, maxWidth: 480 }}><SearchField placeholder="Search courses and tests" /></div>
          <div className="tpl-gap-lg" />
          <div className="tpl-two">
            <div style={{ display: 'grid', gap: 40, alignContent: 'start' }}>
              <ContinueCard image={C2} title="Velocity and speed" meta="Physics · Lesson 2 of 7 · 11 min left" progress={40} onClick={() => {}} />
              <UpNext featured live={false} />
            </div>
            <div style={{ display: 'grid', gap: 40, alignContent: 'start' }}>
              <section><SectionHeader title="Shortcuts" /><Quick /></section>
              <section><SectionHeader title="Live today" />
                <LessonRow type="live" title="Doubt clearing: kinematics" live={{ state: 'live' }} meta="Karthik S" onClick={() => {}} />
                <LessonRow type="live" title="Graphs of motion" live={{ state: 'upcoming', time: '6:00 PM', onRemind: () => {} }} meta="Dr. Anitha Rao" onClick={() => {}} />
              </section>
            </div>
          </div>
          <div className="tpl-gap-lg" />
          <section>
            <SectionHeader title="My courses" action="See all" />
            <div className="tpl-grid3">
              <CourseCard image={C1} title="JEE Main 2027 — Physics complete course" meta="Dr. Anitha Rao · 48 lessons" progress={45} onClick={() => {}} />
              <CourseCard image={C3} title="Organic chemistry crash course" meta="Karthik S · 22 lessons" progress={0} onClick={() => {}} />
              <CourseCard image={C4} title="Maths: calculus foundations" meta="Meera N · 30 lessons" progress={100} onClick={() => {}} />
            </div>
          </section>
          <div style={{ height: 40 }} />
        </div>
      </div>
    </div>
  );
}
function Demo() {
  return (
    <div className="tpl-stage">
      <div><p className="pv-cap">Phone · compact (under 600px)</p><Phone /></div>
      <div><p className="pv-cap">Tablet · expanded (840px and wider) — rail, two columns, course grid</p><Tablet /></div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
