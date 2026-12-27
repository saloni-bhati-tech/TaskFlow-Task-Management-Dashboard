
import { useEffect, useState } from "react";

function AddTaskForm({ onSave, onCancel, initialTask }) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Development");
  const [priority, setPriority] = useState("Medium");
  const [date, setDate] = useState("");

  const isEditing = Boolean(initialTask);

  useEffect(() => {
    if (initialTask) {
      setTitle(initialTask.title);
      setCategory(initialTask.category);
      setPriority(initialTask.priority);
      setDate(initialTask.date);
    } else {
      setTitle("");
      setCategory("Development");
      setPriority("Medium");
      setDate("");
    }
  }, [initialTask]);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!title.trim()) return;

    onSave({
      title: title.trim(),
      category,
      priority,
      date: date || new Date().toISOString().slice(0, 10),
    });
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h3>{isEditing ? "Edit task" : "Create a new task"}</h3>

      <input
        type="text"
        placeholder="What needs to be done?"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        maxLength={100}
        required
      />

      <div className="form-row">
        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          <option>Development</option>
          <option>Design</option>
          <option>Planning</option>
          <option>Testing</option>
        </select>

        <select
          value={priority}
          onChange={(event) => setPriority(event.target.value)}
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <input
          type="date"
          value={date}
          onChange={(event) => setDate(event.target.value)}
        />
      </div>

      <div className="form-actions">
        <button
          type="button"
          className="cancel-btn"
          onClick={onCancel}
        >
          Cancel
        </button>

        <button className="primary-btn" type="submit">
          {isEditing ? "Save changes" : "Create task"}
        </button>
      </div>
    </form>
  );
}

export default AddTaskForm;
