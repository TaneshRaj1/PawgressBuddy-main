import ExpBar from "./ExpBar";
import { HATCH_XP } from "../data";

function PetDisplay({ xp, day }) {
  const hatched = xp >= HATCH_XP;

  return (
    <section className="device">
      <div className="screen">
        <div className="pet">
          {hatched ? "🐥" : "🥚"}
        </div>
      </div>
      <p className="pet-message">Day {day}</p>
      <ExpBar xp={xp} max={HATCH_XP} />
    </section>
  );
}
export default PetDisplay;
