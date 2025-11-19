import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";

export default function Posts() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    api.get("/posts").then((res) => setPosts(res.data));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>All Posts</h2>
      {posts.map((p) => (
        <div key={p._id} style={{ borderBottom: "1px solid #ccc", margin: "10px 0" }}>
          <h3>{p.title}</h3>
          <p>by {p.author?.username}</p>
          <Link to={`/posts/${p._id}`}>Read more</Link>
        </div>
      ))}
    </div>
  );
}
