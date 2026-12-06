const { Skeleton } = window.Still;
function Demo() {
  return (
    <div className="pv-phone" style={{ display: 'grid', gap: 8 }} aria-busy="true" aria-label="Loading">
      <Skeleton height={140} radius="md" />
      <Skeleton width="70%" height={18} />
      <Skeleton width="40%" height={14} />
      <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginTop: 8 }}><Skeleton height={40} circle /><Skeleton width="50%" height={14} /></div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
