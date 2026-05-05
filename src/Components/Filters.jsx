import { useState, useEffect } from "react";
import { supabase } from "./supabase";
import "../Styles/Filters.css";

const Filters = ({ query, setQuery, subject, setSubject }) => {
  const [subjects, setSubjects] = useState([]);

  useEffect(() => {
    loadSubjects();
  }, []);

  const loadSubjects = async () => {
    const { data } = await supabase
      .from("tasks")
      .select("subject")
      .not("subject", "is", null);

    const uniqueSubjects = [...new Set(data.map((item) => item.subject))];
    setSubjects(uniqueSubjects);
  };

  return (
    <div className="filters">
      <div className="filter-group">
        <input
          type="text"
          placeholder="Поиск по названию..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="search-input"
        />
      </div>
      <div className="filter-group">
        <select
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="subject-select"
        >
          <option value="">Все предметы</option>
          {subjects.map((subj) => (
            <option key={subj} value={subj}>
              {subj}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default Filters;
