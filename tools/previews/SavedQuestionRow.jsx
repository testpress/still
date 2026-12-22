const { SavedQuestionRow } = window.Still;
function Demo() {
  return (
    <div className="sp"><div className="sp-col" style={{ width: 360, gap: 0 }}>
      <SavedQuestionRow reason="wrong" from="Mock test 3" when="2 days ago" stem="The phase difference between current and voltage in an AC circuit is π/4. If the frequency is 50 Hz, the time difference is" />
      <SavedQuestionRow reason="skipped" from="Kinematics chapter test" when="Last week" stem="A ball is thrown up at 20 m/s. How long does it take to return to the thrower's hand?" />
      <SavedQuestionRow reason="saved" when="3 Dec" stem="Which of the following is not a state function: enthalpy, entropy, work or internal energy?" subject="Chemistry · Thermodynamics" />
      <SavedQuestionRow reason="wrong" from="Mock test 2" understood divider={false} stem="In a series LCR circuit at resonance, the impedance is equal to" />
    </div></div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
