const M = ({ tex, d }) => {
  const ref = React.useRef(null);
  React.useEffect(() => { const go = () => (window.katex ? katex.render(tex, ref.current, { throwOnError: false, displayMode: !!d }) : setTimeout(go, 50)); go(); }, [tex]);
  return d ? <div ref={ref}>{tex}</div> : <span ref={ref}>{tex}</span>;
};
const { ChatMessage, AiAnswer, Button } = window.Still;
function Demo() {
  return (
    <div style={{ display: 'grid', gap: 24, maxWidth: 360 }}>
      <ChatMessage from="me">Why does the ball take the same time to go up and come down?</ChatMessage>
      <ChatMessage from="ai">
        <AiAnswer plain sources={[{ kind: 'video', title: 'Vertical motion', meta: '08:42' }]}
          footer={<Button variant="text" size="md" icon="chalkboard-teacher">Ask a teacher</Button>}>
          <p>Because gravity slows it on the way up exactly as much as it speeds it up on the way down. With no air resistance, <M tex="t_{up} = t_{down} = u/g" />.</p>
        </AiAnswer>
      </ChatMessage>
      <ChatMessage from="me">What if there is air resistance?</ChatMessage>
      <ChatMessage from="teacher" name="Karthik S">Good question — then the way down takes longer. We'll do this in Lesson 9.</ChatMessage>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
