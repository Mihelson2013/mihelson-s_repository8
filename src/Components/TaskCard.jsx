import "../Styles/TaskCard.css";

const TaskCard = ({ task, onEdit, onToggle, onDelete }) => {
  const formatDate = (dateString) => {
    if (!dateString) return "Без срока";
    const date = new Date(dateString);
    return date.toLocaleDateString("ru-RU");
  };

  const getPriorityColor = (priority) => {
    const colors = {
      high: "#ff6b6b",
      medium: "#ffd166",
      low: "#06d6a0",
    };
    return colors[priority] || "#118ab2";
  };

  const handleDelete = () => {
    if (window.confirm("Удалить эту задачу?")) {
      onDelete(task.id);
    }
  };

  return (
    <div className={`task-card ${task.done ? "done" : ""}`}>
      <div className="task-header">
        <div className="task-title">
          <h3>{task.title}</h3>
          {task.done && <span className="done-badge">✓</span>}
        </div>
        <div className="task-actions">
          <button
            className="toggle-btn"
            onClick={() => onToggle(task.id, task.done)}
            title={task.done ? "Вернуть в работу" : "Отметить выполненной"}
          >
            {task.done ? "↻" : "✓"}
          </button>
          <button
            className="edit-btn"
            onClick={() => onEdit(task)}
            title="Редактировать"
          >
            ✏️
          </button>
          <button className="delete-btn" onClick={handleDelete} title="Удалить">
            🗑️
          </button>
        </div>
      </div>

      <p className="task-description">{task.description}</p>

      <div className="task-footer">
        <div className="task-meta">
          <span className="task-subject">{task.subject}</span>
          <span
            className="task-priority"
            style={{ backgroundColor: getPriorityColor(task.priority) }}
          >
            {task.priority}
          </span>
        </div>
        <div className="task-date">{formatDate(task.due_date)}</div>
      </div>
    </div>
  );
};

export default TaskCard;
