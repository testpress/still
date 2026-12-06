const { DoubtRow } = window.Still;
const img = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56"><rect width="56" height="56" fill="#f3efe4"/><path d="M8 40 L20 18 L32 34 L40 26 L50 40" stroke="#6b5b3e" stroke-width="2" fill="none"/></svg>');
function Demo() {
  return (
    <div style={{ maxWidth: 360 }}>
      <DoubtRow title="Why is the range the same for 30° and 60°?" status="answered" subject="Physics" replies={2} time="1 h" unread onClick={() => {}} />
      <DoubtRow title="Balancing this redox equation — I keep getting the electrons wrong" image={img} status="ai" subject="Chemistry" time="3 h" onClick={() => {}} />
      <DoubtRow title="Limit of sin x / x — why does it equal 1?" status="waiting" subject="Maths" time="Yesterday" onClick={() => {}} />
      <DoubtRow title="Average velocity zero for a round trip?" status="solved" subject="Physics" replies={3} time="Mon" onClick={() => {}} />
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
