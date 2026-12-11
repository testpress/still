const { Onboarding } = window.Still;
const SLIDES = [
  { title: 'Your classes, on your phone', body: 'Live classes, recordings and notes from Apex Academy — in one place.', icon: 'video-camera', pattern: 'study' },
  { title: 'Study without internet', body: 'Download lessons and notes on Wi-Fi. They keep working on the bus, in the hostel, anywhere.', icon: 'download-simple', pattern: 'study' },
  { title: 'Practise like the real exam', body: 'Mock tests in the NTA pattern, with your rank among everyone who took them.', icon: 'exam', pattern: 'study' },
];
function Demo() {
  return (
    <div className="sp">
      {[0, 1, 2].map((n) => (
        <div key={n} className="sp-col"><p className="pv-cap">{['1 · Skip is always available', '2 · Swipe or Next', '3 · Get started — no Skip needed'][n]}</p>
          <div className="sp-phone"><Onboarding slides={SLIDES} start={n} onSkip={() => {}} onDone={() => {}} /></div></div>
      ))}
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
