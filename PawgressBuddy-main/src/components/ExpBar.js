// STUDENT 1 (Tanesh): XP progress bar
// xp = current XP, max = XP needed to fill the bar
function ExpBar({ xp, max }) {
  // e.g. 120 / 300 = 40%. Math.min stops it going over 100%
  const percentage = Math.min(100, Math.round((xp / max) * 100));

  return (
    <div className="expbar">
      {/* the width of this inner bar is the percentage */}
      <div className="expbar-fill" style={{ width: `${percentage}%` }} />
      <span className="expbar-label">{Math.min(xp, max)} / {max} XP</span>
    </div>
  );
}

export default ExpBar;
