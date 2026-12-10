import { useState } from "react";

export default function LoginForm({ currentUser, onLogin, onLogout }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (currentUser) {
    return (
      <div className="session-banner">
        <p>Logged in as: <strong>{currentUser}</strong></p>
        <button type="button" onClick={onLogout}>Logout</button>
      </div>
    );
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    try {
      await onLogin({ username: username.trim(), password });
      setUsername("");
      setPassword("");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="login-form">
      <h3>Classroom Login</h3>
      {error && <p role="alert" className="error-msg">{error}</p>}
      <label>
        Username
        <input required value={username} onChange={(e) => setUsername(e.target.value)} />
      </label>
      <label>
        Password
        <input
          required
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </label>
      <button type="submit">Login</button>
    </form>
  );
}