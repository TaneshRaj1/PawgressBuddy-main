// STUDENT 2 (Aisyah): one task in today's list
function TaskCard({ task, onCompleteTask, onUndoTask }) {
  return (
    <li className={`card task ${task.done ? "task-done" : ""}`}>
      <div>
        <h3>{task.title}</h3>
        <span className="tag">{task.category}</span>{" "}
        <span className="xp">+{task.exp} XP</span>
      </div>

      {/* Not done: Complete button. Done: tick and Undo button */}
      {task.done ? (
        <div className="actions">
          <span className="badge">Done ✓</span>
          <button className="btn btn-ghost" onClick={() => onUndoTask(task.id)}>
            Undo
          </button>
        </div>
      ) : (
        <button className="btn" onClick={() => onCompleteTask(task.id)}>
          Complete
        </button>
      )}
    </li>
  );
}

export default TaskCard;
