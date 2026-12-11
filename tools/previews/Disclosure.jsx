const { Disclosure } = window.Still;
function Demo() {
  return (
    <div className="sp"><div className="sp-col" style={{ width: 360 }}>
      <p className="title-m" style={{ margin: '0 0 4px' }}>Questions</p>
      <Disclosure title="Can I watch classes offline?" defaultOpen>
        <p>Yes. Download any lesson on Wi-Fi and watch it without internet for as long as your course is active.</p>
      </Disclosure>
      <Disclosure title="What if I miss a live class?">
        <p>The recording is ready within 2 hours, in the same chapter.</p>
      </Disclosure>
      <Disclosure title="How many devices can I use?" subtitle="Phone, tablet and computer">
        <p>Two at a time. Sign out of an old phone from You → Devices.</p>
      </Disclosure>
      <Disclosure title="Is there a refund?">
        <p>Within 7 days of buying, if you have watched less than 10% of the course.</p>
      </Disclosure>
    </div></div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
