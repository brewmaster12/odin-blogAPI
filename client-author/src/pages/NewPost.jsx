// src/pages/NewPost.jsx
import { useNavigate } from "react-router";
import { API_URL } from "../api";
import PostForm from "../components/PostForm.jsx";

export default function NewPost() {
  const navigate = useNavigate();

  async function createPost(values) {
    const res = await fetch(`${API_URL}/posts`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify(values),
    });

    if (res.status === 401) {
      localStorage.removeItem("token");
      navigate("/login");
      return;
    }

    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Could not create post");

    navigate("/");
  }

  return (
    <div>
      <h1>New post</h1>
      <PostForm onSubmit={createPost} submitLabel="Create post" />
    </div>
  );
}