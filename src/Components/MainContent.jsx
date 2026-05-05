import Counters from "./Counters";
import Tabs from "./Tabs";
import Filters from "./Filters";
import TaskList from "./TaskList";
import "../Styles/MainContent.css";

const MainContent = ({
  tasks,
  allTasks,
  view,
  setView,
  query,
  setQuery,
  subject,
  setSubject,
  setEditing,
  onToggleTask,
  onDeleteTask,
}) => {
  return (
    <div className="main-content">
      <Counters tasks={allTasks} />
      <Tabs currentView={view} onChange={setView} />
      <Filters
        query={query}
        setQuery={setQuery}
        subject={subject}
        setSubject={setSubject}
      />
      <TaskList
        tasks={tasks}
        setEditing={setEditing}
        onToggleTask={onToggleTask}
        onDeleteTask={onDeleteTask}
      />
    </div>
  );
};

export default MainContent;
