import PetDisplay from "../components/PetDisplay";
import TodayTasks from "../components/TodayTasks";

function HomePage({ xp, day, tasks, onCompleteTask }) {
  return (
    <>
      <PetDisplay xp={xp} day={day} />
      <TodayTasks tasks={tasks} onCompleteTask={onCompleteTask} />
    </>
  );
}
export default HomePage;
