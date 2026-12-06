const { TopBar, VideoPlayer, LiveChat, LivePoll, LiveCard, Avatar, Button, SectionHeader } = window.Still;
const poster = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 90"><rect width="160" height="90" fill="#1d3b33"/><rect x="10" y="10" width="140" height="70" rx="3" fill="#24493f"/><path d="M24 64 L60 30 L88 52 L120 24" stroke="#e8efe9" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".85"/><circle cx="120" cy="24" r="2.4" fill="#f2c41a"/><text x="24" y="24" font-family="Georgia" font-size="7" fill="#e8efe9" opacity=".8">v = u + at</text></svg>');
const MSGS = [
  { name: 'Rahul K', text: 'Sir, is the range same for 30° and 60°?' },
  { name: 'Sneha P', text: 'yes it is, complementary angles' },
  { name: 'Dr. Anitha Rao', role: 'teacher', text: 'Correct, Sneha. Rahul — check the sin 2θ term.' },
  { name: 'Arjun M', text: 'What about with air resistance?' },
  { name: '', role: 'me', text: 'Got it, thanks!' },
];
function Head() {
  return (
    <div className="tpl-livehead">
      <p className="body-s ink2" style={{ margin: 0 }}>Physics · Doubt clearing</p>
      <h1 className="title-s" style={{ margin: '2px 0 0' }}>Projectile motion — your questions</h1>
      <div className="tpl-teacher" style={{ marginTop: 8 }}><Avatar name="Anitha Rao" size={24} /><span className="body-s ink2">Dr. Anitha Rao</span></div>
    </div>
  );
}
function Watching({ poll, behind }) {
  const [hand, setHand] = React.useState(!!behind);
  const [vote, setVote] = React.useState(poll === 'voted' ? 1 : null);
  return (
    <div className="tpl-phone">
      <div className="tpl-statusbar" />
      <div className="tpl-fullbleed"><VideoPlayer poster={poster} title="Projectile motion" duration={3600} defaultTime={2400} autoHide={false} onBack={() => {}} onDoubt={() => {}}
        live={{ viewers: '1,240', behind: behind ? 42 : 0 }} /></div>
      <Head />
      <div className="tpl-livechat">
        {poll ? <div style={{ marginBottom: 12 }}><LivePoll question="At what angle is the range maximum?" options={['30°', '45°', '60°', '90°']} voted={vote} onVote={setVote}
          results={[96, 812, 140, 22]} secondsLeft={18} /></div> : null}
        <LiveChat messages={poll ? MSGS.slice(3) : MSGS} pinned={poll ? null : { name: 'Dr. Anitha Rao', text: 'Notes PDF is in the Notes tab after class.' }}
          slowMode={behind ? 10 : null} onRaiseHand={() => setHand(!hand)} handRaised={hand} />
      </div>
    </div>
  );
}
function Schedule() {
  const [r, setR] = React.useState(false);
  return (
    <div className="tpl-phone">
      <div className="tpl-scroll">
        <TopBar title="Live classes" onBack={() => {}} />
        <div className="tpl-pad" style={{ paddingTop: 8, display: 'grid', gap: 12 }}>
          <p className="title-s" style={{ margin: '0 0 4px' }}>Today</p>
          <LiveCard status="live" viewers="1,240" subject="Physics" title="Projectile motion — your questions" teacher="Dr. Anitha Rao" />
          <LiveCard status="upcoming" when="6:30 pm" startsIn="in 2 h" subject="Chemistry" title="Mole concept: problem set" teacher="Karthik S" reminded={r} onRemind={() => setR(!r)} />
          <p className="title-s" style={{ margin: '20px 0 4px' }}>Yesterday</p>
          <LiveCard status="ended" recording subject="Maths" title="Limits — common traps" teacher="Priya N" />
          <div style={{ height: 24 }} />
        </div>
      </div>
    </div>
  );
}
function Demo() {
  return (
    <div className="tpl-stage" style={{ gridTemplateColumns: 'repeat(4, 360px)' }}>
      <div><p className="pv-cap">Schedule — live now, later today, recordings</p><Schedule /></div>
      <div><p className="pv-cap">In class — chat, pinned note, raise hand</p><Watching /></div>
      <div><p className="pv-cap">Poll — vote once, results right after</p><Watching poll="voted" /></div>
      <div><p className="pv-cap">Behind live — one tap back; hand raised; slow mode</p><Watching behind /></div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
