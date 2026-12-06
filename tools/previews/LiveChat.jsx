const { LiveChat } = window.Still;
function Demo() {
  const [m, setM] = React.useState([
    { name: 'Rahul K', text: 'Sir, is the range same for 30° and 60°?' },
    { name: 'Sneha P', text: 'yes it is, complementary angles' },
    { name: 'Dr. Anitha Rao', role: 'teacher', text: 'Correct, Sneha. Rahul — check the sin 2θ term.' },
  ]);
  const [hand, setHand] = React.useState(false);
  return (
    <div style={{ height: 380, maxWidth: 360 }}>
      <LiveChat messages={m} pinned={{ name: 'Dr. Anitha Rao', text: 'Notes PDF is in the Notes tab after class.' }}
        onSend={(t) => setM([...m, { role: 'me', text: t }])} onRaiseHand={() => setHand(!hand)} handRaised={hand} />
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
