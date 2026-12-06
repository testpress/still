const { TopBar, ActionBar, Button, TextField, OtpField, ResendCode, StepIndicator, ListRow } = window.Still;
function Brand() {
  return (
    <div className="tpl-brand">
      <span className="tpl-brand__mark">A</span>
      <span className="label-l">Apex Academy</span>
    </div>
  );
}
function Phone() {
  const [n, setN] = React.useState('98765 43210');
  return (
    <div className="tpl-phone">
      <div className="tpl-scroll"><div className="tpl-pad" style={{ paddingTop: 32 }}>
        <Brand />
        <h1 className="headline" style={{ margin: '48px 0 8px' }}>Sign in</h1>
        <p className="body-l ink2" style={{ margin: '0 0 32px' }}>We'll send a 6-digit code to your phone.</p>
        <TextField label="Phone number" prefix="+91" type="tel" inputMode="numeric" value={n} onChange={setN} />
        <p className="body-s ink2 tpl-legal">By continuing you agree to the <a>Terms</a> and <a>Privacy policy</a>.</p>
      </div></div>
      <ActionBar><Button fullWidth>Send code</Button></ActionBar>
    </div>
  );
}
function Otp({ wrong }) {
  return (
    <div className="tpl-phone">
      <TopBar title="" onBack={() => {}} />
      <div className="tpl-scroll"><div className="tpl-pad" style={{ paddingTop: 8 }}>
        <h1 className="headline" style={{ margin: '0 0 8px' }}>Enter the code</h1>
        <p className="body-l ink2" style={{ margin: '0 0 32px' }}>Sent to +91 98765 43210. <button type="button" className="st-link label">Change</button></p>
        <OtpField label="6-digit code" defaultValue={wrong ? '482915' : '4829'} error={wrong ? "That code doesn't match. Check the SMS and try again." : undefined}
          helper={wrong ? undefined : 'We fill it in when the SMS arrives.'} />
        <div style={{ height: 24 }} />
        <ResendCode seconds={wrong ? 0 : 24} />
      </div></div>
      <ActionBar><Button fullWidth disabled={!wrong}>Verify</Button></ActionBar>
    </div>
  );
}
function Setup() {
  const [v, setV] = React.useState('jee');
  const opts = [['jee', 'JEE Main & Advanced', 'Engineering'], ['neet', 'NEET UG', 'Medical'], ['cuet', 'CUET UG', 'Central universities'], ['boards', 'Class 12 boards', 'CBSE, State boards'], ['other', 'Something else', 'Tell us later']];
  return (
    <div className="tpl-phone">
      <div className="tpl-scroll"><div className="tpl-pad" style={{ paddingTop: 24 }}>
        <StepIndicator steps={['Your exam', 'Your class', 'Language']} current={1} />
        <h1 className="headline" style={{ margin: '24px 0 8px' }}>What are you preparing for?</h1>
        <p className="body-l ink2" style={{ margin: '0 0 20px' }}>We'll show the right courses first. You can change this later.</p>
        <div role="radiogroup" aria-label="Exam">
          {opts.map(([k, t, s]) => <ListRow key={k} control="radio" name="exam" value={k} checked={v === k} onCheckedChange={() => setV(k)} title={t} subtitle={s} />)}
        </div>
      </div></div>
      <ActionBar><Button variant="text">Skip</Button><Button>Continue</Button></ActionBar>
    </div>
  );
}
function Demo() {
  return (
    <div className="tpl-stage" style={{ gridTemplateColumns: 'repeat(4, 360px)' }}>
      <div><p className="pv-cap">Phone number — one field, one button</p><Phone /></div>
      <div><p className="pv-cap">Code — auto-filled from SMS, resend after 30 s</p><Otp /></div>
      <div><p className="pv-cap">Wrong code — says what to do</p><Otp wrong /></div>
      <div><p className="pv-cap">First-time setup — three short steps, skippable</p><Setup /></div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
