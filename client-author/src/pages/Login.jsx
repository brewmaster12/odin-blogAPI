// src/pages/Login.jsx
import { useState } from "react";
import { useNavigate } from "react-router";
import { API_URL } from "../api";

export default function Login() {
    const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(null);

    async function handleSubmit(e) {
        e.preventDefault();
        setError(null);

        try {
            const res = await fetch(`${API_URL}/log-in`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, password }),
            });
            const data = await res.json();

            if (!res.ok) {
                setError(data.error || "Login failed");
                return;
            }

            const payload = JSON.parse(atob(data.token.split(".")[1]));
                if (payload.role !== "AUTHOR") {
                    setError("This site is for authors only");
                    return;
                }

            localStorage.setItem("token", data.token);
            navigate("/");
        } catch {
            setError("Could not reach the server")
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <h1>Log in</h1>
            {error && <p>{error}</p>}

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

            <button type="submit">Log in</button>
        </form>
    )
}