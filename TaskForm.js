import { useState } from "react";

function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Health");
  const [exp, setExp] = useState(50);

  function handleSubmit(e) {
    e.preventDefault();
    onAddTask({ title: title, category: category, exp: Number(exp) });
    setTitle("");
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
      <label>XP reward
        <input type="number" value={exp} onChange={(e) => setExp(e.target.value)} />
      </label>
      <button className="btn">Add task</button>
    </form>
  );
}
export default TaskForm;
