const { TopBar, ActionBar, Button, SegmentedControl, ChipRow, Chip, ListSection, SavedQuestionRow, StatusPill, AnswerOptions, SolutionBlock, ResultPanel, IconButton } = window.Still;
const Q1 = 'The phase difference between current and voltage in an AC circuit is π/4. If the frequency is 50 Hz, the time difference is';
const OPTS = [{ value: 'a', content: '1/400 s' }, { value: 'b', content: '1/200 s' }, { value: 'c', content: '1/100 s' }, { value: 'd', content: '1/50 s' }];
function Subjects({ saved }) {
  const list = saved ? [['all', 'All', 15], ['p', 'Physics', 6], ['c', 'Chemistry', 5], ['b', 'Biology', 4]] : [['all', 'All', 42], ['p', 'Physics', 18], ['c', 'Chemistry', 14], ['b', 'Biology', 10]];
  return <ChipRow label="Subject">{list.map(([k, l, n], i) => <Chip key={k} selected={i === (saved ? 0 : 1)}>{l}<span className="st-chip__count">{n}</span></Chip>)}</ChipRow>;
}
function Head({ saved }) {
  return (
    <>
      <SegmentedControl fullWidth label="Show" value={saved ? 'saved' : 'mistakes'} options={[{ value: 'mistakes', label: 'Mistakes 42' }, { value: 'saved', label: 'Saved 15' }]} />
      <div style={{ height: 16 }} />
      <Subjects saved={saved} />
      <div style={{ height: 24 }} />
    </>
  );
}
function List() {
  return (
    <div className="tpl-phone">
      <div className="tpl-scroll">
        <TopBar title="Mistakes and saved" onBack={() => {}} />
        <div className="tpl-pad" style={{ paddingTop: 8 }}>
          <Head />
          <ListSection title="Alternating current · 3">
            <SavedQuestionRow reason="wrong" from="Mock test 3" when="2 days ago" stem={Q1} />
            <SavedQuestionRow reason="skipped" from="Mock test 3" when="2 days ago" stem="The power factor of a purely inductive circuit is" />
            <SavedQuestionRow reason="wrong" from="AC quiz" understood divider={false} stem="In a series LCR circuit at resonance, the impedance is equal to" />
          </ListSection>
          <div style={{ height: 24 }} />
          <ListSection title="Kinematics · 2">
            <SavedQuestionRow reason="wrong" from="Kinematics chapter test" when="Last week" stem="A ball is thrown up at 20 m/s. How long does it take to return to the thrower's hand?" />
            <SavedQuestionRow reason="wrong" from="Mock test 2" when="12 Dec" divider={false} stem="A car accelerates from rest at 2 m/s². How far does it travel in 5 s?" />
          </ListSection>
          <div style={{ height: 24 }} />
        </div>
      </div>
      <ActionBar><Button fullWidth>Retry 17 Physics mistakes</Button></ActionBar>
    </div>
  );
}
function Review() {
  return (
    <div className="tpl-phone">
      <div className="tpl-scroll">
        <TopBar title="Mistake 1 of 17" onBack={() => {}} actions={[{ icon: 'bookmark-simple', label: 'Save' }]} />
        <div className="tpl-pad" style={{ paddingTop: 8 }}>
          <div className="tpl-why"><StatusPill tone="danger" icon="x-circle">Wrong</StatusPill><span className="body-s ink3">Mock test 3 · 2 days ago</span></div>
          <p className="body-l" style={{ margin: '16px 0 20px' }}>{Q1}</p>
          <AnswerOptions options={OPTS} value="b" review={{ correct: 'a' }} />
          <div style={{ height: 28 }} />
          <SolutionBlock>
            <p>One full cycle (2π) takes 1/50 s. A phase difference of π/4 is one-eighth of a cycle.</p>
            <p>So the time difference is (1/8) × (1/50) = <b>1/400 s</b>. Option B uses a quarter of a cycle instead of an eighth.</p>
          </SolutionBlock>
          <div style={{ height: 24 }} />
        </div>
      </div>
      <ActionBar><div className="tpl-actions2" style={{ width: '100%' }}><Button variant="tonal">Still unclear</Button><Button variant="tonal">Understood</Button></div></ActionBar>
    </div>
  );
}
function Retry() {
  return (
    <div className="tpl-phone">
      <div className="tpl-scroll">
        <TopBar title="Retry · 3 of 17" onBack={() => {}} />
        <div className="tpl-pad" style={{ paddingTop: 8 }}>
          <p className="body-s ink3" style={{ margin: 0 }}>Kinematics · wrong in Kinematics chapter test</p>
          <p className="body-l" style={{ margin: '12px 0 20px' }}>A ball is thrown up at 20 m/s. How long does it take to return to the thrower's hand? Take g = 10 m/s².</p>
          <AnswerOptions options={[{ value: 'a', content: '2 s' }, { value: 'b', content: '4 s' }, { value: 'c', content: '8 s' }, { value: 'd', content: '10 s' }]} value="b" onChange={() => {}} />
        </div>
      </div>
      <ActionBar><Button fullWidth>Check answer</Button></ActionBar>
    </div>
  );
}
function Done() {
  return (
    <div className="tpl-phone">
      <TopBar title="" onBack={() => {}} />
      <div className="tpl-fill">
        <ResultPanel fill tone="success" title="12 of 17 right this time" primary="Retry the 5 again" secondary="Back to mistakes">
          <p>The 12 are marked as understood. The 5 you missed stay in Mistakes, with their solutions.</p>
        </ResultPanel>
      </div>
    </div>
  );
}
function Saved() {
  return (
    <div className="tpl-phone">
      <div className="tpl-scroll">
        <TopBar title="Mistakes and saved" onBack={() => {}} />
        <div className="tpl-pad" style={{ paddingTop: 8 }}>
          <Head saved />
          <ListSection title="Thermodynamics · 2">
            <SavedQuestionRow reason="saved" when="3 Dec" stem="Which of the following is not a state function: enthalpy, entropy, work or internal energy?" />
            <SavedQuestionRow reason="saved" when="1 Dec" divider={false} stem="For an ideal gas in an isothermal expansion, which quantity stays constant?" />
          </ListSection>
          <div style={{ height: 24 }} />
          <ListSection title="Cell biology · 1" note="Save any question from a test, a quiz or a lesson with the bookmark.">
            <SavedQuestionRow reason="saved" when="28 Nov" divider={false} stem="Which organelle is called the powerhouse of the cell, and why?" />
          </ListSection>
        </div>
      </div>
      <ActionBar><Button variant="tonal" fullWidth>Practise 15 saved questions</Button></ActionBar>
    </div>
  );
}
function Demo() {
  return (
    <div className="tpl-stage" style={{ gridTemplateColumns: 'repeat(5, 360px)' }}>
      <div><p className="pv-cap">Mistakes — by chapter, why each is here, retry in one tap</p><List /></div>
      <div><p className="pv-cap">One mistake — your answer, the right one, the solution</p><Review /></div>
      <div><p className="pv-cap">Retry — the question again, without the answer</p><Retry /></div>
      <div><p className="pv-cap">After retrying — what's understood, what stays</p><Done /></div>
      <div><p className="pv-cap">Saved — questions bookmarked anywhere in the app</p><Saved /></div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
