const M = ({ tex }) => { const ref = React.useRef(null); React.useEffect(() => { const go = () => (window.katex ? katex.render(tex, ref.current, { throwOnError: false }) : setTimeout(go, 50)); go(); }, [tex]); return <span ref={ref}>{tex}</span>; };
const { HintSteps } = window.Still;
const H = [
  { content: <p>The speed isn't steady. Which equation handles changing speed?</p> },
  { content: <p>Use <M tex="s = ut + \tfrac12 at^2" /> with <M tex="u = 0" />.</p> },
  { content: <p><M tex="s = \tfrac12 (2)(4)^2 = 16\,\text{m}" /></p> },
];
function Demo() {
  return (
    <div style={{ display: 'grid', gap: 24, maxWidth: 360 }}>
      <p className="pv-cap">Nothing opened — tap to try it live</p>
      <HintSteps hints={H} />
      <p className="pv-cap">All opened — the answer is marked as the answer</p>
      <HintSteps hints={H} opened={3} />
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
