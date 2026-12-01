// STUDENT 2 (Aisyah): today's 2 tasks
import TaskCard from "./TaskCard";

// Pick 2 random tasks from the pool and mark them not done
export function pickRandomTasks(pool) {
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 2).map((t) => ({ ...t, done: false }));
}

function TodayTasks({ tasks, day, onCompleteTask, onUndoTask }) {
  // true when every task today is done
  const allDone = tasks.length > 0 && tasks.every((t) => t.done);

  return (
    <section>
      <h2>Today's tasks (Day {day})</h2>

      {/* empty state */}
      {tasks.length === 0 && <p className="empty">No tasks yet. Add some in the Task pool.</p>}

      <ul className="list">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onCompleteTask={onCompleteTask}
            onUndoTask={onUndoTask}
          />
        ))}
      </ul>

      {allDone && <p className="notice">All done for today. New tasks arrive tomorrow!</p>}
    </section>
  );
}

export default TodayTasks;
