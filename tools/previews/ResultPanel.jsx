const { ResultPanel } = window.Still;
function Demo() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 320px)', gap: 40, alignItems: 'start' }}>
      <ResultPanel tone="success" title="You're in" primary="Start learning" secondary="View receipt" details={[['Paid', '₹4,499 · UPI'], ['Valid till', '31 May 2027']]}><p>The course is now in My courses.</p></ResultPanel>
      <ResultPanel tone="pending" title="Confirming your payment" primary="Go to home" secondary="Contact support" details={[['Reference', 'pay_Nx82KQ1a']]}><p>UPI can take a few minutes. <b>Please don't pay again.</b></p></ResultPanel>
      <ResultPanel tone="failed" title="Payment didn't go through" primary="Try again" secondary="Use another method"><p>No money was taken. If it was, it comes back to your account in 5–7 days.</p></ResultPanel>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
