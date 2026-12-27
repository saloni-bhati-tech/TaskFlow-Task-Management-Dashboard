
function TaskCard({ task, onUpdate, onDelete, onEdit }) {
  return (
    <article className="task-card">
      <div className="task-card-top">
        <span className={`priority ${task.priority.toLowerCase()}`}>
          {task.priority}
        </span>

        <div className="task-actions">
          <button
            className="edit-btn"
            onClick={() => onEdit(task)}
            aria-label={`Edit ${task.title}`}
            title="Edit task"
          >
            Edit
          </button>

          <button
            className="delete-btn"
            onClick={() => onDelete(task.id)}
            aria-label={`Delete ${task.title}`}
            title="Delete task"
          >
            ×
          </button>
        </div>
      </div>

      <h4>{task.title}</h4>
      <p className="task-category">{task.category}</p>

      <div className="task-footer">
        <span>◷ {task.date}</span>

        <select
          aria-label={`Change status for ${task.title}`}
          value={task.status}
          onChange={(event) =>
            onUpdate(task.id, { status: event.target.value })
          }
        >
          <option>Pending</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>
      </div>
    </article>
  );
}

export default TaskCard;
