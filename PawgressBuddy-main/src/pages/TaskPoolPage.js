// STUDENT 3 (Faris): add, search, filter, and remove tasks in the pool
import { useState } from "react";
import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";

function TaskPoolPage({ pool, onAddTask, onDeleteTask }) {
  // which category filter and search text are selected
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const categories = ["All", "Health", "Study", "Home", "Social", "Other"];

  // show every task matching both category and search text
  const shown = pool.filter((t) => {
    const matchesCategory = filter === "All" || t.category === filter;
    const matchesSearch = t.title.toLowerCase().includes(query.trim().toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <TaskForm pool={pool} onAddTask={onAddTask} />

      <div className="section-head">
        <h2>
          Task pool ({shown.length === pool.length ? pool.length : `${shown.length} of ${pool.length}`})
        </h2>
      </div>

      <input
        type="search"
        className="search-input"
        placeholder="Search tasks in pool..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <div className="filters">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            className={`chip ${filter === c ? "active" : ""}`}
            onClick={() => setFilter(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {/* empty state */}
      {shown.length === 0 && (
        <p className="empty">
          {query.trim()
            ? `No tasks matching "${query.trim()}" in ${filter}.`
            : "No tasks in this category."}
        </p>
      )}

      <ul className="list">
        {shown.map((t) => (
          <TaskCard key={t.id} task={t} onDeleteTask={onDeleteTask} />
        ))}
      </ul>
    </>
  );
}

export default TaskPoolPage;