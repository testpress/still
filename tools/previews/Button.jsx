const { Button } = window.Still;
function Demo() {
  return (
    <div className="pv">
      <div><p className="pv-cap">Primary · tactile — press it</p><div className="pv-row">
        <Button>Start test</Button>
        <Button className="is-pressed">Pressed</Button>
        <Button loading>Submitting</Button>
        <Button disabled>Disabled</Button>
      </div></div>
      <div><p className="pv-cap">Flat · 48px — tonal, secondary, text</p><div className="pv-row">
        <Button variant="tonal" icon="download-simple">Download</Button>
        <Button variant="secondary">Syllabus</Button>
        <Button variant="text">Skip</Button>
        <Button variant="secondary" disabled>Disabled</Button>
      </div></div>
      <div><p className="pv-cap">Paired — same height, one tactile</p><div className="pv-row">
        <Button icon="play">Resume lesson</Button>
        <Button variant="secondary">Notes</Button>
      </div></div>
      <div><p className="pv-cap">Short labels — minimum width 96 / 80</p><div className="pv-row">
        <Button>Pay</Button>
        <Button variant="secondary">Join</Button>
        <Button size="md">Join</Button>
        <Button size="md" variant="tonal">Skip</Button>
      </div></div>
      <div><p className="pv-cap">Medium · 40px — inside cards, sheets and dialogs</p><div className="pv-row">
        <Button size="md">Join class</Button>
        <Button size="md" variant="tonal">Remind me</Button>
        <Button size="md" variant="secondary" iconEnd="caret-down">Physics</Button>
      </div></div>
      <div><p className="pv-cap">Destructive · tone="danger" — same shapes, danger colours</p><div className="pv-row">
        <Button tone="danger">Delete account</Button>
        <Button tone="danger" variant="tonal" icon="trash">Delete download</Button>
        <Button tone="danger" variant="secondary">Leave batch</Button>
        <Button tone="danger" variant="text">Remove</Button>
      </div></div>
      <div style={{ maxWidth: 360 }}><p className="pv-cap">In a confirmation — the destructive action is the primary</p>
        <div style={{ background: 'var(--surface-raised)', boxShadow: 'var(--elevation-3)', borderRadius: 16, padding: 24 }}>
          <h3 className="title-m" style={{ margin: '0 0 8px' }}>Delete 3 downloads?</h3>
          <p className="body" style={{ margin: '0 0 24px', color: 'var(--ink-secondary)' }}>This frees 256 MB. You can download them again any time.</p>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}><Button size="md" variant="text">Cancel</Button><Button size="md" tone="danger">Delete</Button></div>
        </div>
      </div>
      <div style={{ maxWidth: 360 }}><p className="pv-cap">Bottom of a flow</p><Button fullWidth>Pay ₹4,500</Button></div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
