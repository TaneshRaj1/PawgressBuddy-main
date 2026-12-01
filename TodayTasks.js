import TaskCard from "./TaskCard";

export function pickRandomTasks(pool, count = 2) {
  return [...pool]
    .sort(() => Math.random() - 0.5)
    .slice(0, count)
    .map((t) => ({ ...t, done: false }));
}

function TodayTasks({ tasks, onCompleteTask }) {
  return (
    <section>
      <h2>Today's tasks</h2>
      <ul className="list">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} onCompleteTask={onCompleteTask} />
        ))}
      </ul>
    </section>
  );
}
export default TodayTasks;
