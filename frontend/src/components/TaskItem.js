const TaskItem = ({ task, fetchTasks }) => {
  const toggleStatus = async () => {
    await fetch(`http://localhost:5000/tasks/${task._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !task.completed }),
    });
    fetchTasks();
  };

  const deleteTask = async () => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      await fetch(`http://localhost:5000/tasks/${task._id}`, {
        method: "DELETE",
      });
      fetchTasks();
    }
  };

  return (
    <div className={`task-item ${task.completed ? "completed" : ""}`}>
      <div>
        <h3>{task.title}</h3>
        <p>{task.description}</p>
      </div>
      <div className="actions">
        <button onClick={toggleStatus}>
          {task.completed ? "Undo" : "Complete"}
        </button>
        <button className="delete" onClick={deleteTask}>
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
