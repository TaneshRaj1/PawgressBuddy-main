// STUDENT 3
function HistoryPage({ history }) {
  const latestFirst = [...history].reverse();
  return (
    <section>
      <h2>Completed tasks</h2>
      {history.length === 0 && <p className="empty">Nothing yet. Finish a task to see it here.</p>}
      <ul className="list">
        {latestFirst.map((h) => (
          <li key={h.id} className="card task">
            <div>
              <h3>{h.title}</h3>
              <span className="tag">Day {h.day}</span>
            </div>
            <span className="xp">+{h.exp} XP</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
export default HistoryPage;
