import "../Styles/Tabs.css";

const Tabs = ({ currentView, onChange }) => {
  const tabs = [
    { id: "all", label: "Все" },
    { id: "today", label: "Сегодня" },
    { id: "week", label: "Неделя" },
    { id: "done", label: "Выполнено" },
  ];

  return (
    <div className="tabs">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          className={`tab-btn ${currentView === tab.id ? "active" : ""}`}
          onClick={() => onChange(tab.id)}
          data-view={tab.id}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default Tabs;
