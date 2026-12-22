// src/pages/Home.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { API_URL } from "../api.js";

export default function Home() {
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        fetch(`${API_URL}/posts`)
            .then((res) => res.json())
            .then((data) => setPosts(data.posts))
    }, []);

    return (
        <ul>
            {posts.map((post) => (
                <li key={post.id}>
                    <Link to={`/posts/${post.id}`}>{post.title}</Link>
                </li>
            ))}
        </ul>
    )
}