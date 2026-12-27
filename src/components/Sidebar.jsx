
function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-icon">✓</span>
        taskflow
      </div>

      <p className="nav-label">WORKSPACE</p>

      <nav>
        <div className="nav-item active">
          <span>▦</span>
          <span>Overview</span>
        </div>

        <div className="nav-item">
          <span>▤</span>
          <span>My Tasks</span>
        </div>

        <div className="nav-item">
          <span>◷</span>
          <span>Activity</span>
        </div>
      </nav>

      <div className="sidebar-bottom">
        <div className="avatar">SB</div>
        <div>
          <strong>Saloni Bhati</strong>
          <small>Personal Workspace</small>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
