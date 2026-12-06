const { LiveBadge } = window.Still;
function Demo() { return <div style={{ display: 'flex', gap: 16 }}><LiveBadge /><LiveBadge viewers="1,240 watching" /></div>; }
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
