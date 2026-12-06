const { BottomNav } = window.Still;
const items = [
  { value: 'home', label: 'Home', icon: 'house' },
  { value: 'courses', label: 'Courses', icon: 'book-open' },
  { value: 'tests', label: 'Tests', icon: 'exam', badge: 2 },
  { value: 'doubts', label: 'Doubts', icon: 'chats-circle', badge: true },
  { value: 'you', label: 'You', icon: 'user-circle' },
];
function Demo() {
  const [v, setV] = React.useState('home');
  return (
    <div className="pv">
      <div className="pv-phone"><p className="pv-cap">A number for "this many" (Tests · 2), a dot for "something new" (Doubts)</p><BottomNav items={items} value={v} onChange={setV} /></div>
      <div className="pv-phone"><BottomNav items={items.slice(0, 3)} value="tests" /></div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
