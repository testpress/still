const { TopicRow, StatusPill } = window.Still;
function Demo() {
  return (
    <div className="sp"><div className="sp-col" style={{ width: 360, gap: 0 }}>
      <TopicRow index={1} title="Definition and properties of AC" level={1} defaultOpen steps={[
        { icon: 'cards', title: 'Learn with flashcards', subtitle: '14 cards', done: true, onClick: () => {} },
        { icon: 'clipboard-text', title: 'Take the quiz', subtitle: 'Score 9 of 14 to reach Practising', onClick: () => {} },
      ]} />
      <TopicRow index={2} title="Peak, RMS and average values of current and voltage" level={2}
        tag={<StatusPill>High weightage</StatusPill>} steps={[]} />
      <TopicRow index={3} title="Circuits with only a resistor" level={3} steps={[]} />
      <TopicRow index={4} title="Circuits with only an inductor" level={0} steps={[]} divider={false} />
    </div></div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
