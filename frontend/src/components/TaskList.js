import TaskItem from "./TaskItem";

const TaskList = ({ tasks, fetchTasks }) => {
  return (
    <div className="task-list">
      {tasks.length === 0 && <p>No tasks found</p>}
      {tasks.map((task) => (
        <TaskItem key={task._id} task={task} fetchTasks={fetchTasks} />
      ))}
    </div>
  );
};

export default TaskList;
