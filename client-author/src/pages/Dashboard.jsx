// src/pages/Dashboard.jsx
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { API_URL } from "../api";

export default function Dashboard() {
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");
  const authHeaders = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };

  // an expired or invalid token: clear it and go back to login
  function handleUnauthorized() {
    localStorage.removeItem("token");
    navigate("/login");
  }

  useEffect(() => {
    async function loadPosts() {
      try {
        const res = await fetch(`${API_URL}/posts/all`, { headers: authHeaders });
        if (res.status === 401) return handleUnauthorized();
        if (!res.ok) throw new Error("Could not load posts");
        const data = await res.json();
        setPosts(data.posts);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadPosts();
  }, []);

  async function togglePublished(post) {
    const res = await fetch(`${API_URL}/posts/${post.id}`, {
      method: "PUT",
      headers: authHeaders,
      body: JSON.stringify({ published: !post.published }),
    });
    if (res.status === 401) return handleUnauthorized();
    if (!res.ok) return setError("Could not update post");

    const data = await res.json();
    // merge, because the update response has no _count
    setPosts(posts.map((p) => (p.id === post.id ? { ...p, ...data.post } : p)));
  }

  async function deletePost(id) {
    if (!window.confirm("Delete this post and its comments?")) return;

    const res = await fetch(`${API_URL}/posts/${id}`, {
      method: "DELETE",
      headers: authHeaders,
    });
    if (res.status === 401) return handleUnauthorized();
    if (!res.ok) return setError("Could not delete post");

    // 204 has no body, so don't call res.json()
    setPosts(posts.filter((p) => p.id !== id));
  }

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h1>Your posts</h1>
      <Link to="/posts/new">New post</Link>
      {error && <p>{error}</p>}

      {posts.length === 0 && <p>No posts yet.</p>}

      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <strong>{post.title}</strong>{" "}
            <span>{post.published ? "Published" : "Draft"}</span>{" "}
            <small>
              {new Date(post.createdAt).toLocaleDateString()} ·{" "}
              {post._count.comments} comments
            </small>
            <div>
              <button onClick={() => togglePublished(post)}>
                {post.published ? "Unpublish" : "Publish"}
              </button>
              <Link to={`/posts/${post.id}/edit`}>Edit</Link>
              <button onClick={() => deletePost(post.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}