const { QuestionPalette, BottomSheet, Button, Tabs } = window.Still;
const S = ['answered','answered','unanswered','answered','marked','answered','answered-marked','answered','unanswered','answered','answered','answered','marked','answered','unvisited','unvisited','unvisited','unvisited','unvisited','unvisited'];
function Sheet({ title, scheme, cap, short }) {
  const [cur, setCur] = React.useState(9);
  return (
    <div>
      <p className="pv-cap">{cap}</p>
      <div className="stage">
        <BottomSheet inline title={title} onClose={() => {}} footer={<Button>Submit test</Button>}>
          <QuestionPalette scheme={scheme} states={short ? S.slice(0, 12) : S} current={cur} onJump={setCur} />
        </BottomSheet>
      </div>
    </div>
  );
}
function Demo() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 360px)', gap: 32, alignItems: 'start' }}>
      <Sheet scheme="still" title="All questions" cap="still — our own, for students who pick it in settings" />
      <Sheet scheme="nta" title="All questions" cap="nta (default) — NTA · JEE · NEET · CUET · IBPS · SBI · GATE · CAT" />
      <Sheet scheme="bluebook" title="Section 1, Module 1" cap="bluebook — SAT / PSAT (College Board)" />
      <Sheet scheme="review" title="Review" cap="review — GRE / GMAT style list" short />
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
