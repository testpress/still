const { QuestionStats } = window.Still;
function Demo() { return <div className="pv-phone"><QuestionStats yourTime="1:42" avgTime="1:10" correctPct={62} /></div>; }
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
