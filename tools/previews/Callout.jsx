const { Callout } = window.Still;
function Demo() {
  return (
    <div className="sp"><div className="sp-col" style={{ width: 360, gap: 16 }}>
      <Callout title="This test can be taken only once">Once you start, the timer keeps running even if you leave the app.</Callout>
      <Callout tone="success" title="Fees paid">Your receipt is in Purchases.</Callout>
      <Callout tone="warning" title="Second instalment due on 10 January" action="Pay now" onAction={() => {}}>Pay by then to keep your course open.</Callout>
      <Callout tone="danger" title="Couldn’t submit your answers" action="Try again" onAction={() => {}}>They’re saved on this phone. Nothing is lost.</Callout>
      <Callout onClose={() => {}}>New: download notes and read them offline.</Callout>
    </div></div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
