const { StepIndicator, Button } = window.Still;
const steps = ['Your name', 'Mobile number', 'Choose a course', 'Pay'];
function Demo() {
  const [c, setC] = React.useState(2);
  return (
    <div className="pv-phone" style={{ display: 'grid', gap: 16 }}>
      <StepIndicator steps={steps} current={c} />
      <div style={{ display: 'flex', gap: 8 }}>
        <Button variant="secondary" size="md" disabled={c === 1} onClick={() => setC(c - 1)}>Back</Button>
        <Button variant="tonal" size="md" disabled={c === steps.length} onClick={() => setC(c + 1)}>Next</Button>
      </div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
