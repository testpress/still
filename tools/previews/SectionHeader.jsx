const { SectionHeader } = window.Still;
function Demo() {
  return (
    <div className="pv">
      <div className="pv-phone"><SectionHeader title="Continue learning" action="See all" /></div>
      <div className="pv-phone"><SectionHeader title="Upcoming tests" /></div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
