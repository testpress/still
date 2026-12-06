const { KeyMoments } = window.Still;
function Demo() {
  return (
    <div style={{ maxWidth: 360 }}>
      <KeyMoments points={[
        { t: 14, text: 'Velocity changes by the same amount every second' },
        { t: 62, text: 'Why distance ≠ speed × time when speeding up' },
        { t: 96, text: 'Second equation: s = ut + ½at²' },
        { t: 188, text: 'Worked example: car from rest, 5 s' },
      ]} />
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
