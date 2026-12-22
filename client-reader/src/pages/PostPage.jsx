// src/pages/PostPage.jsx
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import CommentForm from "../components/CommentForm";
import { API_URL } from "../api";

export default function PostPage() {
    const { postId } = useParams();
    const [post, setPost] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch(`${API_URL}/posts/${postId}`)
            .then((res) => {
                if (!res.ok) throw new Error("Post not found");
                return res.json();
            })
            .then((data) => setPost(data.post))
            .catch((err) => setError(err.message));
    }, [postId]);

    if (error) return <p>{error}</p>;
    if (!post) return <p>Loading...</p>

    function handleCommentAdded(comment) {
        setPost({ ...post, comments: [comment, ...post.comments] });
    }

    return (
        <article>
            <h1>{post.title}</h1>
            <p>
                By {post.author.username} on{" "}
                {new Date(post.createdAt).toLocaleDateString()}
            </p>
            <div>{post.content}</div>

            <section>
                <h2>Comments ({post.comments.length})</h2>
                <CommentForm postId={postId} onCommentAdded={handleCommentAdded} />
                {post.comments.map((c) => (
                <div key={c.id}>
                    <strong>{c.user.username}</strong>{" "}
                    <small>{new Date(c.createdAt).toLocaleString()}</small>
                    <p>{c.content}</p>
                </div>
                ))}
            </section>
        </article>
    )
}