const { ExamCard } = window.Still;
function Demo() {
  const [r, setR] = React.useState(false);
  const base = { kind: 'Mock test', subject: 'Physics', questions: 30, minutes: 90, marks: 120, negative: 1 };
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 360px)', gap: 24, alignItems: 'start' }}>
      <div style={{ display: 'grid', gap: 16 }}>
        <ExamCard {...base} status="upcoming" title="JEE Main full mock 15" opensAt="Mon 8 Dec, 6 PM" reminded={r} onRemind={() => setR(!r)} />
        <ExamCard {...base} status="open" featured title="Kinematics chapter test" questions={20} minutes={30} marks={80} closesIn="2 days" />
        <ExamCard {...base} status="inprogress" title="Laws of motion — weekly test 14" timeLeft="32 min" answered={18} />
      </div>
      <div style={{ display: 'grid', gap: 16 }}>
        <ExamCard {...base} status="result" title="Work, energy and power" score={86} total={120} rank="142" candidates="3,210" accuracy={78} timeTaken="74 min" />
        <ExamCard {...base} status="pending" title="All-India test series 3" resultsOn="10 Dec" />
        <ExamCard {...base} status="missed" title="Gravitation chapter test" closedOn="2 Dec" onPractice={() => {}} />
      </div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
