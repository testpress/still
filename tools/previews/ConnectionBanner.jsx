const { ConnectionBanner } = window.Still;
function Demo() { return <div style={{ display: 'grid', gap: 12, maxWidth: 360, '--margin-screen': '16px' }}><ConnectionBanner status="offline" action="Downloads" /><ConnectionBanner status="slow" /><ConnectionBanner status="online" className="pv-nofade" /></div>; }
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
