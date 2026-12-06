const { NavRail, Avatar } = window.Still;
const items = [
  { value: 'home', label: 'Home', icon: 'house' },
  { value: 'courses', label: 'Courses', icon: 'book-open' },
  { value: 'tests', label: 'Tests', icon: 'exam' },
  { value: 'doubts', label: 'Doubts', icon: 'chats-circle', badge: 3 },
  { value: 'you', label: 'You', icon: 'user-circle' },
];
function Demo() {
  const [v, setV] = React.useState('courses');
  return (
    <div className="stage">
      <NavRail items={items} value={v} onChange={setV} header={<Avatar name="Vidya Academy" size={40} />} />
      <div className="content"><p className="headline">Your courses</p><b /><b className="s" /><b /><b className="s" /></div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
