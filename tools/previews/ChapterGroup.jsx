const { ChapterGroup, LessonRow } = window.Still;
function Demo() {
  return (
    <div className="pv-phone">
      <ChapterGroup number={1} title="Units and measurement" done={5} total={5} duration="1 h 20 min" />
      <ChapterGroup number={2} title="Motion in a straight line" done={2} total={7} duration="2 h 10 min" defaultOpen>
        <LessonRow index={1} type="video" title="Position and displacement" meta="14 min" status="done" onClick={() => {}} />
        <LessonRow index={2} type="notes" title="Formula sheet" meta="PDF · 6 pages" onClick={() => {}} />
      </ChapterGroup>
      <ChapterGroup number={3} title="Motion in a plane" done={0} total={8} duration="2 h 40 min" />
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
