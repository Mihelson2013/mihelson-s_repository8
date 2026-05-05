import TaskCard from "./TaskCard";
import "../Styles/TaskList.css";

const TaskList = ({ tasks, setEditing, onToggleTask, onDeleteTask }) => {
  if (tasks.length === 0) {
    return <div className="empty-tasks">Задачи не найдены</div>;
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onEdit={setEditing}
          onToggle={onToggleTask}
          onDelete={onDeleteTask}
        />
      ))}
    </div>
  );
};

export default TaskList;
