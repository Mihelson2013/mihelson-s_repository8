import { useState, useEffect } from "react";
import { supabase } from "./supabase";
import Login from "./Login";

const AuthGate = ({ children }) => {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. Проверяем текущую сессию
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    // 2. Слушаем изменения авторизации
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  // Показываем загрузку
  if (loading) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          fontSize: "18px",
        }}
      >
        Загрузка...
      </div>
    );
  }

  // Если НЕТ сессии - показываем Login
  if (!session) {
    return <Login />;
  }

  // Если ЕСТЬ сессия - показываем children (Planner)
  return <>{children}</>;
};

export default AuthGate;
