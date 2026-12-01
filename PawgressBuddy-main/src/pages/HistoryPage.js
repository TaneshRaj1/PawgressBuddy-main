// STUDENT 3 (Faris): list of completed tasks, each with a Remove button
function HistoryPage({ history, onRemoveHistory }) {
  // newest first (copy the array so the original is not changed)
  const newestFirst = [...history].reverse();

  return (
    <section>
      <h2>Completed tasks</h2>

      {/* empty state */}
      {history.length === 0 && <p className="empty">Nothing yet. Finish a task to see it here.</p>}

      <ul className="list">
        {newestFirst.map((h) => (
          <li key={h.id} className="card task">
            <div>
              <h3>{h.title}</h3>
              <span className="tag">Day {h.day}</span>{" "}
              <span className="xp">+{h.exp} XP</span>
            </div>
            {/* removing takes the XP back */}
            <button className="btn btn-ghost" onClick={() => onRemoveHistory(h.id)}>
              Remove
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default HistoryPage;
