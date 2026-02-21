function TaskCard({ task, onDelete, onEdit, onStatusChange }) {
  const getPriorityClass = () => {
    if (task.priority === "High") return "priority-high";
    if (task.priority === "Medium") return "priority-medium";
    return "priority-low";
  };

  const getStatusClass = () => {
    if (task.status === "Completed") return "status-completed";
    if (task.status === "In Progress") return "status-progress";
    return "status-todo";
  };

  return (
    <div className={`task-card ${getStatusClass()}`}>
      <div className="task-header">
        <h4>{task.title}</h4>
        <span className={`priority-badge ${getPriorityClass()}`}>
          {task.priority}
        </span>
      </div>

      {task.description && <p className="task-desc">{task.description}</p>}

      <div className="task-meta">
        {task.dueDate && <span>📅 {task.dueDate}</span>}
      </div>

      <div className="task-status">
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value)}
        >
          <option value="To Do">To Do</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      <div className="task-actions">
        <button className="edit-btn" onClick={() => onEdit(task)}>
          ✏️ Edit
        </button>
        <button className="delete-btn" onClick={() => onDelete(task.id)}>
          🗑️ Delete
        </button>
      </div>
    </div>
  );
}

export default TaskCard;