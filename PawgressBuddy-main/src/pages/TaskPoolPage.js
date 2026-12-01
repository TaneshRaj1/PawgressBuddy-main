// STUDENT 3 (Faris): add, filter and remove tasks in the pool
import { useState } from "react";
import TaskForm from "../components/TaskForm";

function TaskPoolPage({ pool, onAddTask, onDeleteTask }) {
  // which category filter is selected
  const [filter, setFilter] = useState("All");
  const categories = ["All", "Health", "Study", "Home", "Social", "Other"];

  // show every task, or only the ones in the chosen category
  const shown = filter === "All" ? pool : pool.filter((t) => t.category === filter);

  return (
    <>
      <TaskForm pool={pool} onAddTask={onAddTask} />

      <h2>Task pool ({pool.length})</h2>
      <div className="filters">
        {categories.map((c) => (
          <button key={c} className={`chip ${filter === c ? "active" : ""}`}
            onClick={() => setFilter(c)}>
            {c}
          </button>
        ))}
      </div>

      {/* empty state */}
      {shown.length === 0 && <p className="empty">No tasks in this category.</p>}

      <ul className="list">
        {shown.map((t) => (
          <li key={t.id} className="card task">
            <div>
              <h3>{t.title}</h3>
              <span className="tag">{t.category}</span>{" "}
              <span className="xp">+{t.exp} XP</span>
            </div>
            <button className="btn btn-ghost" onClick={() => onDeleteTask(t.id)}>Remove</button>
          </li>
        ))}
      </ul>
    </>
  );
}

export default TaskPoolPage;
