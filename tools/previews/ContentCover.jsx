const { ContentCover, CourseCard, CardRow, ContinueCard, LessonRow, Thumbnail } = window.Still;
const TYPES = [['video', 'Video'], ['live', 'Live class'], ['notes', 'Notes'], ['test', 'Test'], ['quiz', 'Quiz'], ['assignment', 'Assignment'], ['post', 'Post'], ['audio', 'Audio'], ['flashcards', 'Flashcards'], ['course', 'Course']];
const frame = { position: 'relative', display: 'block', aspectRatio: 'var(--ratio-video)', borderRadius: 'var(--radius-md)', overflow: 'hidden' };
function Demo() {
  return (
    <div className="pv">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: 16 }}>
        {TYPES.map(([type, word]) => <div key={type}><p className="pv-cap">{word}</p><span style={frame}><ContentCover type={type} /></span></div>)}
      </div>
      <div className="pv-cols" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', alignItems: 'start' }}>
        <div>
          <p className="pv-cap">In lists, 96px wide</p>
          <LessonRow type="video" title="Velocity and speed" meta="18 min" thumbnail={{ duration: '18:42' }} status="progress" progress={40} onClick={() => {}} />
          <LessonRow type="notes" title="Formula sheet" meta="PDF · 6 pages" thumbnail={{}} status="done" onClick={() => {}} />
          <LessonRow type="quiz" title="Quick check: units" meta="10 questions" thumbnail={{}} onClick={() => {}} />
          <LessonRow type="assignment" title="Numericals on projectile motion" meta="Due 12 January" thumbnail={{}} onClick={() => {}} />
          <LessonRow type="test" title="Chapter test" meta="20 questions · 30 min" thumbnail={{}} onClick={() => {}} />
        </div>
        <div style={{ minWidth: 0, overflow: 'hidden', margin: '0 calc(-1 * var(--margin-screen))', padding: '0 var(--margin-screen) var(--space-6)', '--media-max-width': '152px' }}>
          <p className="pv-cap">In cards, 152px wide</p>
          <CardRow label="Recently done">
            <CourseCard cover="test" title="Part test 13: Genetics" meta="Test · 142 of 180" onClick={() => {}} />
            <CourseCard cover="notes" title="The mole concept" meta="Chemistry · Notes" onClick={() => {}} />
            <CourseCard cover="live" title="Doubt clearing: kinematics" meta="Physics · Live class" onClick={() => {}} />
          </CardRow>
          <p className="pv-cap" style={{ marginTop: 24 }}>Continue card, 112px</p>
          <ContinueCard cover="audio" title="Revision: equations of motion" meta="Physics · 4 min left" progress={55} onClick={() => {}} />
        </div>
      </div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
