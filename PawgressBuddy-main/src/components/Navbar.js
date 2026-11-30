function Navbar({ view, onChangeView }) {
  const links = [
    { id: "home", label: "My pet" },
    { id: "pool", label: "Task pool" },
    { id: "history", label: "History" },
  ];
  return (
    <nav className="nav">
      {links.map((link) => (
        <button
          key={link.id}
          className={view === link.id ? "active" : ""}
          onClick={() => onChangeView(link.id)}
        >
          {link.label}
        </button>
      ))}
    </nav>
  );
}
export default Navbar;
