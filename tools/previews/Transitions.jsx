const { BottomNav, ListRow, TopBar, Button, ListRowSkeleton, LessonRow } = window.Still;
const NAV = [{ value: 'home', label: 'Home', icon: 'house' }, { value: 'courses', label: 'Courses', icon: 'book-open' }, { value: 'tests', label: 'Tests', icon: 'exam' }];
function Push() {
  const [stack, setStack] = React.useState(['list']);
  const [dir, setDir] = React.useState('in');
  const top = stack[stack.length - 1];
  return (
    <div className="tr-phone">
      <div key={top + dir} className={'tr-screen ' + (dir === 'in' && stack.length > 1 ? 'tr-push' : dir === 'out' ? 'tr-pop' : '')}>
        {top === 'list' ? (
          <>
            <TopBar variant="large" title="Courses" />
            <div className="tr-pad">
              {['Physics', 'Chemistry', 'Maths'].map((s) => <ListRow key={s} leadingIcon="book-open" title={s} subtitle="Tap to go deeper" chevron onClick={() => { setDir('in'); setStack([...stack, s]); }} />)}
            </div>
          </>
        ) : (
          <>
            <TopBar title={top} onBack={() => { setDir('out'); setStack(stack.slice(0, -1)); }} />
            <div className="tr-pad">
              <LessonRow index={1} type="video" title="Units and measurement" meta="14 min" onClick={() => {}} />
              <LessonRow index={2} type="video" title="Motion in a straight line" meta="22 min" onClick={() => {}} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
function FadeThrough() {
  const [v, setV] = React.useState('home');
  const body = {
    home: ['Good evening, Priya', [['play-circle', 'Continue: Velocity and speed'], ['exam', 'Kinematics test closes in 2 days'], ['video-camera', 'Live at 6:00 PM']]],
    courses: ['Courses', [['book-open', 'Physics complete course'], ['book-open', 'Organic chemistry'], ['book-open', 'Calculus foundations']]],
    tests: ['Tests', [['exam', 'Kinematics chapter test'], ['exam', 'JEE Main full mock 15'], ['exam', 'Laws of motion · weekly 14']]],
  }[v];
  return (
    <div className="tr-phone" style={{ display: 'flex', flexDirection: 'column' }}>
      <div key={v} className="tr-screen tr-fade" style={{ position: 'relative', flex: 1 }}>
        <div className="tr-pad" style={{ paddingTop: 28 }}><p className="title-l" style={{ margin: 0 }}>{body[0]}</p>
          <div style={{ height: 16 }} />{body[1].map(([ic, t]) => <ListRow key={t} leadingIcon={ic} title={t} />)}</div>
      </div>
      <BottomNav items={NAV} value={v} onChange={setV} />
    </div>
  );
}
function Loading() {
  const [state, setState] = React.useState('content');
  const load = () => { setState('wait'); setTimeout(() => setState('skeleton'), 300); setTimeout(() => setState('content'), 1600); };
  return (
    <div className="tr-phone">
      <div className="tr-pad" style={{ paddingTop: 24 }}>
        <Button size="md" variant="tonal" icon="arrow-clockwise" onClick={load}>Reload list</Button>
        <div style={{ height: 16 }} />
        {state === 'skeleton' ? <ListRowSkeleton count={4} /> : state === 'wait' ? <div style={{ height: 224 }} /> : (
          <div className="tr-fadein">{['Kinematics', 'Laws of motion', 'Work and energy', 'Gravitation'].map((t) => <ListRow key={t} leadingIcon="exam" title={t} subtitle="Chapter test · 20 questions" />)}</div>
        )}
      </div>
    </div>
  );
}
function Demo() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 320px)', gap: 32 }}>
      <div><p className="pv-cap"><b>Push / back</b> — going deeper. Tap a row, then back.</p><Push /></div>
      <div><p className="pv-cap"><b>Fade through</b> — switching top-level destinations. Tap the navigation.</p><FadeThrough /></div>
      <div><p className="pv-cap"><b>Loading</b> — nothing for 300ms, then a skeleton, then a short fade.</p><Loading /></div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
