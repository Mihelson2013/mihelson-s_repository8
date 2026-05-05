import { useState, useEffect } from "react";
import "../Styles/Sidebar.css";

const Sidebar = ({ user, editing, setEditing, onSaveTask, onLogout }) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    subject: "",
    due_date: "",
    priority: "medium",
  });

  // Заполняем форму при редактировании
  useEffect(() => {
    if (editing) {
      setFormData({
        title: editing.title || "",
        description: editing.description || "",
        subject: editing.subject || "",
        due_date: editing.due_date ? editing.due_date.slice(0, 16) : "",
        priority: editing.priority || "medium",
      });
    } else {
      resetForm();
    }
  }, [editing]);

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      subject: "",
      due_date: "",
      priority: "medium",
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const taskData = {
      ...formData,
      // Очищаем дату если поле пустое
      due_date: formData.due_date || null,
    };

    const result = await onSaveTask(taskData);
    if (result.success) {
      resetForm();
    }
  };

  return (
    <div className="sidebar">
      <div className="user-info">
        <h3>👤 {user?.email}</h3>
        <button className="logout-btn" onClick={onLogout}>
          Выйти
        </button>
      </div>

      <div className="add-task-form">
        <h2>{editing ? "Редактировать задачу" : "Добавить задачу"}</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Предмет*</label>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Математика, Физика..."
              required
            />
          </div>

          <div className="form-group">
            <label>Название*</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Что нужно сделать?"
              required
            />
          </div>

          <div className="form-group">
            <label>Срок сдачи</label>
            <input
              type="datetime-local"
              name="due_date"
              value={formData.due_date}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Важность</label>
            <select
              name="priority"
              value={formData.priority}
              onChange={handleChange}
            >
              <option value="low">Низкая</option>
              <option value="medium">Средняя</option>
              <option value="high">Высокая</option>
            </select>
          </div>

          <div className="form-group">
            <label>Заметки</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Дополнительные детали..."
              rows="3"
            />
          </div>

          <div className="form-buttons">
            <button type="submit" className="submit-btn">
              {editing ? "Сохранить изменения" : "Добавить задачу"}
            </button>

            {editing ? (
              <button
                type="button"
                className="cancel-btn"
                onClick={() => {
                  setEditing(null);
                  resetForm();
                }}
              >
                Отмена
              </button>
            ) : (
              <button type="button" className="clear-btn" onClick={resetForm}>
                Очистить
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default Sidebar;
