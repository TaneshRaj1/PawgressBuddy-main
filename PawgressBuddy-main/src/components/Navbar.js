// STUDENT 1 (Tanesh): buttons to switch pages
// view = current page, onChangeView = function from App to change it
function Navbar({ view, onChangeView }) {
  return (
    <nav className="nav">
      {/* the current page's button gets the "active" style */}
      <button className={view === "home" ? "active" : ""} onClick={() => onChangeView("home")}>
        My pet
      </button>
      <button className={view === "pool" ? "active" : ""} onClick={() => onChangeView("pool")}>
        Task pool
      </button>
      <button className={view === "history" ? "active" : ""} onClick={() => onChangeView("history")}>
        History
      </button>
    </nav>
  );
}

export default Navbar;
