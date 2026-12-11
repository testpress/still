const { Icon } = window.Still;
const RATIOS = [["light", "ink", "surface", "17.8"], ["light", "ink-secondary", "surface", "7.9"], ["light", "ink-tertiary", "surface", "5.2"], ["light", "ink-secondary", "surface-secondary", "7.2"], ["light", "accent", "surface", "5.8"], ["light", "on-accent", "accent", "5.8"], ["light", "accent-ink", "surface-accent", "8.0"], ["light", "success", "success-subtle", "4.8"], ["light", "danger", "danger-subtle", "5.7"], ["light", "warning", "warning-subtle", "5.7"], ["light", "ink-disabled", "surface", "2.3"], ["dark", "ink", "surface", "16.6"], ["dark", "ink-secondary", "surface", "9.8"], ["dark", "ink-tertiary", "surface", "6.4"], ["dark", "ink-secondary", "surface-secondary", "8.7"], ["dark", "accent", "surface", "10.1"], ["dark", "on-accent", "accent", "8.2"], ["dark", "accent-ink", "surface-accent", "9.0"], ["dark", "success", "success-subtle", "7.1"], ["dark", "danger", "danger-subtle", "6.6"], ["dark", "warning", "warning-subtle", "8.1"], ["dark", "ink-disabled", "surface", "3.1"]];
const NAMES = { 'ink/surface': 'Body text', 'ink-secondary/surface': 'Secondary text', 'ink-tertiary/surface': 'Hints, timestamps', 'ink-secondary/surface-secondary': 'Secondary text on grey', 'accent/surface': 'Links, accent', 'on-accent/accent': 'Primary button label', 'accent-ink/surface-accent': 'Tonal button label', 'success/success-subtle': 'Correct, solved', 'danger/danger-subtle': 'Wrong, errors', 'warning/warning-subtle': 'Warnings', 'ink-disabled/surface': 'Disabled (exempt)' };
function Section({ icon, title, children }) {
  return (
    <section className="ax-sec">
      <span className="ax-icon"><Icon name={icon} size={22} /></span>
      <div><h2 className="title-m">{title}</h2>{children}</div>
    </section>
  );
}
function Demo() {
  const light = RATIOS.filter((r) => r[0] === 'light'); const dark = RATIOS.filter((r) => r[0] === 'dark');
  return (
    <div className="ax">
      <header>
        <p className="label" style={{ color: 'var(--accent-ink)', margin: 0 }}>Accessibility</p>
        <h1 className="headline" style={{ margin: '8px 0 12px' }}>Every student, every phone</h1>
        <p className="body-l ink2" style={{ margin: 0, maxWidth: 640 }}>Students use low-cost phones in bright sunlight, with large text, in Hindi or Tamil, with TalkBack, on a train. Design for these conditions first; the result works for every student.</p>
      </header>

      <Section icon="eye" title="Contrast — measured, not guessed">
        <p className="body-l ink2">WCAG AA: 4.5:1 for text, 3:1 for large text and controls. These are computed from the tokens with the default accent; <code>derive.mjs</code> checks every institute's accent the same way.</p>
        <table className="ax-table body">
          <thead><tr><th>Pair</th><th>Light</th><th>Dark</th></tr></thead>
          <tbody>{light.map((r, i) => { const k = r[1] + '/' + r[2]; const ok = (v) => parseFloat(v) >= 4.5 || k.startsWith('ink-disabled'); return (
            <tr key={k}><td>{NAMES[k]} <span className="ink3">{r[1]} on {r[2]}</span></td><td className={ok(r[3]) ? '' : 'bad'}>{r[3]}</td><td className={ok(dark[i][3]) ? '' : 'bad'}>{dark[i][3]}</td></tr>); })}</tbody>
        </table>
      </Section>

      <Section icon="check-circle" title="Never colour alone">
        <ul className="ax-list body-l">
          <li>Review answers: colour <b>+ icon + words</b> ("Your answer", "Correct answer").</li>
          <li>Exam palettes: <b>shape + colour</b>, as on the real exam screens.</li>
          <li>Graded palette: wrong has a ring, not just red.</li>
          <li>Live: the dot <b>and</b> the word "Live". Status pills always have words.</li>
        </ul>
      </Section>

      <Section icon="text-aa" title="Text size and scripts">
        <ul className="ax-list body-l">
          <li>Text follows the phone's font size, up to <b>200%</b>. Layouts wrap; nothing important truncates.</li>
          <li>Buttons and fields grow with text — 48px is a minimum, not a fixed height.</li>
          <li>Indian scripts: letter-spacing 0 and +2px line height on labels (built into the type styles via <code>lang</code>). Always set <code>lang</code> on mixed-language content.</li>
          <li>Maths renders as real text (KaTeX / native maths), never as images of equations.</li>
        </ul>
      </Section>

      <Section icon="hand-palm" title="Touch">
        <ul className="ax-list body-l">
          <li>Targets at least <b>48dp</b> (Android) / <b>44pt</b> (iOS), even when the icon is 20px.</li>
          <li>Rows are one tap target; buttons inside rows stay separate (no nested buttons).</li>
          <li>No gesture without a button: swipe-to-close sheets also have ×; double-tap-to-skip video also has the skip buttons.</li>
        </ul>
      </Section>

      <Section icon="headset" title="Screen readers">
        <ul className="ax-list body-l">
          <li>Every icon-only button has a label: "Mark for review", "Download", "Raise hand".</li>
          <li>States are spoken in words: "Question 5, answered, marked for review"; "Downloading, 42%. Cancel".</li>
          <li>Live regions only where it helps: chat, AI answers, connection changes. The exam timer announces at 5 and 1 minutes left — not every second.</li>
          <li>Reading order matches the screen; sheets and dialogs trap focus and return it on close.</li>
        </ul>
      </Section>

      <Section icon="play-circle" title="Motion and media">
        <ul className="ax-list body-l">
          <li>With reduced motion on, slides become fades and pulses stop (live dot, skeletons, caret).</li>
          <li>Every video lesson has captions; transcripts make them searchable and readable.</li>
          <li>Nothing autoplays with sound.</li>
        </ul>
      </Section>

      <Section icon="timer" title="Tests">
        <ul className="ax-list body-l">
          <li>Institutes can give a student extra time; the timer and palette work unchanged.</li>
          <li>No time-limited dialogs. Submit always asks, and says what's unanswered.</li>
          <li>Answers save as you go — a dropped connection never loses work.</li>
        </ul>
      </Section>

      <Section icon="shield-check" title="Test every screen with">
        <div className="ax-tests">
          {['TalkBack (Android) and VoiceOver (iOS)', 'Font size at the largest setting', 'Dark mode', 'Greyscale — does anything rely on colour?', 'Hindi or Tamil sample text', 'Airplane mode'].map((x) => <span key={x} className="ax-chip body">{x}</span>)}
        </div>
      </Section>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
