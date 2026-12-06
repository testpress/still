const { ListRowSkeleton } = window.Still;
function Demo() {
  return (
    <div className="pv-cols">
      <div><p className="pv-cap">Icon and avatar rows — same height as the real rows</p><ListRowSkeleton leading="icon" count={3} /><ListRowSkeleton leading="avatar" /></div>
      <div><p className="pv-cap">Lessons with thumbnails</p><ListRowSkeleton leading="thumbnail" count={3} /></div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
