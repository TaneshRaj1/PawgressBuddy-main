function ExpBar({ xp, max }) {
  const percentage = Math.min(100, Math.round((xp / max) * 100));
  return (
    <div className="expbar">
      <div className="expbar-fill" style={{ width: `${percentage}%` }} />
      <span className="expbar-label">{Math.min(xp, max)} / {max} XP</span>
    </div>
  );
}
export default ExpBar;
