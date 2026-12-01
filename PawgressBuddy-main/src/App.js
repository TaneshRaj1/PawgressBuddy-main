import React, { useState } from "react";
import Navbar from "./components/Navbar";
import PetDisplay from "./components/PetDisplay";

function App() {
  // ----- State (Tanesh's part) -----
  const [view, setView] = useState("home"); // which page is showing
  const [xp] = useState(0); // total XP earned (Aisyah adds the setter when tasks work)

  // Aisyah will add: today's tasks, history, day, and the complete/undo functions
  // Faris will add: the task pool, and the add/remove functions

  // ----- What is displayed -----
  return (
    <div className="app">
      <h1>Pawgress</h1>
      <Navbar view={view} onChangeView={setView} />

      {/* Only the page matching "view" is shown */}
      {view === "home" && <PetDisplay xp={xp} />}
    </div>
  );
}

export default App;
