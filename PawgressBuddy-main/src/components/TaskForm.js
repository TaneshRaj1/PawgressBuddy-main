// STUDENT 3 (Faris): form to add a task (with validation)
import { useState } from "react";

function TaskForm({ pool, onAddTask }) {
  // what the user is typing
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Health");
  const [exp, setExp] = useState(50);
  // feedback messages
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleSubmit(e) {
    e.preventDefault(); // stop the page from reloading
    setSuccess("");
    const name = title.trim();
    const numericExp = Number(exp);

    // validation: show an error and stop
    if (name.length < 3) return setError("Task name needs at least 3 characters.");
    if (pool.some((t) => t.title.toLowerCase() === name.toLowerCase()))
      return setError("That task is already in your pool.");
    if (Number.isNaN(numericExp) || numericExp < 10 || numericExp > 100)
      return setError("XP must be between 10 and 100.");

    // valid: send the task up to App, then clear the form
    onAddTask({ title: name, category, exp: numericExp });
    setTitle("");
    setExp(50);
    setError("");
    setSuccess(`"${name}" added to your pool.`);
  }

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h2>Add a task</h2>
      <label>
        Task name
        <input
          type="text"
          placeholder="e.g. Practise guitar"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (error) setError("");
          }}
        />
      </label>
      <div className="form-row">
        <label>
          Category
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option>Health</option>
            <option>Study</option>
            <option>Home</option>
            <option>Social</option>
            <option>Other</option>
          </select>
        </label>
        <label>
          XP reward (10-100)
          <input
            type="number"
            min="10"
            max="100"
            step="5"
            value={exp}
            onChange={(e) => {
              setExp(e.target.value);
              if (error) setError("");
            }}
          />
        </label>
      </div>
      {error && <p className="error">{error}</p>}
      {success && <p className="success">{success}</p>}
      <button type="submit" className="btn">Add task</button>
    </form>
  );
}

export default TaskForm;