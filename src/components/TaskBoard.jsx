
import TaskCard from "./TaskCard";

const columns = ["Pending", "In Progress", "Completed"];

function TaskBoard({
  tasks,
  search,
  filter,
  onUpdate,
  onDelete,
  onEdit,
}) {
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || task.priority === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="board">
      {columns.map((column) => {
        const columnTasks = filteredTasks.filter(
          (task) => task.status === column
        );

        return (
          <div className="task-column" key={column}>
            <div className="column-heading">
              <h3>{column}</h3>
              <span>{columnTasks.length}</span>
            </div>

            {columnTasks.length > 0 ? (
              columnTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onUpdate={onUpdate}
                  onDelete={onDelete}
                  onEdit={onEdit}
                />
              ))
            ) : (
              <div className="empty-column">
                No tasks here yet
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default TaskBoard;
