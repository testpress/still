const { TopBar, BottomNav, ChipRow, Chip, DoubtRow, ActionPill, ActionBar, Button, ChatMessage, AiAnswer, SelectField, TextField, EmptyState, IconButton } = window.Still;
const NAV = [
  { value: 'home', label: 'Home', icon: 'house' }, { value: 'courses', label: 'Courses', icon: 'book-open' },
  { value: 'tests', label: 'Tests', icon: 'exam', badge: 1 }, { value: 'doubts', label: 'Doubts', icon: 'chats-circle', badge: true },
  { value: 'you', label: 'You', icon: 'user-circle' },
];
const ph = (a, b) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56"><rect width="56" height="56" fill="${a}"/><path d="M8 40 L20 18 L32 34 L40 26 L50 40" stroke="${b}" stroke-width="2" fill="none"/><rect x="8" y="8" width="20" height="3" fill="${b}" opacity=".5"/></svg>`);
const IMG1 = ph('#f3efe4', '#6b5b3e'); const IMG2 = ph('#eef2f7', '#3e5478');
function List() {
  const [f, setF] = React.useState('all');
  return (
    <div className="tpl-phone">
      <div className="tpl-scroll">
        <TopBar title="Doubts" actions={[{ icon: 'magnifying-glass', label: 'Search doubts' }]} />
        <div className="tpl-pad" style={{ paddingTop: 0 }}>
          <ChipRow label="Show">
            {[['all', 'All'], ['waiting', 'Waiting', 1], ['answered', 'Answered', 3], ['solved', 'Solved']].map(([k, l, n]) => <Chip key={k} selected={f === k} onClick={() => setF(k)}>{l}{n ? <span className="st-chip__count">{n}</span> : null}</Chip>)}
          </ChipRow>
          <div style={{ height: 12 }} />
          <DoubtRow title="Why is the range the same for 30° and 60°?" status="answered" subject="Physics" replies={2} time="1 h" unread />
          <DoubtRow title="Balancing this redox equation — I keep getting the electrons wrong" image={IMG1} status="ai" subject="Chemistry" time="3 h" />
          <DoubtRow title="Limit of sin x / x — why does it equal 1?" status="waiting" subject="Maths" time="Yesterday" />
          <DoubtRow title="Average velocity zero for a round trip?" status="solved" subject="Physics" replies={3} time="Mon" />
          <DoubtRow title="Question 14 from the mock — graph of v vs t" image={IMG2} status="solved" subject="Physics" replies={1} time="12 Nov" />
          <div style={{ height: 96 }} />
        </div>
      </div>
      <div className="tpl-fab"><ActionPill icon="plus">Ask a doubt</ActionPill></div>
      <BottomNav items={NAV} value="doubts" />
    </div>
  );
}
function Thread() {
  return (
    <div className="tpl-phone">
      <div className="tpl-scroll">
        <TopBar title="Doubt" onBack={() => {}} actions={[{ icon: 'dots-three-vertical', label: 'More' }]} />
        <div className="tpl-pad" style={{ paddingTop: 8, display: 'grid', gap: 24 }}>
          <p className="body-s ink2" style={{ margin: 0, textAlign: 'center' }}>Physics · Projectile motion · 1 h ago</p>
          <ChatMessage from="me">Why is the range the same for 30° and 60°?</ChatMessage>
          <ChatMessage from="ai">
            <AiAnswer plain feedback={false} disclaimer={null} sources={[{ kind: 'video', title: 'Projectile motion', meta: '24:10' }]}>
              <p>Range is <i>u² sin 2θ / g</i>. sin 60° = sin 120°, so 30° and 60° give the same range — any two angles that add up to 90° do.</p>
            </AiAnswer>
          </ChatMessage>
          <ChatMessage from="teacher" name="Dr. Anitha Rao">Exactly. The higher one stays in the air longer, though — try 30° vs 60° for time of flight.</ChatMessage>
        </div>
        <div style={{ height: 24 }} />
      </div>
      <div className="tpl-solved">
        <p className="label" style={{ margin: '0 0 12px' }}>Did this solve your doubt?</p>
        <div style={{ display: 'flex', gap: 12 }}><Button variant="secondary" size="md" fullWidth>Still stuck</Button><Button variant="tonal" size="md" fullWidth icon="check">Yes, solved</Button></div>
      </div>
    </div>
  );
}
function Ask() {
  return (
    <div className="tpl-phone">
      <div className="tpl-scroll">
        <TopBar title="Ask a doubt" onBack={() => {}} />
        <div className="tpl-pad" style={{ paddingTop: 8, display: 'grid', gap: 20 }}>
          <SelectField label="About" value="kin" options={[{ value: 'kin', label: 'Physics · Kinematics' }, { value: 'mole', label: 'Chemistry · Mole concept' }]} />
          <TextField label="Your doubt" multiline rows={4} placeholder="What are you stuck on? The more you say, the better the answer." />
          <button type="button" className="tpl-attach"><span className="tpl-attach__icon">+</span><span><span className="label" style={{ display: 'block' }}>Add a photo</span><span className="body-s ink2">Of the question or your working</span></span></button>
          <p className="body-s ink2" style={{ margin: 0 }}>AI answers first, in a few seconds. Your teacher sees every doubt and can reply.</p>
        </div>
      </div>
      <ActionBar><Button fullWidth disabled>Post doubt</Button></ActionBar>
    </div>
  );
}
function Empty() {
  return (
    <div className="tpl-phone">
      <div className="tpl-scroll">
        <TopBar title="Doubts" />
        <div className="tpl-pad" style={{ paddingTop: 64 }}>
          <EmptyState icon="chats-circle" title="No doubts yet" body="Stuck on something? Ask here — a photo of the question works too." action={<Button variant="tonal">Ask a doubt</Button>} />
        </div>
      </div>
      <BottomNav items={NAV} value="doubts" />
    </div>
  );
}
function Demo() {
  return (
    <div className="tpl-stage" style={{ gridTemplateColumns: 'repeat(4, 360px)' }}>
      <div><p className="pv-cap">Your doubts — status in words, new replies dotted</p><List /></div>
      <div><p className="pv-cap">A doubt — AI first, then the teacher; you close it</p><Thread /></div>
      <div><p className="pv-cap">Asking — where it's from, words, a photo</p><Ask /></div>
      <div><p className="pv-cap">None yet — what to do, not a blank screen</p><Empty /></div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
