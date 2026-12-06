const M = ({ tex, d }) => {
  const ref = React.useRef(null);
  React.useEffect(() => { const go = () => (window.katex ? katex.render(tex, ref.current, { throwOnError: false, displayMode: !!d }) : setTimeout(go, 50)); go(); }, [tex]);
  return d ? <div ref={ref}>{tex}</div> : <span ref={ref}>{tex}</span>;
};
const { SolutionBlock } = window.Still;
const vposter = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 9"><rect width="16" height="9" fill="#24493f"/><path d="M3 7 L7 3 L10 5 L13 2" stroke="#e8efe9" stroke-width=".4" fill="none"/></svg>');
function Demo() {
  return (
    <div style={{ maxWidth: 400 }}>
      <SolutionBlock video={{ poster: vposter, duration: '3:20', teacher: 'Dr. Anitha Rao' }}>
        <p>The particle starts from rest, so <M tex="u = 0" />. Use the second equation of motion:</p>
        <M d tex="s = ut + \tfrac{1}{2}at^2 = 0 + \tfrac{1}{2}(2)(5)^2 = 25\,\text{m}" />
        <p>So the answer is <b>B, 25 m</b>.</p>
      </SolutionBlock>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
