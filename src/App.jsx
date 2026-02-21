import { useState, useEffect } from "react";
import Header from "./components/Header";
import Dashboard from "./components/Dashboard";
import TaskForm from "./components/TaskForm";
import Filters from "./components/Filters";
import TaskList from "./components/TaskList";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [editTask, setEditTask] = useState(null);
  const [filterStatus, setFilterStatus] = useState("All");
  const [filterPriority, setFilterPriority] = useState("All");

  // Load tasks from localStorage on mount
  useEffect(() => {
    const savedTasks = localStorage.getItem("tasks");
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  // Apply filters function (moved before useEffect)
  useEffect(() => {
    let filtered = [...tasks];

    if (filterStatus !== "All") {
      filtered = filtered.filter((t) => t.status === filterStatus);
    }

    if (filterPriority !== "All") {
      filtered = filtered.filter((t) => t.priority === filterPriority);
    }

    setFilteredTasks(filtered);
  }, [tasks, filterStatus, filterPriority]);

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (taskData) => {
    const newTask = {
      id: Date.now(),
      ...taskData,
      status: "To Do",
    };
    setTasks([...tasks, newTask]);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const updateTask = (updatedTask) => {
    setTasks(tasks.map((task) => (task.id === updatedTask.id ? updatedTask : task)));
    setEditTask(null);
  };

  const changeStatus = (id, newStatus) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, status: newStatus } : task
      )
    );
  };

  const sortByDueDate = () => {
    const sorted = [...filteredTasks].sort((a, b) => {
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;
      return new Date(a.dueDate) - new Date(b.dueDate);
    });
    setFilteredTasks(sorted);
  };

  return (
    <div className="app">
      <Header />
      <Dashboard tasks={tasks} />
      <TaskForm onAdd={addTask} editTask={editTask} onUpdate={updateTask} />
      <Filters
        onFilterStatus={setFilterStatus}
        onFilterPriority={setFilterPriority}
        onSort={sortByDueDate}
      />
      <TaskList
        tasks={filteredTasks}
        onDelete={deleteTask}
        onEdit={setEditTask}
        onStatusChange={changeStatus}
      />
    </div>
  );
}

export default App;