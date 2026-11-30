// STUDENT 3
import { useState } from "react";

function TaskForm({ pool, onAddTask }) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Health");
  const [exp, setExp] = useState(50);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setSuccess("");
    const name = title.trim();

    if (name.length < 3) return setError("Task name needs at least 3 characters.");
    if (pool.some((t) => t.title.toLowerCase() === name.toLowerCase()))
      return setError("That task is already in your pool.");
    if (Number.isNaN(Number(exp)) || Number(exp) < 10 || Number(exp) > 100) {
  return setError("XP must be a number between 10 and 100.");
}

    onAddTask({ title: name, category: category, exp: Number(exp) });
    setTitle("");
    setError("");
    setSuccess(`"${name}" added to your pool.`);
  }

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h2>Add a task</h2>
      <label>Task name
        <input type="text" placeholder="e.g. Practise guitar" value={title}
          onChange={(e) => setTitle(e.target.value)} />
      </label>
      <label>Category
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>Health</option>
          <option>Study</option>
          <option>Home</option>
          <option>Social</option>
          <option>Other</option>
        </select>
      </label>
      <label>XP reward (10-100)
        <input type="number" value={exp} onChange={(e) => setExp(e.target.value)} />
      </label>
      {error && <p className="error">{error}</p>}
      {success && <p className="success">{success}</p>}
      <button className="btn">Add task</button>
    </form>
  );
}
export default TaskForm;
