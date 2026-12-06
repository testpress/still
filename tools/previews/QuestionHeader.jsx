const { QuestionHeader } = window.Still;
function Demo() {
  const [f, setF] = React.useState(true);
  return (
    <div className="pv-phone" style={{ display: 'grid', gap: 16 }}>
      <QuestionHeader number={7} total={30} kind="Single correct" marks={4} negative={1} flagged={f} onFlag={() => setF(!f)} />
      <QuestionHeader number={18} total={30} kind="Numerical" marks={4} onFlag={() => {}} />
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
