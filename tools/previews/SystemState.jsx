const { SystemState } = window.Still;
function Demo() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 320px)', gap: '48px 40px' }}>
      {['offline', 'error', 'update', 'maintenance', 'signedout', 'notfound'].map((k) => <div key={k}><p className="pv-cap" style={{ marginBottom: 16 }}>{k}</p><SystemState kind={k} code={k === 'error' ? '5XX-2417' : undefined} /></div>)}
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
