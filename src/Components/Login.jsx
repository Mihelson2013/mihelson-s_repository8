import { useState, useEffect } from "react";
import { supabase } from "./supabase";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);

  async function handleSignIn(e) {
    e?.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password: password,
      });

      if (error) throw error;

      setMessage("Вход выполнен успешно!");
    } catch (error) {
      setError(error.message || "Ошибка при входе");
      console.error("Ошибка входа:", error);
    } finally {
      setLoading(false);
    }
  }

  async function handleSignUp(e) {
    e?.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);

    // Базовая валидация
    if (password.length < 6) {
      setError("Пароль должен содержать минимум 6 символов");
      setLoading(false);
      return;
    }

    try {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password: password,
        options: {
          emailRedirectTo: window.location.origin, // URL для подтверждения email
        },
      });

      if (error) throw error;

      if (
        data.user &&
        data.user.identities &&
        data.user.identities.length === 0
      ) {
        setError("Пользователь с таким email уже существует");
        return;
      }

      setMessage("Регистрация успешна! Проверьте email для подтверждения.");
      console.log("Пользователь зарегистрирован:", data.user);
    } catch (error) {
      setError(error.message || "Ошибка при регистрации");
      console.error("Ошибка регистрации:", error);
    } finally {
      setLoading(false);
    }
  }
  // Проверяем, не пришли ли мы из email с токеном
  useEffect(() => {
    const checkUrlForToken = async () => {
      // Проверяем, есть ли в URL токены для подтверждения email
      if (
        window.location.hash.includes("type=recovery") ||
        window.location.hash.includes("type=signup")
      ) {
        setLoading(true);

        try {
          // Даем время Supabase обработать токен
          setTimeout(async () => {
            const { data } = await supabase.auth.getSession();
            if (data.session) {
              // Автоматически редиректим при успешной аутентификации
              setMessage("Авторизация успешна! Перенаправление...");
              // Через секунду обновится AuthGate и покажет Planner
            }
          }, 500);
        } catch (error) {
          console.error("Ошибка обработки токена из URL:", error);
        } finally {
          setLoading(false);
        }
      }
    };

    checkUrlForToken();
  }, []);
  // Обработка отправки формы по Enter
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSignIn();
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto", padding: "20px" }}>
      <h2>Вход / Регистрация</h2>

      <form onSubmit={(e) => e.preventDefault()}>
        <div style={{ marginBottom: "15px" }}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyPress={handleKeyPress}
            style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
            disabled={loading}
            required
          />
        </div>

        <div style={{ marginBottom: "20px" }}>
          <input
            type="password"
            placeholder="Пароль"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyPress={handleKeyPress}
            style={{ width: "100%", padding: "10px" }}
            disabled={loading}
            required
          />
        </div>

        {error && (
          <div
            style={{
              color: "red",
              marginBottom: "15px",
              padding: "10px",
              backgroundColor: "#ffe6e6",
              borderRadius: "4px",
            }}
          >
            {error}
          </div>
        )}

        {message && (
          <div
            style={{
              color: "green",
              marginBottom: "15px",
              padding: "10px",
              backgroundColor: "#e6ffe6",
              borderRadius: "4px",
            }}
          >
            {message}
          </div>
        )}

        <div style={{ display: "flex", gap: "10px" }}>
          <button
            type="button"
            onClick={handleSignIn}
            disabled={loading || !email || !password}
            style={{
              flex: 1,
              padding: "12px",
              backgroundColor: loading ? "#ccc" : "#007bff",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? "Загрузка..." : "Войти"}
          </button>

          <button
            type="button"
            onClick={handleSignUp}
            disabled={loading || !email || !password}
            style={{
              flex: 1,
              padding: "12px",
              backgroundColor: loading ? "#ccc" : "#28a745",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? "Загрузка..." : "Зарегистрироваться"}
          </button>
        </div>
      </form>

      <div style={{ marginTop: "20px", fontSize: "14px", color: "#666" }}>
        <p>Для регистрации используйте email и пароль (мин. 6 символов)</p>
      </div>
    </div>
  );
}
