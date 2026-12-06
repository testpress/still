const { InsightCard } = window.Still;
function Demo() {
  return (
    <div style={{ display: 'grid', gap: 16, maxWidth: 360 }}>
      <InsightCard title="3 of 4 wrong answers used the wrong equation" evidence={['Q7', 'Q11', 'Q16']} action="Revise · 12 min">
        You used s = at where the speed was changing. The fix is one idea, not three.
      </InsightCard>
      <InsightCard title="40% of your time went to 3 questions" evidence={['Q5', 'Q9', 'Q13']}>
        You got two of them right in the end. Next time, mark and move on after 2 minutes.
      </InsightCard>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
