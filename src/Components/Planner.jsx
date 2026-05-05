import { useState, useEffect } from "react";
import { supabase } from "./supabase";
import Sidebar from "./Sidebar";
import MainContent from "./MainContent";
import "../Styles/Planner.css";

const Planner = () => {
  // Состояния
  const [user, setUser] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [view, setView] = useState("all");
  const [query, setQuery] = useState("");
  const [subject, setSubject] = useState("");

  // Загрузка пользователя и задач
  useEffect(() => {
    loadUserAndTasks();
  }, []);

  const loadUserAndTasks = async () => {
    try {
      // Получаем пользователя
      const { data: userData, error: userError } =
        await supabase.auth.getUser();

      if (userError) throw userError;
      if (!userData.user) return;

      setUser(userData.user);

      // Загружаем задачи пользователя
      const { data: tasksData, error: tasksError } = await supabase
        .from("tasks")
        .select("*")
        .eq("user_id", userData.user.id)
        .order("done", { ascending: true })
        .order("due_date", { ascending: true, nullsFirst: false })
        .order("created_at", { ascending: false });

      if (tasksError) throw tasksError;

      setTasks(tasksData || []);
    } catch (error) {
      console.error("Ошибка загрузки:", error);
    } finally {
      setLoading(false);
    }
  };

  // Добавление новой задачи
  const handleAddTask = async (taskData) => {
    try {
      const { data: userData } = await supabase.auth.getUser();
      if (!userData.user) return;

      const { error } = await supabase.from("tasks").insert([
        {
          ...taskData,
          user_id: userData.user.id,
          done: false,
          created_at: new Date().toISOString(),
        },
      ]);

      if (error) throw error;

      await loadUserAndTasks(); // Обновляем список задач
      return { success: true };
    } catch (error) {
      console.error("Ошибка добавления задачи:", error);
      return { success: false, error: error.message };
    }
  };

  // Обновление существующей задачи
  const handleUpdateTask = async (id, updates) => {
    try {
      const { error } = await supabase
        .from("tasks")
        .update(updates)
        .eq("id", id);

      if (error) throw error;

      await loadUserAndTasks(); // Обновляем список задач
      return { success: true };
    } catch (error) {
      console.error("Ошибка обновления задачи:", error);
      return { success: false, error: error.message };
    }
  };

  // Удаление задачи
  const handleDeleteTask = async (id) => {
    try {
      const { error } = await supabase.from("tasks").delete().eq("id", id);

      if (error) throw error;

      await loadUserAndTasks(); // Обновляем список задач
      return { success: true };
    } catch (error) {
      console.error("Ошибка удаления задачи:", error);
      return { success: false, error: error.message };
    }
  };

  // Переключение статуса задачи (выполнено/не выполнено)
  const handleToggleTask = async (id, currentStatus) => {
    return await handleUpdateTask(id, { done: !currentStatus });
  };

  // Сохранение задачи (добавление или обновление)
  const handleSaveTask = async (taskData) => {
    if (editing) {
      // Редактирование существующей задачи
      const result = await handleUpdateTask(editing.id, taskData);
      if (result.success) {
        setEditing(null); // Сбрасываем режим редактирования
      }
      return result;
    } else {
      // Добавление новой задачи
      const result = await handleAddTask(taskData);
      return result;
    }
  };

  // Фильтрация задач
  const getFilteredTasks = () => {
    let filtered = tasks;

    // Фильтр по вкладке
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const weekLater = new Date(today);
    weekLater.setDate(today.getDate() + 7);

    switch (view) {
      case "today":
        filtered = filtered.filter((task) => {
          if (!task.due_date) return false;
          const taskDate = new Date(task.due_date);
          return taskDate.toDateString() === today.toDateString();
        });
        break;
      case "week":
        filtered = filtered.filter((task) => {
          if (!task.due_date) return false;
          const taskDate = new Date(task.due_date);
          return taskDate >= today && taskDate <= weekLater;
        });
        break;
      case "done":
        filtered = filtered.filter((task) => task.done);
        break;
      default:
        filtered = filtered.filter((task) => !task.done);
        break;
    }

    // Поиск по названию
    if (query) {
      filtered = filtered.filter((task) =>
        task.title.toLowerCase().includes(query.toLowerCase())
      );
    }

    // Фильтр по предмету
    if (subject) {
      filtered = filtered.filter((task) => task.subject === subject);
    }

    return filtered;
  };

  // Выход из аккаунта
  const handleLogout = async () => {
    await supabase.auth.signOut();
    // Автоматически перезагрузится через AuthGate
  };

  if (loading) {
    return <div className="loading">Загрузка...</div>;
  }

  return (
    <div className="planner-container">
      <Sidebar
        user={user}
        editing={editing}
        setEditing={setEditing}
        onSaveTask={handleSaveTask}
        onLogout={handleLogout}
      />
      <MainContent
        tasks={getFilteredTasks()}
        allTasks={tasks}
        view={view}
        setView={setView}
        query={query}
        setQuery={setQuery}
        subject={subject}
        setSubject={setSubject}
        setEditing={setEditing}
        onToggleTask={handleToggleTask}
        onDeleteTask={handleDeleteTask}
      />
    </div>
  );
};

export default Planner;
