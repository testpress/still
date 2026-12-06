const { Highlight, ListRow } = window.Still;
function Demo() {
  return (
    <div className="pv-cols">
      <div><p className="pv-cap">Results — the matched words go Medium</p>
        <ListRow leadingIcon="play-circle" title={<Highlight text="Graphs in kinematics" query="kinematics" />} meta="Physics · 22 min" />
        <ListRow leadingIcon="exam" title={<Highlight text="Chapter test: Kinematics" query="kinematics" />} meta="20 questions" />
      </div>
      <div><p className="pv-cap">Suggestions (typed) — what they typed steps back</p>
        <p className="item" style={{ margin: '14px 0' }}><Highlight text="kinematics in one dimension" query="kin" typed /></p>
        <p className="item" style={{ margin: '14px 0' }}><Highlight text="kinetic energy" query="kin" typed /></p>
      </div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
