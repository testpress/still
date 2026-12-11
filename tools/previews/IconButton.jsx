const { IconButton } = window.Still;
function Demo() {
  const [bm, setBm] = React.useState(true);
  const [bm2, setBm2] = React.useState(false);
  return (
    <div className="pv">
      <div><p className="pv-cap">Plain — in bars and rows</p><div className="pv-row">
        <IconButton icon="arrow-left" label="Back" /><IconButton icon="magnifying-glass" label="Search" />
        <IconButton icon="bell" label="Notifications" /><IconButton icon="dots-three-vertical" label="More" />
      </div></div>
      <div><p className="pv-cap">Tonal · accent · large</p><div className="pv-row">
        <IconButton icon="bookmark-simple" label="Bookmark" variant="tonal" />
        <IconButton icon="share-network" label="Share" variant="tonal" />
        <IconButton icon="play" label="Play" variant="accent" size="lg" />
        <IconButton icon="download-simple" label="Download" disabled />
      </div></div>
      <div><p className="pv-cap">Toggle — tap to try. On = Fill icon in accent</p><div className="pv-row">
        <IconButton icon="bookmark-simple" label="Bookmark" selected={bm} onClick={() => setBm(!bm)} />
        <IconButton icon="bookmark-simple" label="Bookmark" selected={bm2} onClick={() => setBm2(!bm2)} />
        <IconButton icon="bookmark-simple" label="Bookmark" variant="tonal" selected={bm} onClick={() => setBm(!bm)} />
        <IconButton icon="bookmark-simple" label="Bookmark" variant="tonal" selected={bm2} onClick={() => setBm2(!bm2)} />
      </div></div>
      <div><p className="pv-cap">Badges — a dot for "something new", a number for "this many" (99+ above 99)</p><div className="pv-row">
        <IconButton icon="bell" label="Notifications" badge={3} />
        <IconButton icon="chats-circle" label="Doubts" badge />
        <IconButton icon="bell" label="Notifications" badge={128} />
        <IconButton icon="bell" label="Notifications" variant="tonal" badge={12} />
      </div></div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
