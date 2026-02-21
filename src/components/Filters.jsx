function Filters({ onFilterStatus, onFilterPriority, onSort }) {
  return (
    <div className="filters">
      <select onChange={(e) => onFilterStatus(e.target.value)}>
        <option value="All">All Status</option>
        <option value="To Do">To Do</option>
        <option value="In Progress">In Progress</option>
        <option value="Completed">Completed</option>
      </select>

      <select onChange={(e) => onFilterPriority(e.target.value)}>
        <option value="All">All Priority</option>
        <option value="High">High</option>
        <option value="Medium">Medium</option>
        <option value="Low">Low</option>
      </select>

      <button onClick={onSort}>📅 Sort by Due Date</button>
    </div>
  );
}

export default Filters;