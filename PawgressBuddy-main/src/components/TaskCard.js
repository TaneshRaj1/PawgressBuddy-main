// STUDENT 2
function TaskCard({ task, onCompleteTask }) {
  return (
    <li className={`card task ${task.done ? "task-done" : ""}`}>
      <div>
        <h3>{task.title}</h3>
        <span className="tag">{task.category}</span>{" "}
        <span className="xp">+{task.exp} XP</span>
      </div>
      {task.done ? (
        <span className="badge">Done ✓</span>
      ) : (
        <button className="btn" onClick={() => onCompleteTask(task.id)}>Complete</button>
      )}
    </li>
  );
}
export default TaskCard;
