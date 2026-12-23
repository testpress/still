const { Card, ProgressBar, Button, StatusPill } = window.Still;
function Demo() {
  return (
    <div className="pv-cols">
      <div className="pv-phone"><p className="pv-cap">Secondary — a cluster that reads as one unit</p>
        <Card>
          <div className="sum">
            <div><p className="title-s">Physics</p><p className="body ink2">18 of 30 lessons</p></div>
            <StatusPill tone="success">On track</StatusPill>
          </div>
          <ProgressBar value={60} />
        </Card>
      </div>
      <div className="pv-phone"><p className="pv-cap">With onClick — white with a soft shadow</p>
        <Card onClick={() => {}}>
          <p className="title-s">Second term fee</p>
          <p className="body ink2">₹12,500 · Due 10 Jan</p>
        </Card>
      </div>
      <div className="pv-phone"><p className="pv-cap">Accent — one featured block per screen</p>
        <Card tone="accent" padding="lg">
          <p className="body-s ink-acc">Live in 20 minutes</p>
          <p className="title-m" style={{ margin: '4px 0 16px' }}>Organic chemistry: reaction mechanisms</p>
          <Button size="md">Join class</Button>
        </Card>
      </div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
