const { OtpField, Button } = window.Still;
function Demo() {
  const [code, setCode] = React.useState('4821');
  return (
    <div className="pv-cols">
      <div>
        <p className="pv-cap">Typing — tap the boxes to try</p>
        <h3 className="title-m" style={{ margin: '0 0 4px' }}>Enter the code</h3>
        <p className="body" style={{ margin: '0 0 20px', color: 'var(--ink-secondary)' }}>Sent by SMS to +91 98765 43210</p>
        <OtpField label="6-digit code" value={code} onChange={setCode} autoFocus helper="Resend code in 0:24" />
      </div>
      <div>
        <p className="pv-cap">Wrong code</p>
        <h3 className="title-m" style={{ margin: '0 0 4px' }}>Enter the code</h3>
        <p className="body" style={{ margin: '0 0 20px', color: 'var(--ink-secondary)' }}>Sent by SMS to +91 98765 43210</p>
        <OtpField label="6-digit code" defaultValue="482193" error="That code didn't match. Check the SMS and try again." />
      </div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
