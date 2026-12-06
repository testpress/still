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
const { BottomNav, NavRail, SearchField, TopBar, Tabs, ChipRow, Chip, CourseCard, StatusPill, Checkbox, RadioGroup, Button, IconButton } = window.Still;
const COURSES = [
  { image: C1, title: 'NEET 2027 Biology — complete course', meta: 'Dr. Priya Menon · 64 lessons', price: '₹4,999', wasPrice: '₹7,999', badge: <StatusPill tone="accent">New</StatusPill> },
  { image: C3, title: 'Chemistry problem practice — 1,200 questions', meta: 'Karthik S · Test series', price: '₹1,499' },
  { image: C4, title: 'Weekend doubt clearing', meta: 'Every Saturday', price: 'Free', badge: <StatusPill tone="danger" icon="video-camera">Live</StatusPill> },
  { image: C2, title: 'JEE Main 2027 — Physics crash course', meta: 'Dr. Anitha Rao · 36 lessons', price: '₹2,999' },
  { image: C1, title: 'Maths: calculus foundations', meta: 'Meera N · 30 lessons', price: '₹1,999' },
  { image: C3, title: 'Inorganic chemistry made simple', meta: 'Karthik S · 28 lessons', price: '₹1,799', wasPrice: '₹2,499' },
];
function Filters({ subj, setSubj }) {
  return (
    <ChipRow label="Filter courses">
      <Chip icon="funnel-simple">Filters</Chip>
      {['All', 'Physics', 'Chemistry', 'Maths', 'Biology', 'Free'].map((s) => <Chip key={s} selected={subj === s} onClick={() => setSubj(s)}>{s}</Chip>)}
    </ChipRow>
  );
}
function Count({ sort = true }) {
  return (
    <div className="tpl-count">
      <span className="body-s ink2">48 courses</span>
      {sort ? <button type="button" className="st-link label tpl-sort">Popular<svg width="14" height="14" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"/></svg></button> : null}
    </div>
  );
}
function Phone() {
  const [tab, setTab] = React.useState('explore');
  const [subj, setSubj] = React.useState('All');
  return (
    <div className="tpl-phone">
      <div className="tpl-scroll">
        <TopBar variant="large" title="Courses" actions={[{ icon: 'magnifying-glass', label: 'Search' }]} />
        <div className="tpl-pad" style={{ paddingTop: 0 }}>
          <Tabs id="ct" label="Courses" value={tab} onChange={setTab} items={[{ value: 'mine', label: 'My courses', count: 3 }, { value: 'explore', label: 'Explore' }]} />
          <div style={{ height: 16 }} />
          <Filters subj={subj} setSubj={setSubj} />
          <Count />
          <div className="tpl-grid2">{COURSES.map((c, i) => <CourseCard key={i} {...c} onClick={() => {}} />)}</div>
          <div style={{ height: 64 }} />
        </div>
      </div>
      <BottomNav items={NAV} value="courses" />
    </div>
  );
}
function Tablet() {
  const [tab, setTab] = React.useState('explore');
  const [sort, setSort] = React.useState('popular');
  const [subj, setSubj] = React.useState({ Physics: true, Chemistry: true });
  return (
    <div className="tpl-tablet">
      <NavRail items={NAV} value="courses" />
      <div className="tpl-scroll">
        <div className="tpl-tpad">
          <div className="tpl-greet"><p className="headline" style={{ margin: 0 }}>Courses</p><div style={{ width: 360 }}><SearchField placeholder="Search courses" /></div></div>
          <div style={{ height: 16 }} />
          <Tabs id="ct2" label="Courses" value={tab} onChange={setTab} items={[{ value: 'mine', label: 'My courses', count: 3 }, { value: 'explore', label: 'Explore' }]} />
          <div className="tpl-listing">
            <aside className="tpl-filters">
              <p className="title-s" style={{ margin: '0 0 8px' }}>Filters</p>
              <p className="caption ink2" style={{ margin: '8px 0 0' }}>Subject</p>
              {['Physics', 'Chemistry', 'Maths', 'Biology'].map((s) => <Checkbox key={s} label={s} checked={!!subj[s]} onChange={(v) => setSubj({ ...subj, [s]: v })} />)}
              <div style={{ height: 16 }} />
              <RadioGroup label="Sort by" value={sort} onChange={setSort} options={[{ value: 'popular', label: 'Popular' }, { value: 'new', label: 'Newest' }, { value: 'price', label: 'Price, low to high' }]} />
              <div style={{ height: 16 }} />
              <Button variant="text" size="md">Clear filters</Button>
            </aside>
            <div>
              <Count sort={false} />
              <div className="tpl-grid3">{COURSES.map((c, i) => <CourseCard key={i} {...c} onClick={() => {}} />)}</div>
              <div style={{ height: 40 }} />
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
      <div><p className="pv-cap">Phone — Explore tab: filter chips, sort, two-column grid</p><Phone /></div>
      <div><p className="pv-cap">Tablet — filters move to a side pane, grid goes to three columns</p><Tablet /></div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
