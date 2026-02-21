function Dashboard({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.status === "Completed").length;
  const pending = total - completed;

  return (
    <div className="dashboard">
      <div className="dashboard-card blue">
        <h2>{total}</h2>
        <p>Total Tasks</p>
      </div>
      <div className="dashboard-card green">
        <h2>{completed}</h2>
        <p>Completed</p>
      </div>
      <div className="dashboard-card orange">
        <h2>{pending}</h2>
        <p>Pending</p>
      </div>
    </div>
  );
}

export default Dashboard;