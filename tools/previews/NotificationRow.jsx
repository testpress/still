const { NotificationRow } = window.Still;
function Demo() {
  return (
    <div style={{ maxWidth: 360 }}>
      <NotificationRow kind="live" unread title="Projectile motion is live" body="Dr. Anitha Rao started the class · 1,240 watching" time="Now" action="Join" />
      <NotificationRow kind="doubt" unread title="Your doubt was answered" body="“Why is the range the same for 30° and 60°?”" time="1 h ago" />
      <NotificationRow kind="result" title="Kinematics test results are out" body="52 / 80 · see what stood out" time="3 h ago" />
      <NotificationRow kind="payment" title="Payment confirmed" body="Complete Physics · ₹4,499" time="12 Nov" />
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
