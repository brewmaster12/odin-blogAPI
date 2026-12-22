// src/components/CommentForm.jsx
import { useState } from "react";
import { Link } from "react-router";
import { API_URL } from "../api";

export default function CommentForm({ postId, onCommentAdded }) {
  const [content, setContent] = useState("");
  const [error, setError] = useState(null);
  const token = localStorage.getItem("token");

  if (!token) {
    return (
      <p>
        <Link to="/login">Log in</Link> to leave a comment.
      </p>
    );
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);

    try {
      const res = await fetch(`${API_URL}/posts/${postId}/comments`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ content }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Could not post comment");
        return;
      }

      onCommentAdded(data.comment);
      setContent("");
    } catch {
      setError("Could not reach the server");
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      {error && <p>{error}</p>}
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Write a comment..."
        required
      />
      <button type="submit">Post comment</button>
    </form>
  );
}