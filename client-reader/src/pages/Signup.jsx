// src/pages/Signup.jsx
import { useState } from "react";
import { useNavigate } from "react-router";
import { API_URL } from "../api";

export default function Signup() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [errors, setErrors] = useState([]);

  async function handleSubmit(e) {
    e.preventDefault();
    setErrors([]);

    try {
      const res = await fetch(`${API_URL}/sign-up`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password, passwordConfirmation }),
      });
      const data = await res.json();

      if (!res.ok) {
        // the API sends { errors: [{ msg }, ...] }
        setErrors(data.errors || [{ msg: "Signup failed" }]);
        return;
      }

      navigate("/login");
    } catch {
      setErrors([{ msg: "Could not reach the server" }]);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Sign up</h1>

      {errors.length > 0 && (
        <ul>
          {errors.map((err, i) => (
            <li key={i}>{err.msg}</li>
          ))}
        </ul>
      )}

      <label>
        Username
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
      </label>

      <label>
        Password
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </label>

      <label>
        Confirm password
        <input
          type="password"
          value={passwordConfirmation}
          onChange={(e) => setPasswordConfirmation(e.target.value)}
          required
        />
      </label>

      <button type="submit">Sign up</button>
    </form>
  );
}