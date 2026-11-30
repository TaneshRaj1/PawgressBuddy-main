// STUDENT 2
import TaskCard from "./TaskCard";

// Pick 2 random tasks from the pool for the day
export function pickRandomTasks(pool, count = 2) {
  return [...pool]
    .sort(() => Math.random() - 0.5)
    .slice(0, count)
    .map((t) => ({ ...t, done: false }));
}

function TodayTasks({ tasks, onCompleteTask }) {
  const allDone = tasks.length > 0 && tasks.every((t) => t.done);
  return (
    <section>
      <h2>Today's tasks</h2>
      {tasks.length === 0 && <p className="empty">No tasks yet. Add some in the Task pool.</p>}
      <ul className="list">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} onCompleteTask={onCompleteTask} />
        ))}
      </ul>
      {allDone && <p className="notice">All done for today. New tasks arrive tomorrow!</p>}
    </section>
  );
}
export default TodayTasks;
