import "../Styles/Counters.css";

const Counters = ({ tasks }) => {
  const now = new Date();

  const total = tasks.length;
  const done = tasks.filter((task) => task.done).length;
  const overdue = tasks.filter((task) => {
    if (task.done || !task.due_date) return false;
    return new Date(task.due_date) < now;
  }).length;

  const nearest = tasks
    .filter((task) => !task.done && task.due_date)
    .sort((a, b) => new Date(a.due_date) - new Date(b.due_date))[0];

  return (
    <div className="counters">
      <div className="counter-item">
        <span className="counter-label">Всего</span>
        <span className="counter-value">{total}</span>
      </div>
      <div className="counter-item">
        <span className="counter-label">Готово</span>
        <span className="counter-value done">{done}</span>
      </div>
      <div className="counter-item">
        <span className="counter-label">Просрочено</span>
        <span className="counter-value overdue">{overdue}</span>
      </div>
      <div className="counter-item">
        <span className="counter-label">Ближайший срок</span>
        <span className="counter-value">
          {nearest
            ? new Date(nearest.due_date).toLocaleDateString("ru-RU")
            : "—"}
        </span>
      </div>
    </div>
  );
};

export default Counters;
