// STUDENT 1 (Tanesh): shows the egg or the pet
import ExpBar from "./ExpBar";
import { HATCH_XP } from "../data";

function PetDisplay({ xp }) {
  // true once the pet has enough XP to hatch
  const hatched = xp >= HATCH_XP;

  return (
    <section className="device">
      <div className="screen">
        <div className="pet">{hatched ? "🐥" : "🥚"}</div>
      </div>

      {hatched ? (
        <p className="badge">Your pet hatched! ({xp} XP)</p>
      ) : (
        <>
          <p className="pet-message">Complete tasks to hatch the egg.</p>
          <ExpBar xp={xp} max={HATCH_XP} />
        </>
      )}
    </section>
  );
}

export default PetDisplay;
