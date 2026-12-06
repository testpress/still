const M = ({ tex, d }) => {
  const ref = React.useRef(null);
  React.useEffect(() => { const go = () => (window.katex ? katex.render(tex, ref.current, { throwOnError: false, displayMode: !!d }) : setTimeout(go, 50)); go(); }, [tex]);
  return d ? <div ref={ref}>{tex}</div> : <span ref={ref}>{tex}</span>;
};
const { TopBar, ActionBar, Button, QuestionHeader, AnswerOptions, StatusPill, InfoTip, AiAnswer, AiMark, InsightCard, ListRow, ChatMessage, AiComposer,
  VideoPlayer, Tabs, TabPanel, Transcript, KeyMoments, HintSteps, BottomSheet, NumericAnswer } = window.Still;
const poster = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 90"><rect width="160" height="90" fill="#1d3b33"/><rect x="10" y="10" width="140" height="70" rx="3" fill="#24493f"/><path d="M24 64 L60 30 L88 52 L120 24" stroke="#e8efe9" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".85"/><circle cx="120" cy="24" r="2.4" fill="#f2c41a"/><text x="24" y="24" font-family="Georgia" font-size="7" fill="#e8efe9" opacity=".8">v = u + at</text></svg>');
const chapters = [{ start: 0, title: 'Introduction' }, { start: 180, title: 'Displacement' }, { start: 480, title: 'Velocity and speed' }, { start: 840, title: 'Graphs of motion' }];
const OPTS = [{ value: 'a', content: <M tex="10\,\text{m}" /> }, { value: 'b', content: <M tex="25\,\text{m}" /> }, { value: 'c', content: <M tex="50\,\text{m}" /> }, { value: 'd', content: <M tex="100\,\text{m}" /> }];
const SEG = [
  { t: 700, text: 'So velocity tells us how fast and in which direction.' },
  { t: 716, text: 'Speed only tells us how fast. It can never be negative.' },
  { t: 734, text: 'If you walk 5 metres forward and 5 back, your displacement is zero…' },
  { t: 752, text: '…so your average velocity is zero, even though you were moving.' },
  { t: 771, text: 'But your average speed is 10 metres over the time taken.' },
  { t: 790, text: 'This is the most common mistake in the exam. Let’s see one.' },
];

function Analysis() {
  return (
    <div className="tpl-phone">
      <div className="tpl-scroll">
        <TopBar title="Kinematics test" onBack={() => {}} />
        <div className="tpl-pad" style={{ paddingTop: 8 }}>
          <p className="body-s ink2" style={{ margin: 0 }}>Your score</p>
          <p className="headline" style={{ margin: '4px 0 0' }}>52 <span className="ink2" style={{ fontWeight: 400 }}>/ 80</span></p>
          <p className="body ink2" style={{ margin: '4px 0 0' }}>14 correct · 4 wrong · 2 not answered</p>
          <div style={{ height: 32 }} />
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}><h2 className="title-m" style={{ margin: 0 }}>What stood out</h2><AiMark /></div>
          <div style={{ height: 16 }} />
          <div style={{ display: 'grid', gap: 12 }}>
            <InsightCard ai={false} title="3 of 4 wrong answers used the wrong equation" evidence={['Q7', 'Q11', 'Q16']} action="Revise · 12 min">
              You used s = at where the speed was changing. One idea to fix, not three.
            </InsightCard>
            <InsightCard ai={false} title="40% of your time went to 3 questions" evidence={['Q5', 'Q9', 'Q13']}>
              You got two right in the end. Next time, mark it and move on after 2 minutes.
            </InsightCard>
          </div>
          <div style={{ height: 32 }} />
          <h2 className="title-m" style={{ margin: '0 0 8px' }}>Next steps</h2>
          <ListRow leadingIcon="play-circle" title="Equations of motion" subtitle="Lesson 5 · 12 min" chevron onClick={() => {}} />
          <ListRow leadingIcon="exam" title="10 similar questions" subtitle="Practice · about 15 min" chevron onClick={() => {}} />
          <ListRow leadingIcon="arrow-clockwise" title="Retake this test" subtitle="Best after the two above" chevron onClick={() => {}} />
          <p className="body-s" style={{ margin: '16px 0 0', color: 'var(--ink-tertiary)' }}>Based on your answers and time. AI can make mistakes.</p>
          <div style={{ height: 24 }} />
        </div>
      </div>
      <ActionBar><Button variant="tonal" fullWidth>View solutions</Button></ActionBar>
    </div>
  );
}

function Why() {
  return (
    <div className="tpl-phone">
      <div className="tpl-scroll">
        <TopBar title="Solutions" onBack={() => {}} actions={[{ icon: 'squares-four', label: 'All questions' }]} />
        <div className="tpl-pad" style={{ paddingTop: 8 }}>
          <div className="tpl-qrow">
            <QuestionHeader number={7} total={20} />
            <StatusPill tone="danger" icon="x-circle">Wrong · −1</StatusPill>
            <InfoTip label="About this question"><InfoTip.Line icon="timer">You took 1:42</InfoTip.Line></InfoTip>
          </div>
          <p className="body-l" style={{ margin: '20px 0 24px' }}>A particle starts from rest with <M tex="a = 2\,\text{m/s}^2" />. How far does it go in the first <M tex="5\,\text{s}" />?</p>
          <AnswerOptions options={OPTS} value="a" review={{ correct: 'b' }} />
          <div style={{ height: 32 }} />
          <AiAnswer title="Why your answer was wrong" sources={[{ kind: 'video', title: 'Equations of motion', meta: '12:30' }]}
            prompts={['Explain simpler', 'Similar question']}
            footer={<Button variant="text" size="md" icon="chalkboard-teacher">Ask a teacher</Button>}>
            <p>You used <M tex="s = at" />. That treats the speed as <M tex="2\,\text{m/s}" /> from the start — but it starts from rest and speeds up.</p>
            <p>With steady acceleration, use <M tex="s = ut + \tfrac12 at^2" />.</p>
          </AiAnswer>
          <div style={{ height: 24 }} />
          <p className="title-s" style={{ margin: 0 }}>Solution <span className="body-s ink2" style={{ marginLeft: 8 }}>by Dr. Anitha Rao</span></p>
          <div style={{ height: 24 }} />
        </div>
      </div>
      <ActionBar><Button variant="secondary">Previous</Button><Button variant="tonal">Next</Button></ActionBar>
    </div>
  );
}

function Chat() {
  const [stopped, setStopped] = React.useState(false);
  return (
    <div className="tpl-phone">
      <TopBar title="Ask a doubt" onBack={() => {}} />
      <div className="tpl-scroll">
        <div className="tpl-pad" style={{ paddingTop: 8, display: 'grid', gap: 24 }}>
          <p className="body-s ink2" style={{ margin: 0, textAlign: 'center' }}>Physics · Motion in a straight line</p>
          <ChatMessage from="me">Why is average velocity zero if I walk 5 m and come back?</ChatMessage>
          <ChatMessage from="ai">
            <AiAnswer plain sources={[{ kind: 'video', title: 'Velocity and speed', meta: '12:32' }]}
              footer={<Button variant="text" size="md" icon="chalkboard-teacher">Ask a teacher</Button>}>
              <p>Velocity uses <b>displacement</b> — where you end up compared with where you started. You end where you started, so displacement is 0 and average velocity is 0.</p>
              <p>Average <b>speed</b> uses distance: 10 m over the time taken.</p>
            </AiAnswer>
          </ChatMessage>
          <ChatMessage from="me">So can speed ever be negative?</ChatMessage>
          <ChatMessage from="ai">
            <AiAnswer plain status={stopped ? 'stopped' : 'streaming'}>
              <p>No. Speed is how fast, without a direction, so it is always zero or more. Velocity can be</p>
            </AiAnswer>
          </ChatMessage>
        </div>
      </div>
      <div style={{ padding: '8px var(--margin-screen) 16px', background: 'var(--surface)' }}>
        <AiComposer onPhoto={() => {}} busy={!stopped} onStop={() => setStopped(true)} hint="7 questions left today" />
      </div>
    </div>
  );
}

function Lesson() {
  const [tab, setTab] = React.useState('transcript');
  const [now, setNow] = React.useState(760);
  return (
    <div className="tpl-phone">
      <div className="tpl-statusbar" />
      <div className="tpl-fullbleed"><VideoPlayer poster={poster} title="Velocity and speed" duration={1122} defaultTime={760} chapters={chapters} onBack={() => {}} onDoubt={() => {}} /></div>
      <div className="tpl-scroll">
        <div className="tpl-pad" style={{ paddingTop: 16 }}>
          <p className="body-s ink2" style={{ margin: 0 }}>Motion in a straight line · Lesson 2 of 7</p>
          <h1 className="title-m" style={{ margin: '4px 0 0' }}>Velocity and speed</h1>
          <div style={{ height: 8 }} />
          <Tabs id="al" label="Lesson" value={tab} onChange={setTab} items={[{ value: 'summary', label: 'Summary' }, { value: 'transcript', label: 'Transcript' }, { value: 'next', label: 'Up next' }, { value: 'doubts', label: 'Doubts' }]} />
          <div style={{ paddingTop: 16 }}>
            <TabPanel tabsId="al" value="transcript" current={tab}><Transcript segments={SEG} current={now} onSeek={setNow} /></TabPanel>
            <TabPanel tabsId="al" value="summary" current={tab}><KeyMoments onSeek={setNow} points={[{ t: 95, text: 'Distance vs displacement' }, { t: 420, text: 'Speed is never negative' }, { t: 752, text: 'Round trip: average velocity = 0' }, { t: 905, text: 'Worked exam question' }]} /></TabPanel>
          </div>
          <div style={{ height: 24 }} />
        </div>
      </div>
    </div>
  );
}

function Practice() {
  const hints = [
    { content: <p>The particle doesn't move at a steady speed. Which equation of motion handles changing speed?</p> },
    { content: <p>Use <M tex="s = ut + \tfrac12 at^2" /> with <M tex="u = 0" />.</p> },
    { content: <p><M tex="s = \tfrac12 (2)(4)^2 = 16\,\text{m}" /></p> },
  ];
  return (
    <div className="tpl-phone">
      <div className="tpl-scroll">
        <TopBar title="Practice · Kinematics" onBack={() => {}} />
        <div className="tpl-pad" style={{ paddingTop: 8 }}>
          <QuestionHeader number={3} total={10} />
          <p className="body-l" style={{ margin: '20px 0 24px' }}>A ball starts from rest with <M tex="a = 2\,\text{m/s}^2" />. How far does it travel in <M tex="4\,\text{s}" />?</p>
          <NumericAnswer unit="m" />
          <div style={{ height: 24 }} />
          <HintSteps hints={hints} opened={2} />
          <div style={{ height: 24 }} />
        </div>
      </div>
      <ActionBar><Button>Check answer</Button></ActionBar>
    </div>
  );
}

function Moment() {
  return (
    <div className="tpl-phone">
      <div className="tpl-statusbar" />
      <div className="tpl-fullbleed"><VideoPlayer poster={poster} title="Velocity and speed" duration={1122} defaultTime={760} chapters={chapters} onBack={() => {}} onDoubt={() => {}} autoHide={false} /></div>
      <div className="tpl-scroll"><div className="tpl-pad" style={{ paddingTop: 16 }}>
        <p className="body-s ink2" style={{ margin: 0 }}>Motion in a straight line · Lesson 2 of 7</p>
        <h1 className="title-m" style={{ margin: '4px 0 0' }}>Velocity and speed</h1>
      </div></div>
      <BottomSheet inline title="Ask about this moment" onClose={() => {}}>
        <div style={{ display: 'grid', gap: 16 }}>
          <p className="body ink2" style={{ margin: 0 }}>The video is paused. Your question goes with the moment, so the answer knows what was on screen.</p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {['Explain this again', 'Why is it zero?', 'Give an example'].map((p) => <span key={p} className="st-chip label">{p}</span>)}
          </div>
          <AiComposer context={{ icon: 'play-circle', label: 'At 12:40 · Velocity and speed' }} onClearContext={() => {}} onPhoto={() => {}} onVoice={() => {}} placeholder="Ask about this moment" />
        </div>
      </BottomSheet>
    </div>
  );
}

function Demo() {
  return (
    <div className="tpl-stage" style={{ gridTemplateColumns: 'repeat(3, 360px)' }}>
      <div><p className="pv-cap">Test analysis — findings with evidence, then next steps</p><Analysis /></div>
      <div><p className="pv-cap">Solutions — why yours was wrong, above the solution</p><Why /></div>
      <div><p className="pv-cap">Doubt chat — AI first, a teacher one tap away</p><Chat /></div>
      <div><p className="pv-cap">Lesson — summary and transcript as tabs</p><Lesson /></div>
      <div><p className="pv-cap">Ask about this moment — the question carries the timestamp</p><Moment /></div>
      <div><p className="pv-cap">Practice — hints in steps, opened by choice</p><Practice /></div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
