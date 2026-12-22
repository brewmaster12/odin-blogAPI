// src/components/Navbar.jsx
import { Link, useNavigate, useLocation } from "react-router";

export default function Navbar() {
  const navigate = useNavigate();
  useLocation(); // re-renders the navbar on every navigation, so it re-reads the token

  const loggedIn = Boolean(localStorage.getItem("token"));

  function handleLogout() {
    localStorage.removeItem("token");
    navigate("/");
  }

  return (
    <nav>
      <Link to="/">Home</Link>
      {loggedIn ? (
        <button onClick={handleLogout}>Log out</button>
      ) : (
        <>
          <Link to="/login">Log in</Link>
          <Link to="/signup">Sign up</Link>
        </>
      )}
    </nav>
  );
}