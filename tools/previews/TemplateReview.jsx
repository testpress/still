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
const M = ({ tex, d }) => {
  const ref = React.useRef(null);
  React.useEffect(() => { const go = () => (window.katex ? katex.render(tex, ref.current, { throwOnError: false, displayMode: !!d }) : setTimeout(go, 50)); go(); }, [tex]);
  return d ? <div ref={ref}>{tex}</div> : <span ref={ref}>{tex}</span>;
};
const { TopBar, ActionBar, Button, ChipRow, Chip, QuestionHeader, AnswerOptions, SolutionBlock, QuestionPalette, StatusPill, NavRail, BottomSheet, InfoTip } = window.Still; const InfoLine = InfoTip.Line;
const vposter = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 9"><rect width="16" height="9" fill="#24493f"/><path d="M3 7 L7 3 L10 5 L13 2" stroke="#e8efe9" stroke-width=".4" fill="none"/></svg>');
const OPTS = [{ value: 'a', content: <M tex="10\,\text{m}" /> }, { value: 'b', content: <M tex="25\,\text{m}" /> }, { value: 'c', content: <M tex="50\,\text{m}" /> }, { value: 'd', content: <M tex="100\,\text{m}" /> }];
const FILTERS = [['all', 'All', 20], ['correct', 'Correct', 14], ['wrong', 'Wrong', 4], ['skipped', 'Not answered', 2], ['marked', 'Marked', 2]];
const REV = ['correct','correct','unanswered','correct','wrong-marked','correct','wrong','correct','unanswered','correct','wrong','correct','correct-marked','correct','correct','wrong','correct','correct','correct','correct'];
function Filters({ f, setF }) {
  return (
    <ChipRow label="Show">
      {FILTERS.map(([k, l, n]) => <Chip key={k} selected={f === k} onClick={() => setF(k)}>{l}<span className="st-chip__count">{n}</span></Chip>)}
    </ChipRow>
  );
}
function Info({ open }) {
  return (
    <InfoTip label="About this question" defaultOpen={open}>
      <InfoLine icon="clipboard-text">Single correct · +4 / −1</InfoLine>
      <InfoLine icon="timer">You took 1:42 <span className="st-infotip__soft">· average 1:10</span></InfoLine>
      <InfoLine icon="users">62% got this right</InfoLine>
    </InfoTip>
  );
}
function Body({ info }) {
  return (
    <>
      <div className="tpl-qrow">
        <QuestionHeader number={7} total={20} />
        <StatusPill tone="danger" icon="x-circle">Wrong · −1</StatusPill>
        <Info open={info} />
      </div>
      <p className="body-l" style={{ margin: '20px 0 24px' }}>A particle starts from rest with <M tex="a = 2\,\text{m/s}^2" />. How far does it go in the first <M tex="5\,\text{s}" />?</p>
      <AnswerOptions options={OPTS} value="a" review={{ correct: 'b' }} />
      <div style={{ height: 40 }} />
      <SolutionBlock video={{ poster: vposter, duration: '3:20', teacher: 'Dr. Anitha Rao' }}>
        <p>The particle starts from rest, so <M tex="u = 0" />. Use the second equation of motion:</p>
        <M d tex="s = ut + \tfrac{1}{2}at^2 = \tfrac{1}{2}(2)(5)^2 = 25\,\text{m}" />
        <p>So the answer is <b>B, 25 m</b>. Option A uses <M tex="s = at" />, which ignores that velocity grows over time.</p>
      </SolutionBlock>
    </>
  );
}
function Overview({ f, setF }) {
  return (
    <>
      <Filters f={f} setF={setF} />
      <div style={{ height: 20 }} />
      <QuestionPalette scheme="still" states={REV} current={7} filter={f} />
    </>
  );
}
function Phone({ info, sheet }) {
  const [f, setF] = React.useState('wrong');
  return (
    <div className="tpl-phone">
      <div className="tpl-scroll">
        <TopBar title="Solutions" onBack={() => {}} actions={[{ icon: 'squares-four', label: 'All questions' }]} />
        <div className="tpl-pad" style={{ paddingTop: 8 }}>
          <Body info={info} />
          <div style={{ height: 24 }} />
        </div>
      </div>
      <ActionBar><Button variant="secondary">Previous</Button><Button variant="tonal">Next</Button></ActionBar>
      {sheet ? (
        <BottomSheet inline title="Kinematics test" onClose={() => {}}>
          <div style={{ '--page-margin': '24px' }}><Overview f={f} setF={setF} /></div>
        </BottomSheet>
      ) : null}
    </div>
  );
}
function Tablet() {
  const [f, setF] = React.useState('wrong');
  return (
    <div className="tpl-tablet">
      <NavRail items={NAV} value="tests" />
      <div style={{ flex: 1, minWidth: 0, display: 'grid', gridTemplateColumns: '360px minmax(0,1fr)' }}>
        <aside className="tpl-revlist"><p className="title-s" style={{ margin: '0 0 16px' }}>Kinematics test</p><Overview f={f} setF={setF} /></aside>
        <div className="tpl-scroll"><div className="tpl-qcol">
          <div style={{ height: 8 }} />
          <Body />
          <div style={{ height: 32 }} />
          <div style={{ display: 'flex', gap: 12 }}><Button variant="secondary" size="md">Previous</Button><Button variant="tonal" size="md">Next</Button></div>
        </div></div>
      </div>
    </div>
  );
}
function Demo() {
  return (
    <div className="tpl-stage" style={{ gridTemplateColumns: 'max-content' }}>
      <div style={{ display: 'flex', gap: 40, alignItems: 'start' }}>
        <div><p className="pv-cap">Phone — the answer, then the solution</p><Phone /></div>
        <div><p className="pv-cap">(i) — type, marks, time and how others did</p><Phone info /></div>
        <div><p className="pv-cap">All questions — overview, filter, jump</p><Phone sheet /></div>
      </div>
      <div><p className="pv-cap">Tablet — question list beside the solution</p><Tablet /></div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
