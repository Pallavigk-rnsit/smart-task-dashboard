import { useState, useEffect } from "react";

function TaskForm({ onAdd, editTask, onUpdate }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Low");
  const [dueDate, setDueDate] = useState("");

  useEffect(() => {
    if (editTask) {
      setTitle(editTask.title);
      setDescription(editTask.description);
      setPriority(editTask.priority);
      setDueDate(editTask.dueDate);
    }
  }, [editTask]);

  const handleSubmit = () => {
    if (!title.trim()) {
      alert("Please enter a task title!");
      return;
    }

    const taskData = { title, description, priority, dueDate };

    if (editTask) {
      onUpdate({ ...editTask, ...taskData });
    } else {
      onAdd(taskData);
    }

    // Reset form
    setTitle("");
    setDescription("");
    setPriority("Low");
    setDueDate("");
  };

  return (
    <div className="task-form">
      <h3>{editTask ? "✏️ Edit Task" : "➕ Add New Task"}</h3>
      
      <input
        type="text"
        placeholder="Task Title *"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Task Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        rows="3"
      />

      <div className="form-row">
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="Low">Low Priority</option>
          <option value="Medium">Medium Priority</option>
          <option value="High">High Priority</option>
        </select>

        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />
      </div>

      <button className="submit-btn" onClick={handleSubmit}>
        {editTask ? "Update Task" : "Add Task"}
      </button>
    </div>
  );
}

export default TaskForm;