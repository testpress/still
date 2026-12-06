const M = ({ tex, d }) => {
  const ref = React.useRef(null);
  React.useEffect(() => { const go = () => (window.katex ? katex.render(tex, ref.current, { throwOnError: false, displayMode: !!d }) : setTimeout(go, 50)); go(); }, [tex]);
  return d ? <div ref={ref}>{tex}</div> : <span ref={ref}>{tex}</span>;
};
