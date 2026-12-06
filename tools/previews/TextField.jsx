const { TextField } = window.Still;
function Demo() {
  const [doubt, setDoubt] = React.useState('Why does the normal force not do work when a block slides down an incline?');
  return (
    <div className="pv-cols" style={{ rowGap: 24 }}>
      <TextField label="Roll number" placeholder="e.g. 24PHY0123" helper="Printed on your admit card" />
      <TextField label="Mobile number" prefix="+91" defaultValue="98765 43210" inputMode="tel" autoComplete="tel-national" maxLength={11} />
      <TextField label="Password" type="password" defaultValue="still-quiet-27" autoComplete="current-password" />
      <TextField label="Mobile number" prefix="+91" defaultValue="98765 4321" inputMode="tel" error="Enter a 10-digit mobile number" />
      <TextField label="Time limit" defaultValue="90" suffix="minutes" inputMode="numeric" />
      <TextField label="Batch" defaultValue="JEE 2027 · Morning" readOnly helper="Set by your institute" />
      <div style={{ gridColumn: '1 / -1' }}>
        <TextField label="Ask a doubt" multiline rows={3} maxLength={500} value={doubt} onChange={setDoubt}
          placeholder="Describe where you got stuck" helper="Attach a photo of your working if it helps" />
      </div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
