// STUDENT 1 (Tanesh): home page layout (pet on top, today's tasks below)
import PetDisplay from "../components/PetDisplay";
import TodayTasks from "../components/TodayTasks";

function HomePage({ xp, day, tasks, onCompleteTask, onUndoTask }) {
  return (
    <>
      <PetDisplay xp={xp} />
      <TodayTasks
        tasks={tasks}
        day={day}
        onCompleteTask={onCompleteTask}
        onUndoTask={onUndoTask}
      />
    </>
  );
}

export default HomePage;
