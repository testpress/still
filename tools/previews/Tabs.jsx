const { Tabs, TabPanel, ListRow, SegmentedControl } = window.Still;
const frame = { overflow: 'hidden', margin: '0 calc(-1 * var(--margin-screen))', padding: '0 var(--margin-screen)', width: 320, maxWidth: 'calc(100% - 40px)' };
function Demo() {
  const [t, setT] = React.useState('lessons');
  const [t2, setT2] = React.useState('about');
  const [seg, setSeg] = React.useState('upcoming');
  return (
    <div className="pv-cols" style={{ alignItems: 'start' }}>
      <div style={frame}>
        <p className="pv-cap">Course page — five sections, scrolls sideways (tap or use ← →)</p>
        <Tabs id="course" label="Course sections" value={t} onChange={setT} items={[
          { value: 'overview', label: 'Overview' }, { value: 'lessons', label: 'Lessons', count: 48 },
          { value: 'notes', label: 'Notes' }, { value: 'tests', label: 'Tests', count: 12 }, { value: 'doubts', label: 'Doubts', count: 3 },
        ]} />
        <div style={{ paddingTop: 8 }}>
          <TabPanel tabsId="course" value="overview" current={t}><p className="body-l" style={{ margin: '12px 0' }}>Complete Physics for JEE Main 2027: mechanics, waves, electricity and modern physics.</p></TabPanel>
          <TabPanel tabsId="course" value="lessons" current={t}>
            <ListRow leadingIcon="play-circle" title="1. Units and dimensions" meta="14 min · Watched" onClick={() => {}} />
            <ListRow leadingIcon="play-circle" title="2. Motion in a straight line" meta="18 min" onClick={() => {}} />
            <ListRow leadingIcon="play-circle" title="3. Vectors and scalars" meta="22 min" onClick={() => {}} />
          </TabPanel>
          <TabPanel tabsId="course" value="notes" current={t}><ListRow leadingIcon="file-text" title="Formula sheet — Mechanics" meta="PDF · 1.2 MB" onClick={() => {}} /></TabPanel>
          <TabPanel tabsId="course" value="tests" current={t}><ListRow leadingIcon="exam" title="Chapter test: Kinematics" meta="20 questions · 30 min" onClick={() => {}} /></TabPanel>
          <TabPanel tabsId="course" value="doubts" current={t}><ListRow leadingIcon="chats-circle" title="Why is the normal force zero work?" meta="Answered · 2 December" onClick={() => {}} /></TabPanel>
        </div>
      </div>
      <div style={{ display: 'grid', gap: 32 }}>
        <div style={frame}>
          <p className="pv-cap">Three sections — they fit, so nothing scrolls</p>
          <Tabs label="Teacher" value={t2} onChange={setT2} items={[{ value: 'about', label: 'About' }, { value: 'courses', label: 'Courses', count: 4 }, { value: 'reviews', label: 'Reviews' }]} />
        </div>
        <div>
          <p className="pv-cap">Not tabs — a SegmentedControl filters one list (← → work here too)</p>
          <SegmentedControl label="Tests" value={seg} onChange={setSeg} options={[{ value: 'upcoming', label: 'Upcoming' }, { value: 'attempted', label: 'Attempted' }, { value: 'missed', label: 'Missed' }]} />
        </div>
      </div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
