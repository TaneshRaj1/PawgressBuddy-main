// STUDENT 3 (Faris): list of completed tasks, each with a Remove button
function HistoryPage({ history, onRemoveHistory }) {
  // newest first (copy the array so the original is not changed)
  const newestFirst = [...history].reverse();
  const totalHistoryXp = history.reduce((sum, item) => sum + Number(item.exp || 0), 0);

  return (
    <section>
      <div className="section-head">
        <h2>Completed tasks ({history.length})</h2>
        {history.length > 0 && <span className="pill-stat">+{totalHistoryXp} XP earned</span>}
      </div>

      {/* empty state */}
      {history.length === 0 && (
        <p className="empty">Nothing yet. Finish a task to see it here.</p>
      )}

      <ul className="list">
        {newestFirst.map((h) => (
          <li key={h.id} className="card task">
            <div>
              <h3>{h.title}</h3>
              <div className="meta-row">
                <span className="tag">Day {h.day}</span>
                {h.category && <span className="tag">{h.category}</span>}
                <span className="xp">+{h.exp} XP</span>
              </div>
            </div>
            {/* removing takes the XP back */}
            <button
              type="button"
              className="btn btn-ghost btn-danger"
              onClick={() => onRemoveHistory(h.id)}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default HistoryPage;