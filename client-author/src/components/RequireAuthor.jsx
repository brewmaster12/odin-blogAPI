// src/components/RequireAuthor.jsx
import { Navigate, Outlet } from "react-router";

export default function RequireAuthor() {
  const token = localStorage.getItem("token");
  if (!token) return <Navigate to="/login" replace />;
  return <Outlet />;
}