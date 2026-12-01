import TaskForm from "../components/TaskForm";

function TaskPoolPage({ pool, onAddTask }) {
  return (
    <>
      <TaskForm onAddTask={onAddTask} />
      <h2>Task pool ({pool.length})</h2>
      <ul className="list">
        {pool.map((t) => (
          <li key={t.id} className="card task">
            <div>
              <h3>{t.title}</h3>
              <span className="tag">{t.category}</span>{" "}
              <span className="xp">+{t.exp} XP</span>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
export default TaskPoolPage;
