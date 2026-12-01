import React, { useState } from "react";
import { initialTaskPool } from "./data";
import { pickRandomTasks } from "./components/TodayTasks";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";

function App() {
  // ----- State -----
  const [view, setView] = useState("home"); // which page is showing (Tanesh)
  const [pool] = useState(initialTaskPool); // all available tasks (Faris adds the setter later)
  const [todayTasks, setTodayTasks] = useState(pickRandomTasks(initialTaskPool)); // today's 2 tasks (Aisyah)
  const [history, setHistory] = useState([]); // completed tasks (Aisyah)
  const [xp, setXp] = useState(0); // total XP earned
  const [day, setDay] = useState(1); // current day number (Aisyah)

  // ----- Today's tasks (Aisyah's part) -----

  // Complete a task: mark it done, add XP, and record it in history
  function handleCompleteTask(id) {
    const task = todayTasks.find((t) => t.id === id);
    setTodayTasks(todayTasks.map((t) => (t.id === id ? { ...t, done: true } : t)));
    setXp(xp + task.exp);
    setHistory([
      ...history,
      { id: Date.now(), taskId: task.id, title: task.title, exp: task.exp, day: day },
    ]);
  }

  // Undo a task completed today: find its history entry and remove it
  function handleUndoTask(taskId) {
    const entry = history.find((h) => h.taskId === taskId && h.day === day);
    if (entry) handleRemoveHistory(entry.id);
  }

  // Skip to the next day with 2 new random tasks (for demo)
  function handleNextDay() {
    setDay(day + 1);
    setTodayTasks(pickRandomTasks(pool));
  }

  // Remove a history entry: take back its XP (used by Undo now, History page later)
  function handleRemoveHistory(entryId) {
    const entry = history.find((h) => h.id === entryId);
    setHistory(history.filter((h) => h.id !== entryId));
    setXp(xp - entry.exp);

    // If it was done today, make that task available again
    if (entry.day === day) {
      setTodayTasks(
        todayTasks.map((t) => (t.id === entry.taskId ? { ...t, done: false } : t))
      );
    }
  }

  // Faris will add: the add/remove task functions and the History page

  // ----- What is displayed -----
  return (
    <div className="app">
      <h1>Pawgress</h1>
      <Navbar view={view} onChangeView={setView} />

      {/* Only the page matching "view" is shown */}
      {view === "home" && (
        <HomePage
          xp={xp}
          day={day}
          tasks={todayTasks}
          onCompleteTask={handleCompleteTask}
          onUndoTask={handleUndoTask}
        />
      )}

      <footer>
        <button className="btn btn-ghost" onClick={handleNextDay}>
          Demo: skip to next day
        </button>
      </footer>
    </div>
  );
}

export default App;
