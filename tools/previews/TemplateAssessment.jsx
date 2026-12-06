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
const { TopBar, ActionBar, Button, Checkbox, ListRow, QuestionHeader, AnswerOptions, QuestionPalette, TestTimer, IconButton, Dialog, ProgressRing, StatusPill, NavRail, Icon } = window.Still;
const OPTS = [{ value: 'a', content: '10 m' }, { value: 'b', content: '25 m' }, { value: 'c', content: '50 m' }, { value: 'd', content: '100 m' }];
const PAL = ['answered','answered','unanswered','answered','marked','answered','answered-marked','answered','unanswered','answered','answered','answered','marked','answered','unvisited','unvisited','unvisited','unvisited','unvisited','unvisited'];
function TestBar({ onPalette }) {
  return (
    <div className="tpl-testbar">
      <IconButton icon="x" label="Exit test" />
      <span className="title-s tpl-testbar__t">Kinematics test</span>
      <TestTimer seconds={1934} running={false} />
      <IconButton icon="squares-four" label="All questions" onClick={onPalette} />
    </div>
  );
}
function Fact({ k, v }) { return <div className="tpl-fact"><span className="body-s ink3">{k}</span><span className="label-l">{v}</span></div>; }
function Instructions() {
  const [ok, setOk] = React.useState(false);
  return (
    <div className="tpl-phone">
      <div className="tpl-scroll">
        <TopBar title="Instructions" onBack={() => {}} />
        <div className="tpl-pad" style={{ paddingTop: 8 }}>
          <p className="body-s ink2" style={{ margin: 0 }}>Chapter test · Physics</p>
          <h1 className="title-l" style={{ margin: '4px 0 0' }}>Kinematics chapter test</h1>
          <div className="tpl-facts"><Fact k="Questions" v="20" /><Fact k="Time" v="30 min" /><Fact k="Marks" v="80" /><Fact k="Wrong answer" v="−1" /></div>
          <p className="title-s" style={{ margin: '32px 0 8px' }}>Before you start</p>
          <ul className="tpl-rules body">
            <li>+4 for a correct answer, −1 for a wrong one. Unanswered questions score 0.</li>
            <li>You can move between questions and change answers until you submit.</li>
            <li>The test submits itself when the time runs out.</li>
            <li>Don't leave the app — the timer keeps running.</li>
          </ul>
          <div style={{ height: 8 }} />
          <Checkbox label="I've read the instructions" checked={ok} onChange={setOk} />
          <div style={{ height: 24 }} />
        </div>
      </div>
      <ActionBar><Button disabled={!ok}>Start test</Button></ActionBar>
    </div>
  );
}
function Question({ withDialog }) {
  const [v, setV] = React.useState('b');
  const [flag, setFlag] = React.useState(false);
  return (
    <div className="tpl-phone">
      <TestBar />
      <div className="tpl-scroll">
        <div className="tpl-pad" style={{ paddingTop: 4 }}>
          <QuestionHeader number={7} total={20} kind="Single correct" marks={4} negative={1} flagged={flag} onFlag={() => setFlag(!flag)} />
          <p className="body-l" style={{ margin: '12px 0 20px' }}>A particle starts from rest with an acceleration of 2 m/s². How far does it travel in the first 5 seconds?</p>
          <AnswerOptions options={OPTS} value={v} onChange={setV} onClear={() => setV(null)} />
          <div style={{ height: 24 }} />
        </div>
      </div>
      <ActionBar><Button variant="secondary">Previous</Button><Button>Save and next</Button></ActionBar>
      {withDialog ? (
        <Dialog inline title="Submit test?" actions={[<Button key="k" variant="text" size="md">Keep going</Button>, <Button key="s" size="md">Submit</Button>]}>
          <div className="tpl-sum">
            <span><b>14</b> answered</span><span><b>4</b> not answered</span><span><b>2</b> marked for review</span>
          </div>
          <p style={{ margin: '12px 0 0' }}>You have 12 minutes left. You can't change answers after submitting.</p>
        </Dialog>
      ) : null}
    </div>
  );
}
function Result() {
  return (
    <div className="tpl-phone">
      <div className="tpl-scroll">
        <TopBar title="" onBack={() => {}} actions={[{ icon: 'share-network', label: 'Share' }]} />
        <div className="tpl-pad" style={{ paddingTop: 0 }}>
          <p className="body-s ink2" style={{ margin: 0 }}>Kinematics chapter test · Submitted 6 Dec</p>
          <div className="tpl-score">
            <ProgressRing value={70} size={88} stroke={6} label="Score 70%"><span className="title-m">70%</span></ProgressRing>
            <div><p className="title-m" style={{ margin: 0 }}>56 <span className="ink3">/ 80</span></p><p className="body ink2" style={{ margin: '4px 0 0' }}>Rank 142 of 3,210</p></div>
          </div>
          <div className="tpl-facts"><Fact k="Accuracy" v="78%" /><Fact k="Attempted" v="18 / 20" /><Fact k="Time" v="24 min" /><Fact k="Percentile" v="95.6" /></div>
          <p className="title-s" style={{ margin: '32px 0 4px' }}>Questions</p>
          <ListRow leadingIcon="check-circle" title="Correct" trailing="14" />
          <ListRow leadingIcon="x-circle" title="Wrong" trailing="4" />
          <ListRow leadingIcon="minus" title="Not answered" trailing="2" />
          <div style={{ height: 24 }} />
        </div>
      </div>
      <ActionBar><Button>View solutions</Button></ActionBar>
    </div>
  );
}
function Tablet() {
  const [v, setV] = React.useState('b');
  return (
    <div className="tpl-tablet" style={{ flexDirection: 'column' }}>
      <div className="tpl-testbar tpl-testbar--wide"><IconButton icon="x" label="Exit test" /><span className="title-s tpl-testbar__t">Kinematics chapter test</span><TestTimer seconds={1934} running={false} /></div>
      <div style={{ flex: 1, minHeight: 0, display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 360px' }}>
        <div className="tpl-scroll"><div className="tpl-qcol">
          <QuestionHeader number={7} total={20} kind="Single correct" marks={4} negative={1} onFlag={() => {}} />
          <p className="body-l" style={{ margin: '12px 0 20px' }}>A particle starts from rest with an acceleration of 2 m/s². How far does it travel in the first 5 seconds?</p>
          <AnswerOptions options={OPTS} value={v} onChange={setV} onClear={() => setV(null)} />
        </div></div>
        <aside className="tpl-palside"><p className="title-s" style={{ margin: '0 0 16px' }}>All questions</p><QuestionPalette states={PAL} current={7} /></aside>
      </div>
      <div className="tpl-tbar"><Button variant="secondary" size="md">Previous</Button><span style={{ flex: 1 }} /><Button variant="text" size="md">Submit test</Button><Button size="md">Save and next</Button></div>
    </div>
  );
}
function Demo() {
  return (
    <div style={{ display: 'grid', gap: 40 }}>
      <div className="tpl-four">
        <div><p className="pv-cap">1 · Instructions — Start unlocks after the checkbox</p><Instructions /></div>
        <div><p className="pv-cap">2 · Question — timer and palette in the bar</p><Question /></div>
        <div><p className="pv-cap">3 · Submit — a summary before the point of no return</p><Question withDialog /></div>
        <div><p className="pv-cap">4 · Result — score first, then solutions</p><Result /></div>
      </div>
      <div><p className="pv-cap">Tablet — question in the reading column, palette as a side pane</p><Tablet /></div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
