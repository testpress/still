const { StorageMeter } = window.Still;
function Demo() { return <div style={{ display: 'grid', gap: 32, maxWidth: 360 }}><StorageMeter used={2560} free={18400} other={41000} /><StorageMeter used={2560} free={600} other={60000} /></div>; }
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
