const { ActionBar, Button } = window.Still;
function Demo() {
  return (
    <div className="pv-phone" style={{ display: 'grid', gap: 24 }}>
      <div style={{ boxShadow: 'inset 0 0 0 1px var(--border-subtle)', borderRadius: 12, overflow: 'hidden' }}><ActionBar><Button icon="play">Continue · Velocity and speed</Button></ActionBar></div>
      <div style={{ boxShadow: 'inset 0 0 0 1px var(--border-subtle)', borderRadius: 12, overflow: 'hidden' }}><ActionBar><Button variant="secondary">Previous</Button><Button>Save and next</Button></ActionBar></div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
