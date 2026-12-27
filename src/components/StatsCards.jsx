
function StatsCards({ tasks }) {
  const total = tasks.length;
  const inProgress = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;
  const completed = tasks.filter(
    (task) => task.status === "Completed"
  ).length;
  const pending = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const statistics = [
    {
      label: "Total tasks",
      value: total,
      description: "Across your workspace",
      icon: "▦",
      color: "purple",
    },
    {
      label: "In progress",
      value: inProgress,
      description: "Tasks being worked on",
      icon: "◷",
      color: "blue",
    },
    {
      label: "Completed",
      value: completed,
      description: "Great work so far!",
      icon: "✓",
      color: "green",
    },
    {
      label: "Pending",
      value: pending,
      description: "Waiting to get started",
      icon: "◌",
      color: "orange",
    },
  ];

  return (
    <section className="stats-grid">
      {statistics.map((stat) => (
        <div className="stat-card" key={stat.label}>
          <div className="stat-top">
            <span>{stat.label}</span>
            <span className={`stat-icon ${stat.color}`}>
              {stat.icon}
            </span>
          </div>

          <strong>{stat.value}</strong>
          <small>{stat.description}</small>
        </div>
      ))}
    </section>
  );
}

export default StatsCards;
