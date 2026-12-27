
function Header({ onAddTask }) {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">{today.toUpperCase()}</p>
        <h1>Good afternoon, Saloni <span>✦</span></h1>
        <p className="subheading">
          Here's what's happening with your projects today.
        </p>
      </div>

      <button className="primary-btn" onClick={onAddTask}>
        + Add new task
      </button>
    </header>
  );
}

export default Header;
