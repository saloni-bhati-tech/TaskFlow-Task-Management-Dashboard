
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import StatsCards from "./components/StatsCards";
import TaskBoard from "./components/TaskBoard";
import AddTaskForm from "./components/AddTaskForm";
import useTasks from "./hooks/useTasks";
import "./App.css";

function App() {
  const { tasks, addTask, updateTask, deleteTask } = useTasks();

  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const progress = tasks.length
    ? Math.round((completedTasks / tasks.length) * 100)
    : 0;

  const openAddForm = () => {
    setEditingTask(null);
    setShowForm(true);
  };

  const openEditForm = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleSaveTask = (taskData) => {
    if (editingTask) {
      updateTask(editingTask.id, taskData);
    } else {
      addTask({
        ...taskData,
        status: "Pending",
      });
    }

    setShowForm(false);
    setEditingTask(null);
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingTask(null);
  };

  const handleDeleteTask = (id) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      deleteTask(id);
    }
  };

  return (
    <div className="app-shell">
      <Sidebar />

      <main className="main-content">
        <Header onAddTask={openAddForm} />

        {showForm && (
          <AddTaskForm
            key={editingTask ? editingTask.id : "new-task"}
            initialTask={editingTask}
            onSave={handleSaveTask}
            onCancel={handleCancelForm}
          />
        )}

        <StatsCards tasks={tasks} />

        <section className="progress-card">
          <div className="progress-heading">
            <div>
              <h3>Overall progress</h3>
              <p>Keep moving forward, one task at a time.</p>
            </div>

            <strong>{progress}%</strong>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>

          <small>
            {completedTasks} of {tasks.length} tasks completed
          </small>
        </section>

        <section className="tasks-section">
          <div className="tasks-heading">
            <div>
              <h2>My tasks</h2>
              <p>Organize and track your daily work.</p>
            </div>

            <div className="task-controls">
              <input
                className="search-input"
                type="search"
                placeholder="⌕ Search tasks..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                aria-label="Search tasks"
              />

              <select
                value={filter}
                onChange={(event) => setFilter(event.target.value)}
                aria-label="Filter tasks by priority"
              >
                <option value="All">All priorities</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>
          </div>

          <TaskBoard
            tasks={tasks}
            search={search}
            filter={filter}
            onUpdate={updateTask}
            onDelete={handleDeleteTask}
            onEdit={openEditForm}
          />
        </section>

        <footer>
          Built with React · TaskFlow © {new Date().getFullYear()}
        </footer>
      </main>
    </div>
  );
}

export default App;
