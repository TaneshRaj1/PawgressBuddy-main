import React, { useState } from "react";
import { initialTaskPool } from "./data";
import { pickRandomTasks } from "./components/TodayTasks";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import TaskPoolPage from "./pages/TaskPoolPage";
import HistoryPage from "./pages/HistoryPage";

function App() {
  const [view, setView] = useState("home");
  const [pool, setPool] = useState(initialTaskPool);
  const [todayTasks, setTodayTasks] = useState(() => pickRandomTasks(initialTaskPool));
  const [history, setHistory] = useState([]);
  const [day, setDay] = useState(1);

  const xp = history.reduce((sum, h) => sum + h.exp, 0);

  function handleCompleteTask(id) {
    const task = todayTasks.find((t) => t.id === id);
    setTodayTasks((tasks) =>
      tasks.map((t) => (t.id === id ? { ...t, done: true } : t))
    );
    setHistory((h) => [
      ...h,
      { id: Date.now(), title: task.title, exp: task.exp, day: day },
    ]);
  }

  function handleAddTask(task) {
    setPool((p) => [...p, { ...task, id: Date.now() }]);
  }
  function handleDeleteTask(id) {
  setPool((p) => p.filter((t) => t.id !== id));
}

  return (
    <div className="app">
      <h1>Pet Quest</h1>
      <Navbar view={view} onChangeView={setView} />
      {view === "home" && (
        <HomePage xp={xp} day={day} tasks={todayTasks} onCompleteTask={handleCompleteTask} />
      )}
      {view === "pool" && (
        <TaskPoolPage pool={pool} onAddTask={handleAddTask} />
      )}
      {view === "history" && <HistoryPage history={history} />}
      
      {view === "pool" && (
        <TaskPoolPage
          pool={pool}
          onAddTask={handleAddTask}
          onDeleteTask={handleDeleteTask}
        />
      )}
    </div>
  );
}

export default App;
