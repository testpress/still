const { Icon } = window.Still;
const groups = [
  ['Navigation', ['house','book-open','exam','chats-circle','user-circle','magnifying-glass','bell','arrow-left','arrow-right','caret-left','caret-right','caret-up','caret-down','x','dots-three-vertical','funnel-simple','sort-ascending']],
  ['Learning', ['play-circle','video-camera','headphones','file-text','notebook','clipboard-text','calculator','question','lightbulb','graduation-cap','certificate','seal-check','trophy','fire-simple','chart-line-up','calendar-blank','clock','timer','translate']],
  ['Actions', ['play','pause','download-simple','upload-simple','bookmark-simple','flag','star','share-network','pencil-simple','trash','plus','minus','camera','image','paperclip','eye','eye-slash','gear-six','sign-out']],
  ['Status and system', ['check','check-circle','info','warning-circle','x-circle','lock-simple','wifi-slash','arrow-clockwise']],
  ['AI and conversation', ['thumbs-up','thumbs-down','copy','microphone','arrow-up','stop','chalkboard-teacher','text-align-left','cards']],
  ['Account', ['device-mobile','monitor','sun','moon','text-aa','shield-check','headset']],
  ['Live', ['broadcast','hand-palm','push-pin','chart-bar-horizontal','bell-simple-ringing']],
  ['Buying', ['storefront','shopping-cart-simple','shopping-bag','tag','seal-percent','credit-card','wallet','currency-inr','receipt']],
];
function Demo() {
  return (
    <div className="pv">
      {groups.map(([g, names]) => (
        <div key={g}>
          <p className="pv-cap">{g}</p>
          <div className="grid">{names.map((n) => (
            <div key={n} className="cell"><Icon name={n} size={24} /><span>{n}</span></div>
          ))}</div>
        </div>
      ))}
      <div>
        <p className="pv-cap">Fill — “on” states only: active navigation, toggled-on buttons</p>
        <div className="grid">{['house','book-open','exam','chats-circle','user-circle','storefront','bookmark-simple','flag','star'].map((n) => (
          <div key={n} className="cell"><Icon name={n} weight="fill" size={24} color="var(--accent-ink)" /><span>{n}</span></div>
        ))}</div>
      </div>
      <div>
        <p className="pv-cap">Sizes 16 · 20 · 24 · 28</p>
        <div className="pv-row">{[16,20,24,28].map((s) => <Icon key={s} name="graduation-cap" size={s} />)}</div>
      </div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
