// src/pages/EditPost.jsx
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { API_URL } from "../api";
import PostForm from "../components/PostForm.jsx";

export default function EditPost() {
  const { postId } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [error, setError] = useState(null);

  const authHeaders = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  function handleUnauthorized() {
    localStorage.removeItem("token");
    navigate("/login");
  }

  useEffect(() => {
    async function loadPost() {
      try {
        const res = await fetch(`${API_URL}/posts/${postId}/edit`, {
          headers: authHeaders,
        });
        if (res.status === 401) return handleUnauthorized();
        if (!res.ok) throw new Error("Post not found");
        const data = await res.json();
        setPost(data.post);
      } catch (err) {
        setError(err.message);
      }
    }
    loadPost();
  }, [postId]);

  async function updatePost(values) {
    const res = await fetch(`${API_URL}/posts/${postId}`, {
      method: "PUT",
      headers: authHeaders,
      body: JSON.stringify(values),
    });
    if (res.status === 401) return handleUnauthorized();

    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Could not update post");

    navigate("/");
  }

  async function deleteComment(commentId) {
    if (!window.confirm("Delete this comment?")) return;

    const res = await fetch(
      `${API_URL}/posts/${postId}/comments/${commentId}`,
      { method: "DELETE", headers: authHeaders }
    );
    if (res.status === 401) return handleUnauthorized();
    if (!res.ok) return setError("Could not delete comment");

    // 204: no body to parse
    setPost({
      ...post,
      comments: post.comments.filter((c) => c.id !== commentId),
    });
  }

  if (error) return <p>{error}</p>;
  if (!post) return <p>Loading...</p>;

  return (
    <div>
      <h1>Edit post</h1>
      <PostForm
        initialValues={{
          title: post.title,
          content: post.content,
          published: post.published,
        }}
        onSubmit={updatePost}
        submitLabel="Save changes"
      />

      <section>
        <h2>Comments ({post.comments.length})</h2>
        {post.comments.length === 0 && <p>No comments yet.</p>}
        {post.comments.map((c) => (
          <div key={c.id}>
            <strong>{c.user.username}</strong>{" "}
            <small>{new Date(c.createdAt).toLocaleString()}</small>
            <p>{c.content}</p>
            <button onClick={() => deleteComment(c.id)}>Delete</button>
          </div>
        ))}
      </section>
    </div>
  );
}